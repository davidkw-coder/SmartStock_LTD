// models/supplierModel.js
// Supplier data access layer — CRUD queries

const pool = require('../config/db');

const SupplierModel = {
    /** Create a new supplier */
    create: async ({ name, contact_person, phone, email, address }) => {
        const [result] = await pool.query(
            `INSERT INTO suppliers (name, contact_person, phone, email, address)
       VALUES (?, ?, ?, ?, ?)`,
            [name, contact_person || null, phone || null, email || null, address || null]
        );
        return result.insertId;
    },

    /** Retrieve all suppliers */
    findAll: async () => {
        const [rows] = await pool.query('SELECT * FROM suppliers ORDER BY created_at DESC');
        return rows;
    },

    /** Retrieve single supplier by ID */
    findById: async (id) => {
        const [rows] = await pool.query('SELECT * FROM suppliers WHERE supplier_id = ?', [id]);
        return rows[0] || null;
    },

    /** Update supplier details */
    update: async (id, { name, contact_person, phone, email, address }) => {
        const [result] = await pool.query(
            `UPDATE suppliers SET name=?, contact_person=?, phone=?, email=?, address=?
       WHERE supplier_id = ?`,
            [name, contact_person || null, phone || null, email || null, address || null, id]
        );
        return result.affectedRows;
    },

    /** Delete a supplier */
    delete: async (id) => {
        const [result] = await pool.query('DELETE FROM suppliers WHERE supplier_id = ?', [id]);
        return result.affectedRows;
    },
};

module.exports = SupplierModel;
