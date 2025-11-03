"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const DresseurRepository_1 = require("../repositories/DresseurRepository");
const dresseur_1 = require("../models/dresseur");
const auth_1 = require("../db/auth");
const router = (0, express_1.Router)();
const dresseurRepository = new DresseurRepository_1.DresseurRepository();
// Endpoint: Créer un nouveau dresseur
router.post('/dresseurs', auth_1.checkApiKey, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { nom } = req.body;
    if (!nom) {
        return res.status(400).json({ error: "Le nom du dresseur est requis." });
    }
    try {
        const nouveauDresseur = new dresseur_1.Dresseur(nom);
        const dresseurSauvegarde = yield dresseurRepository.save(nouveauDresseur);
        res.status(201).json(dresseurSauvegarde);
    }
    catch (error) {
        res.status(500).json({ error: 'Erreur lors de la création du dresseur: ' + error.message });
    }
}));
// Endpoint: Lister tous les dresseurs
router.get('/dresseurs', auth_1.checkApiKey, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const dresseurs = yield dresseurRepository.getAll();
        res.status(200).json(dresseurs);
    }
    catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération des dresseurs: ' + error.message });
    }
}));
// Endpoint: Récupérer un dresseur par son ID
router.get('/dresseurs/:id', auth_1.checkApiKey, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const dresseurId = parseInt(req.params.id);
    try {
        const dresseur = yield dresseurRepository.getById(dresseurId);
        if (!dresseur) {
            return res.status(404).json({ error: 'Dresseur non trouvé.' });
        }
        res.status(200).json(dresseur);
    }
    catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération du dresseur: ' + error.message });
    }
}));
exports.default = router;
//# sourceMappingURL=DresseurController.js.map