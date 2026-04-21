// routes/saleRoutes.js

const express = require('express');
const router = express.Router();
const { createSale, getAllSales, saleValidation } = require('../controllers/saleController');
const { protect } = require('../middlewares/auth');
const validate = require('../middlewares/validate');

router.use(protect);

router.post('/', saleValidation, validate, createSale);
router.get('/', getAllSales);

module.exports = router;
