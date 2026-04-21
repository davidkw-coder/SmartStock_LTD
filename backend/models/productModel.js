// models/productModel.js
// Product data access layer — CRUD + stock update queries

const pool = require('../config/db');

const ProductModel = {
    /** Create a new product */
    create: async ({ name, description, category, unit_price, reorder_level }) => {
        const [result] = await pool.query(
            `INSERT INTO products (name, description, category, unit_price, reorder_level)
       VALUES (?, ?, ?, ?, ?)`,
            [name, description || null, category || null, unit_price, reorder_level ?? 10]
        );
        return result.insertId;
    },

    /** Retrieve all products with low-stock indicator */
    findAll: async () => {
        const [rows] = await pool.query(
            `SELECT *,
        CASE WHEN current_stock <= reorder_level THEN TRUE ELSE FALSE END AS low_stock
       FROM products ORDER BY created_at DESC`
        );
        return rows;
    },

    /** Retrieve single product by ID */
    findById: async (id) => {
        const [rows] = await pool.query(
            `SELECT *,
        CASE WHEN current_stock <= reorder_level THEN TRUE ELSE FALSE END AS low_stock
       FROM products WHERE product_id = ?`,
            [id]
        );
        return rows[0] || null;
    },

    /** Update product details */
    update: async (id, { name, description, category, unit_price, reorder_level }) => {
        const [result] = await pool.query(
            `UPDATE products SET name=?, description=?, category=?, unit_price=?, reorder_level=?
       WHERE product_id = ?`,
            [name, description || null, category || null, unit_price, reorder_level ?? 10, id]
        );
        return result.affectedRows;
    },

    /** Delete a product */
    delete: async (id) => {
        const [result] = await pool.query('DELETE FROM products WHERE product_id = ?', [id]);
        return result.affectedRows;
    },

    /**
     * Increase stock (used after stock entry)
     * @param {object} conn - Database connection (for transaction support)
     */
    increaseStock: async (conn, productId, quantity) => {
        await conn.query(
            'UPDATE products SET current_stock = current_stock + ? WHERE product_id = ?',
            [quantity, productId]
        );
    },

    /**
     * Decrease stock (used when a sale is recorded)
     * @param {object} conn - Database connection (for transaction support)
     */
    decreaseStock: async (conn, productId, quantity) => {
        await conn.query(
            'UPDATE products SET current_stock = current_stock - ? WHERE product_id = ?',
            [quantity, productId]
        );
    },
};

module.exports = ProductModel;
