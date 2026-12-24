// LES DESSINS DES ANIMAUX : des lettres, une par pixel, tout regarde à droite. Le chat, le chien et le renard partagent un
// corps ; chacun a sa tête et sa queue. Dessins originaux ; leur origine : `ORIGINE.md`.
//
// Les lettres : a pelage, b son ombre, c sa lumière, s rayure, w plastron, v son ombre, 1 et 2 pattes (près, loin),
// 3 museau, d oreille, i son intérieur, n nez, u œil, k paupière, h éclat, t langue, y pli, z pli clair, x contour, o et p
// cœur ; R, O et E balle (rouge, ombre, éclat) ; A, S et 7 queue (poil, anneau, bout). Leurs couleurs : `robes.ts`.
import type { Animal } from './animaux';
import type { Partie } from './robes';

export type Dessin = readonly string[];
const dessin = (texte: string): Dessin =>
  texte
    .trim()
    .split('\n')
    .map((ligne) => ligne.trim());

/** L'élément de rang `k`, en boucle. */
export const enBoucle = <T>(liste: readonly T[], k: number): T =>
  liste[((k % liste.length) + liste.length) % liste.length] as T;

/* ---------- Les têtes, 11 × 9 ; les yeux sont toujours à la même place ---------- */

const CHAT = dessin(`
.a.......a.
aaa.....aaa
aiaasasaaia
aaaaasaaaaa
aaaaaaaaaaa
aaaaaaaaaaa
aaaaaaaaaaa
aaaaw3n3waa
.aaa33333a.`);
const CHAT_OREILLE = dessin(`
.........a.
.a......aaa
aiaasasaaia`);
const CHIEN = dessin(`
..aaaaaaa..
.aaaaaaaaa.
ddaaaaaaadd
ddaaaawaadd
ddaaaawaadd
ddaaaawaadd
ddaaawwwadd
.daw33nn3d.
...a33333..`);
const CHIEN_OREILLE = dessin(`
dd.aaaaaa..
dddaaaaaaa.
.daaaaaaadd
aaaaaawaadd
aaaaaawaadd
aaaaaawaadd
aaaaawwwadd
.aaw33nn3d.
...a33333..`);
const RENARD = dessin(`
d.........d
dd.......dd
aia.....aia
aaaaaaaaaaa
aaaaaaaaaaa
aaaaaaaaaaa
wwaaaaaaaww
.wwwaannww.
...wwwwww..`);
const RENARD_OREILLE = dessin(`
..........d
d........dd
aia.....aia`);

/* ---------- Le corps ---------- */

