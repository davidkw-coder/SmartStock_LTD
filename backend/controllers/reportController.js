// controllers/reportController.js
// Reporting endpoints: low-stock, sales summary, stock history

const pool = require('../config/db');
const ProductModel = require('../models/productModel');
const SaleModel = require('../models/saleModel');
const StockEntryModel = require('../models/stockEntryModel');
const { successResponse, errorResponse } = require('../utils/responseHelper');

/**
 * GET /api/reports/low-stock
 * Returns all products where current_stock <= reorder_level
 */
const getLowStock = async (req, res, next) => {
    try {
        const [rows] = await pool.query(
            `SELECT product_id, name, category, current_stock, reorder_level,
              (reorder_level - current_stock) AS units_below_reorder
       FROM products
       WHERE current_stock <= reorder_level
       ORDER BY units_below_reorder DESC`
        );
        return successResponse(res, 200, 'Low stock products retrieved', {
            count: rows.length,
            products: rows,
        });
    } catch (err) {
        next(err);
    }
};

/**
 * GET /api/reports/sales
 * Returns aggregated sales revenue grouped by product
 */
const getSalesReport = async (req, res, next) => {
    try {
        const summary = await SaleModel.salesSummary();
        return successResponse(res, 200, 'Sales report retrieved', {
            count: summary.length,
            report: summary,
        });
    } catch (err) {
        next(err);
    }
};

/**
 * GET /api/reports/stock-history/:product_id
 * Returns combined stock entries and sales for a specific product
 */
const getStockHistory = async (req, res, next) => {
    try {
        const { product_id } = req.params;

        // Verify product exists
        const product = await ProductModel.findById(product_id);
        if (!product) return errorResponse(res, 404, 'Product not found');

        // Get all stock entries (incoming)
        const entries = await StockEntryModel.findByProduct(product_id);

        // Get all sales (outgoing)
        const sales = await SaleModel.findByProduct(product_id);

        return successResponse(res, 200, 'Stock history retrieved', {
            product: {
                product_id: product.product_id,
                name: product.name,
                current_stock: product.current_stock,
                reorder_level: product.reorder_level,
                low_stock: product.current_stock <= product.reorder_level,
            },
            stock_entries: entries,
            sales,
        });
    } catch (err) {
        next(err);
    }
};

module.exports = { getLowStock, getSalesReport, getStockHistory };
