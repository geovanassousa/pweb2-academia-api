const userSchema = require('../schemas/userSchema');
const userService = require('../services/userService');

async function createUser(req, res) {
    try {
        // Validar os dados recebidos
        const validation = userSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                message: 'Dados inválidos.',
                errors: validation.error.issues.map((issue) => ({
                    field: issue.path.join('.'),
                    message: issue.message
                }))
            });
        }

        // Criar o usuário
        const user = await userService.createUser(validation.data);

        return res.status(201).json({
            message: 'Usuário cadastrado com sucesso!',
            user
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.statusCode
                ? error.message
                : 'Erro interno ao cadastrar usuário.'
        });
    }
}

// Listar usuários
async function listUsers(req, res) {
    try {
        const users = await userService.listUsers();

        return res.status(200).json(users);

    } catch (error) {
        return res.status(500).json({
            message: 'Erro interno ao consultar usuários.'
        });
    }
}

module.exports = { createUser, listUsers };