const ASSIS = dessin(`
...caaaaaww.
...caaaawwww
..csaaaaawww
..caasaaaww.
.caaaaaaaaa.
.saayyyaaaab
.ayaaaayaab.
.ayaaaayaab.
.byaaaay.ab.
.bb11111.12.`);
const BRAS = dessin(`
aa
aa
aa
aa
11`);
/** Le coup de patte : elle se lève, elle s'étend, elle retombe. */
const BRAS_LEVE = [
  dessin(`
aaa....
.aaaa..
...aa..
...11..`),
  dessin(`
aaaaaa11
.aaaaa11`),
  dessin(`
aaa....
.aaaa..
...aa11
....11.`),
];
const PATTE_LECHEE = dessin(`
..111.
.111aa
...aaa
..aaa.`);
const CORPS = dessin(`
..cccccccc...
.caasaasaaaa.
caasaasaaaaaa
aaaaaaaaaaaaw
aaaaaaaaaaaww
.aabbbbbaaaa.`);
/** Une patte de la marche, huit temps : son bout recule d'autant que le corps avance (`AVANCE`), elle ne glisse pas. */
const PATTES = [
  dessin(`
...aaaa...
...aaaa...
....aaa...
.....aa...
.....aaa..
......111.`),
  dessin(`
...aaaa...
...aaaa...
...aaa....
....aa....
....aa....
....111...`),
  dessin(`
...aaaa...
...aaaa...
...aaa....
...aa.....
...aa.....
...111....`),
  dessin(`
...aaaa...
...aaa....
..aaa.....
..aa......
.aa.......
.111......`),
  dessin(`
...aaaa...
...aaa....
..aaa.....
.aaa......
.aa.......
.11.......`),
  dessin(`
...aaaa...
...aaaa...
..aaa.....
..aa......
..11......
..........`),
  dessin(`
...aaaa...
...aaaa...
....aaa...
...aaa....
...111....
..........`),
  dessin(`
...aaaa...
...aaaa...
....aaa...
.....aa...
.....111..
..........`),
];
/** La course, six temps, corps et pattes d'un seul tenant ; la dernière ligne touche le sol. */
const COURSE = [
  dessin(`
.......ccccccc........
.....ccsaasaasaa......
...aaaasaasaaaaaa.....
..aaaaaaaaaaaaaaaw....
.aaaaaaaaaaaaaaaaww...
aaaabbbbbbbb.aaaaaaa..
1aab..........bbaaa11.
11.2............bb22..
......................
......................`),
  dessin(`
.......cccccc.........
.....ccsaasaasa.......
...aaaasaasaaaaaa.....
..aaaaaaaaaaaaaaaw....
.aaaaaaaaaaaaaaaww....
aaabb.bbbbb.aaaaabb...
1ab..........aaa.bbb..
11............aaa.22..
...............aa.....
...............111....`),
  dessin(`
.....ccccccc..........
...ccsaasaasaa........
..caasaasaaaaaaa......
..aaaaaaaaaaaaaaw.....
..aaaaaaaaaaaaaww.....
..aaaaabb.aaaaaw......
...aaab...aaabbb......
...aaa...aaa..bb......
....111..aa...bb......
........11....222.....`),
  dessin(`
.....cccccc...........
...ccsaasaasaa........
..caasaasaaaaaaa......
..aaaaaaaaaaaaaaw.....
..aaaaaaaaaaaaaw......
...aaaaaaaaaaaw.......
.....aaaabbaaa........
.......aa11bb.........
........1122..........
......................`),
  dessin(`
......ccccccc.........
...cccsaasaasaa.......
..caasaasaaaaaaaa.....
..aaaaaaaaaaaaaaaw....
..aaaaaaaaaaaaaaww....
..aaaaaabb.aaaaaa.....
...aaaaabb...bbaaa....
.....aaabb.....b11....
......aabb............
......111222..........`),
  dessin(`
........ccccccc.......
......ccsaasaasaa.....
....aaasaasaaaaaaa....
...aaaaaaaaaaaaaaaw...
..aaaaaaaaaaaaaaaww...
..aaaaabbbbb.aaaaaaa..
.aaaabb.......bbaaa11.
.aaabb..........bb22..
aaabb.................
11.22.................`),
];
const RAMASSE = dessin(`
...ccccccc.....
.ccsaasaasaaa..
caaasaasaaaaaa.
aaaaaaaaaaaaaaw
aaaayyaaaaaaaww
aaayaaaybbaaaw.
.bb11111..1111.`);
const ENROULE = dessin(`
.....ccccccc.......
...ccsaasaasaaa....
..caasaasaasaaaa...
.caaaaaaaaaaaaaaa..
.saaayyyaaaaaaaaa..
caaayaaayaaaaaaaaa.
aaaaaaaaaaaaaaaaaa.
.bbbbbbbbbbbbbbbb..`);
const QUEUE_ENROULEE = dessin(`
AA............
SAAA..........
.SAASAASAA77..
..AASAASAA777.`);
export const BALLE = dessin(`
.RRR.
RERRR
RRRRR
RRRRO
.ROO.`);
/** Celle de la case, un peu plus ronde ; les mêmes pixels que les animaux. */
export const BALLE_DE_LA_CASE = dessin(`
..RRR..
.REERR.
RRERRRR
RRRRRRR
RRRRRRO
.RRROO.
..ROO..`);
const PATTE_SUR_LA_BALLE = dessin(`
aa11
aa11`);
/** Au mur, qui est à droite du dessin : le dos, puis une patte, haute, à mi-chemin ou basse. */
const DRESSE = dessin(`
..caaaaaww..
..caaaaawww.
.csaaaaawww.
.caasaaaaw..
.caaaaaaaw..
.csaaaaaaw..
.caasaaaab..
.caaaaaaaa..
.aaaaaaaaaa.
.aaaaaaaaaa.
..aaaaaaaa..
...aaaaa....`);
const PRISE_HAUTE = dessin(`
..aa11
aaaa11
aaa...`);
const PRISE_MOYENNE = dessin(`
aaaa1.
aaaa11`);
const PRISE_BASSE = dessin(`
aa....
aaaa1.
..aa11`);
const EN_CHUTE = dessin(`
11...........11
1aa.........aa1
.aaaaaaaaaaaaa.
..aaaaaaaaaaa..
...awwwwwwwa...
...awwwwwwwa...
..aaawwwwwaaa..
.aaa.......aaa.
1aa.........aa1
11...........11`);

