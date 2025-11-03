import { PokemonRepository } from '../repositories/PokemonRepository';
import { Pokemon } from '../models/pokemon';

export class CombatService {

    constructor(private pokemonRepository: PokemonRepository) {}

    async executerAttaque(attaquantId: number, cibleId: number): Promise<string> {
        const attaquant = await this.pokemonRepository.getById(attaquantId);
        const cible = await this.pokemonRepository.getById(cibleId);

        if (!attaquant) {
            throw new Error(`Pokémon attaquant avec l'ID ${attaquantId} non trouvé.`);
        }
        if (!cible) {
            throw new Error(`Pokémon cible avec l'ID ${cibleId} non trouvé.`);
        }

        if (attaquant.estEvanoui) {
            return `${attaquant.nom} est évanoui et ne peut pas attaquer.`;
        }

        const resultatAttaque = attaquant.attaquer(cible);

        await this.pokemonRepository.save(attaquant);
        await this.pokemonRepository.save(cible);

        return resultatAttaque;
    }

    async soignerPokemon(pokemonId: number): Promise<Pokemon> {
        const pokemon = await this.pokemonRepository.getById(pokemonId);
        if (!pokemon) {
            throw new Error(`Pokémon avec l'ID ${pokemonId} non trouvé.`);
        }
        pokemon.soigner();
        return this.pokemonRepository.save(pokemon);
    }
}