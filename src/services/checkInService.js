const prisma = require('../config/database');

async function createCheckIn(userId) {
    return await prisma.checkIn.create({
        data: {
            userId
        }
    });
}

async function listMyCheckIns(userId) {
    return await prisma.checkIn.findMany({
        where: { userId },
        orderBy: {
            createdAt: 'desc'
        }
    });
}

async function listAllCheckIns() {
    return await prisma.checkIn.findMany({
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    });
}

module.exports = {
    createCheckIn,
    listMyCheckIns,
    listAllCheckIns
};