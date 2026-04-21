// controllers/saleController.js
// Handles sale creation with stock check and DB transaction

const { body } = require('express-validator');
const pool = require('../config/db');
const SaleModel = require('../models/saleModel');
const ProductModel = require('../models/productModel');
const { successResponse, errorResponse } = require('../utils/responseHelper');

// ── Validation rules ─────────────────────────────────────────────────────
const saleValidation = [
    body('product_id').isInt({ gt: 0 }).withMessage('Valid product_id is required'),
    body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
    body('selling_price_per_unit')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('selling_price_per_unit must be a non-negative number'),
];

// ── Controllers ──────────────────────────────────────────────────────────

/**
 * POST /api/sales
 * Create a sale — validates stock availability, deducts stock atomically
 */
const createSale = async (req, res, next) => {
    const conn = await pool.getConnection();
    try {
        await conn.beginTransaction();

        const { product_id, quantity } = req.body;

        // Validate product and check stock — lock the row to prevent race conditions
        const [rows] = await conn.query(
            'SELECT * FROM products WHERE product_id = ? FOR UPDATE',
            [product_id]
        );
        const product = rows[0];

        if (!product) {
            await conn.rollback();
            conn.release();
            return errorResponse(res, 404, `Product with ID ${product_id} not found`);
        }

        // ── BUSINESS LOGIC: Insufficient stock check ──────────────────────────
        if (product.current_stock < quantity) {
            await conn.rollback();
            conn.release();
            return errorResponse(
                res,
                400,
                `Insufficient stock. Available: ${product.current_stock}, Requested: ${quantity}`
            );
        }

        // Create sale record
        const saleId = await SaleModel.create(conn, req.body);

        // Deduct stock
        await ProductModel.decreaseStock(conn, product_id, quantity);

        await conn.commit();
        conn.release();

        // Fetch full sale info for response
        const [sales] = await pool.query(
            `SELECT sa.*, p.name AS product_name, p.current_stock AS updated_stock,
              CASE WHEN p.current_stock <= p.reorder_level THEN TRUE ELSE FALSE END AS low_stock_alert
       FROM sales sa
       JOIN products p ON sa.product_id = p.product_id
       WHERE sa.sale_id = ?`,
            [saleId]
        );

        return successResponse(res, 201, 'Sale recorded successfully', sales[0]);
    } catch (err) {
        await conn.rollback();
        conn.release();
        next(err);
    }
};

/**
 * GET /api/sales
 * List all sales
 */
const getAllSales = async (req, res, next) => {
    try {
        const sales = await SaleModel.findAll();
        return successResponse(res, 200, 'Sales retrieved', sales);
    } catch (err) {
        next(err);
    }
};

module.exports = { createSale, getAllSales, saleValidation };
