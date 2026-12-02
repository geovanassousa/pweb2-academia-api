const { z } = require('zod');

const workoutSchema = z.object({
    title: z.string().min(3, 'O título deve ter pelo menos 3 caracteres'),
    description: z.string().optional()
});

module.exports = workoutSchema;