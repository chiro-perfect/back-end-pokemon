import pool from '../db/db';
import { Dresseur } from '../models/dresseur';

export class DresseurRepository {

    private rowToDresseur(row: any): Dresseur {
        const dresseur = new Dresseur(row.nom, row.niveau, row.experience);
        dresseur.id = row.id;
        return dresseur;
    }

    async getById(id: number): Promise<Dresseur | null> {
        const result = await pool.query('SELECT * FROM dresseurs WHERE id = $1', [id]);
        if (result.rows.length === 0) {
            return null;
        }
        return this.rowToDresseur(result.rows[0]);
    }

    async getAll(): Promise<Dresseur[]> {
        const result = await pool.query('SELECT * FROM dresseurs ORDER BY id ASC');
        return result.rows.map(row => this.rowToDresseur(row));
    }

    async save(dresseur: Dresseur): Promise<Dresseur> {
        if (dresseur.id) {
            // Mise à jour
            const query = `
                UPDATE dresseurs SET nom = $1, niveau = $2, experience = $3
                WHERE id = $4
                RETURNING *;
            `;
            const result = await pool.query(query, [dresseur.nom, dresseur.niveau, dresseur.experience, dresseur.id]);
            return this.rowToDresseur(result.rows[0]);
        } else {
            // Création
            const query = `
                INSERT INTO dresseurs (nom, niveau, experience)
                VALUES ($1, $2, $3)
                RETURNING *;
            `;
            const result = await pool.query(query, [dresseur.nom, dresseur.niveau, dresseur.experience]);
            return this.rowToDresseur(result.rows[0]);
        }
    }
}