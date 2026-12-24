// LA VIE D'UN COMPAGNON : il marche, trotte, court, joue avec sa balle ou avec celle qu'on lui lance, se lave, dort, et
// répond à la souris ; là où il y a un mur, le chat y grimpe. Chaque activité est un générateur : il pose une image et dit
// combien de temps elle dure. Rien ici ne dessine : une heure de vie se simule en une fraction de seconde.
import { type Animal, ROBES, type Robe } from './animaux';
import { AVANCE, enBoucle, type Instant, type Yeux } from './dessins';
import { GRAIN, PAS, type Vivant } from './horloge';

/** La case de la balle, dans le coin droit : où commence son flanc, et la hauteur de son toit. */
export interface Obstacle {
  readonly flanc: number;
  readonly toit: number;
}

/** Là où il vit : une largeur en pixels du dessin, et ceux qui y sont, lui compris. */
export interface Terrain {
  readonly largeur: number;
  readonly vivants: Iterable<CompagnonVivant>;
  readonly obstacle?: Obstacle | null;
  /** Jusqu'où le chat grimpe au mur de gauche ; sans mur, rien. */
  readonly mur?: number;
}

/** Un cœur, un grain de poussière, un « z » : il monte, puis s'efface. */
export interface Eclat {
  sorte: 'coeur' | 'poussiere' | 'sommeil';
  x: number;
  y: number;
  vx: number;
  vy: number;
  t: number;
  vie: number;
}
export interface Balle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Entre ses pattes. */
  tenue: boolean;
  /** Partie de la case, et pas encore rattrapée : elle vole haut. */
  lancee?: boolean;
  /** Ce qu'elle a roulé, en pixels. */
  roule: number;
  /** Depuis quand elle ne bouge plus, en secondes. */
  repos: number;
}

type Activite = Generator<number, void, undefined>;
type Sens = 1 | -1;
type Air = Omit<Instant, 'pose' | 'k'>;

/** Ce qu'il garde libre à chaque bord : la moitié de son corps. */
export const MARGE = 13;
/** Deux compagnons ne se posent pas plus près que cela. */
const ECART = 25;
/** La balle est à portée de patte. */
const PORTEE = 13;
/** La course, en pixels par image. */
const FOULEE = 7;
/** La balle : sous cette vitesse, elle est à l'arrêt ; arrêtée six secondes, elle disparaît. */
const A_L_ARRET = 5;
const OUBLI = 6;
/** Ce qui la fait retomber, en pixels par seconde carrée. */
const PESANTEUR = 330;
/** Elle s'arrête à cette distance d'un bord : la moitié de son dessin. */
const BORD_DE_BALLE = 3;
/** Contre le mur, plus près du bord que d'habitude ; ses pattes le touchent. */
const PRES_DU_MUR = 8;
/** Sous cette hauteur, une grimpe n'en vaut pas la peine. */
const GRIMPE_MIN = 10;
/** Combien d'images il suit une balle lancée : bien plus qu'elle ne roule. */
const PATIENCE = 400;
const AU_MUR: ReadonlySet<Instant['pose']> = new Set(['grimpe', 'accroche', 'chute']);

const borner = (x: number, min: number, max: number) => Math.min(Math.max(x, min), max);
/** La vitesse verticale après un rebond ; trop lente, elle se pose. */
const rebondir = (vy: number) => (Math.abs(vy) > 26 ? -vy * 0.66 : 0);

/** Combien de balles sont parties, toutes zones confondues : leur ordre. */
let lancers = 0;

/**
 * À qui revient la prochaine balle : au plus proche de la case parmi ceux qui ne jouent pas ; sinon à celui qui est
 * au mur ; tous au jeu, à celui qui a la sienne depuis le plus longtemps.
 */
export function aQuiLaBalle(vivants: Iterable<CompagnonVivant>): CompagnonVivant | undefined {
  const rang = (v: CompagnonVivant) => (v.auJeu ? 2 : v.auMur ? 1 : 0);
  const [premier] = [...vivants].sort(
    (a, b) => rang(a) - rang(b) || (rang(a) === 2 ? a.servi - b.servi : b.x - a.x),
  );
  return premier;
}

