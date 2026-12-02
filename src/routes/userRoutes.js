const express = require('express');
const userController = require('../controllers/userController');
const authenticateToken = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/authorizeRoles');

const router = express.Router();

// Cadastro público
router.post('/', userController.createUser);

// Consulta protegida: somente ADMIN
router.get(
    '/',
    authenticateToken,
    authorizeRoles('ADMIN'),
    userController.listUsers
);

module.exports = router;