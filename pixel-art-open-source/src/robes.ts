// LES ROBES : le nom et les couleurs de chacune des quinze. Une lettre d'un dessin (`dessins.ts`) est une couleur d'ici. Une
// robe sombre prend un contour clair sur un fond sombre.
import type { Animal, Robe } from './animaux';

/** Le fond derrière un compagnon : celui de la page. */
export type Fond = 'sombre' | 'clair';

/** La partie d'un dessin qu'une robe tachetée colore à part. */
export type Partie = 'tete' | 'corps';
type Tache = 'r' | 'n';

interface DessinDeRobe {
  /** Son nom, à montrer dans un choix de robes. */
  nom: string;
  couleurs: Readonly<Record<string, string>>;
  /** Le contour sur un fond sombre. */
  contourClair?: string;
  /** La tache (rousse, noire) à cet endroit d'une partie, de 0 à 1 dans chaque sens. */
  tache?: (partie: Partie, u: number, v: number) => Tache | null;
}

export const NOMS_DES_ANIMAUX: Readonly<Record<Animal, string>> = {
  chat: 'Chat',
  chien: 'Chien',
  renard: 'Renard',
};

/** La balle : le rouge, son ombre, son éclat. La même partout, et sans être criarde. */
export const BALLE_ROUGE: Readonly<Record<string, string>> = {
  R: '#cf4a40',
  O: '#93312b',
  E: '#eda69d',
};

/** Les yeux, l'éclat, la langue, l'oreille, le nez, le cœur et la balle ; une robe en change ce qu'elle veut. */
const COMMUNES = {
  u: '#20120e',
  k: '#20120e',
  h: '#ffffff',
  t: '#ee7d8c',
  i: '#f2a7a0',
  n: '#e06a78',
  o: '#e4576f',
  p: '#f59aa9',
  ...BALLE_ROUGE,
};

type Pelage = readonly [string, string, string, string, string, string, string];
type Plastron = readonly [string, string, string];

/**
 * Le pelage : la lumière, le poil, son ombre, la même au loin, la rayure, le pli, le contour. Le plastron : clair, à
 * l'ombre, plié ; les pattes, le museau et le bout de la queue le suivent.
 */
function robe(
  nom: string,
  [c, a, b, q, s, y, x]: Pelage,
  [w, v, z]: Plastron,
  plus: Readonly<Record<string, string>> = {},
): DessinDeRobe {
  const pelage = { c, a, b, q, s, y, x, w, v, z, 1: w, 2: v, 3: w, A: a, S: s, 7: w };
  return { nom, couleurs: { ...COMMUNES, ...pelage, ...plus } };
}

const dans = (u: number, v: number, cx: number, cy: number, rx: number, ry: number) =>
  ((u - cx) / rx) ** 2 + ((v - cy) / ry) ** 2 < 1;

/** Le tricolore : une joue noire, l'autre rousse ; une tache rousse et une noire sur le dos. */
function tacheTricolore(partie: Partie, u: number, v: number): Tache | null {
  if (partie === 'tete') return v >= 0.6 ? null : u < 0.42 ? 'n' : u > 0.62 ? 'r' : null;
  if (dans(u, v, 0.18, 0.25, 0.22, 0.5)) return 'r';
  return dans(u, v, 0.56, 0.12, 0.2, 0.42) ? 'n' : null;
}

