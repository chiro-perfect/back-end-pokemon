"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkApiKey = void 0;
const checkApiKey = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    if (!apiKey || apiKey !== process.env.API_KEY) {
        return res.status(401).json({ error: 'Accès non autorisé. Clé d\'API manquante ou invalide.' });
    }
    next();
};
exports.checkApiKey = checkApiKey;
//# sourceMappingURL=auth.js.map