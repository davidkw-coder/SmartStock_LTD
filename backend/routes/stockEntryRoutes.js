// routes/stockEntryRoutes.js

const express = require('express');
const router = express.Router();
const { addStockEntry, getAllStockEntries, stockEntryValidation } = require('../controllers/stockEntryController');
const { protect } = require('../middlewares/auth');
const validate = require('../middlewares/validate');

router.use(protect);

router.post('/', stockEntryValidation, validate, addStockEntry);
router.get('/', getAllStockEntries);

module.exports = router;