/** Ce que le corps avance après chaque image de la marche. */
export const AVANCE: readonly number[] = [2, 1, 2, 1, 2, 1, 2, 1];

/* ---------- La queue : une chaîne de segments (`composition.ts`), et ce qu'une pose lui demande ---------- */

export interface CibleDeQueue {
  angle: number;
  /** Sa courbure, sur sa première moitié puis sur la seconde. */
  pres: number;
  loin: number;
  onde?: number;
  phase?: number;
  pointe?: number;
}
export interface TraitDeQueue {
  segments: number;
  grosse: boolean;
}
interface Traits {
  tete: Dessin;
  oreille: Dessin;
  queue: TraitDeQueue;
  /** Ce qui bat plus vite que celle d'un chat. */
  vivacite?: number;
  haute?: Partial<CibleDeQueue>;
  assise?: Partial<CibleDeQueue>;
}

/** Ce que chaque animal a de propre ; il emprunte le reste au chat. */
export const TRAITS: Readonly<Record<Animal, Traits>> = {
  chat: { tete: CHAT, oreille: CHAT_OREILLE, queue: { segments: 9, grosse: false } },
  chien: {
    tete: CHIEN,
    oreille: CHIEN_OREILLE,
    queue: { segments: 5, grosse: false },
    vivacite: 3,
    haute: { angle: 2.15, pres: -0.1, loin: -0.14 },
    assise: { angle: 2.5, pres: -0.1, loin: -0.2 },
  },
  renard: {
    tete: RENARD,
    oreille: RENARD_OREILLE,
    queue: { segments: 8, grosse: true },
    haute: { angle: 2.75, pres: 0.06, loin: -0.12 },
  },
};
const HAUTE = { angle: 2.35, pres: -0.16, loin: 0.12 };
const ASSISE = { angle: 3.1, pres: -0.02, loin: -0.42 };
const EN_COURSE = { angle: 2.9, pres: -0.04, loin: -0.04 };
const BASSE = { angle: 3.05, pres: 0.02, loin: -0.3 };

/* ---------- Les expressions : des pixels posés sur la tête ---------- */

export type Yeux =
  | 'ouverts'
  | 'gauche'
  | 'haut'
  | 'bas'
  | 'face'
  | 'ronds'
  | 'fermes'
  | 'heureux'
  | 'plisses';
type Points = readonly (readonly [number, number])[];
const YEUX: Readonly<Record<Yeux, Points>> = {
  ouverts: [
    [3, 5],
    [3, 6],
    [8, 5],
    [8, 6],
  ],
  gauche: [
    [2, 5],
    [2, 6],
    [7, 5],
    [7, 6],
  ],
  haut: [
    [3, 4],
    [3, 5],
    [8, 4],
    [8, 5],
  ],
  bas: [
    [3, 6],
    [3, 7],
    [8, 6],
    [8, 7],
  ],
  face: [
    [2, 5],
    [2, 6],
    [8, 5],
    [8, 6],
  ],
  ronds: [
    [3, 5],
    [3, 6],
    [4, 5],
    [4, 6],
    [8, 5],
    [8, 6],
    [9, 5],
    [9, 6],
  ],
  fermes: [
    [2, 6],
    [3, 6],
    [8, 6],
    [9, 6],
  ],
  heureux: [
    [2, 6],
    [3, 5],
    [4, 6],
    [7, 6],
    [8, 5],
    [9, 6],
  ],
  plisses: [
    [2, 5],
    [3, 6],
    [2, 7],
    [9, 5],
    [8, 6],
    [9, 7],
  ],
};
/** Ceux-là ferment les paupières : un trait, jamais la couleur de l'œil. */
const PAUPIERES = new Set<Yeux>(['fermes', 'heureux', 'plisses']);
const ECLATS: Points = [
  [3, 5],
  [8, 5],
];

/* ---------- Les poses ---------- */

export type NomDePose =
  | 'marche'
  | 'debout'
  | 'assis'
  | 'patte'
  | 'toilette'
  | 'course'
  | 'ramasse'
  | 'balle'
  | 'sieste'
  | 'grimpe'
  | 'accroche'
  | 'chute';

