require('dotenv').config();

const app = require('./app');
const prisma = require('./config/database');
const redisClient = require('./config/redis');

const PORT = 3000;

async function startServer() {
    try {
        await prisma.$connect();
        console.log('Conexão com PostgreSQL estabelecida!');

        await redisClient.connect();
        console.log('Conexão com Redis estabelecida!');

        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });

    } catch (error) {
        console.error('Erro ao iniciar servidor:', error.message);
        process.exit(1);
    }
}

startServer();