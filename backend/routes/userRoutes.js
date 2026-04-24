// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { getUsers, createUser, updateUserRole, deleteUser } = require('../controllers/userController');
const { protect, authorize } = require('../middlewares/auth');

router.use(protect);
router.use(authorize('admin')); // Restrict all these routes to admins

router.get('/', getUsers);
router.post('/', createUser);
router.put('/:id', updateUserRole);
router.delete('/:id', deleteUser);

module.exports = router;
