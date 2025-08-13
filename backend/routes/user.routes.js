const express = require('express');
const { getUsers, banUser, unbanUser } = require('../controllers/user.controller');
const { protect, admin } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', protect, admin, getUsers);
router.put('/ban/:id', protect, admin, banUser);
router.put('/unban/:id', protect, admin, unbanUser);

module.exports = router;