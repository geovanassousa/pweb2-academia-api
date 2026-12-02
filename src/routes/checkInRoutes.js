const express = require('express');
const checkInController = require('../controllers/checkInController');
const authenticateToken = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/authorizeRoles');

const router = express.Router();

router.post('/', authenticateToken, checkInController.createCheckIn);

router.get('/me', authenticateToken, checkInController.listMyCheckIns);

router.get(
    '/',
    authenticateToken,
    authorizeRoles('ADMIN'),
    checkInController.listAllCheckIns
);

module.exports = router;