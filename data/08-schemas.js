/* Zelfgetekende schema's.
 * S_(id, begrip, titel, hoogte, tekening, labels, {q: vraag, g: 'groepen', n: 'toelichting'})   breedte is altijd 360
 * label: [naam, begrip|'', punt-x, punt-y, tekst-x, tekst-y, uitleg]   tekst-x null = naam staat op het punt zelf
 * Losse tekst in de tekening mag het antwoord niet verklappen: alleen labels worden in de oefening verborgen.
 */
window.FIGS = [];
(() => {
  const S_ = (id, c, t, h, svg, labels, { q = '', g = '', n = '' } = {}) => FIGS.push({ id, c, t, h, svg, q, n, g: g ? g.split(' ') : undefined,
    i: labels.map(([t, c, px, py, x, y, u]) => ({ t, c, px, py, x, y, u })) });
  const st = (hue) => (hue === null ? '' : ` style="--h:${hue}"`);
  /* k: a = lichte vulling met rand, b = volle vulling, l = lijn, w = achtergrondkleur */
  const R = (x, y, w, h, hue, k = 'a', rx = 5) => `<rect class="${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"${st(hue)}/>`;
  const E = (x, y, rx, ry, hue, k = 'a') => `<ellipse class="${k}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"${st(hue)}/>`;
  const P = (d, hue, k = 'l') => `<path class="${k}" d="${d}"${st(hue)}/>`;
  const T = (x, y, t, k = '') => `<text class="t ${k}" x="${x}" y="${y}">${t}</text>`;
  const A = (x1, y1, x2, y2, hue = 174) => { // pijl
    const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${(x2 - 7 * Math.cos(a + d)).toFixed(1)} ${(y2 - 7 * Math.sin(a + d)).toFixed(1)}`;
    return P(`M${x1} ${y1}L${x2} ${y2}M${p(0.5)}L${x2} ${y2}L${p(-0.5)}`, hue);
  };
  const dots = (pts, hue, r = 3.5) => pts.map(([x, y]) => E(x, y, r, r, hue, 'b')).join('');
  /* dubbellaag van x0 tot x1 met bovenkant y; gaten: [[van, tot]] */
  const bilayer = (x0, x1, y, gaps = [], hue = 42, h = 36) => {
    let s = '';
    for (let x = x0 + 5; x < x1; x += 10) {
      if (gaps.some(([a, b]) => x > a - 4 && x < b + 4)) continue;
      s += P(`M${x - 2} ${y + 4}v${h / 2 - 6}M${x + 2} ${y + 4}v${h / 2 - 6}M${x - 2} ${y + h - 4}v${6 - h / 2}M${x + 2} ${y + h - 4}v${6 - h / 2}`, hue, 'dun') + E(x, y, 4.2, 4.2, hue, 'b') + E(x, y + h, 4.2, 4.2, hue, 'b');
    }
    return s;
  };

  S_('membraan', 'mozaiek', 'Opbouw van het celmembraan', 235,
    bilayer(0, 360, 100, [[158, 196], [288, 322]]) + P('M106 108l8 5v10l-8 5l-8-5v-10z', 140, 'b')
    + R(156, 90, 42, 56, 268, 'a', 16) + E(246, 151, 22, 10, 330) + R(288, 92, 34, 52, 268, 'a', 14)
    + P('M305 92V76M305 76l-11-11M305 76l11-11M294 65v-11M316 65v-11', 174) + [[305, 76], [294, 63], [316, 63], [294, 51], [316, 51]].map(([x, y]) => P(`M${x} ${y - 6}l5 3v6l-5 3l-5-3v-6z`, 174, 'b')).join('')
    + T(40, 82, 'buiten de cel') + T(40, 172, 'cytoplasma'),
    [['Hydrofiele kop', 'fosfolipide', 25, 100, 45, 40, 'De fosfaatgroep; wijst naar het water aan beide kanten.'],
      ['Hydrofobe staarten', 'dubbellaag', 65, 118, 62, 215, 'De vetzuren; keren zich van het water af en houden geladen stoffen tegen.'],
      ['Cholesterol', 'cholesterol', 106, 118, 128, 60, 'Zit tussen de staarten en dempt veranderingen in vloeibaarheid.'],
      ['Integraal eiwit', 'membraaneiwit', 177, 118, 170, 195, 'Steekt in of door de dubbellaag, bijvoorbeeld een transporteiwit.'],
      ['Perifeer eiwit', 'membraaneiwit', 246, 151, 275, 215, 'Ligt los tegen het membraan aan.'],
      ['Koolhydraatketen', 'glyco', 305, 64, 292, 24, 'Zit aan de buitenkant aan een eiwit of lipide; dient voor herkenning.']],
    { g: 'L3 B2', n: 'Cholesterol zit in dierlijke celmembranen. De meeste bacteriën hebben het niet.' });

  S_('transport', 'selectief', 'Vier manieren om een membraan te passeren', 240,
    bilayer(0, 360, 100, [[112, 148], [202, 240], [288, 330]])
    + R(110, 92, 13, 52, 268, 'a', 6) + R(137, 92, 13, 52, 268, 'a', 6) + R(200, 90, 42, 56, 2, 'a', 16) + R(286, 90, 46, 56, 210, 'a', 16)
    + dots([[25, 62], [42, 55], [60, 66], [45, 75]], 140) + dots([[115, 62], [130, 55], [146, 65]], 236) + dots([[212, 60], [226, 72], [240, 58], [205, 74], [221, 48], [221, 168]], 22) + dots([[292, 60], [303, 72], [290, 76], [281, 66]], 2) + dots([[322, 170]], 80, 5)
    + dots([[45, 168]], 140) + dots([[130, 168]], 236)
    + A(45, 82, 45, 158, 140) + A(130, 74, 130, 158, 236) + A(221, 160, 221, 82, 22) + A(299, 82, 299, 160, 2) + A(320, 162, 320, 78, 80)
    + T(244, 162, 'ATP', 'vet') + T(281, 50, 'H⁺') + T(338, 184, 'suiker'),
    [['Diffusie', 'diffusie', 45, 118, 45, 215, 'Kleine apolaire stoffen, zoals O₂ en CO₂, gaan direct door de dubbellaag van hoog naar laag.'],
      ['Gefaciliteerde diffusie', 'gefaciliteerd', 130, 118, 120, 30, 'Via een kanaal of carrier, met de gradiënt mee. Kost geen energie.'],
      ['Actief transport', 'actief', 221, 118, 215, 215, 'Een pomp verplaatst een stof tegen de gradiënt in. Kost ATP.'],
      ['Cotransport', 'cotransport', 309, 118, 312, 30, 'De ene stof stroomt met zijn gradiënt mee en trekt een andere tegen de gradiënt in.']],
    { g: 'L4 B2', q: 'Welke vorm van transport zie je bij het vraagteken?' });

  S_('enzymgrafiek', 'activeringsenergie', 'Energieverloop met en zonder enzym', 260,
    P('M30 20V225H345', null, 'as') + T(26, 14, 'vrije energie (G)', 'links') + T(290, 241, 'verloop van de reactie')
    + P('M34 140H75C125 140 130 45 170 45C215 45 215 200 260 200H340', 2) + P('M75 140C125 140 135 95 170 95C210 95 222 200 260 200', 140)
    + P('M75 140H300M95 45H170', null, 'stip') + A(105, 138, 105, 48, 2) + A(170, 138, 170, 99, 140) + A(300, 142, 300, 197, 268)
    + T(272, 122, 'met enzym') + T(250, 72, 'zonder enzym'),
    [['Uitgangsstoffen', '', 50, 140, 78, 180, 'De stoffen waarmee de reactie begint (reactanten).'],
      ['Ea zonder enzym', 'activeringsenergie', 105, 92, 84, 33, 'De energiedrempel zonder katalysator is hoog.'],
      ['Overgangstoestand', '', 170, 45, 200, 22, 'Het punt met de meeste energie, waar bindingen breken en ontstaan.'],
      ['Ea met enzym', 'enzym', 170, 122, 170, 165, 'Een enzym verlaagt alleen de drempel.'],
      ['ΔG', 'deltag', 300, 170, 328, 160, 'Het verschil in vrije energie. Dit verandert niet door een enzym. Hier negatief, dus exergoon.'],
      ['Producten', '', 325, 200, 300, 220, 'De stoffen die ontstaan.']], { g: 'L2 B3' });

  S_('ademhaling', 'ademhaling', 'Van glucose naar ATP', 345,
    R(5, 5, 350, 335, 42, 'a', 22) + T(318, 26, 'cytoplasma') + R(20, 150, 322, 180, 22, 'a', 60) + R(32, 162, 298, 156, 22, 'w', 50) + T(285, 180, 'mitochondrion')
    + T(80, 28, 'glucose', 'vet') + A(80, 34, 80, 46) + R(28, 48, 104, 28, 42, 'k', 9) + A(80, 78, 80, 96) + T(80, 110, '2 pyruvaat', 'vet') + T(182, 66, '→ 2 ATP, 2 NADH')
    + A(114, 106, 206, 106, 330) + R(208, 92, 100, 28, 330, 'k', 9) + T(160, 98, 'zonder O₂') + T(258, 136, 'lactaat of ethanol')
    + A(80, 117, 80, 173) + R(32, 175, 118, 28, 210, 'k', 9) + A(90, 205, 90, 222) + T(90, 235, '2 acetyl-CoA', 'vet') + A(90, 241, 90, 254)
    + R(40, 256, 118, 30, 140, 'k', 14) + T(100, 302, '→ 2 ATP, CO₂') + A(160, 270, 187, 254, 80) + T(180, 290, 'NADH') + T(182, 302, 'FADH₂')
    + R(189, 220, 140, 44, 268, 'k', 9) + A(262, 266, 262, 284) + T(262, 299, '26 tot 28 ATP', 'vet') + T(262, 211, 'met O₂'),
    [['Glycolyse', 'glycolyse', 80, 62, null, null, 'Splitst glucose in 2 pyruvaat, in het cytoplasma. Werkt ook zonder O₂.'],
      ['Gisting', 'gisting', 258, 106, null, null, 'Maakt NAD⁺ weer vrij als de keten niet kan draaien. Levert zelf geen ATP.'],
      ['Pyruvaatoxidatie', 'pyruvaatoxidatie', 91, 189, null, null, 'Maakt acetyl-CoA, CO₂ en NADH, in de matrix.'],
      ['Citroenzuurcyclus', 'czc', 99, 271, null, null, 'Breekt acetyl-CoA af tot CO₂ en laadt NADH en FADH₂ op.'],
      ['Oxidatieve fosforylering', 'oxfos', 259, 242, null, null, 'Elektronentransport en chemiosmose samen. Levert veruit het meeste ATP.']],
    { g: 'L5 L7 B3', q: 'Welk proces hoort bij het vraagteken?', n: 'Totaal 30 of 32 ATP volgens Campbell en de lessen. Brock rekent met 38. Een bacterie heeft geen mitochondriën: daar gebeurt alles in het cytoplasma en aan het cytoplasmamembraan.' });

  S_('etk', 'etk', 'Elektronentransportketen en ATP-synthase', 262,
    bilayer(0, 360, 108, [[20, 60], [82, 108], [138, 172], [204, 238], [290, 324]])
    + R(20, 98, 40, 56, 268, 'a', 12) + R(80, 122, 28, 34, 140, 'a', 9) + E(123, 126, 9, 9, 42, 'b') + R(136, 98, 36, 56, 268, 'a', 12) + E(188, 98, 9, 8, 2, 'b') + R(202, 98, 38, 56, 268, 'a', 12)
    + R(293, 98, 28, 56, 210, 'a', 8) + R(302, 154, 10, 14, 210, 'b', 2) + E(307, 184, 25, 18, 210)
    + A(40, 96, 40, 68, 22) + A(154, 96, 154, 68, 22) + A(221, 96, 221, 68, 22) + A(307, 66, 307, 95, 22)
    + T(26, 84, 'H⁺') + T(168, 84, 'H⁺') + T(236, 84, 'H⁺') + T(322, 84, 'H⁺') + T(255, 60, 'H⁺ H⁺ H⁺')
    + T(38, 172, 'NADH') + T(94, 172, 'FADH₂') + T(222, 172, 'O₂ → H₂O') + T(307, 222, 'ADP + Pᵢ → ATP', 'vet')
    + T(4, 14, 'intermembraanruimte', 'links') + T(4, 254, 'matrix', 'links'),
    [['Complex I', 'etk', 40, 130, 34, 48, 'Neemt elektronen van NADH over en pompt H⁺.'],
      ['Complex II', 'etk', 94, 139, 60, 205, 'Neemt elektronen van FADH₂ over. Pompt geen H⁺.'],
      ['Ubichinon (Q)', 'chinon', 123, 126, 140, 225, 'Klein, vetoplosbaar en beweeglijk; brengt elektronen naar complex III.'],
      ['Complex III', 'etk', 154, 130, 128, 48, 'Geeft elektronen door aan cytochroom c en pompt H⁺.'],
      ['Cytochroom c', 'cytochroom', 188, 98, 188, 26, 'Klein eiwit dat elektronen van complex III naar IV brengt.'],
      ['Complex IV', 'etk', 221, 130, 232, 46, 'Geeft de elektronen aan O₂, waarbij water ontstaat, en pompt H⁺.'],
      ['ATP-synthase', 'atpsynthase', 307, 130, 312, 46, 'H⁺ stroomt terug en drijft de vorming van ATP aan.']],
    { n: 'Bij bacteriën ligt de keten in het cytoplasmamembraan en wordt H⁺ naar buiten gepompt.' });

  const chl = (x, y, r = 0) => `<g transform="rotate(${r} ${x} ${y})">` + E(x, y, 17, 10, 110) + P(`M${x - 9} ${y - 3}h18M${x - 9} ${y + 3}h18`, 110) + '</g>';
  S_('cellen', 'compartiment', 'Dierlijke cel en plantencel', 305,
    E(90, 145, 82, 74, 22) + E(66, 135, 27, 25, 268) + E(72, 140, 8, 8, 268, 'b') + P('M100 116c12 12 12 28 0 42M108 112c13 14 13 34 0 50', 210)
    + dots([[113, 122], [117, 137], [113, 152]], 210, 2) + P('M128 162q14-8 28 0M130 169q12-7 24 0M133 176q9-5 18 0', 330) + R(118, 88, 14, 5, 2, 'b', 2) + R(135, 92, 5, 14, 2, 'b', 2)
    + E(42, 182, 11, 11, 42, 'b') + E(95, 196, 20, 10, 2) + P('M80 196q4-9 7 0t7 0t7 0t7 0', 2)
    + R(188, 72, 166, 148, 80, 'a', 16) + R(196, 80, 150, 132, 22, 'a', 11) + R(232, 116, 78, 64, 210, 'a', 14) + E(214, 148, 13, 18, 268) + chl(220, 98) + chl(300, 97) + chl(328, 150, 90) + chl(312, 196) + E(232, 196, 16, 8, 2)
    + T(90, 299, 'Dierlijke cel', 'vet') + T(272, 299, 'Plantencel', 'vet'),
    [['Celkern', 'nucleus', 62, 130, 30, 48, 'Bevat het DNA; omgeven door een dubbel membraan.'],
      ['Ruw ER', 'ruwer', 108, 140, 82, 26, 'Bezet met ribosomen; maakt secretie- en membraaneiwitten.'],
      ['Centrosoom', 'centrosoom', 130, 94, 136, 48, 'Startpunt van microtubuli. Ontbreekt met centriolen in planten.'],
      ['Golgi-apparaat', 'golgi', 142, 169, 140, 246, 'Bewerkt, sorteert en verzendt eiwitten.'],
      ['Lysosoom', 'lysosoom', 42, 182, 36, 246, 'Breekt stoffen af met hydrolytische enzymen, vooral in dierlijke cellen.'],
      ['Mitochondrion', 'mitochondrion', 95, 196, 88, 270, 'Celademhaling. Komt ook in plantencellen voor.'],
      ['Plasmamembraan', '', 330, 80, 310, 48, 'Alle cellen hebben dit; bij planten ligt het binnen de celwand.'],
      ['Celwand', 'celwandplant', 192, 190, 214, 246, 'Stevige laag van vooral cellulose; niet bij dieren.'],
      ['Centrale vacuole', 'vacuole', 272, 148, 268, 270, 'Opslag, groei en stevigheid (turgor).'],
      ['Chloroplast', 'chloroplast', 312, 196, 324, 246, 'Fotosynthese; niet bij dieren.']],
    { g: 'L9 L10', n: 'Schema: niet alle organellen zijn getekend en de maten kloppen niet precies.' });

  S_('endomembraan', 'endomembraan', 'Route van een secretie-eiwit', 240,
    E(8, 120, 52, 62, 268) + E(8, 120, 45, 55, 268, 'w') + T(20, 124, 'DNA')
    + P('M72 78c16 10-6 22 8 34s-8 24 6 44M84 74c16 12-6 24 8 36s-8 26 6 48', 210) + dots([[69, 88], [71, 104], [69, 122], [72, 138], [98, 86], [100, 104], [97, 124], [102, 142]], 210, 2.6)
    + E(132, 118, 10, 10, 174) + dots([[132, 118]], 2, 3) + A(108, 118, 119, 118) + A(145, 118, 157, 118)
    + [0, 1, 2, 3].map((k) => P(`M${168 + k * 11} ${88 + k * 3}q9 ${30 - k * 3} 0 ${60 - k * 6}`, 330, 'dik')).join('')
    + A(212, 112, 228, 104) + E(242, 100, 11, 11, 174) + dots([[239, 98], [245, 102]], 2, 3) + A(256, 102, 286, 110)
    + A(208, 142, 224, 162) + E(236, 174, 14, 14, 42, 'b')
    + P('M302 48V92q-16 20 0 40V215M310 48V92M310 132V215', 22) + P('M302 92h8M302 132h8', 22) + dots([[304, 104], [303, 118], [322, 100], [330, 116], [320, 126]], 2, 3)
    + T(334, 40, 'buiten'),
    [['Kernenvelop', 'nucleus', 50, 86, 42, 36, 'Dubbel membraan rond de kern, verbonden met het ER.'],
      ['Ruw ER', 'ruwer', 84, 130, 80, 200, 'Ribosomen maken het eiwit, dat het ER in gaat en daar vouwt.'],
      ['Transportblaasje', '', 132, 118, 122, 60, 'Brengt het eiwit van het ER naar het Golgi-apparaat.'],
      ['Golgi-apparaat', 'golgi', 189, 118, 176, 200, 'Ontvangt aan de cis-kant, bewerkt, sorteert en verstuurt aan de trans-kant.'],
      ['Secretieblaasje', 'exocytose', 242, 100, 232, 60, 'Brengt het eiwit naar het plasmamembraan.'],
      ['Lysosoom', 'lysosoom', 236, 174, 250, 214, 'Ook dit ontstaat via het Golgi-apparaat; het breekt stoffen af.'],
      ['Exocytose', 'exocytose', 304, 111, 280, 36, 'Het blaasje versmelt met het plasmamembraan en de inhoud komt buiten.']], { g: 'L9' });

  const vinger = (x, y0, y1) => P(`M${x - 6} ${y0}V${y1}q0 ${y1 > y0 ? 7 : -7} 6 ${y1 > y0 ? 7 : -7}t6 ${y1 > y0 ? -7 : 7}V${y0}`, 2, 'wl');
  const granum = (x, y, n = 4) => Array.from({ length: n }, (_, k) => R(x - 14, y + k * 9, 28, 7, 140, 'b', 3.5)).join('');
  S_('organellen', 'mitochondrion', 'Mitochondrion en chloroplast', 270,
    E(90, 135, 84, 58, 2, 'wl') + E(90, 135, 72, 46, 2) + vinger(50, 95, 140) + vinger(90, 86, 136) + vinger(130, 95, 140) + vinger(70, 182, 146) + vinger(110, 182, 146)
    + E(270, 135, 84, 58, 110, 'wl') + E(270, 135, 76, 50, 110) + P('M222 128H318M222 146H318', 140) + granum(222, 118) + granum(270, 109, 6) + granum(318, 118) + R(250, 103, 40, 64, null, 'stip', 6)
    + T(90, 262, 'Mitochondrion', 'vet') + T(270, 262, 'Chloroplast', 'vet'),
    [['Buitenmembraan', 'mitochondrion', 38, 89, 52, 34, 'Glad; laat kleine moleculen door.'],
      ['Crista (binnenmembraan)', 'mitochondrion', 90, 141, 120, 58, 'Geplooid binnenmembraan met elektronentransportketen en ATP-synthase. Plooien geven veel oppervlak.'],
      ['Intermembraanruimte', '', 90, 187, 116, 236, 'Hier hoopt H⁺ zich op.'],
      ['Matrix', 'mitochondrion', 32, 142, 28, 218, 'Plaats van pyruvaatoxidatie en citroenzuurcyclus; bevat DNA en ribosomen.'],
      ['Thylakoïde', 'chloroplast', 222, 121, 226, 48, 'Platte membraanzak met chlorofyl; vangt licht.'],
      ['Granum', 'chloroplast', 290, 112, 296, 30, 'Stapel thylakoïden.'],
      ['Stroma', 'chloroplast', 246, 170, 238, 216, 'Vloeistof rond de thylakoïden; hier worden suikers gemaakt.']], { g: 'L10' });

  const pg = (x0, x1, y, n) => Array.from({ length: n }, (_, k) => P(`M${x0} ${y + k * 9}H${x1}`, 210, 'dik') + Array.from({ length: Math.floor((x1 - x0) / 16) }, (_, j) => P(`M${x0 + 8 + j * 16 + (k % 2) * 6} ${y + k * 9}v${k < n - 1 ? 9 : 0}`, 210, 'dun')).join('')).join('');
  S_('celwand', 'gramnegatief', 'Grampositief en gramnegatief', 290,
    pg(8, 168, 112, 9) + [36, 92, 148].map((x) => P(`M${x} 192q-7-12 0-24t0-24t0-24t0-26`, 330, 'dik')).join('') + bilayer(6, 170, 204, [], 42, 26)
    + [200, 216, 232, 248, 264, 336, 350].map((x) => P(`M${x} 108v-10q5-6 0-12t0-12`, 2, 'dik')).join('') + bilayer(190, 356, 112, [[286, 318]], 22, 26) + R(286, 106, 12, 38, 268, 'a', 5) + R(306, 106, 12, 38, 268, 'a', 5)
    + pg(192, 354, 168, 2) + bilayer(190, 356, 204, [], 42, 26) + T(88, 284, 'Grampositief', 'vet') + T(272, 284, 'Gramnegatief', 'vet'),
    [['Teichoïnezuur', 'teichoine', 92, 100, 112, 62, 'Zuur polymeer dat alleen in grampositieve wanden zit.'],
      ['Peptidoglycaan', 'peptidoglycaan', 62, 148, 46, 40, 'Dik bij grampositief (20–35 nm), dun bij gramnegatief.'],
      ['Cytoplasmamembraan', '', 88, 217, 84, 260, 'Hebben beide typen, onder de celwand.'],
      ['LPS', 'lps', 232, 88, 226, 50, 'Lipopolysacharide aan de buitenkant; lipide A is giftig.'],
      ['Porine', 'buitenmembraan', 302, 125, 310, 62, 'Kanaal voor kleine hydrofiele stoffen.'],
      ['Buitenmembraan', 'buitenmembraan', 260, 125, 270, 28, 'Alleen bij gramnegatieve bacteriën; houdt veel antibiotica tegen.'],
      ['Periplasma', 'gramnegatief', 272, 156, 306, 260, 'Ruimte tussen de twee membranen, met daarin de dunne celwand.']], { g: 'B2' });

  S_('groeicurve', 'groeicurve', 'Groeicurve van een batchcultuur', 235,
    P('M30 20V205H350', null, 'as') + T(26, 14, 'log aantal levende cellen', 'links') + T(330, 220, 'tijd')
    + P('M85 40V205M175 40V205M265 40V205', null, 'stip') + P('M32 185H75C95 185 100 170 110 155L160 80C168 68 175 62 190 62H255C270 62 278 75 285 85L340 165', 174, 'dik'),
    [['Lagfase', 'groeicurve', 56, 185, 57, 150, 'De cellen passen zich aan; nog geen groei.'],
      ['Exponentiële fase', 'exponentieel', 135, 118, 118, 60, 'Maximale, constante verdubbeling: rechte lijn op een log-as.'],
      ['Stationaire fase', 'groeicurve', 222, 62, 222, 110, 'Voedsel raakt op of afval hoopt zich op; netto geen groei.'],
      ['Afstervingsfase', 'groeicurve', 312, 124, 306, 60, 'Er sterven meer cellen dan er bijkomen.']], { q: 'Welke fase staat bij het vraagteken?' });

  S_('antibiotica', 'antibioticum', 'Waar antibiotica aangrijpen', 320,
    R(30, 50, 300, 215, 210, 'a', 60) + R(42, 62, 276, 191, 42, 'a', 50) + R(50, 70, 260, 175, 42, 'w', 44)
    + P('M85 112q10-14 20 0t20 0t20 0t20 0', 268, 'dik') + P('M85 112q10 14 20 0t20 0t20 0t20 0', 268, 'dik') + T(92, 94, 'DNA')
    + E(225, 114, 19, 14, 330) + P('M206 116q-14 14-26 32t-30 30', 330) + T(278, 112, 'RNA-') + T(278, 123, 'polymerase') + T(200, 152, 'mRNA')
    + E(130, 176, 30, 17, 174) + E(130, 201, 22, 11, 140) + T(84, 170, '50S') + T(92, 214, '30S')
    + T(210, 200, 'PABA') + A(226, 196, 246, 196, 22) + T(276, 200, 'foliumzuur') + T(326, 282, 'celwand') + T(180, 240, 'cytoplasma'),
    [['Penicilline', 'betalactam', 36, 160, 32, 28, 'Blokkeert de dwarsverbindingen in peptidoglycaan.'],
      ['Daptomycine', 'membraanmiddel', 180, 66, 190, 28, 'Maakt poriën in het cytoplasmamembraan van grampositieven.'],
      ['Ciprofloxacine', 'nucleineremmers', 125, 112, 108, 28, 'Een chinolon; remt DNA-gyrase.'],
      ['Rifampicine', 'nucleineremmers', 225, 114, 280, 28, 'Bindt de bèta-subunit van RNA-polymerase.'],
      ['Erytromycine', 'translatieremmers', 130, 174, 70, 300, 'Een macrolide; bindt de 50S-subunit.'],
      ['Tetracycline', 'translatieremmers', 130, 201, 160, 300, 'Bindt de 30S-subunit.'],
      ['Sulfanilamide', 'sulfa', 236, 196, 250, 300, 'Lijkt op PABA en remt zo de aanmaak van foliumzuur.']], { q: 'Welk middel grijpt aan bij het vraagteken?' });

  const tox = (x, y) => E(x, y - 12, 14, 12, 2) + P(`M${x - 14} ${y + 2}h28v12h-9v6h-10v-6h-9z`, 210, 'a');
  S_('abtoxine', 'abtoxine', 'Werking van een AB-toxine (difterie)', 270,
    bilayer(0, 360, 100, [[52, 76]], 42, 28) + tox(64, 58) + P('M56 88v8l4 6v36h8v-36l4-6v-8', 268, 'a')
    + A(84, 132, 124, 158) + E(156, 176, 32, 32, 42) + E(156, 176, 26, 26, 42, 'w') + tox(156, 176) + A(192, 176, 214, 180) + E(232, 184, 14, 12, 2) + A(250, 186, 272, 190)
    + E(308, 186, 27, 14, 174) + E(308, 206, 20, 9, 140) + P('M262 197H352', 330) + P('M290 176l36 36M326 176l-36 36', 2, 'dik')
    + T(330, 88, 'buiten') + T(28, 180, 'cytoplasma'),
    [['A-deel', 'abtoxine', 64, 46, 34, 20, 'Het actieve deel, dat de schade aanricht.'],
      ['B-deel', 'abtoxine', 64, 72, 122, 40, 'Het bindende deel; herkent de receptor.'],
      ['Receptor', '', 64, 116, 68, 220, 'Eiwit van de gastheercel waar het B-deel op past.'],
      ['Endosoom', 'endocytose', 184, 190, 160, 240, 'Het toxine wordt in een blaasje opgenomen.'],
      ['Vrij A-deel', 'abtoxine', 232, 184, 226, 146, 'Laat los en komt in het cytoplasma.'],
      ['Geremde eiwitsynthese', 'difterie', 308, 194, 286, 240, 'Difterietoxine schakelt elongatiefactor 2 uit, zodat de cel sterft.']], { g: 'B25', n: 'Andere AB-toxinen hebben hetzelfde principe, maar een ander doelwit.' });
})();
