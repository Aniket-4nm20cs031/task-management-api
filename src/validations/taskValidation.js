import { z } from 'zod';

const taskStatusSchema = z.enum([
    'TODO',
    'IN_PROGRESS',
    'COMPLETED'
]);

export const createTaskSchema = z.object({
    title: z.string()
        .trim()
        .min(1, 'Task title is required')
        .max(200, 'Title cannot exceed 200 characters'),

    description: z.string()
        .trim()
        .max(2000, 'Description cannot exceed 2000 characters')
        .nullable()
        .optional(),

    status: taskStatusSchema.optional()
});

export const updateTaskSchema = z.object({
    title: z.string()
        .trim()
        .min(1, 'Task title cannot be empty')
        .max(200, 'Title cannot exceed 200 characters')
        .optional(),

    description: z.string()
        .trim()
        .max(2000, 'Description cannot exceed 2000 characters')
        .nullable()
        .optional(),

    status: taskStatusSchema.optional()
}).refine(
    (data) => Object.keys(data).length > 0,
    {
        message: 'Provide at least one field to update'
    }
);