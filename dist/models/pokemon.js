"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pokemon = void 0;
class Pokemon {
    constructor(nom, pointDeVie, _attaques = []) {
        this.nom = nom;
        this.pointDeVie = pointDeVie;
        this._attaques = _attaques;
        this.attaquesMax = 4;
        this.vieMax = pointDeVie;
    }
    apprendreAttaque(attaque) {
        if (this.attaques.length >= this.attaquesMax) {
            return false;
        }
        if (this._attaques.some(a => a.nom === attaque.nom)) {
            return false;
        }
        this._attaques.push(attaque);
        return true;
    }
    soigner() {
        this.pointDeVie = this.vieMax;
        this._attaques.forEach(attaque => attaque.reinitialiserUsage());
    }
    attaquer(cible) {
        const attaquesUtilisables = this._attaques.filter(a => a.estUtilisable);
        if (attaquesUtilisables.length === 0) {
            return `${this.nom} n'a plus d'attaques utilisables !`;
        }
        const indexAleatoire = Math.floor(Math.random() * attaquesUtilisables.length);
        const attaqueAUtiliser = attaquesUtilisables[indexAleatoire];
        const degats = attaqueAUtiliser.utiliser();
        if (degats > 0) {
            cible.subirDegats(degats);
            return `${this.nom} utilise ${attaqueAUtiliser.nom} sur ${cible.nom}. Dégâts: ${degats}. ${cible.nom} PV: ${cible.pointDeVie}/${cible.vieMax}`;
        }
        return `${this.nom} n'a pas pu utiliser ${attaqueAUtiliser.nom}.`;
    }
    subirDegats(degats) {
        this.pointDeVie -= degats;
        if (this.pointDeVie < 0) {
            this.pointDeVie = 0;
        }
    }
    get estEvanoui() {
        return this.pointDeVie <= 0;
    }
    get attaques() {
        return this._attaques;
    }
}
exports.Pokemon = Pokemon;
//# sourceMappingURL=pokemon.js.map