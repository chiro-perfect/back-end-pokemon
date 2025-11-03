import { Router, Request, Response } from 'express';
import { DresseurRepository } from '../repositories/DresseurRepository';
import { Dresseur } from '../models/dresseur';
import { checkApiKey } from '../db/auth';

const router = Router();
const dresseurRepository = new DresseurRepository();

// Endpoint: Créer un nouveau dresseur
router.post('/dresseurs', checkApiKey, async (req: Request, res: Response) => {
    const { nom } = req.body;

    if (!nom) {
        return res.status(400).json({ error: "Le nom du dresseur est requis." });
    }

    try {
        const nouveauDresseur = new Dresseur(nom);
        const dresseurSauvegarde = await dresseurRepository.save(nouveauDresseur);
        res.status(201).json(dresseurSauvegarde);
    } catch (error: any) {
        res.status(500).json({ error: 'Erreur lors de la création du dresseur: ' + error.message });
    }
});

// Endpoint: Lister tous les dresseurs
router.get('/dresseurs', checkApiKey, async (req: Request, res: Response) => {
    try {
        const dresseurs = await dresseurRepository.getAll();
        res.status(200).json(dresseurs);
    } catch (error: any) {
        res.status(500).json({ error: 'Erreur lors de la récupération des dresseurs: ' + error.message });
    }
});

// Endpoint: Récupérer un dresseur par son ID
router.get('/dresseurs/:id', checkApiKey, async (req: Request, res: Response) => {
    const dresseurId = parseInt(req.params.id);
    try {
        const dresseur = await dresseurRepository.getById(dresseurId);
        if (!dresseur) {
            return res.status(404).json({ error: 'Dresseur non trouvé.' });
        }
        res.status(200).json(dresseur);
    } catch (error: any) {
        res.status(500).json({ error: 'Erreur lors de la récupération du dresseur: ' + error.message });
    }
});

export default router;