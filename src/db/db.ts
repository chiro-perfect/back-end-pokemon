import { Pool } from 'pg';
import * as dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: parseInt(process.env.DB_PORT || '5432'),
});

const initializeDb = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS pokemons (
            id SERIAL PRIMARY KEY,
            nom VARCHAR(100) NOT NULL,
            point_de_vie INTEGER NOT NULL,
            vie_max INTEGER NOT NULL,
            attaques_json JSONB
        );
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS dresseurs (
            id SERIAL PRIMARY KEY,
            nom VARCHAR(100) NOT NULL,
            niveau INTEGER DEFAULT 1,
            experience INTEGER DEFAULT 0    
        );
    `);
};

export default pool;
export { initializeDb };