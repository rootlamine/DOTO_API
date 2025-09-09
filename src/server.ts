import { createApp } from './app.js';
import { env } from './config/env.js';
import { prisma } from './config/database.js';

/**
 * Démarrer le serveur
 */
async function startServer(): Promise<void> {
    try {
        // Tester la connexion à la base de données
        await prisma.$connect();
            console.log('Connexion à la base de données réussie');

            // Créer l'application Express
            const app = createApp();

            // Démarrer le serveur
            app.listen(env.PORT, () => {
            console.log('Serveur démarré !');
            console.log(`URL: http://localhost:${env.PORT}`);
            console.log(`API: http://localhost:${env.PORT}/api`);
            console.log(`Todos: http://localhost:${env.PORT}/api/todos`);
            console.log(`Environnement: ${env.NODE_ENV}`);
        });

    } catch (error) {
        console.error(' Erreur lors du démarrage:', error);
        process.exit(1);
    }
    }

    // Gestion propre de l'arrêt du serveur
    process.on('SIGINT', async () => {
    console.log('\nArrêt du serveur...');
    await prisma.$disconnect();
    console.log('Connexion base de données fermée');
    process.exit(0);
});

// Démarrer le serveur
startServer();