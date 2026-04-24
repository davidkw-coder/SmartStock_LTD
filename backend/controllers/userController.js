// controllers/userController.js
const UserModel = require('../models/userModel');
const bcrypt = require('bcryptjs');
const { successResponse, errorResponse } = require('../utils/responseHelper');

/**
 * Get all users
 */
const getUsers = async (req, res, next) => {
    try {
        const users = await UserModel.findAll();
        return successResponse(res, 200, 'Users retrieved successfully', { users });
    } catch (err) {
        next(err);
    }
};

/**
 * Create a new user (Admin Only)
 */
const createUser = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;

        const existing = await UserModel.findByEmail(email);
        if (existing) {
            return errorResponse(res, 409, 'Email already in use');
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        const userId = await UserModel.create({
            name,
            email,
            password: hashedPassword,
            role: role || 'staff'
        });

        const newUser = await UserModel.findById(userId);
        return successResponse(res, 201, 'User created successfully', { user: newUser });
    } catch (err) {
        next(err);
    }
};

/**
 * Update user role
 */
const updateUserRole = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { role } = req.body;

        if (!['admin', 'staff'].includes(role)) {
            return errorResponse(res, 400, 'Invalid role');
        }

        // We need an update method in UserModel. Let's assume it or add it.
        // For now, let's just run the query here if UserModel doesn't have it.
        const pool = require('../config/db');
        await pool.query('UPDATE users SET role = ? WHERE user_id = ?', [role, id]);

        const updatedUser = await UserModel.findById(id);
        return successResponse(res, 200, 'User role updated', { user: updatedUser });
    } catch (err) {
        next(err);
    }
};

/**
 * Delete a user
 */
const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;

        // Prevent self-deletion
        if (parseInt(id) === req.user.id) {
            return errorResponse(res, 400, 'You cannot delete your own account');
        }

        const pool = require('../config/db');
        await pool.query('DELETE FROM users WHERE user_id = ?', [id]);

        return successResponse(res, 200, 'User deleted successfully');
    } catch (err) {
        next(err);
    }
};

module.exports = { getUsers, createUser, updateUserRole, deleteUser };
