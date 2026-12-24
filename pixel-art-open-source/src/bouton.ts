// UN BOUTON POSÉ SUR LE DESSIN : celui d'un compagnon, ou la case de la balle. Il n'a aucun style propre, et prend les clics
// que la zone laisse passer.

/** Une cible au doigt, en pixels de la page. */
export const DOIGT = 44;

export function poserUnBouton(place: Partial<CSSStyleDeclaration>): HTMLButtonElement {
  const bouton = document.createElement('button');
  bouton.type = 'button';
  Object.assign(bouton.style, {
    position: 'absolute',
    padding: '0',
    border: '0',
    background: 'none',
    cursor: 'pointer',
    pointerEvents: 'auto',
    touchAction: 'manipulation',
    ...place,
  });
  return bouton;
}
