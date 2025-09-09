import { PrismaClient } from '@prisma/client';
import { env } from './env.js';

// Singleton pour la connexion à la base de données
class DatabaseConnection {
    private static instance: PrismaClient;

    private constructor() {}

    public static getInstance(): PrismaClient {
        if (!DatabaseConnection.instance) {
        DatabaseConnection.instance = new PrismaClient({
            log: env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
        });
        }
        return DatabaseConnection.instance;
    }

    public static async disconnect(): Promise<void> {
        if (DatabaseConnection.instance) {
        await DatabaseConnection.instance.$disconnect();
        }
    }
}

export const prisma = DatabaseConnection.getInstance();
export { DatabaseConnection };