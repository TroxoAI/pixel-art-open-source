// L'HORLOGE COMMUNE : tous les compagnons de la page changent d'image ensemble, toutes les 100 ms ; elle dort entre deux.
// Rien ne tourne sans compagnon, sous un onglet caché ou derrière une fenêtre : sous un flou, chaque image referait tout
// l'écran.

/** Le grain du temps, le pas commun, celui d'un cœur ou d'une balle, et la ronde qui relit ce qui se voit ; en ms. */
export const GRAIN = 25;
export const PAS = 100;
const PAS_VIF = 50;
const RONDE = 500;
/** Une minuterie en retard ne rattrape pas plus que cela : ils ralentissent, ils ne sautent pas. */
const RETARD_MAX = 200;

/** Ce que l'horloge fait vivre. */
export interface Vivant {
  /** L'instant de sa prochaine image, au temps de l'horloge. */
  readonly du: number;
  /** Des cœurs montent, ou une balle roule : il bouge aussi entre deux images. */
  readonly vif: boolean;
  /** Le temps passe ; vrai si l'écran a changé. */
  avancer(maintenant: number, ms: number): boolean;
  /** Le temps passe sans lui : il reprend où il en était. */
  patienter(ms: number): void;
}

/** Une zone et ceux qui y vivent. */
export interface SceneVivante {
  readonly vivants: ReadonlySet<Vivant>;
  seVoit(): boolean;
  peindre(): void;
  retirer(vivant: Vivant): void;
}

export class Horloge {
  /** Le temps commun, en ms. */
  maintenant = 0;
  /** Combien de fois l'écran s'est redessiné : pour les mesures. */
  images = 0;
  private readonly scenes = new Map<SceneVivante, { vue: boolean; ronde: number }>();
  private readonly minutee: boolean;
  private minuterie: ReturnType<typeof setTimeout> | null = null;
  private depuis = 0;
  /** L'attente demandée à la minuterie en cours. */
  private prevu = 0;
  private enTour = false;

  /** Sans minuterie, elle n'avance que par `avancer` : pour une simulation. */
  constructor({ minutee = true }: { minutee?: boolean } = {}) {
    this.minutee = minutee;
  }

  entrer(scene: SceneVivante): void {
    if (this.scenes.size === 0 && this.minutee) {
      document.addEventListener('visibilitychange', this.auRetour);
      this.depuis = performance.now();
    }
    this.scenes.set(scene, { vue: true, ronde: Number.NEGATIVE_INFINITY });
    this.prevoir();
  }

  sortir(scene: SceneVivante): void {
    this.scenes.delete(scene);
    if (this.scenes.size === 0 && this.minutee) {
      document.removeEventListener('visibilitychange', this.auRetour);
    }
    this.prevoir();
  }

  /** Le temps jusqu'à la prochaine image, tous compagnons confondus ; au plus, une ronde. */
  delai(): number {
    let delai = RONDE;
    for (const [scene, { vue }] of this.scenes) {
      if (!vue) continue;
      for (const vivant of scene.vivants) {
        delai = Math.min(delai, vivant.vif ? PAS_VIF : RONDE, vivant.du - this.maintenant);
      }
    }
    return Math.max(0, delai);
  }

  /** Le temps passe pour tous ceux qui se voient ; chaque zone qui change se redessine une fois. */
  avancer(ms: number): void {
    this.maintenant += ms;
    this.enTour = true;
    let change = false;
    for (const [scene, etat] of [...this.scenes]) {
      if (this.maintenant - etat.ronde >= RONDE) {
        etat.ronde = this.maintenant;
        etat.vue = scene.seVoit();
      }
      if (this.faireVivre(scene, etat.vue, ms)) change = true;
    }
    this.enTour = false;
    if (change) this.images++;
  }

  /** Règle le réveil sur la prochaine image ; à rappeler quand elle vient plus tôt que prévu. */
  readonly prevoir = (): void => {
    if (this.minuterie !== null) clearTimeout(this.minuterie);
    this.minuterie = null;
    if (!this.minutee || this.enTour || this.scenes.size === 0 || document.hidden) return;
    this.prevu = this.delai();
    const attente = this.prevu - (performance.now() - this.depuis);
    this.minuterie = setTimeout(this.sonner, Math.max(0, attente));
  };

  private faireVivre(scene: SceneVivante, vue: boolean, ms: number): boolean {
    if (!vue) {
      for (const vivant of scene.vivants) vivant.patienter(ms);
      return false;
    }
    let change = false;
    try {
      for (const vivant of [...scene.vivants]) {
        try {
          if (vivant.avancer(this.maintenant, ms)) change = true;
        } catch (err) {
          // Un compagnon en panne s'en va ; les autres vivent, et la page n'en sait rien.
          console.error('[compagnons] retiré', err);
          scene.retirer(vivant);
          change = true;
        }
      }
      if (change) scene.peindre();
    } catch (err) {
      console.error('[compagnons] zone arrêtée', err);
      this.sortir(scene);
    }
    return change;
  }

  private readonly sonner = (): void => {
    this.minuterie = null;
    const ecoule = Math.floor((performance.now() - this.depuis + 2) / GRAIN) * GRAIN;
    this.depuis += ecoule;
    this.avancer(Math.min(ecoule, this.prevu + RETARD_MAX));
    this.prevoir();
  };

  private readonly auRetour = (): void => {
    if (!document.hidden) this.depuis = performance.now();
    this.prevoir();
  };
}

/** Celle de la page : une seule, pour toutes ses zones. */
export const horloge = new Horloge();
