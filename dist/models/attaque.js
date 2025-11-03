"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Attaque = void 0;
class Attaque {
    constructor(nom, degats, limiteUsage, compteurUsage = 0 // Rendu public pour la persistance
    ) {
        this.nom = nom;
        this.degats = degats;
        this.limiteUsage = limiteUsage;
        this.compteurUsage = compteurUsage;
    }
    utiliser() {
        if (this.compteurUsage < this.limiteUsage) {
            this.compteurUsage++;
            return this.degats;
        }
        return 0;
    }
    reinitialiserUsage() {
        this.compteurUsage = 0;
    }
    get estUtilisable() {
        return this.compteurUsage < this.limiteUsage;
    }
    afficherInfos() {
        return `${this.nom} | Dégâts: ${this.degats} | Usages restants: ${this.limiteUsage - this.compteurUsage}/${this.limiteUsage}`;
    }
}
exports.Attaque = Attaque;
//# sourceMappingURL=attaque.js.map