export const LES_ROBES: Readonly<Record<Robe, DessinDeRobe>> = {
  roux: robe(
    'Roux',
    ['#f8bd6b', '#ea9640', '#c56d27', '#a85a22', '#b2561d', '#9a4a1b', '#2b130b'],
    ['#fff3df', '#dfbf97', '#b98a62'],
  ),
  tigre: robe(
    'Tigré',
    ['#c3c6c9', '#9ba0a6', '#737882', '#5c616b', '#4e525c', '#4a4e59', '#15171c'],
    ['#f5f3ee', '#c2c4c7', '#8d9098'],
  ),
  noir: {
    ...robe(
      'Noir',
      ['#5d5a74', '#403e50', '#2f2d3c', '#23212d', '#353344', '#232130', '#0b0a10'],
      ['#454357', '#33313f', '#232130'],
      { u: '#ffd94a', 3: '#4d4a5e', n: '#8a6470', i: '#8d6676', 7: '#403e50', k: '#a09cb8' },
    ),
    contourClair: '#77748f',
  },
  smoking: {
    ...robe(
      'Smoking',
      ['#5d5a74', '#403e50', '#2f2d3c', '#23212d', '#353344', '#232130', '#0b0a10'],
      ['#fbf8f2', '#c9c5cd', '#8b8796'],
      { u: '#b8e06a', k: '#a09cb8', i: '#d99aa4' },
    ),
    contourClair: '#77748f',
  },
  siamois: robe(
    'Siamois',
    ['#fdf3e2', '#efdcc0', '#cdb18c', '#a98a6c', '#e6cfae', '#a98a6c', '#2c1c17'],
    ['#fbf0de', '#dcc4a2', '#a98a6c'],
    {
      1: '#5a4238',
      2: '#46322b',
      3: '#6d5145',
      7: '#46322b',
      A: '#5a4238',
      S: '#513b32',
      u: '#3f9be6',
      k: '#5a4238',
      n: '#2e1f1a',
      i: '#7d5a54',
    },
  ),
  chartreux: robe(
    'Chartreux',
    ['#a9b8cb', '#8495ac', '#64748b', '#546378', '#7a8ba2', '#526178', '#161c27'],
    ['#9cacc1', '#7888a0', '#526178'],
    { 3: '#a9b7ca', n: '#4c5468', u: '#ffb84d', k: '#2f3a4c', 7: '#8495ac', i: '#d3a6b0' },
  ),
  blanc: robe(
    'Blanc',
    ['#ffffff', '#f3f1ee', '#cfcfd7', '#b9bac6', '#e6e4e3', '#a9aab8', '#34364a'],
    ['#ffffff', '#d3d3db', '#a9aab8'],
    { n: '#ec8b98', i: '#f7bcc0', u: '#3a3f58' },
  ),
  tricolore: {
    ...robe(
      'Tricolore',
      ['#fffdf8', '#f8efe1', '#d3c0a9', '#b7a28c', '#f1e4d0', '#a68c78', '#2a1b16'],
      ['#fffaf0', '#dccab2', '#a68c78'],
      { A: '#ea9640', S: '#403e50', 7: '#403e50' },
    ),
    tache: tacheTricolore,
  },
  fauve: robe(
    'Fauve',
    ['#f2cd93', '#e0ab66', '#b98045', '#96653a', '#e0ab66', '#a06c38', '#2b1a10'],
    ['#fff3df', '#dfc39c', '#b98f62'],
    { d: '#a5672f', n: '#2a1a18' },
  ),
  blancbrun: robe(
    'Blanc et brun',
    ['#ffffff', '#f6efe4', '#d5c6b2', '#b8a58e', '#f6efe4', '#b09c86', '#33231a'],
    ['#ffffff', '#d5c6b2', '#b09c86'],
    { d: '#a86532', n: '#2a1a18' },
  ),
  chocolat: robe(
    'Chocolat',
    ['#a9714a', '#855433', '#653d24', '#4d2e1b', '#855433', '#52301b', '#1d110a'],
    ['#e9cda9', '#bd9c78', '#8c6a4a'],
    { d: '#5e3720', n: '#1f1210' },
  ),
  noirfeu: {
    ...robe(
      'Noir et feu',
      ['#5d5a74', '#403e50', '#2f2d3c', '#23212d', '#403e50', '#232130', '#0b0a10'],
      ['#d99a55', '#a8713a', '#7c5128'],
      { d: '#2c2a38', n: '#15131c', u: '#0f0d14', k: '#a09cb8', w: '#d99a55', 7: '#403e50' },
    ),
    contourClair: '#77748f',
  },
  renardroux: robe(
    'Roux',
    ['#f58f55', '#e2682f', '#b94c1f', '#8f3a18', '#e2682f', '#a2401a', '#2b130b'],
    ['#fff3e6', '#dfc7b4', '#b98a6f'],
    { d: '#4a2620', 1: '#4a2620', 2: '#371b16', n: '#2a1412' },
  ),
  polaire: robe(
    'Polaire',
    ['#ffffff', '#eef1f5', '#c9d0da', '#a9b2c0', '#eef1f5', '#a3adbc', '#333a4a'],
    ['#ffffff', '#d3d9e2', '#a3adbc'],
    { d: '#8f9aab', n: '#2c3240', u: '#2c3240', k: '#2c3240' },
  ),
  argente: {
    ...robe(
      'Argenté',
      ['#8c919c', '#5f6470', '#464a55', '#34373f', '#5f6470', '#3a3d47', '#14151a'],
      ['#d9dce1', '#a4a9b3', '#767b87'],
      { d: '#2c2e36', 1: '#2c2e36', 2: '#22242b', n: '#17181d' },
    ),
    contourClair: '#8c919c',
  },
};

/** Les couleurs d'une tache : la même lettre, rousse ou noire. */
export const TACHES: Readonly<Record<Tache, Readonly<Record<string, string>>>> = {
  r: { c: '#f8bd6b', a: '#ea9640', b: '#c56d27', q: '#a85a22', s: '#d98634', y: '#9a4a1b' },
  n: { c: '#5d5a74', a: '#403e50', b: '#2f2d3c', q: '#23212d', s: '#403e50', y: '#232130' },
};

/** La couleur d'une lettre ; dans une tache, elle s'écrit `r:a` ou `n:a`. */
export function couleurDe(robe: Robe, lettre: string, fond: Fond): string | undefined {
  const [tache, dessous] = lettre.split(':');
  if (dessous) return TACHES[tache as Tache]?.[dessous];
  const { couleurs, contourClair } = LES_ROBES[robe];
  return lettre === 'x' && fond === 'sombre' && contourClair ? contourClair : couleurs[lettre];
}
