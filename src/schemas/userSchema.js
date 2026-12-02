const { z } = require('zod');

const userSchema = z.object({
    name: z.string()
        .trim()
        .min(3, 'O nome deve ter pelo menos 3 caracteres'),

    email: z.string()
        .trim()
        .toLowerCase()
        .email('Informe um e-mail válido'),

    password: z.string()
        .min(8, 'A senha deve ter pelo menos 8 caracteres'),

    role: z.enum(['MEMBER', 'TRAINER', 'ADMIN'])
        .optional()
});

module.exports = userSchema;
