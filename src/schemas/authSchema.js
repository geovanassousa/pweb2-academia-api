
const { z } = require('zod');

const loginSchema = z.object({
    email: z.string().email('Informe um e-mail válido'),

    password: z.string()
        .min(1, 'A senha é obrigatória')
});

module.exports = loginSchema;
