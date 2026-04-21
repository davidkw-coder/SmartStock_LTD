// models/saleModel.js
// Sale data access layer

const pool = require('../config/db');

const SaleModel = {
    /**
     * Create a sale (inside a transaction connection)
     */
    create: async (conn, { product_id, quantity, selling_price_per_unit, sale_date, buyer_info, invoice_number }) => {
        const [result] = await conn.query(
            `INSERT INTO sales
         (product_id, quantity, selling_price_per_unit, sale_date, buyer_info, invoice_number)
       VALUES (?, ?, ?, ?, ?, ?)`,
            [
                product_id,
                quantity,
                selling_price_per_unit || null,
                sale_date || new Date(),
                buyer_info || null,
                invoice_number || null,
            ]
        );
        return result.insertId;
    },

    /** Get all sales with product name */
    findAll: async () => {
        const [rows] = await pool.query(
            `SELECT sa.*, p.name AS product_name
       FROM sales sa
       JOIN products p ON sa.product_id = p.product_id
       ORDER BY sa.sale_date DESC`
        );
        return rows;
    },

    /** Get sales by product (for stock history report) */
    findByProduct: async (productId) => {
        const [rows] = await pool.query(
            `SELECT * FROM sales WHERE product_id = ? ORDER BY sale_date DESC`,
            [productId]
        );
        return rows;
    },

    /** Aggregate total sales by product (reporting) */
    salesSummary: async () => {
        const [rows] = await pool.query(
            `SELECT p.product_id, p.name AS product_name, p.category,
              COUNT(sa.sale_id) AS total_transactions,
              SUM(sa.quantity) AS total_units_sold,
              SUM(sa.quantity * sa.selling_price_per_unit) AS total_revenue
       FROM sales sa
       JOIN products p ON sa.product_id = p.product_id
       GROUP BY p.product_id, p.name, p.category
       ORDER BY total_revenue DESC`
        );
        return rows;
    },
};

module.exports = SaleModel;
