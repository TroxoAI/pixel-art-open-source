// LA ZONE À L'ÉCRAN : une toile pour tous ses compagnons, un bouton par compagnon, et la case de la balle là où il y en a une.
// Un pixel du dessin vaut un nombre entier de pixels de l'écran : le contour reste net à toute densité. Hors des boutons, la
// zone laisse passer les clics.
import type { Compagnon } from './animaux';
import { DOIGT, poserUnBouton } from './bouton';
import { CaseDeLaBalle } from './case-de-la-balle';
import { aQuiLaBalle, CompagnonVivant, type Obstacle, type Terrain } from './compagnon';
import { CENTRE, composer, HAUTEUR, LARGEUR, Queue, SOL } from './composition';
import { BALLE, type Dessin, enBoucle, poseDe, TRAITS } from './dessins';
import type { Horloge, SceneVivante, Vivant } from './horloge';
import { couleurDe, type Fond } from './robes';

const COEUR: Dessin = ['.o.o.', 'opooo', 'ooooo', '.ooo.', '..o..'];
const SOMMEIL: Dessin = ['zzz', '..z', '.z.', 'zzz'];
const ALERTE: Dessin = ['kk', 'kk', 'kk', '..', 'kk'];
/** Ce qui n'est pas de la robe : le « z », la poussière, la bulle et son signe. */
const COULEURS = {
  sombre: { sommeil: '#8b98a5', poussiere: '#6d7782', bulle: '#e9edf1', signe: '#1a2027' },
  clair: { sommeil: '#66727d', poussiere: '#b7bfc7', bulle: '#2b3138', signe: '#f4f6f8' },
} as const;

/** La cible d'une caresse, à la souris : le corps, en pixels du dessin. */
const CORPS = { largeur: 24, hauteur: 20 };
/** Le balancement de la queue, à chaque image. */
const BATTEMENT = 0.45;
/** Au repos, la toile s'arrête au-dessus des têtes, en pixels de la page. */
const AU_REPOS = 64;
/** Un chat dressé contre le mur, de ses pattes arrière à l'air au-dessus de ses oreilles. */
const DRESSE = 34;
/** L'air au-dessus d'une balle au plus haut. */
const SOUS_LE_PLAFOND = 8;

/** Ce qu'une zone a de plus que son sol : la case d'où part une balle, et un mur où le chat grimpe. */
export interface Lieu {
  readonly balle?: boolean;
  readonly mur?: boolean;
}

const demande = (requete: string) => window.matchMedia(requete);

/** Un compagnon à l'écran : son corps, sa queue, son image du moment et son bouton. */
interface Figure {
  vivant: CompagnonVivant;
  queue: Queue;
  phase: number;
  /** La dernière de ses images composée. */
  composee: number;
  image: HTMLCanvasElement;
  bouton: HTMLButtonElement;
}

function contexte(toile: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = toile.getContext('2d');
  if (!ctx) throw new Error('toile indisponible');
  return ctx;
}

export class Scene implements SceneVivante, Terrain {
  readonly vivants = new Set<CompagnonVivant>();
  /** En pixels du dessin. */
  largeur = 40;
  obstacle: Obstacle | null = null;
  /** La hauteur de la zone, puis celle de la toile, qui ne la prend que pour un vol ou une grimpe. */
  private plafond = 24;
  private hauteur = 24;
  /** Un pixel du dessin, en pixels de la page. */
  private pas = 1;
  private densite = 0;
  /** La hauteur de la zone, en pixels de la page. */
  private hautDeLaZone = 0;
  /** La taille de la toile, telle qu'elle est tendue. */
  private tendue = '';
  private readonly figures = new Map<string, Figure>();
  private readonly toile = document.createElement('canvas');
  private readonly ctx = contexte(this.toile);
  private readonly tailles = new ResizeObserver(() => this.mesurer());
  private readonly mouvementReduit = demande('(prefers-reduced-motion: reduce)');
  private readonly auDoigt = demande('(pointer: coarse)');
  private readonly zone: HTMLElement;
  private readonly horloge: Horloge;
  private readonly lieu: Lieu;
  private readonly case: CaseDeLaBalle | null;
  private fond: Fond;

