// models/userModel.js
// User data access layer — handles DB queries for authentication

const pool = require('../config/db');

const UserModel = {
    /**
     * Find a user by email
     */
    findByEmail: async (email) => {
        const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0] || null;
    },

    /**
     * Find a user by ID (excluding password)
     */
    findById: async (id) => {
        const [rows] = await pool.query(
            'SELECT user_id, name, email, role, created_at FROM users WHERE user_id = ?',
            [id]
        );
        return rows[0] || null;
    },

    /**
     * Create a new user
     */
    create: async ({ name, email, password, role = 'staff' }) => {
        const [result] = await pool.query(
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
            [name, email, password, role]
        );
        return result.insertId;
    },

    /**
     * Get all users (excluding passwords)
     */
    findAll: async () => {
        const [rows] = await pool.query(
            'SELECT user_id, name, email, role, created_at FROM users ORDER BY created_at DESC'
        );
        return rows;
    },
};

module.exports = UserModel;
