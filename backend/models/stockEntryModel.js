// models/stockEntryModel.js
// StockEntry data access layer

const pool = require('../config/db');

const StockEntryModel = {
    /**
     * Create a stock entry (inside a transaction connection)
     */
    create: async (conn, { product_id, supplier_id, quantity, cost_per_unit, entry_date, batch_number, notes }) => {
        const [result] = await conn.query(
            `INSERT INTO stock_entries
         (product_id, supplier_id, quantity, cost_per_unit, entry_date, batch_number, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                product_id,
                supplier_id,
                quantity,
                cost_per_unit || null,
                entry_date || new Date(),
                batch_number || null,
                notes || null,
            ]
        );
        return result.insertId;
    },

    /** Get all stock entries with product and supplier names */
    findAll: async () => {
        const [rows] = await pool.query(
            `SELECT se.*, p.name AS product_name, s.name AS supplier_name
       FROM stock_entries se
       JOIN products p ON se.product_id = p.product_id
       JOIN suppliers s ON se.supplier_id = s.supplier_id
       ORDER BY se.entry_date DESC`
        );
        return rows;
    },

    /** Get stock entries by product (for stock history report) */
    findByProduct: async (productId) => {
        const [rows] = await pool.query(
            `SELECT se.*, s.name AS supplier_name
       FROM stock_entries se
       JOIN suppliers s ON se.supplier_id = s.supplier_id
       WHERE se.product_id = ?
       ORDER BY se.entry_date DESC`,
            [productId]
        );
        return rows;
    },
};

module.exports = StockEntryModel;
