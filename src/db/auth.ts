import { Request, Response, NextFunction } from 'express';

export const checkApiKey = (req: Request, res: Response, next: NextFunction) => {

    const apiKey = req.headers['x-api-key'];

    if (!apiKey || apiKey !== process.env.API_KEY) {

        return res.status(401).json({ error: 'Accès non autorisé. Clé d\'API manquante ou invalide.' });
    }

    next();
};