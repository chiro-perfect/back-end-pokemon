"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dresseur = void 0;
class Dresseur {
    constructor(nom, niveau = 1, experience = 0) {
        this.nom = nom;
        this.niveau = niveau;
        this.experience = experience;
        this.experiencePourNiveauSuivant = 100;
    }
    gagnerExperience(exp) {
        this.experience += exp;
        console.log(`${this.nom} gagne ${exp} points d'expérience.`);
        while (this.experience >= this.experiencePourNiveauSuivant) {
            this.monterDeNiveau();
        }
    }
    monterDeNiveau() {
        this.experience -= this.experiencePourNiveauSuivant;
        this.niveau++;
        this.experiencePourNiveauSuivant = Math.floor(this.experiencePourNiveauSuivant * 1.5); // La difficulté augmente
        console.log(`${this.nom} passe au niveau ${this.niveau} !`);
    }
}
exports.Dresseur = Dresseur;
//# sourceMappingURL=dresseur.js.map