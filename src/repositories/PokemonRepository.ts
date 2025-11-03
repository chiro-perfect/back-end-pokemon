import pool from '../db/db';
import { Pokemon } from '../models/pokemon';
import { Attaque } from '../models/attaque';

export class PokemonRepository {

    private rowToPokemon(row: any): Pokemon {
        const attaquesData = row.attaques_json || [];
        const attaques = attaquesData.map((a: any) => new Attaque(a.nom, a.degats, a.limiteUsage, a.compteurUsage || 0));
        
        const pokemon = new Pokemon(row.nom, row.point_de_vie, attaques);
        (pokemon as any).vieMax = row.vie_max; 
        (pokemon as any).id = row.id; 
        
        return pokemon;
    }

    async getById(id: number): Promise<Pokemon | null> {
        const result = await pool.query('SELECT * FROM pokemons WHERE id = $1', [id]);
        
        if (result.rows.length === 0) {
            return null;
        }
        return this.rowToPokemon(result.rows[0]);
    }

    async getAll(): Promise<Pokemon[]> {
        const result = await pool.query('SELECT * FROM pokemons ORDER BY id ASC');
        return result.rows.map(row => this.rowToPokemon(row));
    }

    async save(pokemon: Pokemon & { id?: number }): Promise<Pokemon> {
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
            const result = await pool.query(query, [pokemon.pointDeVie, attaquesJson, pokemon.id]);
            return this.rowToPokemon(result.rows[0]);

        } else {
            // Création 
            const query = `
                INSERT INTO pokemons (nom, point_de_vie, vie_max, attaques_json)
                VALUES ($1, $2, $3, $4)
                RETURNING *;
            `;
            const result = await pool.query(query, [pokemon.nom, pokemon.pointDeVie, pokemon.pointDeVie, attaquesJson]);
            return this.rowToPokemon(result.rows[0]);
        }
    }
}