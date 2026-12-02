const prisma = require('../config/database');
const bcrypt = require('bcryptjs');

async function createUser(data) {
    const existingUser = await prisma.user.findUnique({
        where: {
            email: data.email
        }
    });

    if (existingUser) {
        const error = new Error('Este e-mail já está cadastrado.');
        error.statusCode = 409;
        throw error;
    }

    const passwordHash = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            passwordHash,
            role: 'MEMBER'
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true
        }
    });

    return user;
}

// Listagem de usuários
async function listUsers() {
    return await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true
        }
    });
}

module.exports = { createUser, listUsers };