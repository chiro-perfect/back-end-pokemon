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
exports.CombatService = void 0;
class CombatService {
    constructor(pokemonRepository) {
        this.pokemonRepository = pokemonRepository;
    }
    executerAttaque(attaquantId, cibleId) {
        return __awaiter(this, void 0, void 0, function* () {
            const attaquant = yield this.pokemonRepository.getById(attaquantId);
            const cible = yield this.pokemonRepository.getById(cibleId);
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
            yield this.pokemonRepository.save(attaquant);
            yield this.pokemonRepository.save(cible);
            return resultatAttaque;
        });
    }
    soignerPokemon(pokemonId) {
        return __awaiter(this, void 0, void 0, function* () {
            const pokemon = yield this.pokemonRepository.getById(pokemonId);
            if (!pokemon) {
                throw new Error(`Pokémon avec l'ID ${pokemonId} non trouvé.`);
            }
            pokemon.soigner();
            return this.pokemonRepository.save(pokemon);
        });
    }
}
exports.CombatService = CombatService;
//# sourceMappingURL=CombatService.js.map