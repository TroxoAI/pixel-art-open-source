"use strict";
var PixelArt = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.ts
  var index_exports = {};
  __export(index_exports, {
    LES_ROBES: () => LES_ROBES,
    NOMS_DES_ANIMAUX: () => NOMS_DES_ANIMAUX,
    ROBES: () => ROBES,
    TETE: () => TETE,
    composerLaTete: () => composerLaTete,
    monterLesCompagnons: () => monterLesCompagnons
  });

  // src/animaux.ts
  var ROBES = {
    roux: "chat",
    tigre: "chat",
    noir: "chat",
    smoking: "chat",
    siamois: "chat",
    chartreux: "chat",
    blanc: "chat",
    tricolore: "chat",
    fauve: "chien",
    blancbrun: "chien",
    chocolat: "chien",
    noirfeu: "chien",
    renardroux: "renard",
    polaire: "renard",
    argente: "renard"
  };

  // src/dessins.ts
  var dessin = (texte) => texte.trim().split("\n").map((ligne) => ligne.trim());
  var enBoucle = (liste, k) => liste[(k % liste.length + liste.length) % liste.length];
  var CHAT = dessin(`
.a.......a.
aaa.....aaa
aiaasasaaia
aaaaasaaaaa
aaaaaaaaaaa
aaaaaaaaaaa
aaaaaaaaaaa
aaaaw3n3waa
.aaa33333a.`);
  var CHAT_OREILLE = dessin(`
.........a.
.a......aaa
aiaasasaaia`);
  var CHIEN = dessin(`
..aaaaaaa..
.aaaaaaaaa.
ddaaaaaaadd
ddaaaawaadd
ddaaaawaadd
ddaaaawaadd
ddaaawwwadd
.daw33nn3d.
...a33333..`);
  var CHIEN_OREILLE = dessin(`
dd.aaaaaa..
dddaaaaaaa.
.daaaaaaadd
aaaaaawaadd
aaaaaawaadd
aaaaaawaadd
aaaaawwwadd
.aaw33nn3d.
...a33333..`);
  var RENARD = dessin(`
d.........d
dd.......dd
aia.....aia
aaaaaaaaaaa
aaaaaaaaaaa
aaaaaaaaaaa
wwaaaaaaaww
.wwwaannww.
...wwwwww..`);
  var RENARD_OREILLE = dessin(`
..........d
d........dd
aia.....aia`);
  var ASSIS = dessin(`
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
  var BRAS = dessin(`
aa
aa
aa
aa
11`);
  var BRAS_LEVE = [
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
....11.`)
  ];
  var PATTE_LECHEE = dessin(`
..111.
.111aa
...aaa
..aaa.`);
  var CORPS = dessin(`
..cccccccc...
.caasaasaaaa.
caasaasaaaaaa
aaaaaaaaaaaaw
aaaaaaaaaaaww
.aabbbbbaaaa.`);
  var PATTES = [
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
..........`)
  ];
  var COURSE = [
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
11.22.................`)
  ];
  var RAMASSE = dessin(`
...ccccccc.....
.ccsaasaasaaa..
caaasaasaaaaaa.
aaaaaaaaaaaaaaw
aaaayyaaaaaaaww
aaayaaaybbaaaw.
.bb11111..1111.`);
  var ENROULE = dessin(`
.....ccccccc.......
...ccsaasaasaaa....
..caasaasaasaaaa...
.caaaaaaaaaaaaaaa..
.saaayyyaaaaaaaaa..
caaayaaayaaaaaaaaa.
aaaaaaaaaaaaaaaaaa.
.bbbbbbbbbbbbbbbb..`);
  var QUEUE_ENROULEE = dessin(`
AA............
SAAA..........
.SAASAASAA77..
..AASAASAA777.`);
  var BALLE = dessin(`
.RRR.
RERRR
RRRRR
RRRRO
.ROO.`);
  var BALLE_DE_LA_CASE = dessin(`
..RRR..
.REERR.
RRERRRR
RRRRRRR
RRRRRRO
.RRROO.
..ROO..`);
  var PATTE_SUR_LA_BALLE = dessin(`
aa11
aa11`);
  var DRESSE = dessin(`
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
  var PRISE_HAUTE = dessin(`
..aa11
aaaa11
aaa...`);
  var PRISE_MOYENNE = dessin(`
aaaa1.
aaaa11`);
  var PRISE_BASSE = dessin(`
aa....
aaaa1.
..aa11`);
  var EN_CHUTE = dessin(`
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
  var AVANCE = [2, 1, 2, 1, 2, 1, 2, 1];
  var TRAITS = {
    chat: { tete: CHAT, oreille: CHAT_OREILLE, queue: { segments: 9, grosse: false } },
    chien: {
      tete: CHIEN,
      oreille: CHIEN_OREILLE,
      queue: { segments: 5, grosse: false },
      vivacite: 3,
      haute: { angle: 2.15, pres: -0.1, loin: -0.14 },
      assise: { angle: 2.5, pres: -0.1, loin: -0.2 }
    },
    renard: {
      tete: RENARD,
      oreille: RENARD_OREILLE,
      queue: { segments: 8, grosse: true },
      haute: { angle: 2.75, pres: 0.06, loin: -0.12 }
    }
  };
  var HAUTE = { angle: 2.35, pres: -0.16, loin: 0.12 };
  var ASSISE = { angle: 3.1, pres: -0.02, loin: -0.42 };
  var EN_COURSE = { angle: 2.9, pres: -0.04, loin: -0.04 };
  var BASSE = { angle: 3.05, pres: 0.02, loin: -0.3 };
  var YEUX = {
    ouverts: [
      [3, 5],
      [3, 6],
      [8, 5],
      [8, 6]
    ],
    gauche: [
      [2, 5],
      [2, 6],
      [7, 5],
      [7, 6]
    ],
    haut: [
      [3, 4],
      [3, 5],
      [8, 4],
      [8, 5]
    ],
    bas: [
      [3, 6],
      [3, 7],
      [8, 6],
      [8, 7]
    ],
    face: [
      [2, 5],
      [2, 6],
      [8, 5],
      [8, 6]
    ],
    ronds: [
      [3, 5],
      [3, 6],
      [4, 5],
      [4, 6],
      [8, 5],
      [8, 6],
      [9, 5],
      [9, 6]
    ],
    fermes: [
      [2, 6],
      [3, 6],
      [8, 6],
      [9, 6]
    ],
    heureux: [
      [2, 6],
      [3, 5],
      [4, 6],
      [7, 6],
      [8, 5],
      [9, 6]
    ],
    plisses: [
      [2, 5],
      [3, 6],
      [2, 7],
      [9, 5],
      [8, 6],
      [9, 7]
    ]
  };
  var PAUPIERES = /* @__PURE__ */ new Set(["fermes", "heureux", "plisses"]);
  var ECLATS = [
    [3, 5],
    [8, 5]
  ];
  var tetes = /* @__PURE__ */ new Map();
  function tete(animal, { yeux = "ouverts", oreilles, langue }) {
    const cle = `${animal} ${yeux} ${oreilles ? 1 : 0} ${langue ? 1 : 0}`;
    const gardee = tetes.get(cle);
    if (gardee) return gardee;
    const traits = TRAITS[animal];
    const lignes = traits.tete.map((ligne) => [...ligne]);
    if (oreilles) lignes.splice(0, traits.oreille.length, ...traits.oreille.map((l) => [...l]));
    const poser = (points, lettre) => {
      for (const [x, y] of points) lignes[y]?.splice(x, 1, lettre);
    };
    poser(YEUX[yeux], PAUPIERES.has(yeux) ? "k" : "u");
    if (yeux === "ronds") poser(ECLATS, "h");
    if (langue) poser([[6, 8]], "t");
    const faite = lignes.map((ligne) => ligne.join(""));
    tetes.set(cle, faite);
    return faite;
  }
  var laTete = (animal, i, x, y) => ({
    dessin: tete(animal, i),
    x,
    y: y + (i.teteY ?? 0),
    pli: true,
    partie: "tete",
    pivot: x + 3
  });
  function assis(animal, i, bras, dessus) {
    const pose = { dessin: BRAS, x: 1, y: -5, pli: [1] };
    return {
      racine: [-6, -2],
      sol: -1,
      queue: { ...ASSISE, onde: 0.1, phase: i.phase ?? 0, pointe: i.bout ?? 0 },
      calques: [
        { dessin: ASSIS, x: -7, y: -10, partie: "corps" },
        ...bras === null ? [] : [bras ?? pose],
        laTete(animal, i, -5, -18),
        ...dessus ? [dessus] : []
      ]
    };
  }
  var PRISES = [
    [PRISE_HAUTE, PRISE_BASSE, PRISE_BASSE, PRISE_HAUTE],
    [PRISE_MOYENNE, PRISE_MOYENNE, PRISE_MOYENNE, PRISE_MOYENNE],
    [PRISE_BASSE, PRISE_HAUTE, PRISE_HAUTE, PRISE_BASSE],
    [PRISE_MOYENNE, PRISE_MOYENNE, PRISE_MOYENNE, PRISE_MOYENNE]
  ];
  var BALANCE_DU_CORPS = [0, 0, 1, 1];
  var BALANCE_DE_LA_TETE = [1, 0, 0, 1];
  var COURSE_Y = [-2, 0, 0, -2, 0, 0];
  var COURSE_X = [-10, -10, -9, -9, -9, -9];
  var COURSE_TETE = [
    [4, -14],
    [4, -13],
    [3, -13],
    [2, -14],
    [3, -14],
    [5, -14]
  ];
  var POSES = {
    marche(animal, i) {
      const k = i.k ?? 0;
      const corps = enBoucle(BALANCE_DU_CORPS, k);
      const patte = (d, x, reste) => ({
        dessin: enBoucle(PATTES, k + d),
        x,
        y: -6,
        ...reste
      });
      return {
        racine: [-9, -9 + corps],
        sol: -1,
        queue: { ...HAUTE, onde: 0.12, phase: (k % 8 + 8) % 8 / 8 * 6.283 },
        calques: [
          patte(4, -9, { loin: true }),
          patte(2, 0, { loin: true }),
          { dessin: CORPS, x: -8, y: -10 + corps, partie: "corps" },
          patte(0, -11, { pli: [1, 2] }),
          patte(6, -2, { pli: [1, 2] }),
          laTete(animal, i, 1, -15 + enBoucle(BALANCE_DE_LA_TETE, k))
        ]
      };
    },
    debout(animal, i) {
      const patte = (k, x, reste) => ({
        dessin: enBoucle(PATTES, k),
        x,
        y: -6,
        ...reste
      });
      return {
        racine: [-9, -9],
        sol: -1,
        queue: { ...HAUTE, onde: 0.1, phase: i.phase ?? 0 },
        calques: [
          patte(1, -10, { loin: true }),
          patte(1, -1, { loin: true }),
          { dessin: CORPS, x: -8, y: -10, partie: "corps" },
          patte(2, -11, { pli: [1, 2] }),
          patte(2, -2, { pli: [1, 2] }),
          laTete(animal, i, 1, -15)
        ]
      };
    },
    assis: (animal, i) => assis(animal, i),
    patte(animal, i) {
      const k = i.k ?? 0;
      const bras = { dessin: enBoucle(BRAS_LEVE, k), x: 1, y: enBoucle([-7, -8, -7], k), pli: [1] };
      return assis(animal, { yeux: "ronds", ...i }, bras);
    },
    toilette(animal, i) {
      const leche = (i.k ?? 0) % 4 < 2;
      const patte = { dessin: PATTE_LECHEE, x: 1, y: leche ? -8 : -7, pli: true };
      const air = { yeux: "fermes", langue: leche, ...i, teteY: leche ? 2 : 1 };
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
          phase: (k % 6 + 6) % 6,
          angle: EN_COURSE.angle - pente
        },
        calques: [
          { dessin: enBoucle(COURSE, k), x, y: -10 + y, partie: "corps" },
          laTete(animal, i, tx, ty + y)
        ]
      };
    },
    ramasse(animal, i) {
      const leve = i.dandine === void 0 ? 0 : 1;
      const x = i.dandine ?? 0;
      const corps = leve ? [(RAMASSE[0] ?? "").slice(0, 8).padEnd(15, "."), ...RAMASSE] : RAMASSE;
      return {
        racine: [-8 + x, -4 - leve],
        sol: -1,
        queue: { ...BASSE, onde: 0.14, phase: i.phase ?? 0, pointe: i.bout ?? 0 },
        calques: [
          { dessin: corps, x: -9 + x, y: -7 - leve, partie: "corps" },
          laTete(animal, i, 1, -10)
        ]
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
          { dessin: RAMASSE, x: -9, y: -7, partie: "corps" },
          laTete(animal, { yeux: "heureux", ...i }, -1, -12 + pousse),
          { dessin: BALLE, x: 8, y: -5, pli: true },
          { dessin: PATTE_SUR_LA_BALLE, x: 5, y: -4 - pousse, pli: true }
        ]
      };
    },
    sieste(animal, i) {
      const souffle = (i.k ?? 0) % 2;
      const dos = ENROULE.slice(0, 4);
      const corps = souffle ? [...dos, ...ENROULE.slice(3)] : ENROULE;
      return {
        racine: null,
        sol: -1,
        queue: BASSE,
        calques: [
          { dessin: corps, x: -10, y: -8 - souffle, partie: "corps" },
          laTete(animal, { yeux: "fermes", ...i }, -2, -10),
          { dessin: QUEUE_ENROULEE, x: -10, y: -4, pli: true }
        ]
      };
    },
    // Au mur, `y = 0` est le bas du chat, et la queue pend sous lui.
    grimpe(animal, i) {
      const k = ((i.k ?? 0) % 4 + 4) % 4;
      const [avant, arriere, avantLoin, arriereLoin] = enBoucle(PRISES, k);
      const monte = k % 2;
      return {
        racine: [-6, -3],
        sol: 99,
        queue: { angle: 3.9, pres: 0.12, loin: 0.1, onde: 0.16, phase: k * 1.57 },
        calques: [
          { dessin: avantLoin, x: 2, y: -13, loin: true },
          { dessin: arriereLoin, x: 2, y: -5, loin: true },
          { dessin: DRESSE, x: -6, y: -14 + monte, partie: "corps" },
          { dessin: avant, x: 2, y: -12, pli: [3] },
          { dessin: arriere, x: 2, y: -4, pli: [3] },
          laTete(animal, { yeux: "haut", ...i }, -5, -22 + monte)
        ]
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
          { dessin: DRESSE, x: -6, y: -14, partie: "corps" },
          { dessin: PRISE_HAUTE, x: 2, y: -14, pli: [3] },
          { dessin: PRISE_BASSE, x: 1, y: -3 - appui, pli: [3] },
          laTete(animal, { yeux: "gauche", ...i }, -6, -22)
        ]
      };
    },
    chute: (animal, i) => ({
      racine: [-1, -4],
      sol: 99,
      queue: { angle: 1.9, pres: 0.02, loin: 0.1, onde: 0.35, phase: (i.k ?? 0) * 1.8 },
      calques: [
        { dessin: EN_CHUTE, x: -7, y: -10, partie: "corps" },
        laTete(animal, { yeux: "ronds", ...i }, -5, -17)
      ]
    })
  };
  var QUEUE_HAUTE = /* @__PURE__ */ new Set(["marche", "debout", "balle"]);
  var QUEUE_ASSISE = /* @__PURE__ */ new Set(["assis", "patte", "toilette"]);
  function poseDe(animal, i) {
    const pose = POSES[i.pose](animal, i);
    const { vivacite, haute, assise } = TRAITS[animal];
    const propre = QUEUE_HAUTE.has(i.pose) ? haute : QUEUE_ASSISE.has(i.pose) ? assise : void 0;
    const { onde = 0, phase = 0 } = pose.queue;
    return {
      ...pose,
      queue: {
        ...pose.queue,
        ...propre,
        onde: Math.min(0.36, onde * (vivacite ?? 1)),
        phase: phase * (vivacite ? 1.8 : 1)
      }
    };
  }

  // src/robes.ts
  var NOMS_DES_ANIMAUX = {
    chat: "Chat",
    chien: "Chien",
    renard: "Renard"
  };
  var BALLE_ROUGE = {
    R: "#cf4a40",
    O: "#93312b",
    E: "#eda69d"
  };
  var COMMUNES = {
    u: "#20120e",
    k: "#20120e",
    h: "#ffffff",
    t: "#ee7d8c",
    i: "#f2a7a0",
    n: "#e06a78",
    o: "#e4576f",
    p: "#f59aa9",
    ...BALLE_ROUGE
  };
  function robe(nom, [c, a, b, q, s, y, x], [w, v, z], plus = {}) {
    const pelage = { c, a, b, q, s, y, x, w, v, z, 1: w, 2: v, 3: w, A: a, S: s, 7: w };
    return { nom, couleurs: { ...COMMUNES, ...pelage, ...plus } };
  }
  var dans = (u, v, cx, cy, rx, ry) => ((u - cx) / rx) ** 2 + ((v - cy) / ry) ** 2 < 1;
  function tacheTricolore(partie, u, v) {
    if (partie === "tete") return v >= 0.6 ? null : u < 0.42 ? "n" : u > 0.62 ? "r" : null;
    if (dans(u, v, 0.18, 0.25, 0.22, 0.5)) return "r";
    return dans(u, v, 0.56, 0.12, 0.2, 0.42) ? "n" : null;
  }
  var LES_ROBES = {
    roux: robe(
      "Roux",
      ["#f8bd6b", "#ea9640", "#c56d27", "#a85a22", "#b2561d", "#9a4a1b", "#2b130b"],
      ["#fff3df", "#dfbf97", "#b98a62"]
    ),
    tigre: robe(
      "Tigr\xE9",
      ["#c3c6c9", "#9ba0a6", "#737882", "#5c616b", "#4e525c", "#4a4e59", "#15171c"],
      ["#f5f3ee", "#c2c4c7", "#8d9098"]
    ),
    noir: {
      ...robe(
        "Noir",
        ["#5d5a74", "#403e50", "#2f2d3c", "#23212d", "#353344", "#232130", "#0b0a10"],
        ["#454357", "#33313f", "#232130"],
        { u: "#ffd94a", 3: "#4d4a5e", n: "#8a6470", i: "#8d6676", 7: "#403e50", k: "#a09cb8" }
      ),
      contourClair: "#77748f"
    },
    smoking: {
      ...robe(
        "Smoking",
        ["#5d5a74", "#403e50", "#2f2d3c", "#23212d", "#353344", "#232130", "#0b0a10"],
        ["#fbf8f2", "#c9c5cd", "#8b8796"],
        { u: "#b8e06a", k: "#a09cb8", i: "#d99aa4" }
      ),
      contourClair: "#77748f"
    },
    siamois: robe(
      "Siamois",
      ["#fdf3e2", "#efdcc0", "#cdb18c", "#a98a6c", "#e6cfae", "#a98a6c", "#2c1c17"],
      ["#fbf0de", "#dcc4a2", "#a98a6c"],
      {
        1: "#5a4238",
        2: "#46322b",
        3: "#6d5145",
        7: "#46322b",
        A: "#5a4238",
        S: "#513b32",
        u: "#3f9be6",
        k: "#5a4238",
        n: "#2e1f1a",
        i: "#7d5a54"
      }
    ),
    chartreux: robe(
      "Chartreux",
      ["#a9b8cb", "#8495ac", "#64748b", "#546378", "#7a8ba2", "#526178", "#161c27"],
      ["#9cacc1", "#7888a0", "#526178"],
      { 3: "#a9b7ca", n: "#4c5468", u: "#ffb84d", k: "#2f3a4c", 7: "#8495ac", i: "#d3a6b0" }
    ),
    blanc: robe(
      "Blanc",
      ["#ffffff", "#f3f1ee", "#cfcfd7", "#b9bac6", "#e6e4e3", "#a9aab8", "#34364a"],
      ["#ffffff", "#d3d3db", "#a9aab8"],
      { n: "#ec8b98", i: "#f7bcc0", u: "#3a3f58" }
    ),
    tricolore: {
      ...robe(
        "Tricolore",
        ["#fffdf8", "#f8efe1", "#d3c0a9", "#b7a28c", "#f1e4d0", "#a68c78", "#2a1b16"],
        ["#fffaf0", "#dccab2", "#a68c78"],
        { A: "#ea9640", S: "#403e50", 7: "#403e50" }
      ),
      tache: tacheTricolore
    },
    fauve: robe(
      "Fauve",
      ["#f2cd93", "#e0ab66", "#b98045", "#96653a", "#e0ab66", "#a06c38", "#2b1a10"],
      ["#fff3df", "#dfc39c", "#b98f62"],
      { d: "#a5672f", n: "#2a1a18" }
    ),
    blancbrun: robe(
      "Blanc et brun",
      ["#ffffff", "#f6efe4", "#d5c6b2", "#b8a58e", "#f6efe4", "#b09c86", "#33231a"],
      ["#ffffff", "#d5c6b2", "#b09c86"],
      { d: "#a86532", n: "#2a1a18" }
    ),
    chocolat: robe(
      "Chocolat",
      ["#a9714a", "#855433", "#653d24", "#4d2e1b", "#855433", "#52301b", "#1d110a"],
      ["#e9cda9", "#bd9c78", "#8c6a4a"],
      { d: "#5e3720", n: "#1f1210" }
    ),
    noirfeu: {
      ...robe(
        "Noir et feu",
        ["#5d5a74", "#403e50", "#2f2d3c", "#23212d", "#403e50", "#232130", "#0b0a10"],
        ["#d99a55", "#a8713a", "#7c5128"],
        { d: "#2c2a38", n: "#15131c", u: "#0f0d14", k: "#a09cb8", w: "#d99a55", 7: "#403e50" }
      ),
      contourClair: "#77748f"
    },
    renardroux: robe(
      "Roux",
      ["#f58f55", "#e2682f", "#b94c1f", "#8f3a18", "#e2682f", "#a2401a", "#2b130b"],
      ["#fff3e6", "#dfc7b4", "#b98a6f"],
      { d: "#4a2620", 1: "#4a2620", 2: "#371b16", n: "#2a1412" }
    ),
    polaire: robe(
      "Polaire",
      ["#ffffff", "#eef1f5", "#c9d0da", "#a9b2c0", "#eef1f5", "#a3adbc", "#333a4a"],
      ["#ffffff", "#d3d9e2", "#a3adbc"],
      { d: "#8f9aab", n: "#2c3240", u: "#2c3240", k: "#2c3240" }
    ),
    argente: {
      ...robe(
        "Argent\xE9",
        ["#8c919c", "#5f6470", "#464a55", "#34373f", "#5f6470", "#3a3d47", "#14151a"],
        ["#d9dce1", "#a4a9b3", "#767b87"],
        { d: "#2c2e36", 1: "#2c2e36", 2: "#22242b", n: "#17181d" }
      ),
      contourClair: "#8c919c"
    }
  };
  var TACHES = {
    r: { c: "#f8bd6b", a: "#ea9640", b: "#c56d27", q: "#a85a22", s: "#d98634", y: "#9a4a1b" },
    n: { c: "#5d5a74", a: "#403e50", b: "#2f2d3c", q: "#23212d", s: "#403e50", y: "#232130" }
  };
  function couleurDe(robe2, lettre, fond) {
    const [tache, dessous] = lettre.split(":");
    if (dessous) return TACHES[tache]?.[dessous];
    const { couleurs, contourClair } = LES_ROBES[robe2];
    return lettre === "x" && fond === "sombre" && contourClair ? contourClair : couleurs[lettre];
  }

  // src/composition.ts
  var LARGEUR = 44;
  var HAUTEUR = 40;
  var CENTRE = 22;
  var SOL = 32;
  var TAILLE = LARGEUR * HAUTEUR;
  var A_L_OMBRE = {
    d: "q",
    A: "b",
    S: "q",
    a: "b",
    c: "b",
    b: "q",
    s: "q",
    w: "v",
    1: "2",
    y: "q"
  };
  var PLIE = {
    d: "y",
    A: "y",
    S: "y",
    a: "y",
    b: "y",
    c: "y",
    s: "y",
    q: "x",
    w: "z",
    v: "z",
    1: "z",
    2: "z",
    3: "z",
    7: "z",
    y: "y",
    z: "z"
  };
  var POIL = /* @__PURE__ */ new Set(["c", "a", "b", "q", "s", "y"]);
  function assembler(calques, robe2, pente = 0) {
    const grille = new Array(TAILLE).fill("");
    const rangs = new Int8Array(TAILLE).fill(-1);
    const { tache } = LES_ROBES[robe2];
    calques.forEach((calque, rang) => {
      const { dessin: dessin2, partie, pivot, pli } = calque;
      const poses = [];
      dessin2.forEach((ligne, y) => {
        for (let x = 0; x < ligne.length; x++) {
          let lettre = ligne.charAt(x);
          if (lettre === ".") continue;
          const px = CENTRE + calque.x + x;
          const py = SOL + calque.y + y + Math.round(pente * (pivot ?? calque.x + x));
          if (px < 1 || py < 1 || px >= LARGEUR - 1 || py >= HAUTEUR - 1) continue;
          if (calque.loin) lettre = A_L_OMBRE[lettre] ?? lettre;
          if (tache && partie && POIL.has(lettre)) {
            const t = tache(partie, x / ligne.length, y / dessin2.length);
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
            if (siens.has(voisin) || dessous < 0 || pli !== true && !pli.includes(dessous))
              continue;
            const lettre = grille[voisin] ?? "";
            grille[voisin] = lettre.length > 1 ? `${lettre.charAt(0)}:y` : PLIE[lettre] ?? lettre;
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
        finie[i] = "x";
    }
    return finie;
  }
  function enPixel(couleur) {
    const n = Number.parseInt(couleur.slice(1), 16);
    return (4278190080 | (n & 255) << 16 | n & 65280 | n >> 16) >>> 0;
  }
  var palettes = /* @__PURE__ */ new Map();
  function pixelDe(robe2, lettre, fond) {
    const cle = `${robe2} ${fond}`;
    const palette = palettes.get(cle) ?? /* @__PURE__ */ new Map();
    palettes.set(cle, palette);
    const garde = palette.get(lettre);
    if (garde !== void 0) return garde;
    const couleur = couleurDe(robe2, lettre, fond);
    const pixel = couleur ? enPixel(couleur) : 0;
    palette.set(lettre, pixel);
    return pixel;
  }
  function composer(calques, robe2, fond, pente = 0) {
    const image = new Uint32Array(TAILLE);
    assembler(calques, robe2, pente).forEach((lettre, i) => {
      if (lettre) image[i] = pixelDe(robe2, lettre, fond);
    });
    return image;
  }
  var TETE = { largeur: 13, hauteur: 11 };
  function composerLaTete(robe2, fond) {
    const tete2 = poseDe(ROBES[robe2], { pose: "assis" }).calques.filter((c) => c.partie === "tete");
    const entiere = composer(tete2, robe2, fond);
    const image = new Uint32Array(TETE.largeur * TETE.hauteur);
    for (let y = 0; y < TETE.hauteur; y++) {
      const debut = (y + SOL - 19) * LARGEUR + CENTRE - 6;
      image.set(entiere.subarray(debut, debut + TETE.largeur), y * TETE.largeur);
    }
    return image;
  }
  var SEGMENT = 1.35;
  var Queue = class {
    angles = null;
    vitesses = [];
    trait;
    constructor(trait) {
      this.trait = trait;
    }
    get posee() {
      return this.angles !== null;
    }
    /** Une image de plus vers ce que la pose demande ; la première s'y pose d'un coup. */
    suivre({ angle, pres, loin, onde = 0, phase = 0, pointe = 0 }) {
      const { segments } = this.trait;
      const but = [];
      let a = angle;
      for (let i = 0; i < segments; i++) {
        const t = i / (segments - 1);
        a += (t < 0.5 ? pres : loin) + onde * (0.4 + t) * Math.sin(phase - i * 0.7) + (t > 0.6 ? pointe * t : 0);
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
    calque([racineX, racineY], sol) {
      const { segments, grosse } = this.trait;
      const plancher = sol - (grosse ? 2 : 1);
      const cases = /* @__PURE__ */ new Map();
      let x = racineX;
      let y = racineY;
      (this.angles ?? []).forEach((a, i) => {
        const large = grosse && i > 1 && i < segments - 1;
        const lettre = i >= segments - (grosse ? 2 : 1) ? "7" : i % 3 === 2 ? "S" : "A";
        for (let k = 0; k < 3; k++) {
          x += Math.cos(a) * SEGMENT / 3;
          y = Math.min(y - Math.sin(a) * SEGMENT / 3, plancher);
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
        const [px = 0, py = 0] = ou.split(",").map(Number);
        return { px, py, lettre };
      });
      const gauche = Math.min(...points.map((p) => p.px));
      const haut = Math.min(...points.map((p) => p.py));
      const droite = Math.max(...points.map((p) => p.px));
      const bas = Math.max(...points.map((p) => p.py));
      const lignes = Array.from(
        { length: bas - haut + 1 },
        () => new Array(droite - gauche + 1).fill(".")
      );
      for (const { px, py, lettre } of points) lignes[py - haut]?.splice(px - gauche, 1, lettre);
      return { dessin: lignes.map((l) => l.join("")), x: gauche, y: haut, pivot: racineX };
    }
  };

  // src/horloge.ts
  var GRAIN = 25;
  var PAS = 100;
  var PAS_VIF = 50;
  var RONDE = 500;
  var RETARD_MAX = 200;
  var Horloge = class {
    /** Le temps commun, en ms. */
    maintenant = 0;
    /** Combien de fois l'écran s'est redessiné : pour les mesures. */
    images = 0;
    scenes = /* @__PURE__ */ new Map();
    minutee;
    minuterie = null;
    depuis = 0;
    /** L'attente demandée à la minuterie en cours. */
    prevu = 0;
    enTour = false;
    /** Sans minuterie, elle n'avance que par `avancer` : pour une simulation. */
    constructor({ minutee = true } = {}) {
      this.minutee = minutee;
    }
    entrer(scene) {
      if (this.scenes.size === 0 && this.minutee) {
        document.addEventListener("visibilitychange", this.auRetour);
        this.depuis = performance.now();
      }
      this.scenes.set(scene, { vue: true, ronde: Number.NEGATIVE_INFINITY });
      this.prevoir();
    }
    sortir(scene) {
      this.scenes.delete(scene);
      if (this.scenes.size === 0 && this.minutee) {
        document.removeEventListener("visibilitychange", this.auRetour);
      }
      this.prevoir();
    }
    /** Le temps jusqu'à la prochaine image, tous compagnons confondus ; au plus, une ronde. */
    delai() {
      let delai = RONDE;
      for (const [scene, { vue }] of this.scenes) {
        if (!vue) continue;
        for (const vivant of scene.vivants) {
          delai = Math.min(delai, vivant.vif ? PAS_VIF : RONDE, vivant.du - this.maintenant);
        }
      }
      return Math.max(0, delai);
    }
    /** Le temps passe pour tous ceux qui se voient ; chaque zone qui change se redessine une fois. */
    avancer(ms) {
      this.maintenant += ms;
      this.enTour = true;
      let change = false;
      for (const [scene, etat] of [...this.scenes]) {
        if (this.maintenant - etat.ronde >= RONDE) {
          etat.ronde = this.maintenant;
          etat.vue = scene.seVoit();
        }
        if (this.faireVivre(scene, etat.vue, ms)) change = true;
      }
      this.enTour = false;
      if (change) this.images++;
    }
    /** Règle le réveil sur la prochaine image ; à rappeler quand elle vient plus tôt que prévu. */
    prevoir = () => {
      if (this.minuterie !== null) clearTimeout(this.minuterie);
      this.minuterie = null;
      if (!this.minutee || this.enTour || this.scenes.size === 0 || document.hidden) return;
      this.prevu = this.delai();
      const attente = this.prevu - (performance.now() - this.depuis);
      this.minuterie = setTimeout(this.sonner, Math.max(0, attente));
    };
    faireVivre(scene, vue, ms) {
      if (!vue) {
        for (const vivant of scene.vivants) vivant.patienter(ms);
        return false;
      }
      let change = false;
      try {
        for (const vivant of [...scene.vivants]) {
          try {
            if (vivant.avancer(this.maintenant, ms)) change = true;
          } catch (err) {
            console.error("[compagnons] retir\xE9", err);
            scene.retirer(vivant);
            change = true;
          }
        }
        if (change) scene.peindre();
      } catch (err) {
        console.error("[compagnons] zone arr\xEAt\xE9e", err);
        this.sortir(scene);
      }
      return change;
    }
    sonner = () => {
      this.minuterie = null;
      const ecoule = Math.floor((performance.now() - this.depuis + 2) / GRAIN) * GRAIN;
      this.depuis += ecoule;
      this.avancer(Math.min(ecoule, this.prevu + RETARD_MAX));
      this.prevoir();
    };
    auRetour = () => {
      if (!document.hidden) this.depuis = performance.now();
      this.prevoir();
    };
  };
  var horloge = new Horloge();

  // src/bouton.ts
  var DOIGT = 44;
  function poserUnBouton(place) {
    const bouton = document.createElement("button");
    bouton.type = "button";
    Object.assign(bouton.style, {
      position: "absolute",
      padding: "0",
      border: "0",
      background: "none",
      cursor: "pointer",
      pointerEvents: "auto",
      touchAction: "manipulation",
      ...place
    });
    return bouton;
  }

  // src/case-de-la-balle.ts
  var COTE = 26;
  var NOM = "Lancer une balle";
  var CaseDeLaBalle = class {
    bouton = poserUnBouton({ right: "0", bottom: "0" });
    balle = document.createElement("canvas");
    constructor(lancer) {
      const { bouton, balle } = this;
      bouton.setAttribute("aria-label", NOM);
      bouton.title = NOM;
      bouton.dataset.case = "";
      bouton.addEventListener("click", lancer);
      const cadre = document.createElement("span");
      Object.assign(cadre.style, {
        position: "absolute",
        right: "0",
        bottom: "0",
        width: `${COTE}px`,
        height: `${COTE}px`
      });
      balle.width = BALLE_DE_LA_CASE.length;
      balle.height = BALLE_DE_LA_CASE.length;
      balle.style.imageRendering = "pixelated";
      const ctx = balle.getContext("2d");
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
    dimensionner(pas, auDoigt) {
      const cible = `${auDoigt ? DOIGT : COTE}px`;
      Object.assign(this.bouton.style, { width: cible, height: cible });
      const cote = `${this.balle.width * pas}px`;
      Object.assign(this.balle.style, { width: cote, height: cote });
    }
    /** Ce qu'elle prend du coin d'une zone, en pixels du dessin : où commence sa cible, et la hauteur de son toit. */
    obstacle(largeur, pas, auDoigt) {
      return { flanc: largeur - (auDoigt ? DOIGT : COTE) / pas, toit: COTE / pas };
    }
    /** D'où la balle s'envole : du milieu de son toit. */
    depart(largeur, pas) {
      return { x: largeur - COTE / 2 / pas, y: COTE / pas };
    }
  };

  // src/compagnon.ts
  var MARGE = 13;
  var ECART = 25;
  var PORTEE = 13;
  var FOULEE = 7;
  var A_L_ARRET = 5;
  var OUBLI = 6;
  var PESANTEUR = 330;
  var BORD_DE_BALLE = 3;
  var PRES_DU_MUR = 8;
  var GRIMPE_MIN = 10;
  var PATIENCE = 400;
  var AU_MUR = /* @__PURE__ */ new Set(["grimpe", "accroche", "chute"]);
  var borner = (x, min, max) => Math.min(Math.max(x, min), max);
  var rebondir = (vy) => Math.abs(vy) > 26 ? -vy * 0.66 : 0;
  var lancers = 0;
  function aQuiLaBalle(vivants) {
    const rang = (v) => v.auJeu ? 2 : v.auMur ? 1 : 0;
    const [premier] = [...vivants].sort(
      (a, b) => rang(a) - rang(b) || (rang(a) === 2 ? a.servi - b.servi : b.x - a.x)
    );
    return premier;
  }
  var CompagnonVivant = class {
    /** Sa place, au centre ; sa hauteur dans un bond ; où il regarde. */
    x;
    y = 0;
    sens = 1;
    instant = { pose: "assis", k: 0 };
    /** Combien d'images il a prises : la scène ne recompose que les nouvelles. */
    images = 0;
    balle = null;
    eclats = [];
    /** Il a vu la balle : le « ! » au-dessus de lui, en ms restantes. */
    alerte = 0;
    /** Le rang de la dernière balle qu'on lui a lancée ; aucune, zéro. */
    servi = 0;
    du;
    _robe;
    terrain;
    alea;
    reveiller;
    maintenant;
    calme;
    pile;
    occupe = false;
    encore = false;
    /** Au mur, il lâche prise : touché, ou appelé par une balle. */
    lache = false;
    /** La place qu'il rejoint pour s'écarter : deux qui s'écartent ensemble n'y vont pas tous les deux. */
    promise = null;
    constructor(robe2, terrain, options = {}) {
      this._robe = robe2;
      this.terrain = terrain;
      this.alea = options.alea ?? Math.random;
      this.reveiller = options.reveiller ?? (() => {
      });
      this.maintenant = options.maintenant ?? 0;
      this.du = this.maintenant;
      this.calme = options.calme ?? false;
      this.x = this.libre(this.entre(this.min, this.max));
      this.pile = [this.vie()];
    }
    get robe() {
      return this._robe;
    }
    get animal() {
      return ROBES[this._robe];
    }
    get min() {
      return MARGE;
    }
    /** Le bord droit, ou le flanc de la case : il ne passe ni devant, ni derrière elle. */
    get max() {
      const { largeur, obstacle } = this.terrain;
      return Math.max(MARGE, (obstacle?.flanc ?? largeur) - MARGE);
    }
    /** Il grimpe, s'accroche, ou tombe. */
    get auMur() {
      return AU_MUR.has(this.instant.pose);
    }
    /** Il a une balle : il joue avec, ou elle vole vers lui. */
    get auJeu() {
      return !!this.balle && (this.occupe || !!this.balle.lancee);
    }
    get vif() {
      return this.eclats.length > 0 || this.enMouvement;
    }
    get enMouvement() {
      const b = this.balle;
      return !!b && !b.tenue && (b.y > 0 || Math.abs(b.vx) >= A_L_ARRET);
    }
    /* ---------- Le temps ---------- */
    avancer(maintenant, ms) {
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
        for (let t = 0; t < ms && this.balle; t += GRAIN) this.rouler(Math.min(GRAIN, ms - t) / 1e3);
        if (!this.balle) change = true;
      }
      if (this.eclats.length > 0) {
        for (const e of this.eclats) {
          e.t += ms;
          e.x += e.vx * ms / 1e3;
          e.y += e.vy * ms / 1e3;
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
    patienter(ms) {
      this.maintenant += ms;
      this.du += ms;
    }
    /** Une image calme finit sur le pas commun ; une image vive garde son allure. */
    fin(ms) {
      if (ms < 90) return this.du + GRAIN * Math.max(2, Math.round(ms / GRAIN));
      return (Math.ceil(this.du / PAS) + Math.max(1, Math.round(ms / PAS))) * PAS;
    }
    toutDeSuite() {
      this.du = this.maintenant;
      this.reveiller();
    }
    /* ---------- Ce qui lui arrive ---------- */
    /** Une autre robe se change sur place ; un autre animal s'assoit à la même place. */
    habiller(robe2) {
      if (robe2 === this._robe) return;
      const avant = this.animal;
      this._robe = robe2;
      if (this.animal !== avant) this.recommencer();
    }
    /** Le système demande moins de mouvement, ou ne le demande plus. */
    mettreAuCalme(calme) {
      if (calme === this.calme) return;
      this.calme = calme;
      this.recommencer();
    }
    /** La zone a changé de taille : il reste à l'intérieur ; trop haut au mur, il lâche prise. */
    rentrer() {
      if (!this.auMur) this.x = borner(this.x, this.min, this.max);
      else if (this.y > (this.terrain.mur ?? 0)) this.lache = true;
      const loin = this.terrain.largeur - BORD_DE_BALLE;
      if (this.balle) this.balle.x = borner(this.balle.x, BORD_DE_BALLE, loin);
    }
    /**
     * Une balle part de la case pour lui, aux trois quarts au moins de la hauteur libre. Il jouait déjà : la sienne repart, et
     * le jeu reprend au début ; il dormait ou se lavait : il se lève ; il est au mur : il lâche prise, puis court après.
     */
    recevoir(depart, hauteur) {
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
      this.y = 0;
      this.encore = false;
      this.promise = null;
      this.occupe = true;
      this.pile = [this.vie(), this.chasser()];
      this.toutDeSuite();
    }
    /** La souris l'effleure : un coup de patte de son côté, puis il reprend ce qu'il faisait. */
    surprendre(cote) {
      if (this.calme || this.occupe || this.auMur || this.instant.pose === "sieste") return;
      this.empiler(this.donnerUnCoupDePatte(cote));
    }
    /** Une caresse : trois cœurs, que rien ne masque, et un ronronnement. Endormi, un cœur, et il dort encore. Au mur, il tombe. */
    caresser() {
      if (this.auMur) {
        this.lache = true;
        this.reveiller();
        return;
      }
      this.alerte = 0;
      if (this.instant.pose === "sieste") {
        this.semer("coeur", 1);
        this.reveiller();
        return;
      }
      this.semer("coeur", 3);
      if (!this.occupe) {
        this.empiler(this.ronronner());
        return;
      }
      if (!this.balle) this.encore = true;
      this.reveiller();
    }
    recommencer() {
      this.y = 0;
      this.balle = null;
      this.promise = null;
      this.alerte = 0;
      this.occupe = false;
      this.pile = [this.vie()];
      this.poser("assis");
      this.toutDeSuite();
    }
    empiler(activite) {
      this.occupe = true;
      this.pile.push(this.puisReprendre(activite));
      this.toutDeSuite();
    }
    *puisReprendre(activite) {
      yield* activite;
      if (this.encore) yield* this.ronronner();
      this.occupe = false;
    }
    /* ---------- Ses moyens ---------- */
    poser(pose, k = 0, air = {}) {
      this.instant = { pose, k, ...air };
      this.images++;
    }
    entre(a, b) {
      return a + this.alea() * (b - a);
    }
    un(...choix) {
      return enBoucle(choix, Math.floor(this.alea() * choix.length));
    }
    /** La place libre la plus proche ; la zone pleine, celle qu'il voulait. */
    libre(voulue) {
      const autres = [];
      for (const v of this.terrain.vivants) {
        if (v === this || v.y > 0) continue;
        autres.push(v.x);
        if (v.promise !== null) autres.push(v.promise);
      }
      const pris = (x) => autres.some((a) => Math.abs(a - x) < ECART);
      const place = Math.round(borner(voulue, this.min, this.max));
      for (let d = 0; d < this.terrain.largeur; d++) {
        for (const x of [place - d, place + d]) {
          if (x >= this.min && x <= this.max && !pris(x)) return x;
        }
      }
      return place;
    }
    semer(sorte, combien) {
      const { x, y } = this;
      for (let i = 0; i < combien; i++) {
        if (sorte === "coeur") {
          const depart = { x: x + this.entre(-7, 7), y: y + 17 + i * 2 };
          this.eclats.push({
            sorte,
            ...depart,
            vx: 0,
            vy: this.entre(9, 14),
            t: -i * 130,
            vie: 900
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
    *vie() {
      while (this.calme) {
        this.poser("assis");
        yield 4e3;
      }
      yield* this.seTenirAssis(2600);
      for (; ; ) yield* this.choisir();
    }
    *choisir() {
      if (yield* this.sEcarter()) return;
      const bord = this.x <= this.min + 2 ? -1 : this.x >= this.max - 2 ? 1 : 0;
      const d = this.alea();
      if (bord < 0 && d < 0.5 && this.saitGrimper) return yield* this.grimper();
      if (d < 0.14) return yield* this.dormir(this.entre(7e3, 12e3));
      if (d < 0.3) return yield* this.seLaver(this.un(2, 3, 4));
      if (d < 0.45) return yield* this.seTenirAssis(this.entre(2500, 5e3));
      if (d < 0.5 && this.terrain.largeur > 90) return yield* this.jouer();
      const but = this.but(bord);
      const e = this.alea();
      if (e < 0.2 && Math.abs(but - this.x) > 60) yield* this.courir(but);
      else yield* this.marcher(but, e > 0.75 ? 2 : 1);
    }
    /** Quelqu'un est déjà là : il trotte jusqu'à la place libre la plus proche. */
    *sEcarter() {
      const place = this.libre(this.x);
      if (Math.abs(place - this.x) <= 2) return false;
      if (this.terrain.obstacle) this.promise = place;
      yield* this.marcher(place, 2);
      this.promise = null;
      return true;
    }
    /** Depuis un bord, l'autre ; du milieu, un bord ou n'importe où. */
    but(bord) {
      if (bord) return bord > 0 ? this.min : this.max;
      const ailleurs = this.entre(this.min, this.max);
      return this.un(this.min, this.max, ailleurs);
    }
    *seTenirAssis(ms) {
      for (let t = 0; t < ms; ) {
        const d = this.alea();
        const yeux = this.un("ouverts", "ouverts", "face", "gauche", "haut");
        if (d < 0.3) {
          this.poser("assis", 0, { yeux: "fermes" });
          yield 130;
          t += 130;
        } else if (d < 0.42) {
          for (const oreilles of [true, false, true]) {
            this.poser("assis", 0, { oreilles });
            yield 80;
            t += 80;
          }
        }
        const n = Math.round(this.entre(5, 12));
        const bat = this.alea() < 0.5 ? 0.5 : 0;
        for (let i = 0; i < n && t < ms; i++) {
          const teteY = i % 12 > 7 ? -1 : 0;
          this.poser("assis", 0, { yeux, bout: bat * Math.sin(i * 1.3), teteY });
          yield 110;
          t += 110;
        }
      }
    }
    *seTourner(vers) {
      if (vers === this.sens) return;
      this.poser("debout", 0, { yeux: "face" });
      yield 90;
      this.sens = vers;
      this.poser("debout", 0, { yeux: "face" });
      yield 80;
    }
    /** Au pas, ou au trot : deux images d'un coup, au même rythme ; une patte posée ne glisse pas. */
    *marcher(vers, allure) {
      const but = borner(vers, this.min, this.max);
      if (Math.abs(but - this.x) < 3) return;
      const sens = but > this.x ? 1 : -1;
      yield* this.seTourner(sens);
      for (let k = 2; (but - this.x) * sens > 0; k += allure) {
        this.poser("marche", k, { yeux: k % 37 === 20 ? "fermes" : "ouverts" });
        yield PAS;
        for (let i = 0; i < allure; i++) this.x += sens * enBoucle(AVANCE, k + i);
      }
      this.x = borner(this.x, this.min, this.max);
      this.poser("debout");
      yield 160;
    }
    *courir(but) {
      const sens = but > this.x ? 1 : -1;
      yield* this.seTourner(sens);
      this.poser("ramasse", 0, { yeux: "ronds" });
      yield 110;
      this.semer("poussiere", 3);
      for (let k = 4; (but - this.x) * sens > 3; k++) {
        this.poser("course", k);
        yield 78;
        this.x += sens * FOULEE;
        if (this.x < this.min || this.x > this.max) break;
      }
      this.x = borner(this.x, this.min, this.max);
      this.poser("ramasse", 0, { yeux: "ouverts" });
      this.semer("poussiere", 2);
      yield 130;
    }
    /** Seul le chat se lave ; le chien et le renard restent assis, langue sortie. */
    *seLaver(fois) {
      if (this.animal === "chat") {
        for (let i = 0; i < fois * 4; i++) {
          this.poser("toilette", i);
          yield 125;
        }
        return;
      }
      for (let i = 0; i < fois * 5; i++) {
        const yeux = i % 9 === 4 ? "fermes" : "ouverts";
        this.poser("assis", 0, { langue: i % 2 === 1, yeux, bout: 0.3 * Math.sin(i) });
        yield 150;
      }
    }
    *dormir(ms) {
      for (let i = 0; i < 2; i++) {
        this.poser("debout", 0, { yeux: "fermes" });
        yield 140;
        this.sens = this.sens === 1 ? -1 : 1;
      }
      this.poser("ramasse", 0, { yeux: "fermes" });
      yield 200;
      for (let t = 0, i = 0; t < ms; i++, t += 850) {
        this.poser("sieste", i, { oreilles: i % 6 === 4 });
        if (i % 2) {
          const depart = { x: this.x + this.sens * 6, y: 11, vx: this.sens * 3, vy: 7 };
          this.eclats.push({ sorte: "sommeil", ...depart, t: 0, vie: 1500 });
        }
        yield 850;
      }
      this.poser("ramasse", 0, { yeux: "fermes", teteY: 1 });
      yield 350;
      this.poser("debout", 0, { yeux: "fermes" });
      yield 300;
    }
    get saitGrimper() {
      return this.animal === "chat" && (this.terrain.mur ?? 0) >= GRIMPE_MIN;
    }
    /** Au mur de gauche : il le regarde, grimpe, s'accroche, tourne la tête, cherche l'appui, et retombe. */
    *grimper() {
      this.lache = false;
      yield* this.seTourner(-1);
      this.x = PRES_DU_MUR;
      for (let i = 0; i < 5; i++) {
        this.poser("assis", 0, { yeux: "haut", bout: 0.5 * Math.sin(i * 1.6) });
        yield 130;
      }
      const haut = Math.max(GRIMPE_MIN, Math.min(this.terrain.mur ?? 0, this.entre(24, 62)));
      for (let k = 0; this.y < haut && !this.lache; k++) {
        this.poser("grimpe", k);
        this.y += 2;
        yield 115;
      }
      const n = this.lache ? 0 : Math.round(this.entre(16, 30));
      for (let i = 0; i < n && !this.lache; i++) {
        const yeux = i % 9 === 8 ? "fermes" : i < n * 0.5 ? "gauche" : "bas";
        this.poser("accroche", 0, { yeux, gigote: i > n * 0.7 && i % 2 === 1 });
        yield 125;
      }
      yield* this.tomber();
    }
    /** Il se reçoit sur ses pattes. Une balle l'appelait : il court après ; sinon il se lave, comme si de rien n'était. */
    *tomber() {
      this.poser("chute");
      yield 90;
      for (let k = 0, v = 1.6; this.y > 0; k++, v += 1.6) {
        this.y = Math.max(0, this.y - v);
        this.x += 1.5;
        this.poser("chute", k);
        yield 45;
      }
      this.x = borner(Math.round(this.x), this.min, this.max);
      this.sens = 1;
      this.semer("poussiere", 6);
      this.poser("ramasse", 0, { yeux: "plisses", teteY: 1 });
      yield 260;
      if (this.balle?.lancee) {
        this.occupe = true;
        return yield* this.chasser();
      }
      this.poser("ramasse", 0, { yeux: "plisses" });
      yield 420;
      this.poser("debout", 0, { yeux: "fermes" });
      yield 160;
      yield* this.sEcarter();
      yield* this.seTenirAssis(900);
      yield* this.seLaver(2);
    }
    *donnerUnCoupDePatte(cote) {
      this.sens = cote;
      for (let fois = 0; fois < 2; fois++) {
        for (const [k, ms] of [
          [0, 70],
          [1, 110],
          [2, 80]
        ]) {
          this.poser("patte", k);
          yield ms;
        }
      }
      this.poser("assis", 0, { yeux: "ronds" });
      yield 260;
    }
    *ronronner() {
      do {
        this.encore = false;
        for (let i = 0; i < 9; i++) {
          const teteY = i % 4 < 2 ? -1 : 0;
          this.poser("assis", 0, { yeux: "heureux", teteY, bout: 0.6 * Math.sin(i) });
          yield 110;
        }
      } while (this.encore);
    }
    /* ---------- La balle ---------- */
    /** Il sort sa balle tout seul, de temps en temps. */
    *jouer() {
      const cote = this.x > this.terrain.largeur / 2 ? -1 : 1;
      const vx = cote * this.entre(50, 80);
      this.balle = { x: this.x + cote * 10, y: 8, vx, vy: 60, tenue: false, roule: 0, repos: 0 };
      this.occupe = true;
      yield* this.chasser();
    }
    rouler(s) {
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
    *chasser() {
      if (!this.balle) return;
      const lancee = !!this.balle.lancee;
      this.alerte = 700;
      this.sens = this.balle.x < this.x ? -1 : 1;
      this.poser("assis", 0, { yeux: "ronds" });
      yield 240;
      for (let tour = 0; tour < 3 && this.balle; tour++) {
        yield* this.rattraper();
        const b = this.balle;
        if (!b) break;
        Object.assign(b, { tenue: true, lancee: false });
        this.x = Math.round(this.x);
        const n = Math.round(this.entre(14, 24));
        for (let i = 0; i < n; i++) {
          this.poser("balle", i);
          yield 130;
        }
        const vx = this.sens * this.entre(45, 80);
        const vy = this.entre(40, 75);
        Object.assign(b, { tenue: false, x: this.x + this.sens * 12, y: 2, vx, vy, repos: 0 });
        this.poser("patte", 1);
        yield 150;
        this.poser("patte", 2);
        yield 220;
      }
      this.occupe = false;
      if (lancee) yield* this.sEcarter();
      yield* this.seTenirAssis(1600);
    }
    /**
     * Il court après elle, s'approche, et bondit quand elle ralentit. La sienne ne va pas loin : il se lasse vite. Une balle
     * lancée rebondit longtemps : il la suit jusqu'au bout, sans quoi elle sauterait de loin entre ses pattes.
     */
    *rattraper() {
      for (let g = 0; this.balle && g < (this.balle.lancee ? PATIENCE : 90); g++) {
        const b = this.balle;
        const sens = b.x < this.x ? -1 : 1;
        const loin = Math.abs(b.x - this.x);
        if (loin < PORTEE && b.y < 9) return;
        if (loin > 34) {
          this.sens = sens;
          this.poser("course", g);
          yield 78;
          this.x = borner(this.x + sens * FOULEE, this.min, this.max);
          if (this.x === this.min || this.x === this.max) yield 60;
          continue;
        }
        if (Math.abs(b.vx) < 30 && b.y < 4 && loin > 15) return yield* this.bondir(sens);
        this.sens = sens;
        this.poser("marche", g);
        yield 60;
        if (loin > 12) {
          this.x = borner(this.x + sens * enBoucle(AVANCE, g) * 1.6, this.min, this.max);
        }
      }
    }
    /** L'arrière-train se dandine, la tête reste fixe, puis il saute sur la balle. */
    *bondir(sens) {
      this.sens = sens;
      for (let i = 0; i < 8; i++) {
        const dandine = enBoucle([-1, 0, 1, 0], i);
        this.poser("ramasse", 0, { yeux: "ronds", dandine, bout: 0.6 * Math.sin(i * 1.5) });
        yield i < 4 ? 85 : 60;
      }
      const but = this.balle ? this.balle.x - sens * 9 : this.x + sens * 14;
      const pas = (but - this.x) / 5;
      for (const [y, pente, k] of [
        [3, -0.25, 5],
        [6, -0.1, 0],
        [7, 0, 0],
        [5, 0.15, 1],
        [0, 0, 1]
      ]) {
        this.y = y;
        this.poser("course", k, { pente });
        this.x += pas;
        yield 60;
      }
      this.y = 0;
      this.x = borner(this.x, this.min, this.max);
    }
  };

  // src/scene.ts
  var COEUR = [".o.o.", "opooo", "ooooo", ".ooo.", "..o.."];
  var SOMMEIL = ["zzz", "..z", ".z.", "zzz"];
  var ALERTE = ["kk", "kk", "kk", "..", "kk"];
  var COULEURS = {
    sombre: { sommeil: "#8b98a5", poussiere: "#6d7782", bulle: "#e9edf1", signe: "#1a2027" },
    clair: { sommeil: "#66727d", poussiere: "#b7bfc7", bulle: "#2b3138", signe: "#f4f6f8" }
  };
  var CORPS2 = { largeur: 24, hauteur: 20 };
  var BATTEMENT = 0.45;
  var AU_REPOS = 64;
  var DRESSE2 = 34;
  var SOUS_LE_PLAFOND = 8;
  var demande = (requete) => window.matchMedia(requete);
  function contexte(toile) {
    const ctx = toile.getContext("2d");
    if (!ctx) throw new Error("toile indisponible");
    return ctx;
  }
  var Scene = class {
    vivants = /* @__PURE__ */ new Set();
    /** En pixels du dessin. */
    largeur = 40;
    obstacle = null;
    /** La hauteur de la zone, puis celle de la toile, qui ne la prend que pour un vol ou une grimpe. */
    plafond = 24;
    hauteur = 24;
    /** Un pixel du dessin, en pixels de la page. */
    pas = 1;
    densite = 0;
    /** La hauteur de la zone, en pixels de la page. */
    hautDeLaZone = 0;
    /** La taille de la toile, telle qu'elle est tendue. */
    tendue = "";
    figures = /* @__PURE__ */ new Map();
    toile = document.createElement("canvas");
    ctx = contexte(this.toile);
    tailles = new ResizeObserver(() => this.mesurer());
    mouvementReduit = demande("(prefers-reduced-motion: reduce)");
    auDoigt = demande("(pointer: coarse)");
    zone;
    horloge;
    lieu;
    case;
    fond;
    constructor(zone, fond, horloge2, lieu = {}) {
      this.zone = zone;
      this.fond = fond;
      this.horloge = horloge2;
      this.lieu = lieu;
      this.case = lieu.balle ? new CaseDeLaBalle(() => this.lancer()) : null;
      this.toile.setAttribute("aria-hidden", "true");
      Object.assign(this.toile.style, {
        position: "absolute",
        left: "0",
        bottom: "0",
        imageRendering: "pixelated",
        pointerEvents: "none"
      });
      zone.append(this.toile, ...this.case ? [this.case.bouton] : []);
      this.mesurer();
      this.tailles.observe(zone);
      this.mouvementReduit.addEventListener("change", this.auChangementDeMouvement);
    }
    /** Crée, règle ou retire le seul compagnon qui change, d'après son identité ; sans animation, ils se figent. */
    accorder(liste, fond, animee = true) {
      const repeindre = fond !== this.fond;
      this.fond = fond;
      for (const [id, figure] of this.figures) {
        if (!liste.some((c) => c.id === id)) this.retirer(figure.vivant);
      }
      this.montrerLaCase(liste.length > 0);
      for (const compagnon of liste) {
        const figure = this.figures.get(compagnon.id) ?? this.accueillir(compagnon);
        figure.bouton.setAttribute("aria-label", `Caresser ${compagnon.nom}`);
        if (figure.vivant.robe === compagnon.robe) continue;
        const { animal } = figure.vivant;
        figure.vivant.habiller(compagnon.robe);
        if (figure.vivant.animal !== animal) {
          figure.queue = new Queue(TRAITS[figure.vivant.animal].queue);
        }
        this.composer(figure, figure.vivant.animal !== animal);
      }
      if (repeindre) for (const figure of this.figures.values()) this.composer(figure, false);
      this.peindre();
      if (animee && this.vivants.size > 0) this.horloge.entrer(this);
      else this.horloge.sortir(this);
    }
    retirer(vivant) {
      for (const [id, figure] of this.figures) {
        if (figure.vivant !== vivant) continue;
        figure.bouton.remove();
        this.figures.delete(id);
        this.vivants.delete(figure.vivant);
      }
      if (this.figures.size === 0) this.montrerLaCase(false);
    }
    /** Il ne reste rien d'elle : ni élément, ni écoute, ni place dans l'horloge. */
    fermer() {
      this.horloge.sortir(this);
      this.tailles.disconnect();
      this.mouvementReduit.removeEventListener("change", this.auChangementDeMouvement);
      for (const vivant of [...this.vivants]) this.retirer(vivant);
      this.case?.bouton.remove();
      this.toile.remove();
    }
    /**
     * Se voit-elle ? Ce qui est au milieu de son sol est son abri (`data-abri`), son contenu ou son fond ; sinon, une fenêtre
     * la recouvre.
     */
    seVoit() {
      if (window.devicePixelRatio !== this.densite) this.mesurer();
      const cadre = this.zone.getBoundingClientRect();
      if (!cadre.width || cadre.bottom < 0 || cadre.top > window.innerHeight) return false;
      const [x, y] = [cadre.left + cadre.width / 2, cadre.bottom - CORPS2.hauteur];
      const dessus = document.elementFromPoint(x, y);
      if (!dessus) return true;
      const abri = this.zone.closest("[data-abri]") ?? document.documentElement;
      return abri.contains(dessus) || dessus.contains(abri);
    }
    peindre() {
      this.tendreLaToile();
      this.ctx.clearRect(0, 0, this.largeur, this.hauteur);
      for (const figure of this.figures.values()) {
        if (figure.composee !== figure.vivant.images) this.composer(figure, true);
        this.dessiner(figure);
      }
    }
    accueillir({ id, robe: robe2 }) {
      const vivant = new CompagnonVivant(robe2, this, {
        maintenant: this.horloge.maintenant,
        calme: this.mouvementReduit.matches,
        reveiller: this.horloge.prevoir
      });
      const bouton = poserUnBouton({ left: "0", top: "0" });
      bouton.addEventListener("pointerenter", (e) => {
        if (e.pointerType !== "mouse") return;
        const milieu = this.toile.getBoundingClientRect().left + vivant.x * this.pas;
        vivant.surprendre(e.clientX < milieu ? -1 : 1);
      });
      bouton.addEventListener("click", () => vivant.caresser());
      this.zone.insertBefore(bouton, this.case?.bouton ?? null);
      const image = document.createElement("canvas");
      image.width = LARGEUR;
      image.height = HAUTEUR;
      const queue = new Queue(TRAITS[vivant.animal].queue);
      const figure = { vivant, queue, phase: 0, composee: -1, image, bouton };
      this.figures.set(id, figure);
      this.vivants.add(vivant);
      this.dimensionner(bouton);
      this.composer(figure, true);
      return figure;
    }
    mesurer() {
      const { clientWidth, clientHeight } = this.zone;
      if (!clientWidth) return;
      this.densite = window.devicePixelRatio;
      const densite = this.densite || 1;
      this.pas = Math.max(1, Math.round(densite)) / densite;
      this.largeur = Math.max(40, Math.floor(clientWidth / this.pas));
      this.plafond = Math.max(24, Math.floor(clientHeight / this.pas));
      this.hautDeLaZone = clientHeight;
      this.case?.dimensionner(this.pas, this.auDoigt.matches);
      this.montrerLaCase(this.figures.size > 0);
      for (const { vivant, bouton } of this.figures.values()) {
        vivant.rentrer();
        this.dimensionner(bouton);
      }
      this.peindre();
    }
    /**
     * La toile n'a toute la hauteur de la zone que pour une balle lancée ou un chat au mur : à chaque image, elle se
     * redessine en entier. Son sol ne bouge pas.
     */
    tendreLaToile() {
      const enHaut = [...this.vivants].some((v) => v.auMur || !!v.balle?.lancee);
      const repos = Math.min(this.plafond, Math.floor(AU_REPOS / this.pas));
      this.hauteur = enHaut ? this.plafond : repos;
      const { toile, largeur, hauteur, pas } = this;
      const taille = `${largeur} ${hauteur} ${pas}`;
      if (taille === this.tendue) return;
      this.tendue = taille;
      toile.width = largeur;
      toile.height = hauteur;
      toile.style.width = `${largeur * pas}px`;
      toile.style.height = `${hauteur * pas}px`;
    }
    /** La case n'est là qu'avec eux, et quand ils jouent ; cachée, elle leur rend sa place. */
    montrerLaCase(avecEux) {
      if (!this.case) return;
      const visible = avecEux && !this.mouvementReduit.matches;
      this.case.bouton.hidden = !visible;
      const { largeur, pas, auDoigt } = this;
      this.obstacle = visible ? this.case.obstacle(largeur, pas, auDoigt.matches) : null;
    }
    /** Jusqu'où le chat grimpe, en pixels du dessin. */
    get mur() {
      return this.lieu.mur ? this.plafond - DRESSE2 : 0;
    }
    /** Un clic, une balle : elle part du toit de la case, sans jamais sortir de l'image. */
    lancer() {
      const vivant = aQuiLaBalle(this.vivants);
      if (!vivant || !this.case) return;
      const depart = this.case.depart(this.largeur, this.pas);
      vivant.recevoir(depart, this.plafond - depart.y - SOUS_LE_PLAFOND);
    }
    /** La taille de sa cible, en pixels de la page. */
    get cible() {
      if (this.auDoigt.matches) return { largeur: DOIGT, hauteur: DOIGT };
      return { largeur: CORPS2.largeur * this.pas, hauteur: CORPS2.hauteur * this.pas };
    }
    dimensionner(bouton) {
      const { largeur, hauteur } = this.cible;
      bouton.style.width = `${largeur}px`;
      bouton.style.height = `${hauteur}px`;
    }
    /** L'image du moment ; une nouvelle pose fait aussi avancer la queue. */
    composer(figure, nouvelle) {
      const { vivant, queue } = figure;
      if (nouvelle) figure.phase += BATTEMENT;
      figure.composee = vivant.images;
      const pose = poseDe(vivant.animal, { ...vivant.instant, phase: figure.phase });
      if (nouvelle || !queue.posee) queue.suivre(pose.queue);
      const calques = pose.racine ? [queue.calque(pose.racine, pose.sol), ...pose.calques] : pose.calques;
      const pixels = composer(calques, vivant.robe, this.fond, vivant.instant.pente);
      const ctx = contexte(figure.image);
      const image = ctx.createImageData(LARGEUR, HAUTEUR);
      image.data.set(new Uint8ClampedArray(pixels.buffer));
      ctx.putImageData(image, 0, 0);
    }
    dessiner({ vivant, image, bouton }) {
      const { ctx, hauteur, pas } = this;
      const sol = hauteur - 1;
      const x = Math.round(vivant.x);
      const y = sol - Math.round(vivant.y);
      const deLaRobe = (lettre) => couleurDe(vivant.robe, lettre, this.fond) ?? "";
      const b = vivant.balle;
      if (b && !b.tenue) {
        const quart = Math.floor(b.roule / 4);
        this.tamponner(
          BALLE.map(
            (_, j) => Array.from({ length: 5 }, (_2, i) => {
              const [u, v] = enBoucle(
                [
                  [i, j],
                  [j, 4 - i],
                  [4 - i, 4 - j],
                  [4 - j, i]
                ],
                quart
              );
              return BALLE[v]?.charAt(u) ?? ".";
            }).join("")
          ),
          Math.round(b.x) - 2,
          sol - 5 - Math.round(b.y),
          deLaRobe
        );
      }
      ctx.save();
      ctx.translate(x, y - SOL);
      if (vivant.sens < 0) ctx.scale(-1, 1);
      ctx.drawImage(image, -CENTRE, 0);
      ctx.restore();
      const couleurs = COULEURS[this.fond];
      for (const e of vivant.eclats) {
        if (e.t < 0) continue;
        ctx.globalAlpha = Math.min(1, 1.6 * (1 - e.t / e.vie));
        const ey = sol - e.y;
        if (e.sorte === "coeur") this.tamponner(COEUR, e.x - 2, ey - 4, deLaRobe);
        else if (e.sorte === "sommeil") {
          this.tamponner(SOMMEIL, e.x, ey - 4, () => couleurs.sommeil);
        } else {
          ctx.fillStyle = couleurs.poussiere;
          const grain = e.t < 160 ? 2 : 1;
          ctx.fillRect(Math.round(e.x), Math.round(ey) - 1, grain, grain);
        }
        ctx.globalAlpha = 1;
      }
      if (vivant.alerte > 0) this.alerter(vivant, x, y);
      const { largeur: l, hauteur: h } = this.cible;
      const gauche = x * pas - l / 2;
      const haut = this.hautDeLaZone - (hauteur - y - 1) * pas - h;
      bouton.style.transform = `translate(${gauche}px, ${haut}px)`;
    }
    /** « ! » dans une bulle, du côté où il regarde. */
    alerter({ sens, instant }, x, y) {
      const { ctx, largeur } = this;
      const { bulle, signe } = COULEURS[this.fond];
      const l = 6;
      const bx = Math.min(Math.max(x + sens * 5 - l / 2, 1), largeur - l - 1);
      const by = Math.max(0, y - 29 + (instant.pose === "assis" || instant.pose === "patte" ? 0 : 3));
      ctx.fillStyle = bulle;
      ctx.fillRect(bx + 1, by, l - 2, 9);
      ctx.fillRect(bx, by + 1, l, 7);
      ctx.fillRect(Math.min(Math.max(x + sens * 5, bx + 2), bx + l - 3), by + 9, 2, 1);
      this.tamponner(ALERTE, bx + 2, by + 2, () => signe);
    }
    tamponner(dessin2, x, y, couleur) {
      dessin2.forEach((ligne, j) => {
        for (let i = 0; i < ligne.length; i++) {
          const lettre = ligne.charAt(i);
          if (lettre === ".") continue;
          this.ctx.fillStyle = couleur(lettre);
          this.ctx.fillRect(Math.round(x) + i, Math.round(y) + j, 1, 1);
        }
      });
    }
    auChangementDeMouvement = (e) => {
      this.montrerLaCase(this.figures.size > 0);
      for (const vivant of this.vivants) {
        vivant.mettreAuCalme(e.matches);
        vivant.rentrer();
      }
    };
  };

  // src/monter.ts
  function monterLesCompagnons(zone, liste, fond, animee = true, lieu = {}, horloge2 = horloge) {
    const scene = new Scene(zone, fond, horloge2, lieu);
    scene.accorder(liste, fond, animee);
    return {
      accorder: (...choix) => scene.accorder(...choix),
      demonter: () => scene.fermer()
    };
  }
  return __toCommonJS(index_exports);
})();
