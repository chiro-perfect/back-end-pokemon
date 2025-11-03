import { Router, Request, Response } from 'express';
import { CombatService } from '../services/CombatService';
import { PokemonRepository } from '../repositories/PokemonRepository';
import { checkApiKey } from '../db/auth';

// INSTANCIATION DES DEPENDANCES
const pokemonRepository = new PokemonRepository();
const combatService = new CombatService(pokemonRepository); // Injection de Dépendance (DIP)

const router = Router();
router.use(checkApiKey); // Applique le middleware à toutes les routes de ce contrôleur

// Endpoint: Attaquer
router.post('/combat/attaque', async (req: Request, res: Response) => {
    const { attaquantId, cibleId } = req.body; 

    if (!attaquantId || !cibleId) {
        return res.status(400).json({ error: "Les IDs de l'attaquant et de la cible sont requis." });
    }

    try {
        const resultat = await combatService.executerAttaque(attaquantId, cibleId);
        res.status(200).json({ message: resultat });
    } catch (error: any) {
        res.status(404).json({ error: error.message });
    }
});

// Endpoint: Soigner
router.post('/pokemons/:id/soigner', async (req: Request, res: Response) => {
    const pokemonId = parseInt(req.params.id);
    
    try {
        const pokemon = await combatService.soignerPokemon(pokemonId);
        res.status(200).json({ 
            message: `${pokemon.nom} a été soigné!`, 
            pokemon: { id: pokemonId, pointDeVie: pokemon.pointDeVie }
        });
    } catch (error: any) {
        res.status(404).json({ error: error.message });
    }
});

// Endpoint: Lister tous les pokémons
router.get('/pokemons', async (req: Request, res: Response) => {
    try {
        const pokemons = await pokemonRepository.getAll();
        res.status(200).json(pokemons);
    } catch (error: any) {
        res.status(500).json({ error: 'Erreur lors de la récupération des pokémons: ' + error.message });
    }
});

// Endpoint: Récupérer un pokémon par son ID
router.get('/pokemons/:id', async (req: Request, res: Response) => {
    const pokemonId = parseInt(req.params.id);
    try {
        const pokemon = await pokemonRepository.getById(pokemonId);
        if (!pokemon) {
            return res.status(404).json({ error: 'Pokémon non trouvé.' });
        }
        res.status(200).json(pokemon);
    } catch (error: any) {
        res.status(500).json({ error: 'Erreur lors de la récupération du pokémon: ' + error.message });
    }
});

// Endpoint de test: Créer un nouveau Pokémon (pour tester)
import { Pokemon } from '../models/pokemon';
import { Attaque } from '../models/attaque';

router.post('/pokemons', async (req: Request, res: Response) => {
    const { nom, pv, attaques } = req.body;
    if (!nom || !pv) {
        return res.status(400).json({ error: "Le nom et les pv sont requis." });
    }
    try {
        const p = new Pokemon(nom, pv);
        if (attaques && Array.isArray(attaques)) {
            attaques.forEach((att: any) => p.apprendreAttaque(new Attaque(att.nom, att.degats, att.limiteUsage)));
        }
        const newPokemon = await pokemonRepository.save(p);
        res.status(201).json(newPokemon);
    } catch (error: any) {
        res.status(500).json({ error: 'Erreur lors de la création: ' + error.message });
    }
});


export default router;