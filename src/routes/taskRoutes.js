import express from 'express';

import {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
} from '../controllers/taskController.js';

import { authenticateToken } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';

import {
    createTaskSchema,
    updateTaskSchema
} from '../validations/taskValidation.js';

const router = express.Router();

// All task endpoints require authentication
router.use(authenticateToken);

router.get('/', getAllTasks);
router.get('/:id', getTaskById);

router.post(
    '/',
    validateRequest(createTaskSchema),
    createTask
);

router.put(
    '/:id',
    validateRequest(updateTaskSchema),
    updateTask
);

router.delete('/:id', deleteTask);

export default router;