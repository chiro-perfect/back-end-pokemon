import express, { Application } from 'express';
import * as dotenv from 'dotenv';
import { initializeDb } from './db/db';
import CombatController from './controllers/CombatController';
import DresseurController from './controllers/DresseurController';
import { checkApiKey } from './db/auth';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// On applique le middleware de vérification de la clé API à toutes les routes sous /api
// Cette ligne doit être AVANT la déclaration des contrôleurs.
app.use('/api', checkApiKey);

app.use('/api', [CombatController, DresseurController]);

async function startServer(): Promise<void> {
    try {
        await initializeDb();
        console.log('Base de données initialisée.');
        app.listen(PORT, () => {
            console.log(`Serveur démarré sur le port ${PORT}`);
            console.log(`URL de l'API: http://localhost:${PORT}/api`);
        });
    } catch (error) {
        console.error('Échec de l\'initialisation de la DB:', error);
        process.exitCode = 1;
    }
}

void startServer();