  constructor(zone: HTMLElement, fond: Fond, horloge: Horloge, lieu: Lieu = {}) {
    this.zone = zone;
    this.fond = fond;
    this.horloge = horloge;
    this.lieu = lieu;
    this.case = lieu.balle ? new CaseDeLaBalle(() => this.lancer()) : null;
    this.toile.setAttribute('aria-hidden', 'true');
    Object.assign(this.toile.style, {
      position: 'absolute',
      left: '0',
      bottom: '0',
      imageRendering: 'pixelated',
      pointerEvents: 'none',
    });
    zone.append(this.toile, ...(this.case ? [this.case.bouton] : []));
    this.mesurer();
    this.tailles.observe(zone);
    this.mouvementReduit.addEventListener('change', this.auChangementDeMouvement);
  }

  /** Crée, règle ou retire le seul compagnon qui change, d'après son identité ; sans animation, ils se figent. */
  accorder(liste: readonly Compagnon[], fond: Fond, animee = true): void {
    const repeindre = fond !== this.fond;
    this.fond = fond;
    for (const [id, figure] of this.figures) {
      if (!liste.some((c) => c.id === id)) this.retirer(figure.vivant);
    }
    this.montrerLaCase(liste.length > 0); // avant eux : personne n'arrive devant elle
    for (const compagnon of liste) {
      const figure = this.figures.get(compagnon.id) ?? this.accueillir(compagnon);
      figure.bouton.setAttribute('aria-label', `Caresser ${compagnon.nom}`);
      if (figure.vivant.robe === compagnon.robe) continue;
      const { animal } = figure.vivant;
      figure.vivant.habiller(compagnon.robe);
      if (figure.vivant.animal !== animal) {
        figure.queue = new Queue(TRAITS[figure.vivant.animal].queue);
      }
      this.composer(figure, figure.vivant.animal !== animal);
    }
    if (repeindre) for (const figure of this.figures.values()) this.composer(figure, false);
    this.peindre();
    if (animee && this.vivants.size > 0) this.horloge.entrer(this);
    else this.horloge.sortir(this);
  }

  retirer(vivant: Vivant): void {
    for (const [id, figure] of this.figures) {
      if (figure.vivant !== vivant) continue;
      figure.bouton.remove();
      this.figures.delete(id);
      this.vivants.delete(figure.vivant);
    }
    if (this.figures.size === 0) this.montrerLaCase(false);
  }

  /** Il ne reste rien d'elle : ni élément, ni écoute, ni place dans l'horloge. */
  fermer(): void {
    this.horloge.sortir(this);
    this.tailles.disconnect();
    this.mouvementReduit.removeEventListener('change', this.auChangementDeMouvement);
    for (const vivant of [...this.vivants]) this.retirer(vivant);
    this.case?.bouton.remove();
    this.toile.remove();
  }

  /**
   * Se voit-elle ? Ce qui est au milieu de son sol est son abri (`data-abri`), son contenu ou son fond ; sinon, une fenêtre
   * la recouvre.
   */
  seVoit(): boolean {
    if (window.devicePixelRatio !== this.densite) this.mesurer();
    const cadre = this.zone.getBoundingClientRect();
    if (!cadre.width || cadre.bottom < 0 || cadre.top > window.innerHeight) return false;
    const [x, y] = [cadre.left + cadre.width / 2, cadre.bottom - CORPS.hauteur];
    const dessus = document.elementFromPoint(x, y);
    if (!dessus) return true;
    const abri = this.zone.closest('[data-abri]') ?? document.documentElement;
    return abri.contains(dessus) || dessus.contains(abri);
  }

  peindre(): void {
    this.tendreLaToile();
    this.ctx.clearRect(0, 0, this.largeur, this.hauteur);
    for (const figure of this.figures.values()) {
      if (figure.composee !== figure.vivant.images) this.composer(figure, true);
      this.dessiner(figure);
    }
  }

