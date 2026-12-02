const workoutSchema = require('../schemas/workoutSchema');
const workoutService = require('../services/workoutService');

async function createWorkout(req, res) {
    try {
        const validation = workoutSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                message: 'Dados inválidos.',
                errors: validation.error.issues.map((issue) => ({
                    field: issue.path.join('.'),
                    message: issue.message
                }))
            });
        }

        const workout = await workoutService.createWorkout(
            validation.data,
            req.user.userId
        );

        return res.status(201).json({
            message: 'Treino cadastrado com sucesso!',
            workout
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Erro interno ao cadastrar treino.'
        });
    }
}

async function listWorkouts(req, res) {
    try {
        const workouts = await workoutService.listWorkouts();

        return res.status(200).json(workouts);

    } catch (error) {
        return res.status(500).json({
            message: 'Erro interno ao consultar treinos.'
        });
    }
}

module.exports = { createWorkout, listWorkouts };