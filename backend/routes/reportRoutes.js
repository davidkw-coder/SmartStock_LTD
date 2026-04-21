// routes/reportRoutes.js

const express = require('express');
const router = express.Router();
const { getLowStock, getSalesReport, getStockHistory } = require('../controllers/reportController');
const { protect } = require('../middlewares/auth');

router.use(protect);

router.get('/low-stock', getLowStock);
router.get('/sales', getSalesReport);
router.get('/stock-history/:product_id', getStockHistory);

module.exports = router;
