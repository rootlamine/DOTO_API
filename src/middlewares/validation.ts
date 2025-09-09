import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { ResponseUtil } from '../utils/response.js';

/**
 * Middleware simple pour valider le body de la requête
 */
export const validateBody = (schema: ZodSchema) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        try {
        // Valider les données du body avec le schéma Zod
        const validatedData = schema.parse(req.body);
        
        // Remplacer le body par les données validées
        req.body = validatedData;
        
        // Continuer vers le prochain middleware
        next();
        } catch (error) {
        if (error instanceof ZodError) {
            // Formater l'erreur Zod en message simple
            const errorMessage = error.issues
            .map(err => `${err.path.join('.')}: ${err.message}`)
            .join(', ');
            
            ResponseUtil.error(res, `Données invalides: ${errorMessage}`, 422);
        } else {
            ResponseUtil.error(res, 'Erreur de validation', 500);
        }
        }
    };
};