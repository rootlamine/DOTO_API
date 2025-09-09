import { Router } from 'express';
import { TodoController } from '../controllers/todoController.js';
import { validateBody } from '../middlewares/validation.js';
import { createTodoSchema } from '../validators/todoValidator.js';
import { updateTodoSchema } from '../validators/todoValidator.js';

// Créer le router
const router = Router();

// Créer une instance du controller
const todoController = new TodoController();

/**
 * Routes pour les todos
 */

// POST /todos - Créer une nouvelle tâche
router.post('/', validateBody(createTodoSchema), (req, res) => todoController.createTodo(req, res));

// GET /todos - Récupérer toutes les tâches
router.get('/', (req, res) => todoController.getAllTodos(req, res));

// GET /todos/:id - Récupérer une tâche par ID
router.get('/:id', (req, res) => todoController.getTodoById(req, res));

// PUT /todos/:id - Modifier une tâche par ID
router.put('/:id', validateBody(updateTodoSchema), (req, res) => todoController.updateTodo(req, res)
);

// DELETE /todos/:id - Supprimer une tâche par ID
router.delete('/:id', (req, res) => todoController.deleteTodo(req, res));

export { router as todoRoutes };