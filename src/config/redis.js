const { createClient } = require('redis');

const redisClient = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});

redisClient.on('error', (error) => {
    console.error('Erro no Redis:', error.message);
});

module.exports = redisClient;