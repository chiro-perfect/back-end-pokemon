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
exports.DresseurRepository = void 0;
const db_1 = __importDefault(require("../db/db"));
const dresseur_1 = require("../models/dresseur");
class DresseurRepository {
    rowToDresseur(row) {
        const dresseur = new dresseur_1.Dresseur(row.nom, row.niveau, row.experience);
        dresseur.id = row.id;
        return dresseur;
    }
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield db_1.default.query('SELECT * FROM dresseurs WHERE id = $1', [id]);
            if (result.rows.length === 0) {
                return null;
            }
            return this.rowToDresseur(result.rows[0]);
        });
    }
    getAll() {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield db_1.default.query('SELECT * FROM dresseurs ORDER BY id ASC');
            return result.rows.map(row => this.rowToDresseur(row));
        });
    }
    save(dresseur) {
        return __awaiter(this, void 0, void 0, function* () {
            if (dresseur.id) {
                // Mise à jour
                const query = `
                UPDATE dresseurs SET nom = $1, niveau = $2, experience = $3
                WHERE id = $4
                RETURNING *;
            `;
                const result = yield db_1.default.query(query, [dresseur.nom, dresseur.niveau, dresseur.experience, dresseur.id]);
                return this.rowToDresseur(result.rows[0]);
            }
            else {
                // Création
                const query = `
                INSERT INTO dresseurs (nom, niveau, experience)
                VALUES ($1, $2, $3)
                RETURNING *;
            `;
                const result = yield db_1.default.query(query, [dresseur.nom, dresseur.niveau, dresseur.experience]);
                return this.rowToDresseur(result.rows[0]);
            }
        });
    }
}
exports.DresseurRepository = DresseurRepository;
//# sourceMappingURL=DresseurRepository.js.map