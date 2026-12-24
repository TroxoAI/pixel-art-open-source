// L'IMAGE D'UN COMPAGNON : les calques d'une pose empilés, leurs plis, leur contour, puis les couleurs de sa robe ; et la
// queue, qui suit le corps avec son inertie. Aucune toile ici : une image est une grille de pixels.
import { ROBES, type Robe } from './animaux';
import { type Calque, type CibleDeQueue, poseDe, type TraitDeQueue } from './dessins';
import { couleurDe, type Fond, LES_ROBES } from './robes';

/** La grille d'une image ; le centre du compagnon et la ligne du sol y sont fixes. */
export const LARGEUR = 44;
export const HAUTEUR = 40;
export const CENTRE = 22;
export const SOL = 32;
const TAILLE = LARGEUR * HAUTEUR;

/** Une image : un nombre par pixel, dans l'ordre d'une `ImageData` ; zéro, c'est vide. */
export type Image = Uint32Array<ArrayBuffer>;

/** Une patte du côté caché prend l'ombre de sa couleur. */
const A_L_OMBRE: Readonly<Record<string, string>> = {
  d: 'q',
  A: 'b',
  S: 'q',
  a: 'b',
  c: 'b',
  b: 'q',
  s: 'q',
  w: 'v',
  1: '2',
  y: 'q',
};
/** Un calque posé par-dessus assombrit ce qu'il touche : un pli, pas un contour. */
const PLIE: Readonly<Record<string, string>> = {
  d: 'y',
  A: 'y',
  S: 'y',
  a: 'y',
  b: 'y',
  c: 'y',
  s: 'y',
  q: 'x',
  w: 'z',
  v: 'z',
  1: 'z',
  2: 'z',
  3: 'z',
  7: 'z',
  y: 'y',
  z: 'z',
};
/** Ce qu'une tache recouvre : le poil, jamais les yeux ni les pattes. */
const POIL = new Set(['c', 'a', 'b', 'q', 's', 'y']);

/** Les lettres d'une image : les calques dans l'ordre, puis un contour d'un pixel. */
export function assembler(calques: readonly Calque[], robe: Robe, pente = 0): string[] {
  const grille = new Array<string>(TAILLE).fill('');
  const rangs = new Int8Array(TAILLE).fill(-1);
  const { tache } = LES_ROBES[robe];

  calques.forEach((calque, rang) => {
    const { dessin, partie, pivot, pli } = calque;
    const poses: [number, string][] = [];
    dessin.forEach((ligne, y) => {
      for (let x = 0; x < ligne.length; x++) {
        let lettre = ligne.charAt(x);
        if (lettre === '.') continue;
        const px = CENTRE + calque.x + x;
        const py = SOL + calque.y + y + Math.round(pente * (pivot ?? calque.x + x));
        if (px < 1 || py < 1 || px >= LARGEUR - 1 || py >= HAUTEUR - 1) continue;
        if (calque.loin) lettre = A_L_OMBRE[lettre] ?? lettre;
        if (tache && partie && POIL.has(lettre)) {
          const t = tache(partie, x / ligne.length, y / dessin.length);
          if (t) lettre = `${t}:${lettre}`;
        }
        poses.push([py * LARGEUR + px, lettre]);
      }
    });

    if (pli) {
      const siens = new Set(poses.map(([i]) => i));
      for (const [i] of poses) {
        for (const voisin of [i - 1, i + 1, i - LARGEUR, i + LARGEUR]) {
          const dessous = rangs[voisin] ?? -1;
          if (siens.has(voisin) || dessous < 0 || (pli !== true && !pli.includes(dessous)))
            continue;
          const lettre = grille[voisin] ?? '';
          grille[voisin] = lettre.length > 1 ? `${lettre.charAt(0)}:y` : (PLIE[lettre] ?? lettre);
        }
      }
    }
    for (const [i, lettre] of poses) {
      grille[i] = lettre;
      rangs[i] = rang;
    }
  });

  const finie = grille.slice();
  for (let i = LARGEUR; i < TAILLE - LARGEUR; i++) {
    if (grille[i]) continue;
    if (grille[i - 1] || grille[i + 1] || grille[i - LARGEUR] || grille[i + LARGEUR])
      finie[i] = 'x';
  }
  return finie;
}

/** `#rrggbb` dans l'ordre d'une `ImageData` : opaque, bleu, vert, rouge. */
function enPixel(couleur: string): number {
  const n = Number.parseInt(couleur.slice(1), 16);
  return (0xff000000 | ((n & 0xff) << 16) | (n & 0xff00) | (n >> 16)) >>> 0;
}

const palettes = new Map<string, Map<string, number>>();
/** Le pixel d'une lettre, gardé pour chaque robe et chaque fond ; une lettre sans couleur est vide. */
export function pixelDe(robe: Robe, lettre: string, fond: Fond): number {
  const cle = `${robe} ${fond}`;
  const palette = palettes.get(cle) ?? new Map<string, number>();
  palettes.set(cle, palette);
  const garde = palette.get(lettre);
  if (garde !== undefined) return garde;
  const couleur = couleurDe(robe, lettre, fond);
  const pixel = couleur ? enPixel(couleur) : 0;
  palette.set(lettre, pixel);
  return pixel;
}

