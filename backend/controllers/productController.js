// controllers/productController.js
// CRUD operations for Products + low-stock indicator

const { body } = require('express-validator');
const ProductModel = require('../models/productModel');
const { successResponse, errorResponse } = require('../utils/responseHelper');

// ── Validation rules ─────────────────────────────────────────────────────
const productValidation = [
    body('name').trim().notEmpty().withMessage('Product name is required'),
    body('unit_price')
        .isFloat({ gt: 0 })
        .withMessage('unit_price must be a positive number'),
    body('reorder_level')
        .optional()
        .isInt({ min: 0 })
        .withMessage('reorder_level must be a non-negative integer'),
];

// ── Controllers ──────────────────────────────────────────────────────────

/** POST /api/products */
const createProduct = async (req, res, next) => {
    try {
        const id = await ProductModel.create(req.body);
        const product = await ProductModel.findById(id);
        return successResponse(res, 201, 'Product created successfully', product);
    } catch (err) {
        next(err);
    }
};

/** GET /api/products */
const getAllProducts = async (req, res, next) => {
    try {
        const products = await ProductModel.findAll();
        return successResponse(res, 200, 'Products retrieved', products);
    } catch (err) {
        next(err);
    }
};

/** GET /api/products/:id */
const getProduct = async (req, res, next) => {
    try {
        const product = await ProductModel.findById(req.params.id);
        if (!product) return errorResponse(res, 404, 'Product not found');
        return successResponse(res, 200, 'Product retrieved', product);
    } catch (err) {
        next(err);
    }
};

/** PUT /api/products/:id */
const updateProduct = async (req, res, next) => {
    try {
        const affected = await ProductModel.update(req.params.id, req.body);
        if (!affected) return errorResponse(res, 404, 'Product not found');
        const product = await ProductModel.findById(req.params.id);
        return successResponse(res, 200, 'Product updated successfully', product);
    } catch (err) {
        next(err);
    }
};

/** DELETE /api/products/:id */
const deleteProduct = async (req, res, next) => {
    try {
        const affected = await ProductModel.delete(req.params.id);
        if (!affected) return errorResponse(res, 404, 'Product not found');
        return successResponse(res, 200, 'Product deleted successfully');
    } catch (err) {
        next(err);
    }
};

module.exports = {
    createProduct,
    getAllProducts,
    getProduct,
    updateProduct,
    deleteProduct,
    productValidation,
};
