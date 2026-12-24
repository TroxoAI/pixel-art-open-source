// LA CASE DE LA BALLE : dans le coin bas droit d'une zone, une petite case et une petite balle, à l'échelle des animaux. Un
// clic, une balle part. Au doigt, sa cible déborde de son dessin. Son trait, son survol et son contour : `compagnons.css`.
import { DOIGT, poserUnBouton } from './bouton';
import type { Obstacle } from './compagnon';
import { BALLE_DE_LA_CASE } from './dessins';
import { BALLE_ROUGE } from './robes';

/** Le côté de son dessin, en pixels de la page. */
const COTE = 26;
const NOM = 'Lancer une balle';

export class CaseDeLaBalle {
  readonly bouton = poserUnBouton({ right: '0', bottom: '0' });
  private readonly balle = document.createElement('canvas');

  constructor(lancer: () => void) {
    const { bouton, balle } = this;
    bouton.setAttribute('aria-label', NOM);
    bouton.title = NOM;
    bouton.dataset.case = '';
    bouton.addEventListener('click', lancer);
    // Le trait autour de la balle ; sous le doigt, il est plus petit que le bouton.
    const cadre = document.createElement('span');
    Object.assign(cadre.style, {
      position: 'absolute',
      right: '0',
      bottom: '0',
      width: `${COTE}px`,
      height: `${COTE}px`,
    });
    balle.width = BALLE_DE_LA_CASE.length;
    balle.height = BALLE_DE_LA_CASE.length;
    balle.style.imageRendering = 'pixelated';
    const ctx = balle.getContext('2d');
    BALLE_DE_LA_CASE.forEach((ligne, y) => {
      [...ligne].forEach((lettre, x) => {
        const couleur = BALLE_ROUGE[lettre];
        if (!ctx || !couleur) return;
        ctx.fillStyle = couleur;
        ctx.fillRect(x, y, 1, 1);
      });
    });
    cadre.append(balle);
    bouton.append(cadre);
  }

  /** Un pixel du dessin vaut `pas` pixels de la page : la balle garde l'échelle des animaux. */
  dimensionner(pas: number, auDoigt: boolean): void {
    const cible = `${auDoigt ? DOIGT : COTE}px`;
    Object.assign(this.bouton.style, { width: cible, height: cible });
    const cote = `${this.balle.width * pas}px`;
    Object.assign(this.balle.style, { width: cote, height: cote });
  }

  /** Ce qu'elle prend du coin d'une zone, en pixels du dessin : où commence sa cible, et la hauteur de son toit. */
  obstacle(largeur: number, pas: number, auDoigt: boolean): Obstacle {
    return { flanc: largeur - (auDoigt ? DOIGT : COTE) / pas, toit: COTE / pas };
  }

  /** D'où la balle s'envole : du milieu de son toit. */
  depart(largeur: number, pas: number): { x: number; y: number } {
    return { x: largeur - COTE / 2 / pas, y: COTE / pas };
  }
}
