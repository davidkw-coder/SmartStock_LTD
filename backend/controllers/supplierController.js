// controllers/supplierController.js
// CRUD operations for Suppliers

const { body } = require('express-validator');
const SupplierModel = require('../models/supplierModel');
const { successResponse, errorResponse } = require('../utils/responseHelper');

// ── Validation rules ─────────────────────────────────────────────────────
const supplierValidation = [
    body('name').trim().notEmpty().withMessage('Supplier name is required'),
    body('email').optional().isEmail().withMessage('Valid email is required'),
    body('phone').optional().isMobilePhone().withMessage('Valid phone number required'),
];

// ── Controllers ──────────────────────────────────────────────────────────

/** POST /api/suppliers */
const createSupplier = async (req, res, next) => {
    try {
        const id = await SupplierModel.create(req.body);
        const supplier = await SupplierModel.findById(id);
        return successResponse(res, 201, 'Supplier created successfully', supplier);
    } catch (err) {
        next(err);
    }
};

/** GET /api/suppliers */
const getAllSuppliers = async (req, res, next) => {
    try {
        const suppliers = await SupplierModel.findAll();
        return successResponse(res, 200, 'Suppliers retrieved', suppliers);
    } catch (err) {
        next(err);
    }
};

/** GET /api/suppliers/:id */
const getSupplier = async (req, res, next) => {
    try {
        const supplier = await SupplierModel.findById(req.params.id);
        if (!supplier) return errorResponse(res, 404, 'Supplier not found');
        return successResponse(res, 200, 'Supplier retrieved', supplier);
    } catch (err) {
        next(err);
    }
};

/** PUT /api/suppliers/:id */
const updateSupplier = async (req, res, next) => {
    try {
        const affected = await SupplierModel.update(req.params.id, req.body);
        if (!affected) return errorResponse(res, 404, 'Supplier not found');
        const supplier = await SupplierModel.findById(req.params.id);
        return successResponse(res, 200, 'Supplier updated successfully', supplier);
    } catch (err) {
        next(err);
    }
};

/** DELETE /api/suppliers/:id */
const deleteSupplier = async (req, res, next) => {
    try {
        const affected = await SupplierModel.delete(req.params.id);
        if (!affected) return errorResponse(res, 404, 'Supplier not found');
        return successResponse(res, 200, 'Supplier deleted successfully');
    } catch (err) {
        next(err);
    }
};

module.exports = {
    createSupplier,
    getAllSuppliers,
    getSupplier,
    updateSupplier,
    deleteSupplier,
    supplierValidation,
};
