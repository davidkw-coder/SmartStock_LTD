// controllers/authController.js
// Handles user registration, login, and profile retrieval

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body } = require('express-validator');
const UserModel = require('../models/userModel');
const { successResponse, errorResponse } = require('../utils/responseHelper');

// ── Validation rules ────────────────────────────────────────────────────
const registerValidation = [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters'),
    body('role')
        .optional()
        .isIn(['admin', 'staff'])
        .withMessage('Role must be admin or staff'),
];

const loginValidation = [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
];

// ── Generate JWT ─────────────────────────────────────────────────────────
const generateToken = (user) => {
    return jwt.sign(
        { id: user.user_id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
};

// ── Controllers ──────────────────────────────────────────────────────────

/**
 * POST /api/auth/register
 * Register a new user
 */
const register = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;

        // Check if email already exists
        const existing = await UserModel.findByEmail(email);
        if (existing) {
            return errorResponse(res, 409, 'Email already registered.');
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create user
        const userId = await UserModel.create({ name, email, password: hashedPassword, role });
        const user = await UserModel.findById(userId);
        const token = generateToken(user);

        return successResponse(res, 201, 'Registration successful', { user, token });
    } catch (err) {
        next(err);
    }
};

/**
 * POST /api/auth/login
 * Authenticate user and return JWT
 */
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await UserModel.findByEmail(email);
        if (!user) {
            return errorResponse(res, 401, 'Invalid email or password.');
        }

        // Verify password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return errorResponse(res, 401, 'Invalid email or password.');
        }

        const token = generateToken(user);
        const { password: _pwd, ...safeUser } = user; // Exclude password from response

        return successResponse(res, 200, 'Login successful', { user: safeUser, token });
    } catch (err) {
        next(err);
    }
};

/**
 * GET /api/auth/me
 * Get current authenticated user's profile
 */
const getMe = async (req, res, next) => {
    try {
        const user = await UserModel.findById(req.user.id);
        if (!user) return errorResponse(res, 404, 'User not found.');
        return successResponse(res, 200, 'Profile retrieved', user);
    } catch (err) {
        next(err);
    }
};

module.exports = { register, login, getMe, registerValidation, loginValidation };