/** Une image d'un compagnon : sa pose, son rang, et son expression. */
export interface Instant {
  pose: NomDePose;
  /** Le rang de l'image dans la pose, en boucle. */
  k?: number;
  /** Où en est la queue de son balancement. */
  phase?: number;
  yeux?: Yeux;
  /** Une oreille frémit. */
  oreilles?: boolean;
  /** Il tire la langue. */
  langue?: boolean;
  /** La tête, plus haut ou plus bas, en pixels. */
  teteY?: number;
  /** Le bout de la queue, qui bat. */
  bout?: number;
  /** Ramassé, il va bondir : l'arrière-train se lève et se dandine, de -1 à 1. */
  dandine?: number;
  /** Le corps penché, dans un bond. */
  pente?: number;
  /** Accroché au mur, ses pattes arrière cherchent l'appui. */
  gigote?: boolean;
}

/** Un calque d'une image, repéré au centre du compagnon ; le sol est à `y = 0`. */
export interface Calque {
  dessin: Dessin;
  x: number;
  y: number;
  /** Une patte du côté caché : à l'ombre. */
  loin?: boolean;
  /** Il marque un pli sur les calques qu'il touche : tous, ou ceux de ces rangs. */
  pli?: true | readonly number[];
  partie?: Partie;
  /** Le point qui le porte quand le corps penche. */
  pivot?: number;
}
export interface Pose {
  /** Où la queue s'attache ; `null` : elle est dans le dessin. */
  racine: readonly [number, number] | null;
  /** La ligne sous laquelle la queue ne descend pas. */
  sol: number;
  queue: CibleDeQueue;
  calques: readonly Calque[];
}

const tetes = new Map<string, Dessin>();
function tete(animal: Animal, { yeux = 'ouverts', oreilles, langue }: Instant): Dessin {
  const cle = `${animal} ${yeux} ${oreilles ? 1 : 0} ${langue ? 1 : 0}`;
  const gardee = tetes.get(cle);
  if (gardee) return gardee;
  const traits = TRAITS[animal];
  const lignes = traits.tete.map((ligne) => [...ligne]);
  if (oreilles) lignes.splice(0, traits.oreille.length, ...traits.oreille.map((l) => [...l]));
  const poser = (points: Points, lettre: string) => {
    for (const [x, y] of points) lignes[y]?.splice(x, 1, lettre);
  };
  poser(YEUX[yeux], PAUPIERES.has(yeux) ? 'k' : 'u');
  if (yeux === 'ronds') poser(ECLATS, 'h');
  if (langue) poser([[6, 8]], 't');
  const faite = lignes.map((ligne) => ligne.join(''));
  tetes.set(cle, faite);
  return faite;
}

const laTete = (animal: Animal, i: Instant, x: number, y: number): Calque => ({
  dessin: tete(animal, i),
  x,
  y: y + (i.teteY ?? 0),
  pli: true,
  partie: 'tete',
  pivot: x + 3,
});

function assis(animal: Animal, i: Instant, bras?: Calque | null, dessus?: Calque): Pose {
  const pose = { dessin: BRAS, x: 1, y: -5, pli: [1] };
  return {
    racine: [-6, -2],
    sol: -1,
    queue: { ...ASSISE, onde: 0.1, phase: i.phase ?? 0, pointe: i.bout ?? 0 },
    calques: [
      { dessin: ASSIS, x: -7, y: -10, partie: 'corps' },
      ...(bras === null ? [] : [bras ?? pose]),
      laTete(animal, i, -5, -18),
      ...(dessus ? [dessus] : []),
    ],
  };
}

/** Les quatre temps de la grimpe : la patte avant et l'arrière qui se voient, puis celles du côté caché. */
const PRISES = [
  [PRISE_HAUTE, PRISE_BASSE, PRISE_BASSE, PRISE_HAUTE],
  [PRISE_MOYENNE, PRISE_MOYENNE, PRISE_MOYENNE, PRISE_MOYENNE],
  [PRISE_BASSE, PRISE_HAUTE, PRISE_HAUTE, PRISE_BASSE],
  [PRISE_MOYENNE, PRISE_MOYENNE, PRISE_MOYENNE, PRISE_MOYENNE],
] as const;

