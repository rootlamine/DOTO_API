import { Todo, Status } from '@prisma/client';

// Types de base exportés depuis Prisma
export { Todo, Status };

// Types pour les DTOs (Data Transfer Objects)
export interface CreateTodoDto {
    title: string;
    description?: string;
}

export interface UpdateTodoDto {
    title?: string;
    description?: string;
    status?: Status;
}

export interface TodoResponse {
    id: number;
    title: string;
    description: string | null;
    status: Status;
    createdAt: Date;
    updatedAt: Date;
}

// Types pour les requêtes
export interface GetTodosQuery {
    status?: Status;
    limit?: number;
    offset?: number;
}

// Types pour les réponses API
export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    error?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
    pagination: {
        total: number;
        limit: number;
        offset: number;
        totalPages: number;
        currentPage: number;
    };
}