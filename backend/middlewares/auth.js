// middlewares/auth.js
// JWT Authentication middleware — protects private routes

const jwt = require('jsonwebtoken');
const { errorResponse } = require('../utils/responseHelper');

/**
 * Middleware to verify Bearer JWT token in Authorization header.
 * Attaches decoded user payload to req.user on success.
 */
const protect = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return errorResponse(res, 401, 'Access denied. No token provided.');
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // { id, email, role }
        next();
    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return errorResponse(res, 401, 'Token has expired. Please log in again.');
        }
        return errorResponse(res, 401, 'Invalid token.');
    }
};

/**
 * Role-based access control middleware (optional guard).
 * Usage: authorize('admin')
 */
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return errorResponse(res, 403, 'Forbidden. Insufficient permissions.');
        }
        next();
    };
};

module.exports = { protect, authorize };
