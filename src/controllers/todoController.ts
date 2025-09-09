import { Request, Response } from 'express';
import { TodoService } from '../services/todoService.js';
import { ResponseUtil } from '../utils/response.js';

/**
 * Controller pour gérer les requêtes HTTP des todos
 */
export class TodoController {
    private todoService: TodoService;

    constructor() {
        this.todoService = new TodoService();
    }

    /**
     * Créer une nouvelle tâche
     * POST /todos
     */
    async createTodo(req: Request, res: Response): Promise<void> {
        try {
            const todo = await this.todoService.createTodo(req.body);
            ResponseUtil.created(res, 'Tâche créée avec succès', todo);
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Erreur inconnue';
            ResponseUtil.error(res, message, 400);
        }
    }

    /**
     * Récupérer toutes les tâches
     * GET /todos
     */
    async getAllTodos(req: Request, res: Response): Promise<void> {
        try {
            const todos = await this.todoService.getAllTodos();
            ResponseUtil.success(res, 'Tâches récupérées avec succès', todos);
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Erreur inconnue';
            ResponseUtil.error(res, message, 500);
        }
    }

    /**
     * Récupérer une tâche par ID
     * GET /todos/:id
     */
    async getTodoById(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id);
            const todo = await this.todoService.getTodoById(id);
            ResponseUtil.success(res, 'Tâche trouvée', todo);
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Erreur inconnue';
            ResponseUtil.error(res, message, 404);
        }
    }

    /**
   * Supprimer une tâche par ID
   * DELETE /todos/:id
   */
    async deleteTodo(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id);
            const deletedTodo = await this.todoService.deleteTodo(id);
            ResponseUtil.success(res, 'Tâche supprimée avec succès', deletedTodo);
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Erreur inconnue';
            ResponseUtil.error(res, message, 404);
        }
    }

    /**
   * Modifier une tâche par ID
   * PUT /todos/:id
   */
    async updateTodo(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id);
            const updatedTodo = await this.todoService.updateTodo(id, req.body);
            ResponseUtil.success(res, 'Tâche modifiée avec succès', updatedTodo);
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Erreur inconnue';
            ResponseUtil.error(res, message, 404);
        }
    }
}