/** Le corps monte et descend, la tête avec un temps de retard. */
const BALANCE_DU_CORPS = [0, 0, 1, 1];
const BALANCE_DE_LA_TETE = [1, 0, 0, 1];
/** La course : la hauteur du corps, sa place, puis celle de la tête, à chacun des six temps. */
const COURSE_Y = [-2, 0, 0, -2, 0, 0];
const COURSE_X = [-10, -10, -9, -9, -9, -9];
const COURSE_TETE = [
  [4, -14],
  [4, -13],
  [3, -13],
  [2, -14],
  [3, -14],
  [5, -14],
] as const;

const POSES: Readonly<Record<NomDePose, (animal: Animal, i: Instant) => Pose>> = {
  marche(animal, i) {
    const k = i.k ?? 0;
    const corps = enBoucle(BALANCE_DU_CORPS, k);
    const patte = (d: number, x: number, reste: Partial<Calque>): Calque => ({
      dessin: enBoucle(PATTES, k + d),
      x,
      y: -6,
      ...reste,
    });
    return {
      racine: [-9, -9 + corps],
      sol: -1,
      queue: { ...HAUTE, onde: 0.12, phase: ((((k % 8) + 8) % 8) / 8) * 6.283 },
      calques: [
        patte(4, -9, { loin: true }),
        patte(2, 0, { loin: true }),
        { dessin: CORPS, x: -8, y: -10 + corps, partie: 'corps' },
        patte(0, -11, { pli: [1, 2] }),
        patte(6, -2, { pli: [1, 2] }),
        laTete(animal, i, 1, -15 + enBoucle(BALANCE_DE_LA_TETE, k)),
      ],
    };
  },

  debout(animal, i) {
    const patte = (k: number, x: number, reste: Partial<Calque>): Calque => ({
      dessin: enBoucle(PATTES, k),
      x,
      y: -6,
      ...reste,
    });
    return {
      racine: [-9, -9],
      sol: -1,
      queue: { ...HAUTE, onde: 0.1, phase: i.phase ?? 0 },
      calques: [
        patte(1, -10, { loin: true }),
        patte(1, -1, { loin: true }),
        { dessin: CORPS, x: -8, y: -10, partie: 'corps' },
        patte(2, -11, { pli: [1, 2] }),
        patte(2, -2, { pli: [1, 2] }),
        laTete(animal, i, 1, -15),
      ],
    };
  },

  assis: (animal, i) => assis(animal, i),

  patte(animal, i) {
    const k = i.k ?? 0;
    const bras = { dessin: enBoucle(BRAS_LEVE, k), x: 1, y: enBoucle([-7, -8, -7], k), pli: [1] };
    return assis(animal, { yeux: 'ronds', ...i }, bras);
  },

  toilette(animal, i) {
    const leche = (i.k ?? 0) % 4 < 2;
    const patte = { dessin: PATTE_LECHEE, x: 1, y: leche ? -8 : -7, pli: true } as const;
    const air: Instant = { yeux: 'fermes', langue: leche, ...i, teteY: leche ? 2 : 1 };
    return assis(animal, air, null, patte);
  },

  course(animal, i) {
    const k = i.k ?? 0;
    const y = enBoucle(COURSE_Y, k);
    const x = enBoucle(COURSE_X, k);
    const [tx, ty] = enBoucle(COURSE_TETE, k);
    const pente = i.pente ?? 0;
    return {
      racine: [x + 4, -8 + y],
      sol: pente ? 99 : -1,
      queue: {
        ...EN_COURSE,
        onde: 0.2,
        phase: ((k % 6) + 6) % 6,
        angle: EN_COURSE.angle - pente,
      },
      calques: [
        { dessin: enBoucle(COURSE, k), x, y: -10 + y, partie: 'corps' },
        laTete(animal, i, tx, ty + y),
      ],
    };
  },

  ramasse(animal, i) {
    const leve = i.dandine === undefined ? 0 : 1;
    const x = i.dandine ?? 0;
    // L'arrière-train levé : une ligne de plus, sur la seule moitié arrière.
    const corps = leve ? [(RAMASSE[0] ?? '').slice(0, 8).padEnd(15, '.'), ...RAMASSE] : RAMASSE;
    return {
      racine: [-8 + x, -4 - leve],
      sol: -1,
      queue: { ...BASSE, onde: 0.14, phase: i.phase ?? 0, pointe: i.bout ?? 0 },
      calques: [
        { dessin: corps, x: -9 + x, y: -7 - leve, partie: 'corps' },
        laTete(animal, i, 1, -10),
      ],
    };
  },

  balle(animal, i) {
    const k = i.k ?? 0;
    const pousse = k % 4 < 2 ? 0 : 1;
    return {
      racine: [-8, -4],
      sol: -1,
      queue: { ...HAUTE, onde: 0.3, phase: k * 1.1 },
      calques: [
        { dessin: RAMASSE, x: -9, y: -7, partie: 'corps' },
        laTete(animal, { yeux: 'heureux', ...i }, -1, -12 + pousse),
        { dessin: BALLE, x: 8, y: -5, pli: true },
        { dessin: PATTE_SUR_LA_BALLE, x: 5, y: -4 - pousse, pli: true },
      ],
    };
  },

  sieste(animal, i) {
    // Il respire : une ligne de plus une image sur deux.
    const souffle = (i.k ?? 0) % 2;
    const dos = ENROULE.slice(0, 4);
    const corps = souffle ? [...dos, ...ENROULE.slice(3)] : ENROULE;
    return {
      racine: null,
      sol: -1,
      queue: BASSE,
      calques: [
        { dessin: corps, x: -10, y: -8 - souffle, partie: 'corps' },
        laTete(animal, { yeux: 'fermes', ...i }, -2, -10),
        { dessin: QUEUE_ENROULEE, x: -10, y: -4, pli: true },
      ],
    };
  },

  // Au mur, `y = 0` est le bas du chat, et la queue pend sous lui.
  grimpe(animal, i) {
    const k = (((i.k ?? 0) % 4) + 4) % 4;
    const [avant, arriere, avantLoin, arriereLoin] = enBoucle(PRISES, k);
    const monte = k % 2;
    return {
      racine: [-6, -3],
      sol: 99,
      queue: { angle: 3.9, pres: 0.12, loin: 0.1, onde: 0.16, phase: k * 1.57 },
      calques: [
        { dessin: avantLoin, x: 2, y: -13, loin: true },
        { dessin: arriereLoin, x: 2, y: -5, loin: true },
        { dessin: DRESSE, x: -6, y: -14 + monte, partie: 'corps' },
        { dessin: avant, x: 2, y: -12, pli: [3] },
        { dessin: arriere, x: 2, y: -4, pli: [3] },
        laTete(animal, { yeux: 'haut', ...i }, -5, -22 + monte),
      ],
    };
  },

  accroche(animal, i) {
    const appui = i.gigote ? 1 : 0;
    return {
      racine: [-6, -2],
      sol: 99,
      queue: { angle: 4.4, pres: 0.02, loin: 0.18, onde: 0.22, phase: i.phase ?? 0 },
      calques: [
        { dessin: PRISE_HAUTE, x: 2, y: -15, loin: true },
        { dessin: PRISE_BASSE, x: 1, y: -4 + appui, loin: true },
        { dessin: DRESSE, x: -6, y: -14, partie: 'corps' },
        { dessin: PRISE_HAUTE, x: 2, y: -14, pli: [3] },
        { dessin: PRISE_BASSE, x: 1, y: -3 - appui, pli: [3] },
        laTete(animal, { yeux: 'gauche', ...i }, -6, -22),
      ],
    };
  },

  chute: (animal, i) => ({
    racine: [-1, -4],
    sol: 99,
    queue: { angle: 1.9, pres: 0.02, loin: 0.1, onde: 0.35, phase: (i.k ?? 0) * 1.8 },
    calques: [
      { dessin: EN_CHUTE, x: -7, y: -10, partie: 'corps' },
      laTete(animal, { yeux: 'ronds', ...i }, -5, -17),
    ],
  }),
};

const QUEUE_HAUTE = new Set<NomDePose>(['marche', 'debout', 'balle']);
const QUEUE_ASSISE = new Set<NomDePose>(['assis', 'patte', 'toilette']);

/** Les calques d'un instant, et ce qu'il demande à la queue de cet animal. */
export function poseDe(animal: Animal, i: Instant): Pose {
  const pose = POSES[i.pose](animal, i);
  const { vivacite, haute, assise } = TRAITS[animal];
  const propre = QUEUE_HAUTE.has(i.pose) ? haute : QUEUE_ASSISE.has(i.pose) ? assise : undefined;
  const { onde = 0, phase = 0 } = pose.queue;
  return {
    ...pose,
    queue: {
      ...pose.queue,
      ...propre,
      onde: Math.min(0.36, onde * (vivacite ?? 1)),
      phase: phase * (vivacite ? 1.8 : 1),
    },
  };
}
