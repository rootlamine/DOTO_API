import { config } from 'dotenv';
import { z } from 'zod';

// Charger les variables d'environnement
config();

// Schema de validation pour les variables d'environnement
const envSchema = z.object({
    PORT: z.string().transform((val) => parseInt(val, 10)).default(3101),
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    DATABASE_URL: z.string().min(1, 'DATABASE_URL est requis'),
});

// Valider et exporter les variables d'environnement
export const env = envSchema.parse(process.env);

// Types pour TypeScript
export type Env = z.infer<typeof envSchema>;