export class CompagnonVivant implements Vivant {
  /** Sa place, au centre ; sa hauteur dans un bond ; où il regarde. */
  x: number;
  y = 0;
  sens: Sens = 1;
  instant: Instant = { pose: 'assis', k: 0 };
  /** Combien d'images il a prises : la scène ne recompose que les nouvelles. */
  images = 0;
  balle: Balle | null = null;
  eclats: Eclat[] = [];
  /** Il a vu la balle : le « ! » au-dessus de lui, en ms restantes. */
  alerte = 0;
  /** Le rang de la dernière balle qu'on lui a lancée ; aucune, zéro. */
  servi = 0;
  du: number;

  private _robe: Robe;
  private readonly terrain: Terrain;
  private readonly alea: () => number;
  private readonly reveiller: () => void;
  private maintenant: number;
  private calme: boolean;
  private pile: Activite[];
  private occupe = false;
  private encore = false;
  /** Au mur, il lâche prise : touché, ou appelé par une balle. */
  private lache = false;
  /** La place qu'il rejoint pour s'écarter : deux qui s'écartent ensemble n'y vont pas tous les deux. */
  private promise: number | null = null;

  constructor(
    robe: Robe,
    terrain: Terrain,
    options: {
      maintenant?: number;
      calme?: boolean;
      alea?: () => number;
      /** Sa prochaine image vient plus tôt que prévu. */
      reveiller?: () => void;
    } = {},
  ) {
    this._robe = robe;
    this.terrain = terrain;
    this.alea = options.alea ?? Math.random;
    this.reveiller = options.reveiller ?? (() => {});
    this.maintenant = options.maintenant ?? 0;
    this.du = this.maintenant;
    this.calme = options.calme ?? false;
    this.x = this.libre(this.entre(this.min, this.max));
    this.pile = [this.vie()];
  }

  get robe(): Robe {
    return this._robe;
  }
  get animal(): Animal {
    return ROBES[this._robe];
  }
  get min(): number {
    return MARGE;
  }
  /** Le bord droit, ou le flanc de la case : il ne passe ni devant, ni derrière elle. */
  get max(): number {
    const { largeur, obstacle } = this.terrain;
    return Math.max(MARGE, (obstacle?.flanc ?? largeur) - MARGE);
  }
  /** Il grimpe, s'accroche, ou tombe. */
  get auMur(): boolean {
    return AU_MUR.has(this.instant.pose);
  }
  /** Il a une balle : il joue avec, ou elle vole vers lui. */
  get auJeu(): boolean {
    return !!this.balle && (this.occupe || !!this.balle.lancee);
  }
  get vif(): boolean {
    return this.eclats.length > 0 || this.enMouvement;
  }
  private get enMouvement(): boolean {
    const b = this.balle;
    return !!b && !b.tenue && (b.y > 0 || Math.abs(b.vx) >= A_L_ARRET);
  }

  /* ---------- Le temps ---------- */

  avancer(maintenant: number, ms: number): boolean {
    this.maintenant = maintenant;
    let change = false;
    for (let garde = 0; this.du <= maintenant && garde < 20; garde++) {
      const activite = this.pile.at(-1) ?? this.vie();
      const { done, value } = activite.next();
      change = true;
      if (!done) this.du = this.fin(value);
      else if (this.pile.length > 1) this.pile.pop();
      else this.pile = [this.vie()];
    }
    if (this.balle && !this.balle.tenue) {
      if (this.enMouvement) change = true;
      for (let t = 0; t < ms && this.balle; t += GRAIN) this.rouler(Math.min(GRAIN, ms - t) / 1000);
      if (!this.balle) change = true;
    }
    if (this.eclats.length > 0) {
      for (const e of this.eclats) {
        e.t += ms;
        e.x += (e.vx * ms) / 1000;
        e.y += (e.vy * ms) / 1000;
      }
      this.eclats = this.eclats.filter((e) => e.t < e.vie);
      change = true;
    }
    if (this.alerte > 0) {
      this.alerte -= ms;
      if (this.alerte <= 0) change = true;
    }
    return change;
  }

