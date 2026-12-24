// Ce qu'une page utilise : la porte d'entrée du moteur, les robes et leurs noms, et la tête d'une robe pour la choisir.
export { type Animal, type Compagnon, ROBES, type Robe } from './animaux';
export { composerLaTete, TETE } from './composition';
export { type Montage, monterLesCompagnons } from './monter';
export { type Fond, LES_ROBES, NOMS_DES_ANIMAUX } from './robes';
export type { Lieu } from './scene';
