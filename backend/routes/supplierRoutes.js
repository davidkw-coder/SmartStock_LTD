// routes/supplierRoutes.js

const express = require('express');
const router = express.Router();
const {
    createSupplier, getAllSuppliers, getSupplier, updateSupplier, deleteSupplier, supplierValidation,
} = require('../controllers/supplierController');
const { protect } = require('../middlewares/auth');
const validate = require('../middlewares/validate');

// All supplier routes require authentication
router.use(protect);

router.post('/', supplierValidation, validate, createSupplier);
router.get('/', getAllSuppliers);
router.get('/:id', getSupplier);
router.put('/:id', supplierValidation, validate, updateSupplier);
router.delete('/:id', deleteSupplier);

module.exports = router;
