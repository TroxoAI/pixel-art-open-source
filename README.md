# Compagnons pixel art

Un chat, un chien et un renard qui vivent dans une page web. Ils marchent, courent, dorment, se lavent, répondent aux
caresses et jouent à la balle. Le chat grimpe aux murs.

<img src="apercu.gif" width="528" alt="Trois petits animaux en pixel art courent après une balle ; le chat est accroché au mur.">

- **Quinze robes** : huit chats, quatre chiens, trois renards.
- **Aucune dépendance**, et 14 ko une fois le code minifié puis compressé. Tout s'anime dans le navigateur, rien ne part ailleurs.
- **Discrets** : ils s'arrêtent quand personne ne les voit, et restent assis si le système demande moins de mouvement.

Pour jouer avec eux, téléchargez le dépôt et ouvrez [`demo/index.html`](demo/index.html) d'un double-clic.

## Les mettre dans une page

```html
<link rel="stylesheet" href="compagnons.css">
<div id="zone" class="compagnons" style="height: 240px"></div>

<script type="module">
  import { monterLesCompagnons } from './dist/pixel-art.js';

  const montage = monterLesCompagnons(
    document.getElementById('zone'),
    [
      { id: 'un', nom: 'Pixel', robe: 'roux' },
      { id: 'deux', nom: 'Biscuit', robe: 'fauve' },
      { id: 'trois', nom: 'Goupil', robe: 'renardroux' },
    ],
    'sombre', // le fond de la page : 'sombre' ou 'clair'
    true, // animés
    { balle: true, mur: true }, // la case de la balle, un mur où le chat grimpe
  );

  // Plus tard : une autre liste, un autre fond. Seul celui qui change est touché.
  // montage.accorder(autreListe, 'clair');
  // montage.demonter();
</script>
```

Le bord bas de la zone est leur sol. Elle laisse passer les clics : posez-la au-dessus de votre contenu, il reste utilisable.
Sans la balle ni le mur, 64 px de haut suffisent.

Un navigateur ne charge un `import` que depuis un serveur web. Pour une page ouverte d'un double-clic, prenez
`dist/pixel-art.global.js` et `PixelArt.monterLesCompagnons(…)`, comme le fait la démonstration.

| Pour | C'est ici |
|---|---|
| Les robes et leurs animaux | `ROBES` ; leurs noms et leurs couleurs, `LES_ROBES` |
| La tête d'une robe, pour un choix | `composerLaTete(robe, fond)`, une image de 13 × 11 pixels |
| Les couleurs de la case et du contour au clavier | `--compagnons-trait`, `--compagnons-survol`, `--compagnons-accent` |
| La pause, quand une fenêtre les recouvre | L'attribut `data-abri`, sur un élément qui contient leur zone mais pas la fenêtre |

## Changer un dessin

Les dessins sont du texte, dans [`src/dessins.ts`](src/dessins.ts) : une lettre vaut un pixel, et sa couleur est dans
[`src/robes.ts`](src/robes.ts). Une robe de plus : une ligne dans `src/animaux.ts`, une entrée dans `src/robes.ts`.

```
npm install
npm run verifier
npm run construire
```

## Licence

[MIT](LICENSE), © 2026 Troxo SAS. Dessins et code compris : utilisez-les, modifiez-les, vendez ce que vous en faites. D'où ils
viennent : [`ORIGINE.md`](ORIGINE.md).

---

**In English** — A cat, a dog and a fox in pixel art that live in a web page: they walk, sleep, get petted and chase a ball.
Fifteen coats, no dependencies, respects reduced motion. Open `demo/index.html`, or copy the snippet above: `robe` is the coat,
`'sombre'` / `'clair'` is a dark / light background, `balle` adds the ball box, `mur` a wall to climb. Art and code under the MIT
license.