  patienter(ms: number): void {
    this.maintenant += ms;
    this.du += ms;
  }

  /** Une image calme finit sur le pas commun ; une image vive garde son allure. */
  private fin(ms: number): number {
    if (ms < 90) return this.du + GRAIN * Math.max(2, Math.round(ms / GRAIN));
    return (Math.ceil(this.du / PAS) + Math.max(1, Math.round(ms / PAS))) * PAS;
  }

  private toutDeSuite(): void {
    this.du = this.maintenant;
    this.reveiller();
  }

  /* ---------- Ce qui lui arrive ---------- */

  /** Une autre robe se change sur place ; un autre animal s'assoit à la même place. */
  habiller(robe: Robe): void {
    if (robe === this._robe) return;
    const avant = this.animal;
    this._robe = robe;
    if (this.animal !== avant) this.recommencer();
  }

  /** Le système demande moins de mouvement, ou ne le demande plus. */
  mettreAuCalme(calme: boolean): void {
    if (calme === this.calme) return;
    this.calme = calme;
    this.recommencer();
  }

  /** La zone a changé de taille : il reste à l'intérieur ; trop haut au mur, il lâche prise. */
  rentrer(): void {
    if (!this.auMur) this.x = borner(this.x, this.min, this.max);
    else if (this.y > (this.terrain.mur ?? 0)) this.lache = true;
    const loin = this.terrain.largeur - BORD_DE_BALLE;
    if (this.balle) this.balle.x = borner(this.balle.x, BORD_DE_BALLE, loin);
  }

  /**
   * Une balle part de la case pour lui, aux trois quarts au moins de la hauteur libre. Il jouait déjà : la sienne repart, et
   * le jeu reprend au début ; il dormait ou se lavait : il se lève ; il est au mur : il lâche prise, puis court après.
   */
  recevoir(depart: { x: number; y: number }, hauteur: number): void {
    if (this.calme) return;
    const vx = -this.entre(60, 105);
    const vy = Math.sqrt(2 * PESANTEUR * hauteur * this.entre(0.75, 1));
    this.balle = { ...depart, vx, vy, tenue: false, lancee: true, roule: 0, repos: 0 };
    this.servi = ++lancers;
    if (this.auMur) {
      this.lache = true;
      this.reveiller();
      return;
    }
    this.y = 0; // il bondissait
    this.encore = false;
    this.promise = null;
    this.occupe = true;
    this.pile = [this.vie(), this.chasser()];
    this.toutDeSuite();
  }

  /** La souris l'effleure : un coup de patte de son côté, puis il reprend ce qu'il faisait. */
  surprendre(cote: Sens): void {
    if (this.calme || this.occupe || this.auMur || this.instant.pose === 'sieste') return;
    this.empiler(this.donnerUnCoupDePatte(cote));
  }

  /** Une caresse : trois cœurs, que rien ne masque, et un ronronnement. Endormi, un cœur, et il dort encore. Au mur, il tombe. */
  caresser(): void {
    if (this.auMur) {
      this.lache = true;
      this.reveiller();
      return;
    }
    this.alerte = 0;
    if (this.instant.pose === 'sieste') {
      this.semer('coeur', 1);
      this.reveiller();
      return;
    }
    this.semer('coeur', 3);
    if (!this.occupe) {
      this.empiler(this.ronronner());
      return;
    }
    // Pris par un coup de patte ou une autre caresse, il ronronne après ; pendant un jeu, il ne lâche pas sa balle.
    if (!this.balle) this.encore = true;
    this.reveiller();
  }

  private recommencer(): void {
    this.y = 0;
    this.balle = null;
    this.promise = null;
    this.alerte = 0;
    this.occupe = false;
    this.pile = [this.vie()];
    this.poser('assis');
    this.toutDeSuite();
  }

  private empiler(activite: Activite): void {
    this.occupe = true;
    this.pile.push(this.puisReprendre(activite));
    this.toutDeSuite();
  }
  private *puisReprendre(activite: Activite): Activite {
    yield* activite;
    if (this.encore) yield* this.ronronner();
    this.occupe = false;
  }

  /* ---------- Ses moyens ---------- */

