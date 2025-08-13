const express = require('express');
const { getAllUsers, banUser, unbanUser } = require('../controllers/userController');
const { protect, adminOnly } = require('../middlewares/auth');

const router = express.Router();

router.get('/', protect, adminOnly, getAllUsers);
router.put('/:id/ban', protect, adminOnly, banUser);
router.put('/:id/unban', protect, adminOnly, unbanUser);

module.exports = router;