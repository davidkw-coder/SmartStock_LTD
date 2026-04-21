// controllers/stockEntryController.js
// Handles stock entry creation with DB transaction (entry + stock update)

const { body } = require('express-validator');
const pool = require('../config/db');
const StockEntryModel = require('../models/stockEntryModel');
const ProductModel = require('../models/productModel');
const SupplierModel = require('../models/supplierModel');
const { successResponse, errorResponse } = require('../utils/responseHelper');

// ── Validation rules ─────────────────────────────────────────────────────
const stockEntryValidation = [
    body('product_id').isInt({ gt: 0 }).withMessage('Valid product_id is required'),
    body('supplier_id').isInt({ gt: 0 }).withMessage('Valid supplier_id is required'),
    body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
    body('cost_per_unit')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('cost_per_unit must be a non-negative number'),
];

// ── Controllers ──────────────────────────────────────────────────────────

/**
 * POST /api/stock
 * Create a stock entry and increase product stock — wrapped in a transaction
 */
const addStockEntry = async (req, res, next) => {
    const conn = await pool.getConnection(); // Acquire connection for transaction
    try {
        await conn.beginTransaction();

        const { product_id, supplier_id, quantity } = req.body;

        // Validate product exists
        const product = await ProductModel.findById(product_id);
        if (!product) {
            await conn.rollback();
            conn.release();
            return errorResponse(res, 404, `Product with ID ${product_id} not found`);
        }

        // Validate supplier exists
        const supplier = await SupplierModel.findById(supplier_id);
        if (!supplier) {
            await conn.rollback();
            conn.release();
            return errorResponse(res, 404, `Supplier with ID ${supplier_id} not found`);
        }

        // Create stock entry
        const entryId = await StockEntryModel.create(conn, req.body);

        // Increase product stock
        await ProductModel.increaseStock(conn, product_id, quantity);

        await conn.commit();
        conn.release();

        // Fetch updated stock entry for response
        const [entries] = await pool.query(
            `SELECT se.*, p.name AS product_name, p.current_stock AS updated_stock,
              CASE WHEN p.current_stock <= p.reorder_level THEN TRUE ELSE FALSE END AS low_stock,
              s.name AS supplier_name
       FROM stock_entries se
       JOIN products p ON se.product_id = p.product_id
       JOIN suppliers s ON se.supplier_id = s.supplier_id
       WHERE se.entry_id = ?`,
            [entryId]
        );

        return successResponse(res, 201, 'Stock entry recorded successfully', entries[0]);
    } catch (err) {
        await conn.rollback();
        conn.release();
        next(err);
    }
};

/**
 * GET /api/stock
 * List all stock entries
 */
const getAllStockEntries = async (req, res, next) => {
    try {
        const entries = await StockEntryModel.findAll();
        return successResponse(res, 200, 'Stock entries retrieved', entries);
    } catch (err) {
        next(err);
    }
};

module.exports = { addStockEntry, getAllStockEntries, stockEntryValidation };
