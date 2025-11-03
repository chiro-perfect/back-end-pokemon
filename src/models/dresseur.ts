export class Dresseur {
    public id?: number;
    private experiencePourNiveauSuivant: number = 100;

    constructor(
        public nom: string,
        public niveau: number = 1,
        public experience: number = 0
    ) {}

    gagnerExperience(exp: number): void {
        this.experience += exp;
        console.log(`${this.nom} gagne ${exp} points d'expérience.`);

        while (this.experience >= this.experiencePourNiveauSuivant) {
            this.monterDeNiveau();
        }
    }

    private monterDeNiveau(): void {
        this.experience -= this.experiencePourNiveauSuivant;
        this.niveau++;
        this.experiencePourNiveauSuivant = Math.floor(this.experiencePourNiveauSuivant * 1.5); // La difficulté augmente
        console.log(`${this.nom} passe au niveau ${this.niveau} !`);
    }
}