  private poser(pose: Instant['pose'], k = 0, air: Air = {}): void {
    this.instant = { pose, k, ...air };
    this.images++;
  }
  private entre(a: number, b: number): number {
    return a + this.alea() * (b - a);
  }
  private un<T>(...choix: readonly [T, ...T[]]): T {
    return enBoucle(choix, Math.floor(this.alea() * choix.length));
  }

  /** La place libre la plus proche ; la zone pleine, celle qu'il voulait. */
  private libre(voulue: number): number {
    const autres: number[] = [];
    for (const v of this.terrain.vivants) {
      if (v === this || v.y > 0) continue;
      autres.push(v.x);
      if (v.promise !== null) autres.push(v.promise);
    }
    const pris = (x: number) => autres.some((a) => Math.abs(a - x) < ECART);
    const place = Math.round(borner(voulue, this.min, this.max));
    for (let d = 0; d < this.terrain.largeur; d++) {
      for (const x of [place - d, place + d]) {
        if (x >= this.min && x <= this.max && !pris(x)) return x;
      }
    }
    return place;
  }

  private semer(sorte: 'coeur' | 'poussiere', combien: number): void {
    const { x, y } = this;
    for (let i = 0; i < combien; i++) {
      if (sorte === 'coeur') {
        const depart = { x: x + this.entre(-7, 7), y: y + 17 + i * 2 };
        this.eclats.push({
          sorte,
          ...depart,
          vx: 0,
          vy: this.entre(9, 14),
          t: -i * 130,
          vie: 900,
        });
      } else {
        const cote = i % 2 ? 1 : -1;
        const depart = { x: x + cote * this.entre(3, 8), y: y + 1 };
        const vx = cote * this.entre(8, 16);
        this.eclats.push({ sorte, ...depart, vx, vy: this.entre(3, 9), t: 0, vie: 330 });
      }
    }
  }

  /* ---------- Ce qu'il fait ---------- */

  private *vie(): Activite {
    while (this.calme) {
      this.poser('assis');
      yield 4000;
    }
    yield* this.seTenirAssis(2600);
    for (;;) yield* this.choisir();
  }

  private *choisir(): Activite {
    if (yield* this.sEcarter()) return;
    const bord = this.x <= this.min + 2 ? -1 : this.x >= this.max - 2 ? 1 : 0;
    const d = this.alea();
    if (bord < 0 && d < 0.5 && this.saitGrimper) return yield* this.grimper();
    if (d < 0.14) return yield* this.dormir(this.entre(7000, 12_000));
    if (d < 0.3) return yield* this.seLaver(this.un(2, 3, 4));
    if (d < 0.45) return yield* this.seTenirAssis(this.entre(2500, 5000));
    if (d < 0.5 && this.terrain.largeur > 90) return yield* this.jouer();
    const but = this.but(bord);
    const e = this.alea();
    if (e < 0.2 && Math.abs(but - this.x) > 60) yield* this.courir(but);
    else yield* this.marcher(but, e > 0.75 ? 2 : 1);
  }

  /** Quelqu'un est déjà là : il trotte jusqu'à la place libre la plus proche. */
  private *sEcarter(): Generator<number, boolean, undefined> {
    const place = this.libre(this.x);
    if (Math.abs(place - this.x) <= 2) return false;
    // Autour d'une case, ils finissent souvent leur jeu ensemble.
    if (this.terrain.obstacle) this.promise = place;
    yield* this.marcher(place, 2);
    this.promise = null;
    return true;
  }

  /** Depuis un bord, l'autre ; du milieu, un bord ou n'importe où. */
  private but(bord: -1 | 0 | 1): number {
    if (bord) return bord > 0 ? this.min : this.max;
    const ailleurs = this.entre(this.min, this.max);
    return this.un(this.min, this.max, ailleurs);
  }

