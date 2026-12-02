const express = require('express');
const workoutController = require('../controllers/workoutController');
const authenticateToken = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/authorizeRoles');

const router = express.Router();

// Consulta de treinos para usuários autenticados
router.get('/', authenticateToken, workoutController.listWorkouts);

// Cadastro de treino para TRAINER ou ADMIN
router.post(
    '/',
    authenticateToken,
    authorizeRoles('TRAINER', 'ADMIN'),
    workoutController.createWorkout
);

module.exports = router;