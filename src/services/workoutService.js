const prisma = require('../config/database');
const redisClient = require('../config/redis');

async function createWorkout(data, trainerId) {
    const workout = await prisma.workout.create({
        data: {
            title: data.title,
            description: data.description,
            trainerId
        }
    });

    // Invalida o cache após novo cadastro
    await redisClient.del('workouts');

    return workout;
}

async function listWorkouts() {
    // Verifica se existe dado no cache
    const cachedWorkouts = await redisClient.get('workouts');

    if (cachedWorkouts) {
        console.log('Consulta de treinos: CACHE');
        return JSON.parse(cachedWorkouts);
    }

    // Busca no banco caso não exista cache
    const workouts = await prisma.workout.findMany({
        include: {
            trainer: {
                select: {
                    id: true,
                    name: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    });

    // Armazena no Redis por 60 segundos
    await redisClient.set('workouts', JSON.stringify(workouts), {
        EX: 60
    });

    console.log('Consulta de treinos: BANCO DE DADOS');

    return workouts;
}

module.exports = { createWorkout, listWorkouts };