  private accueillir({ id, robe }: Compagnon): Figure {
    const vivant = new CompagnonVivant(robe, this, {
      maintenant: this.horloge.maintenant,
      calme: this.mouvementReduit.matches,
      reveiller: this.horloge.prevoir,
    });
    const bouton = poserUnBouton({ left: '0', top: '0' });
    bouton.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      const milieu = this.toile.getBoundingClientRect().left + vivant.x * this.pas;
      vivant.surprendre(e.clientX < milieu ? -1 : 1);
    });
    bouton.addEventListener('click', () => vivant.caresser());
    this.zone.insertBefore(bouton, this.case?.bouton ?? null);

    const image = document.createElement('canvas');
    image.width = LARGEUR;
    image.height = HAUTEUR;
    const queue = new Queue(TRAITS[vivant.animal].queue);
    const figure: Figure = { vivant, queue, phase: 0, composee: -1, image, bouton };
    this.figures.set(id, figure);
    this.vivants.add(vivant);
    this.dimensionner(bouton);
    this.composer(figure, true);
    return figure;
  }

  private mesurer(): void {
    const { clientWidth, clientHeight } = this.zone;
    if (!clientWidth) return; // cachée : ils gardent leur place
    this.densite = window.devicePixelRatio;
    const densite = this.densite || 1;
    this.pas = Math.max(1, Math.round(densite)) / densite;
    this.largeur = Math.max(40, Math.floor(clientWidth / this.pas));
    this.plafond = Math.max(24, Math.floor(clientHeight / this.pas));
    this.hautDeLaZone = clientHeight;
    this.case?.dimensionner(this.pas, this.auDoigt.matches);
    this.montrerLaCase(this.figures.size > 0);
    for (const { vivant, bouton } of this.figures.values()) {
      vivant.rentrer();
      this.dimensionner(bouton);
    }
    this.peindre();
  }

  /**
   * La toile n'a toute la hauteur de la zone que pour une balle lancée ou un chat au mur : à chaque image, elle se
   * redessine en entier. Son sol ne bouge pas.
   */
  private tendreLaToile(): void {
    const enHaut = [...this.vivants].some((v) => v.auMur || !!v.balle?.lancee);
    const repos = Math.min(this.plafond, Math.floor(AU_REPOS / this.pas));
    this.hauteur = enHaut ? this.plafond : repos;
    const { toile, largeur, hauteur, pas } = this;
    const taille = `${largeur} ${hauteur} ${pas}`;
    if (taille === this.tendue) return;
    this.tendue = taille;
    toile.width = largeur;
    toile.height = hauteur;
    toile.style.width = `${largeur * pas}px`;
    toile.style.height = `${hauteur * pas}px`;
  }

  /** La case n'est là qu'avec eux, et quand ils jouent ; cachée, elle leur rend sa place. */
  private montrerLaCase(avecEux: boolean): void {
    if (!this.case) return;
    const visible = avecEux && !this.mouvementReduit.matches;
    this.case.bouton.hidden = !visible;
    const { largeur, pas, auDoigt } = this;
    this.obstacle = visible ? this.case.obstacle(largeur, pas, auDoigt.matches) : null;
  }

  /** Jusqu'où le chat grimpe, en pixels du dessin. */
  get mur(): number {
    return this.lieu.mur ? this.plafond - DRESSE : 0;
  }

  /** Un clic, une balle : elle part du toit de la case, sans jamais sortir de l'image. */
  private lancer(): void {
    const vivant = aQuiLaBalle(this.vivants);
    if (!vivant || !this.case) return;
    const depart = this.case.depart(this.largeur, this.pas);
    vivant.recevoir(depart, this.plafond - depart.y - SOUS_LE_PLAFOND);
  }

  /** La taille de sa cible, en pixels de la page. */
  private get cible(): { largeur: number; hauteur: number } {
    if (this.auDoigt.matches) return { largeur: DOIGT, hauteur: DOIGT };
    return { largeur: CORPS.largeur * this.pas, hauteur: CORPS.hauteur * this.pas };
  }
  private dimensionner(bouton: HTMLButtonElement): void {
    const { largeur, hauteur } = this.cible;
    bouton.style.width = `${largeur}px`;
    bouton.style.height = `${hauteur}px`;
  }

  /** L'image du moment ; une nouvelle pose fait aussi avancer la queue. */
  private composer(figure: Figure, nouvelle: boolean): void {
    const { vivant, queue } = figure;
    if (nouvelle) figure.phase += BATTEMENT;
    figure.composee = vivant.images;
    const pose = poseDe(vivant.animal, { ...vivant.instant, phase: figure.phase });
    if (nouvelle || !queue.posee) queue.suivre(pose.queue);
    const calques = pose.racine
      ? [queue.calque(pose.racine, pose.sol), ...pose.calques]
      : pose.calques;
    const pixels = composer(calques, vivant.robe, this.fond, vivant.instant.pente);
    const ctx = contexte(figure.image);
    const image = ctx.createImageData(LARGEUR, HAUTEUR);
    image.data.set(new Uint8ClampedArray(pixels.buffer));
    ctx.putImageData(image, 0, 0);
  }

  private dessiner({ vivant, image, bouton }: Figure): void {
    const { ctx, hauteur, pas } = this;
    const sol = hauteur - 1;
    const x = Math.round(vivant.x);
    const y = sol - Math.round(vivant.y);
    const deLaRobe = (lettre: string) => couleurDe(vivant.robe, lettre, this.fond) ?? '';

    const b = vivant.balle;
    if (b && !b.tenue) {
      // Elle roule : son dessin tourne d'un quart tous les quatre pixels.
      const quart = Math.floor(b.roule / 4);
      this.tamponner(
        BALLE.map((_, j) =>
          Array.from({ length: 5 }, (_, i) => {
            const [u, v] = enBoucle(
              [
                [i, j],
                [j, 4 - i],
                [4 - i, 4 - j],
                [4 - j, i],
              ] as const,
              quart,
            );
            return BALLE[v]?.charAt(u) ?? '.';
          }).join(''),
        ),
        Math.round(b.x) - 2,
        sol - 5 - Math.round(b.y),
        deLaRobe,
      );
    }

    ctx.save();
    ctx.translate(x, y - SOL);
    if (vivant.sens < 0) ctx.scale(-1, 1);
    ctx.drawImage(image, -CENTRE, 0);
    ctx.restore();

    const couleurs = COULEURS[this.fond];
    for (const e of vivant.eclats) {
      if (e.t < 0) continue;
      ctx.globalAlpha = Math.min(1, 1.6 * (1 - e.t / e.vie));
      const ey = sol - e.y;
      if (e.sorte === 'coeur') this.tamponner(COEUR, e.x - 2, ey - 4, deLaRobe);
      else if (e.sorte === 'sommeil') {
        this.tamponner(SOMMEIL, e.x, ey - 4, () => couleurs.sommeil);
      } else {
        ctx.fillStyle = couleurs.poussiere;
        const grain = e.t < 160 ? 2 : 1;
        ctx.fillRect(Math.round(e.x), Math.round(ey) - 1, grain, grain);
      }
      ctx.globalAlpha = 1;
    }
    if (vivant.alerte > 0) this.alerter(vivant, x, y);

    const { largeur: l, hauteur: h } = this.cible;
    const gauche = x * pas - l / 2;
    const haut = this.hautDeLaZone - (hauteur - y - 1) * pas - h;
    bouton.style.transform = `translate(${gauche}px, ${haut}px)`;
  }

  /** « ! » dans une bulle, du côté où il regarde. */
  private alerter({ sens, instant }: CompagnonVivant, x: number, y: number): void {
    const { ctx, largeur } = this;
    const { bulle, signe } = COULEURS[this.fond];
    const l = 6;
    const bx = Math.min(Math.max(x + sens * 5 - l / 2, 1), largeur - l - 1);
    const by = Math.max(0, y - 29 + (instant.pose === 'assis' || instant.pose === 'patte' ? 0 : 3));
    ctx.fillStyle = bulle;
    ctx.fillRect(bx + 1, by, l - 2, 9);
    ctx.fillRect(bx, by + 1, l, 7);
    ctx.fillRect(Math.min(Math.max(x + sens * 5, bx + 2), bx + l - 3), by + 9, 2, 1);
    this.tamponner(ALERTE, bx + 2, by + 2, () => signe);
  }

  private tamponner(
    dessin: Dessin,
    x: number,
    y: number,
    couleur: (lettre: string) => string,
  ): void {
    dessin.forEach((ligne, j) => {
      for (let i = 0; i < ligne.length; i++) {
        const lettre = ligne.charAt(i);
        if (lettre === '.') continue;
        this.ctx.fillStyle = couleur(lettre);
        this.ctx.fillRect(Math.round(x) + i, Math.round(y) + j, 1, 1);
      }
    });
  }

  private readonly auChangementDeMouvement = (e: MediaQueryListEvent): void => {
    this.montrerLaCase(this.figures.size > 0);
    for (const vivant of this.vivants) {
      vivant.mettreAuCalme(e.matches);
      vivant.rentrer(); // la case est revenue : personne ne reste devant
    }
  };
}
