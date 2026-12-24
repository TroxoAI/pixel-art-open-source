// LA PORTE D'ENTRÉE DU MOTEUR : une page ne connaît qu'elle, et peut la charger à la demande, par `import()`.
import type { Compagnon } from './animaux';
import { type Horloge, horloge as horlogeDeLaPage } from './horloge';
import type { Fond } from './robes';
import { type Lieu, Scene } from './scene';

export interface Montage {
  /** La liste, le fond ou l'animation a changé : seul le compagnon qui change est touché. */
  accorder(liste: readonly Compagnon[], fond: Fond, animee?: boolean): void;
  /** Tout s'en va : la toile, les boutons, le temps et les écoutes. */
  demonter(): void;
}

/**
 * Fait vivre des compagnons dans une zone : un élément positionné, de la hauteur voulue. Non `animee`, ils se figent. `lieu` :
 * ce que la zone a de plus que son sol, la case de la balle ou un mur où grimper.
 */
export function monterLesCompagnons(
  zone: HTMLElement,
  liste: readonly Compagnon[],
  fond: Fond,
  animee = true,
  lieu: Lieu = {},
  horloge: Horloge = horlogeDeLaPage,
): Montage {
  const scene = new Scene(zone, fond, horloge, lieu);
  scene.accorder(liste, fond, animee);
  return {
    accorder: (...choix) => scene.accorder(...choix),
    demonter: () => scene.fermer(),
  };
}
