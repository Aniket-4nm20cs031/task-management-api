import prisma from '../config/prisma.js';
import AppError from '../utils/AppError.js';


// 1. CREATE TASK
export const createTask = async (userId, taskData) => {
    const { title, description, status } = taskData;

    const task = await prisma.task.create({
        data: {
            title,
            description: description ?? null,
            status: status || 'TODO',
            userId
        }
    });

    return task;
};


// 2. GET ALL TASKS
export const getAllTasks = async (userId, query) => {
    const {
        page = '1',
        limit = '10',
        status,
        search,
        sortBy = 'createdAt',
        order = 'desc'
    } = query;

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

        const allowedStatuses = ['TODO', 'IN_PROGRESS', 'COMPLETED'];
    const allowedSortFields = ['createdAt', 'title', 'status'];

    if (
        !Number.isInteger(pageNumber) ||
        !Number.isInteger(limitNumber) ||
        pageNumber < 1 ||
        limitNumber < 1 ||
        limitNumber > 100
    ) {
        throw new AppError(
            'Page must be positive and limit must be between 1 and 100',
            400
        );
    }

    if (status !== undefined && !allowedStatuses.includes(status)) {
        throw new AppError('Invalid task status', 400);
    }

    if (!allowedSortFields.includes(sortBy)) {
        throw new AppError('Invalid sort field', 400);
    }

    if (!['asc', 'desc'].includes(order)) {
        throw new AppError('Order must be asc or desc', 400);
    }

    if (search !== undefined && typeof search !== 'string') {
        throw new AppError('Search must be a string', 400);
    }

    const skip = (pageNumber - 1) * limitNumber;

    const where = {
        userId
    };

    if (status) {
        where.status = status;
    }

    if (search && search.trim()) {
        where.OR = [
            {
                title: {
                    contains: search.trim(),
                    mode: 'insensitive'
                }
            },
            {
                description: {
                    contains: search.trim(),
                    mode: 'insensitive'
                }
            }
        ];
    }

    const [tasks, totalTasks] = await Promise.all([
        prisma.task.findMany({
            where,
            skip,
            take: limitNumber,
            orderBy: {
                [sortBy]: order
            }
        }),

        prisma.task.count({
            where
        })
    ]);

    const totalPages = Math.ceil(totalTasks / limitNumber);

    return {
        pagination: {
            currentPage: pageNumber,
            pageSize: limitNumber,
            totalTasks,
            totalPages,
            hasNextPage: pageNumber < totalPages,
            hasPreviousPage: pageNumber > 1 && totalPages > 0
        },
        filters: {
            status: status || null,
            search: search?.trim() || null,
            sortBy,
            order
        },
        data: tasks
    };
};


// 3. GET TASK BY ID
export const getTaskById = async (taskId, userId) => {
    const task = await prisma.task.findFirst({
        where: {
            id: taskId,
            userId
        }
    });

    if (!task) {
        throw new AppError('Task not found', 404);
    }

    return task;
};


// 4. UPDATE TASK
export const updateTask = async (taskId, userId, updateData) => {
    const result = await prisma.task.updateMany({
        where: {
            id: taskId,
            userId
        },
        data: updateData
    });

    if (result.count === 0) {
        throw new AppError('Task not found', 404);
    }

    const updatedTask = await prisma.task.findFirst({
        where: {
            id: taskId,
            userId
        }
    });

    return updatedTask;
};


// 5. DELETE TASK
export const deleteTask = async (taskId, userId) => {
    const result = await prisma.task.deleteMany({
        where: {
            id: taskId,
            userId
        }
    });

    if (result.count === 0) {
        throw new AppError('Task not found', 404);
    }

    return true;
};