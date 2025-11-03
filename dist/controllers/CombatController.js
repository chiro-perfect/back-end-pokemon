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
const CombatService_1 = require("../services/CombatService");
const PokemonRepository_1 = require("../repositories/PokemonRepository");
const auth_1 = require("../db/auth");
// INSTANCIATION DES DEPENDANCES
const pokemonRepository = new PokemonRepository_1.PokemonRepository();
const combatService = new CombatService_1.CombatService(pokemonRepository); // Injection de Dépendance (DIP)
const router = (0, express_1.Router)();
router.use(auth_1.checkApiKey); // Applique le middleware à toutes les routes de ce contrôleur
// Endpoint: Attaquer
router.post('/combat/attaque', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { attaquantId, cibleId } = req.body;
    if (!attaquantId || !cibleId) {
        return res.status(400).json({ error: "Les IDs de l'attaquant et de la cible sont requis." });
    }
    try {
        const resultat = yield combatService.executerAttaque(attaquantId, cibleId);
        res.status(200).json({ message: resultat });
    }
    catch (error) {
        res.status(404).json({ error: error.message });
    }
}));
// Endpoint: Soigner
router.post('/pokemons/:id/soigner', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const pokemonId = parseInt(req.params.id);
    try {
        const pokemon = yield combatService.soignerPokemon(pokemonId);
        res.status(200).json({
            message: `${pokemon.nom} a été soigné!`,
            pokemon: { id: pokemonId, pointDeVie: pokemon.pointDeVie }
        });
    }
    catch (error) {
        res.status(404).json({ error: error.message });
    }
}));
// Endpoint: Lister tous les pokémons
router.get('/pokemons', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const pokemons = yield pokemonRepository.getAll();
        res.status(200).json(pokemons);
    }
    catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération des pokémons: ' + error.message });
    }
}));
// Endpoint: Récupérer un pokémon par son ID
router.get('/pokemons/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const pokemonId = parseInt(req.params.id);
    try {
        const pokemon = yield pokemonRepository.getById(pokemonId);
        if (!pokemon) {
            return res.status(404).json({ error: 'Pokémon non trouvé.' });
        }
        res.status(200).json(pokemon);
    }
    catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération du pokémon: ' + error.message });
    }
}));
// Endpoint de test: Créer un nouveau Pokémon (pour tester)
const pokemon_1 = require("../models/pokemon");
const attaque_1 = require("../models/attaque");
router.post('/pokemons', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { nom, pv, attaques } = req.body;
    if (!nom || !pv) {
        return res.status(400).json({ error: "Le nom et les pv sont requis." });
    }
    try {
        const p = new pokemon_1.Pokemon(nom, pv);
        if (attaques && Array.isArray(attaques)) {
            attaques.forEach((att) => p.apprendreAttaque(new attaque_1.Attaque(att.nom, att.degats, att.limiteUsage)));
        }
        const newPokemon = yield pokemonRepository.save(p);
        res.status(201).json(newPokemon);
    }
    catch (error) {
        res.status(500).json({ error: 'Erreur lors de la création: ' + error.message });
    }
}));
exports.default = router;
//# sourceMappingURL=CombatController.js.map