// middlewares/errorHandler.js
// Global error handler — catches all unhandled errors passed via next(err)

const { errorResponse } = require('../utils/responseHelper');

const errorHandler = (err, req, res, next) => {
    console.error('❌ Unhandled Error:', err.stack || err.message);

    // MySQL duplicate entry error
    if (err.code === 'ER_DUP_ENTRY') {
        return errorResponse(res, 409, 'Duplicate entry — this record already exists.');
    }

    // MySQL foreign key constraint failure
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
        return errorResponse(res, 400, 'Referenced record does not exist (foreign key violation).');
    }

    // Default server error
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';
    return errorResponse(res, statusCode, message);
};

module.exports = errorHandler;
