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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PokemonRepository = void 0;
const db_1 = __importDefault(require("../db/db"));
const pokemon_1 = require("../models/pokemon");
const attaque_1 = require("../models/attaque");
class PokemonRepository {
    rowToPokemon(row) {
        const attaquesData = row.attaques_json || [];
        const attaques = attaquesData.map((a) => new attaque_1.Attaque(a.nom, a.degats, a.limiteUsage, a.compteurUsage || 0));
        const pokemon = new pokemon_1.Pokemon(row.nom, row.point_de_vie, attaques);
        pokemon.vieMax = row.vie_max;
        pokemon.id = row.id;
        return pokemon;
    }
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield db_1.default.query('SELECT * FROM pokemons WHERE id = $1', [id]);
            if (result.rows.length === 0) {
                return null;
            }
            return this.rowToPokemon(result.rows[0]);
        });
    }
    getAll() {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield db_1.default.query('SELECT * FROM pokemons ORDER BY id ASC');
            return result.rows.map(row => this.rowToPokemon(row));
        });
    }
    save(pokemon) {
        return __awaiter(this, void 0, void 0, function* () {
            const attaquesJson = pokemon.attaques.map(a => ({
                nom: a.nom,
                degats: a.degats,
                limiteUsage: a.limiteUsage,
                compteurUsage: a.compteurUsage
            }));
            if (pokemon.id) {
                // Mise à jour
                const query = `
                UPDATE pokemons SET point_de_vie = $1, attaques_json = $2
                WHERE id = $3
                RETURNING *;
            `;
                const result = yield db_1.default.query(query, [pokemon.pointDeVie, attaquesJson, pokemon.id]);
                return this.rowToPokemon(result.rows[0]);
            }
            else {
                // Création 
                const query = `
                INSERT INTO pokemons (nom, point_de_vie, vie_max, attaques_json)
                VALUES ($1, $2, $3, $4)
                RETURNING *;
            `;
                const result = yield db_1.default.query(query, [pokemon.nom, pokemon.pointDeVie, pokemon.pointDeVie, attaquesJson]);
                return this.rowToPokemon(result.rows[0]);
            }
        });
    }
}
exports.PokemonRepository = PokemonRepository;
//# sourceMappingURL=PokemonRepository.js.map