/** L'image d'une pose, aux couleurs d'une robe. */
export function composer(calques: readonly Calque[], robe: Robe, fond: Fond, pente = 0): Image {
  const image = new Uint32Array(TAILLE);
  assembler(calques, robe, pente).forEach((lettre, i) => {
    if (lettre) image[i] = pixelDe(robe, lettre, fond);
  });
  return image;
}

/** La tête seule d'une robe, avec son contour : une pastille pour choisir une robe. */
export const TETE = { largeur: 13, hauteur: 11 } as const;
export function composerLaTete(robe: Robe, fond: Fond): Image {
  const tete = poseDe(ROBES[robe], { pose: 'assis' }).calques.filter((c) => c.partie === 'tete');
  const entiere = composer(tete, robe, fond);
  const image = new Uint32Array(TETE.largeur * TETE.hauteur);
  for (let y = 0; y < TETE.hauteur; y++) {
    const debut = (y + SOL - 19) * LARGEUR + CENTRE - 6;
    image.set(entiere.subarray(debut, debut + TETE.largeur), y * TETE.largeur);
  }
  return image;
}

/** La longueur d'un segment de la queue, en pixels. */
const SEGMENT = 1.35;

/** La queue : une chaîne de segments. Chacun rejoint sa place en plusieurs images, le bout plus tard que la racine. */
export class Queue {
  private angles: number[] | null = null;
  private vitesses: number[] = [];
  private readonly trait: TraitDeQueue;

  constructor(trait: TraitDeQueue) {
    this.trait = trait;
  }

  get posee(): boolean {
    return this.angles !== null;
  }

  /** Une image de plus vers ce que la pose demande ; la première s'y pose d'un coup. */
  suivre({ angle, pres, loin, onde = 0, phase = 0, pointe = 0 }: CibleDeQueue): void {
    const { segments } = this.trait;
    const but: number[] = [];
    let a = angle;
    for (let i = 0; i < segments; i++) {
      const t = i / (segments - 1);
      a +=
        (t < 0.5 ? pres : loin) +
        onde * (0.4 + t) * Math.sin(phase - i * 0.7) +
        (t > 0.6 ? pointe * t : 0);
      but.push(a);
    }
    const avant = this.angles;
    if (!avant) {
      this.angles = but;
      this.vitesses = but.map(() => 0);
      return;
    }
    this.vitesses = this.vitesses.map((v, i) => {
      const t = i / (segments - 1);
      return v * (0.25 + 0.2 * t) + ((but[i] ?? 0) - (avant[i] ?? 0)) * (0.62 - 0.28 * t);
    });
    this.angles = avant.map((angleAvant, i) => angleAvant + (this.vitesses[i] ?? 0));
  }

  /** Son calque, attaché à cette racine ; elle ne descend pas sous le sol. */
  calque([racineX, racineY]: readonly [number, number], sol: number): Calque {
    const { segments, grosse } = this.trait;
    const plancher = sol - (grosse ? 2 : 1);
    const cases = new Map<string, string>();
    let x = racineX;
    let y = racineY;
    (this.angles ?? []).forEach((a, i) => {
      const large = grosse && i > 1 && i < segments - 1;
      const lettre = i >= segments - (grosse ? 2 : 1) ? '7' : i % 3 === 2 ? 'S' : 'A';
      for (let k = 0; k < 3; k++) {
        x += (Math.cos(a) * SEGMENT) / 3;
        y = Math.min(y - (Math.sin(a) * SEGMENT) / 3, plancher);
        const [cx, cy] = [Math.round(x), Math.round(y)];
        for (const dx of large ? [-1, 0, 1, 2] : [0, 1]) {
          for (const dy of large ? [-1, 0, 1, 2] : [0, 1]) {
            const coin = (dx === -1 || dx === 2) && (dy === -1 || dy === 2);
            if (!(large && coin)) cases.set(`${cx + dx},${cy + dy}`, lettre);
          }
        }
      }
    });
    const points = [...cases].map(([ou, lettre]) => {
      const [px = 0, py = 0] = ou.split(',').map(Number);
      return { px, py, lettre };
    });
    const gauche = Math.min(...points.map((p) => p.px));
    const haut = Math.min(...points.map((p) => p.py));
    const droite = Math.max(...points.map((p) => p.px));
    const bas = Math.max(...points.map((p) => p.py));
    const lignes = Array.from({ length: bas - haut + 1 }, () =>
      new Array<string>(droite - gauche + 1).fill('.'),
    );
    for (const { px, py, lettre } of points) lignes[py - haut]?.splice(px - gauche, 1, lettre);
    return { dessin: lignes.map((l) => l.join('')), x: gauche, y: haut, pivot: racineX };
  }
}
