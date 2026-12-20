import * as taskService from '../services/taskService.js';
import AppError from '../utils/AppError.js';
import catchAsync from '../utils/catchAsync.js';


// 1. CREATE TASK
export const createTask = catchAsync(async (req, res) => {
    const task = await taskService.createTask(
        req.user.userId,
        req.body
    );

    res.status(201).json({
        success: true,
        message: 'Task created successfully',
        data: task
    });
});


// 2. GET ALL TASKS
export const getAllTasks = catchAsync(async (req, res) => {
    const result = await taskService.getAllTasks(
        req.user.userId,
        req.query
    );

    res.status(200).json({
        success: true,
        ...result
    });
});


// 3. GET TASK BY ID
export const getTaskById = catchAsync(async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        throw new AppError('Invalid task ID', 400);
    }

    const task = await taskService.getTaskById(
        id,
        req.user.userId
    );

    res.status(200).json({
        success: true,
        data: task
    });
});


// 4. UPDATE TASK
export const updateTask = catchAsync(async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        throw new AppError('Invalid task ID', 400);
    }

    const updateData = {};

    const { title, description, status } = req.body;

    if (title !== undefined) {
        updateData.title = title;
    }

    if (description !== undefined) {
        updateData.description = description;
    }

    if (status !== undefined) {
        updateData.status = status;
    }

    const updatedTask = await taskService.updateTask(
        id,
        req.user.userId,
        updateData
    );

    res.status(200).json({
        success: true,
        message: 'Task updated successfully',
        data: updatedTask
    });
});


// 5. DELETE TASK
export const deleteTask = catchAsync(async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        throw new AppError('Invalid task ID', 400);
    }

    await taskService.deleteTask(
        id,
        req.user.userId
    );

    res.status(200).json({
        success: true,
        message: 'Task deleted successfully'
    });
});