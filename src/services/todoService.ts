import { Todo } from '@prisma/client';
import { TodoRepository } from '../repositories/todoRepository.js';
import { CreateTodoInput } from '../validators/todoValidator.js';
import { UpdateTodoInput } from '../validators/todoValidator.js';
/**
 * Service pour la logique métier des todos
 */
export class TodoService {
    private todoRepository: TodoRepository;

    constructor() {
        this.todoRepository = new TodoRepository();
    }

    /**
     * Créer une nouvelle tâche
     */
    async createTodo(data: CreateTodoInput): Promise<Todo> {
        // Logique métier : valider que le titre n'est pas vide après trim
        const trimmedTitle = data.title.trim();
        if (!trimmedTitle) {
            throw new Error('Le titre ne peut pas être vide');
        }

        return await this.todoRepository.create({
            ...data,
            title: trimmedTitle,
        });
    }

    /**
     * Récupérer toutes les tâches
     */
    async getAllTodos(): Promise<Todo[]> {
        return await this.todoRepository.findAll();
    }

    /**
     * Récupérer une tâche par ID
     */
    async getTodoById(id: number): Promise<Todo> {
        const todo = await this.todoRepository.findById(id);
        
        if (!todo) {
            throw new Error('Tâche non trouvée');
        }

        return todo;
    }

    /**
   * Supprimer une tâche par ID
   */
    async deleteTodo(id: number): Promise<Todo> {
        // Vérifier que la tâche existe avant de la supprimer
        const existingTodo = await this.todoRepository.findById(id);
        
        if (!existingTodo) {
            throw new Error('Tâche non trouvée');
        }

        return await this.todoRepository.deleteById(id);
    }

    /**
   * Modifier une tâche par ID
   */
    async updateTodo(id: number, data: UpdateTodoInput): Promise<Todo> {
        // Vérifier que la tâche existe avant de la modifier
        const existingTodo = await this.todoRepository.findById(id);
        
        if (!existingTodo) {
            throw new Error('Tâche non trouvée');
        }

        // Logique métier : si le titre est fourni, le nettoyer
        if (data.title) {
        const trimmedTitle = data.title.trim();
            if (!trimmedTitle) {
                throw new Error('Le titre ne peut pas être vide');
            }
            data.title = trimmedTitle;
        }

        return await this.todoRepository.updateById(id, data);
    }
}