  private *seTenirAssis(ms: number): Activite {
    for (let t = 0; t < ms; ) {
      const d = this.alea();
      const yeux = this.un<Yeux>('ouverts', 'ouverts', 'face', 'gauche', 'haut');
      if (d < 0.3) {
        this.poser('assis', 0, { yeux: 'fermes' });
        yield 130;
        t += 130;
      } else if (d < 0.42) {
        for (const oreilles of [true, false, true]) {
          this.poser('assis', 0, { oreilles });
          yield 80;
          t += 80;
        }
      }
      const n = Math.round(this.entre(5, 12));
      const bat = this.alea() < 0.5 ? 0.5 : 0;
      for (let i = 0; i < n && t < ms; i++) {
        const teteY = i % 12 > 7 ? -1 : 0;
        this.poser('assis', 0, { yeux, bout: bat * Math.sin(i * 1.3), teteY });
        yield 110;
        t += 110;
      }
    }
  }

  private *seTourner(vers: Sens): Activite {
    if (vers === this.sens) return;
    this.poser('debout', 0, { yeux: 'face' });
    yield 90;
    this.sens = vers;
    this.poser('debout', 0, { yeux: 'face' });
    yield 80;
  }

  /** Au pas, ou au trot : deux images d'un coup, au même rythme ; une patte posée ne glisse pas. */
  private *marcher(vers: number, allure: 1 | 2): Activite {
    const but = borner(vers, this.min, this.max);
    if (Math.abs(but - this.x) < 3) return;
    const sens: Sens = but > this.x ? 1 : -1;
    yield* this.seTourner(sens);
    for (let k = 2; (but - this.x) * sens > 0; k += allure) {
      this.poser('marche', k, { yeux: k % 37 === 20 ? 'fermes' : 'ouverts' });
      yield PAS;
      for (let i = 0; i < allure; i++) this.x += sens * enBoucle(AVANCE, k + i);
    }
    this.x = borner(this.x, this.min, this.max);
    this.poser('debout');
    yield 160;
  }

  private *courir(but: number): Activite {
    const sens: Sens = but > this.x ? 1 : -1;
    yield* this.seTourner(sens);
    this.poser('ramasse', 0, { yeux: 'ronds' });
    yield 110;
    this.semer('poussiere', 3);
    for (let k = 4; (but - this.x) * sens > 3; k++) {
      this.poser('course', k);
      yield 78;
      this.x += sens * FOULEE;
      if (this.x < this.min || this.x > this.max) break;
    }
    this.x = borner(this.x, this.min, this.max);
    this.poser('ramasse', 0, { yeux: 'ouverts' });
    this.semer('poussiere', 2);
    yield 130;
  }

  /** Seul le chat se lave ; le chien et le renard restent assis, langue sortie. */
  private *seLaver(fois: number): Activite {
    if (this.animal === 'chat') {
      for (let i = 0; i < fois * 4; i++) {
        this.poser('toilette', i);
        yield 125;
      }
      return;
    }
    for (let i = 0; i < fois * 5; i++) {
      const yeux = i % 9 === 4 ? 'fermes' : 'ouverts';
      this.poser('assis', 0, { langue: i % 2 === 1, yeux, bout: 0.3 * Math.sin(i) });
      yield 150;
    }
  }

  private *dormir(ms: number): Activite {
    // Il tourne sur lui-même avant de se coucher.
    for (let i = 0; i < 2; i++) {
      this.poser('debout', 0, { yeux: 'fermes' });
      yield 140;
      this.sens = this.sens === 1 ? -1 : 1;
    }
    this.poser('ramasse', 0, { yeux: 'fermes' });
    yield 200;
    for (let t = 0, i = 0; t < ms; i++, t += 850) {
      this.poser('sieste', i, { oreilles: i % 6 === 4 });
      if (i % 2) {
        const depart = { x: this.x + this.sens * 6, y: 11, vx: this.sens * 3, vy: 7 };
        this.eclats.push({ sorte: 'sommeil', ...depart, t: 0, vie: 1500 });
      }
      yield 850;
    }
    this.poser('ramasse', 0, { yeux: 'fermes', teteY: 1 });
    yield 350;
    this.poser('debout', 0, { yeux: 'fermes' });
    yield 300;
  }

  private get saitGrimper(): boolean {
    return this.animal === 'chat' && (this.terrain.mur ?? 0) >= GRIMPE_MIN;
  }

