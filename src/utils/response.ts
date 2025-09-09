import { Response } from 'express';

// Interface simple pour nos réponses API
interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    error?: string;
}

// Classe utilitaire simple pour les réponses
export class ResponseUtil {
    /**
     * Réponse de succès
     */
    static success<T>(res: Response, message: string, data?: T): Response {
            return res.status(200).json({
            success: true,
            message,
            data,
        });
    }

    /**
     * Réponse d'erreur
     */
    static error(res: Response, message: string, statusCode: number = 400): Response {
            return res.status(statusCode).json({
            success: false,
            message,
        });
    }

    /**
     * Réponse pour une ressource créée
     */
    static created<T>(res: Response, message: string, data: T): Response {
            return res.status(201).json({
            success: true,
            message,
            data,
        });
    }
}