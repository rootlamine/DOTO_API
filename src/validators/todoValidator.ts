import { z } from 'zod';
import { Status } from '@prisma/client' 
// Validation simple pour créer une tâche
export const createTodoSchema = z.object({
    title: z
        .string()
        .min(1, 'Le titre est requis')
        .max(255, 'Le titre ne peut pas dépasser 255 caractères'),
    description: z
        .string()
        .optional(),
});

// Validation pour modifier une tâche
export const updateTodoSchema = z.object({
    title: z
        .string()
        .min(1, 'Le titre ne peut pas être vide')
        .max(255, 'Le titre ne peut pas dépasser 255 caractères')
        .optional(),
    description: z
        .string()
        .optional(),
    status: z.nativeEnum(Status).optional(),
});

// Type inféré du schéma
export type CreateTodoInput = z.infer<typeof createTodoSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;