  /** Au mur de gauche : il le regarde, grimpe, s'accroche, tourne la tête, cherche l'appui, et retombe. */
  private *grimper(): Activite {
    this.lache = false;
    yield* this.seTourner(-1);
    this.x = PRES_DU_MUR;
    for (let i = 0; i < 5; i++) {
      this.poser('assis', 0, { yeux: 'haut', bout: 0.5 * Math.sin(i * 1.6) });
      yield 130;
    }
    const haut = Math.max(GRIMPE_MIN, Math.min(this.terrain.mur ?? 0, this.entre(24, 62)));
    for (let k = 0; this.y < haut && !this.lache; k++) {
      this.poser('grimpe', k);
      this.y += 2;
      yield 115;
    }
    const n = this.lache ? 0 : Math.round(this.entre(16, 30));
    for (let i = 0; i < n && !this.lache; i++) {
      const yeux = i % 9 === 8 ? 'fermes' : i < n * 0.5 ? 'gauche' : 'bas';
      this.poser('accroche', 0, { yeux, gigote: i > n * 0.7 && i % 2 === 1 });
      yield 125;
    }
    yield* this.tomber();
  }

  /** Il se reçoit sur ses pattes. Une balle l'appelait : il court après ; sinon il se lave, comme si de rien n'était. */
  private *tomber(): Activite {
    this.poser('chute');
    yield 90;
    for (let k = 0, v = 1.6; this.y > 0; k++, v += 1.6) {
      this.y = Math.max(0, this.y - v);
      this.x += 1.5;
      this.poser('chute', k);
      yield 45;
    }
    this.x = borner(Math.round(this.x), this.min, this.max);
    this.sens = 1;
    this.semer('poussiere', 6);
    this.poser('ramasse', 0, { yeux: 'plisses', teteY: 1 });
    yield 260;
    if (this.balle?.lancee) {
      this.occupe = true;
      return yield* this.chasser();
    }
    this.poser('ramasse', 0, { yeux: 'plisses' });
    yield 420;
    this.poser('debout', 0, { yeux: 'fermes' });
    yield 160;
    yield* this.sEcarter();
    yield* this.seTenirAssis(900);
    yield* this.seLaver(2);
  }

  private *donnerUnCoupDePatte(cote: Sens): Activite {
    this.sens = cote;
    for (let fois = 0; fois < 2; fois++) {
      for (const [k, ms] of [
        [0, 70],
        [1, 110],
        [2, 80],
      ] as const) {
        this.poser('patte', k);
        yield ms;
      }
    }
    this.poser('assis', 0, { yeux: 'ronds' });
    yield 260;
  }

  private *ronronner(): Activite {
    do {
      this.encore = false;
      for (let i = 0; i < 9; i++) {
        const teteY = i % 4 < 2 ? -1 : 0;
        this.poser('assis', 0, { yeux: 'heureux', teteY, bout: 0.6 * Math.sin(i) });
        yield 110;
      }
    } while (this.encore);
  }

  /* ---------- La balle ---------- */

  /** Il sort sa balle tout seul, de temps en temps. */
  private *jouer(): Activite {
    const cote = this.x > this.terrain.largeur / 2 ? -1 : 1;
    const vx = cote * this.entre(50, 80);
    this.balle = { x: this.x + cote * 10, y: 8, vx, vy: 60, tenue: false, roule: 0, repos: 0 };
    this.occupe = true;
    yield* this.chasser();
  }

  private rouler(s: number): void {
    const b = this.balle;
    if (!b) return;
    const { largeur, obstacle } = this.terrain;
    const avant = b.y;
    b.vy -= PESANTEUR * s;
    b.x += b.vx * s;
    b.y += b.vy * s;
    b.roule += b.vx * s;
    if (b.y < 0) {
      b.y = 0;
      b.vy = rebondir(b.vy);
      b.vx *= 0.9;
    }
    if (b.y === 0) b.vx *= 0.42 ** s;
    const loin = largeur - BORD_DE_BALLE;
    if (b.x < BORD_DE_BALLE || b.x > loin) {
      b.x = borner(b.x, BORD_DE_BALLE, loin);
      b.vx *= -0.7;
    }
    if (obstacle && b.x > obstacle.flanc - BORD_DE_BALLE && b.y < obstacle.toit) {
      if (avant >= obstacle.toit) {
        // Retombée sur la case, elle roule de son toit : personne ne pourrait l'y prendre.
        b.y = obstacle.toit;
        b.vy = rebondir(b.vy);
        b.vx = -Math.max(30, Math.abs(b.vx));
      } else {
        b.x = obstacle.flanc - BORD_DE_BALLE;
        b.vx = -Math.abs(b.vx) * 0.7;
      }
    }
    b.repos = Math.abs(b.vx) < A_L_ARRET && b.y === 0 ? b.repos + s : 0;
    if (b.repos > OUBLI && !this.occupe) this.balle = null;
  }

