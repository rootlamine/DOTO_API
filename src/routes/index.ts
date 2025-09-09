import { Router } from 'express';
import { todoRoutes } from './todoRoutes.js';

// Créer le router principal
const router = Router();

/**
 * Routes principales de l'API
 */

// Route de base pour tester l'API
router.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'API Todo fonctionnelle !',
        version: '1.0.0',
        endpoints: {
        todos: '/api/todos'
        }
    });
});

// Routes pour les todos
router.use('/todos', todoRoutes);

export { router as apiRoutes };