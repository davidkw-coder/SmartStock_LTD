// routes/productRoutes.js

const express = require('express');
const router = express.Router();
const {
    createProduct, getAllProducts, getProduct, updateProduct, deleteProduct, productValidation,
} = require('../controllers/productController');
const { protect } = require('../middlewares/auth');
const validate = require('../middlewares/validate');

// All product routes require authentication
router.use(protect);

router.post('/', productValidation, validate, createProduct);
router.get('/', getAllProducts);
router.get('/:id', getProduct);
router.put('/:id', productValidation, validate, updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;