  private *chasser(): Activite {
    if (!this.balle) return;
    const lancee = !!this.balle.lancee;
    this.alerte = 700;
    this.sens = this.balle.x < this.x ? -1 : 1;
    this.poser('assis', 0, { yeux: 'ronds' });
    yield 240;
    for (let tour = 0; tour < 3 && this.balle; tour++) {
      yield* this.rattraper();
      const b: Balle | null = this.balle;
      if (!b) break;
      Object.assign(b, { tenue: true, lancee: false });
      this.x = Math.round(this.x);
      const n = Math.round(this.entre(14, 24));
      for (let i = 0; i < n; i++) {
        this.poser('balle', i);
        yield 130;
      }
      const vx = this.sens * this.entre(45, 80);
      const vy = this.entre(40, 75);
      Object.assign(b, { tenue: false, x: this.x + this.sens * 12, y: 2, vx, vy, repos: 0 });
      this.poser('patte', 1);
      yield 150;
      this.poser('patte', 2);
      yield 220;
    }
    this.occupe = false;
    // Une balle lancée l'a mené loin de sa place : peut-être sur celle d'un autre.
    if (lancee) yield* this.sEcarter();
    yield* this.seTenirAssis(1600);
  }

  /**
   * Il court après elle, s'approche, et bondit quand elle ralentit. La sienne ne va pas loin : il se lasse vite. Une balle
   * lancée rebondit longtemps : il la suit jusqu'au bout, sans quoi elle sauterait de loin entre ses pattes.
   */
  private *rattraper(): Activite {
    for (let g = 0; this.balle && g < (this.balle.lancee ? PATIENCE : 90); g++) {
      const b = this.balle;
      const sens: Sens = b.x < this.x ? -1 : 1;
      const loin = Math.abs(b.x - this.x);
      if (loin < PORTEE && b.y < 9) return;
      if (loin > 34) {
        this.sens = sens;
        this.poser('course', g);
        yield 78;
        this.x = borner(this.x + sens * FOULEE, this.min, this.max);
        if (this.x === this.min || this.x === this.max) yield 60;
        continue;
      }
      if (Math.abs(b.vx) < 30 && b.y < 4 && loin > 15) return yield* this.bondir(sens);
      this.sens = sens;
      this.poser('marche', g);
      yield 60;
      if (loin > 12) {
        this.x = borner(this.x + sens * enBoucle(AVANCE, g) * 1.6, this.min, this.max);
      }
    }
  }

  /** L'arrière-train se dandine, la tête reste fixe, puis il saute sur la balle. */
  private *bondir(sens: Sens): Activite {
    this.sens = sens;
    for (let i = 0; i < 8; i++) {
      const dandine = enBoucle([-1, 0, 1, 0], i);
      this.poser('ramasse', 0, { yeux: 'ronds', dandine, bout: 0.6 * Math.sin(i * 1.5) });
      yield i < 4 ? 85 : 60;
    }
    const but = this.balle ? this.balle.x - sens * 9 : this.x + sens * 14;
    const pas = (but - this.x) / 5;
    for (const [y, pente, k] of [
      [3, -0.25, 5],
      [6, -0.1, 0],
      [7, 0, 0],
      [5, 0.15, 1],
      [0, 0, 1],
    ] as const) {
      this.y = y;
      this.poser('course', k, { pente });
      this.x += pas;
      yield 60;
    }
    this.y = 0;
    this.x = borner(this.x, this.min, this.max);
  }
}
