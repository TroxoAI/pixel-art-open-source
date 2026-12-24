// LES ANIMAUX : les trois, leurs quinze robes, et ce qu'une page donne pour chaque compagnon.
export type Animal = 'chat' | 'chien' | 'renard';

/** Chaque robe, et son animal. */
export const ROBES = {
  roux: 'chat',
  tigre: 'chat',
  noir: 'chat',
  smoking: 'chat',
  siamois: 'chat',
  chartreux: 'chat',
  blanc: 'chat',
  tricolore: 'chat',
  fauve: 'chien',
  blancbrun: 'chien',
  chocolat: 'chien',
  noirfeu: 'chien',
  renardroux: 'renard',
  polaire: 'renard',
  argente: 'renard',
} as const satisfies Record<string, Animal>;
export type Robe = keyof typeof ROBES;

/** Un compagnon. Son identité le suit : le renommer ou changer sa robe ne touche que lui. */
export type Compagnon = {
  id: string;
  nom: string;
  robe: Robe;
};
