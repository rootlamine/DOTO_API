import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { apiRoutes } from './routes/index.js';

/**
 * Création de l'application Express
 */
export function createApp(): express.Application {
    const app = express();

    // Middlewares de sécurité et utilitaires
    app.use(helmet()); // Sécurité HTTP
    app.use(cors());   // CORS pour les requêtes cross-origin
    app.use(morgan('combined')); // Logs des requêtes
    app.use(express.json()); // Parser JSON
    app.use(express.urlencoded({ extended: true })); // Parser URL-encoded

    // Routes principales
    app.use('/api', apiRoutes);

    // Route 404 pour les endpoints non trouvés
    app.use((req, res) => {
        res.status(404).json({
        success: false,
        message: 'Endpoint non trouvé',
        path: req.originalUrl
        });
    });

    return app;
}