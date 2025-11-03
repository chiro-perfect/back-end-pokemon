export class Attaque {
    constructor(
        public nom: string,
        public degats: number,
        public limiteUsage: number,
        public compteurUsage: number = 0 
    ) {}

    utiliser(): number {
        if (this.compteurUsage < this.limiteUsage) {
            this.compteurUsage++;
            return this.degats;
        }
        return 0;
    }

    reinitialiserUsage(): void {
        this.compteurUsage = 0;
    }

    get estUtilisable(): boolean {
        return this.compteurUsage < this.limiteUsage;
    }

    afficherInfos(): string {
        return `${this.nom} | Dégâts: ${this.degats} | Usages restants: ${this.limiteUsage - this.compteurUsage}/${this.limiteUsage}`;
    }
}