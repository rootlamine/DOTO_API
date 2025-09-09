import { prisma } from '../config/database.js';
import { Todo } from '@prisma/client';
import { CreateTodoInput } from '../validators/todoValidator.js';
import { UpdateTodoInput } from '../validators/todoValidator.js';

/**
 * Repository pour gérer les opérations de base de données des todos
 */
export class TodoRepository {
    /**
     * Créer une nouvelle tâche
     */
    async create(data: CreateTodoInput): Promise<Todo> {
            return await prisma.todo.create({
            data,
        });
    }

    /**
     * Récupérer toutes les tâches
     */
    async findAll(): Promise<Todo[]> {
        return await prisma.todo.findMany({
            orderBy: {
                createdAt: 'desc',
            },
        });
    }

    /**
     * Récupérer une tâche par son ID
     */
    async findById(id: number): Promise<Todo | null> {
        return await prisma.todo.findUnique({
            where: {
                id,
            },
        });
    }
    /**
   * Supprimer une tâche par son ID
   */
    async deleteById(id: number): Promise<Todo> {
        return await prisma.todo.delete({
        where: {
            id,
        },
        });
    }
    /**
   * Modifier une tâche par son ID
   */
    async updateById(id: number, data: UpdateTodoInput): Promise<Todo> {
        return await prisma.todo.update({
        where: {
            id,
        },
        data,
        });
    }
}