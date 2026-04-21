// middlewares/validate.js
// express-validator result checker — returns 400 if any validation fails

const { validationResult } = require('express-validator');
const { errorResponse } = require('../utils/responseHelper');

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        // Return formatted errors array
        const formatted = errors.array().map((e) => ({
            field: e.path,
            message: e.msg,
        }));
        return errorResponse(res, 400, 'Validation failed', formatted);
    }
    next();
};

module.exports = validate;
