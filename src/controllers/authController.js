const loginSchema = require('../schemas/authSchema');
const authService = require('../services/authService');

async function login(req, res) {
    try {
        const validation = loginSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                message: 'Dados inválidos.',
                errors: validation.error.issues.map((issue) => ({
                    field: issue.path.join('.'),
                    message: issue.message
                }))
            });
        }

        const result = await authService.login(validation.data);

        return res.status(200).json({
            message: 'Login realizado com sucesso!',
            ...result
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.statusCode
                ? error.message
                : 'Erro interno ao realizar login.'
        });
    }
}

module.exports = { login };