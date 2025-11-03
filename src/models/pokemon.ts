import { Attaque } from './attaque';

export class Pokemon {
    private attaquesMax = 4;
    private vieMax: number;

    constructor(
        public nom: string,
        public pointDeVie: number,
        private _attaques: Attaque[] = []
    ) {
        this.vieMax = pointDeVie;
    }

    apprendreAttaque(attaque: Attaque): boolean {
        if (this.attaques.length >= this.attaquesMax) {
            return false;
        }
        if (this._attaques.some(a => a.nom === attaque.nom)) {
            return false;
        }
        this._attaques.push(attaque);
        return true;
    }

    soigner(): void {
        this.pointDeVie = this.vieMax;
        this._attaques.forEach(attaque => attaque.reinitialiserUsage());
    }

    attaquer(cible: Pokemon): string {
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

    subirDegats(degats: number): void {
        this.pointDeVie -= degats;
        if (this.pointDeVie < 0) {
            this.pointDeVie = 0;
        }
    }

    get estEvanoui(): boolean {
        return this.pointDeVie <= 0;
    }

    get attaques(): readonly Attaque[] {
        return this._attaques;
    }
}