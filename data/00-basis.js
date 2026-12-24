/* Hulpjes om lesstof compact in te voeren.
 * D(domein, onderwerp)  zet het lopende domein/onderwerp
 * C(id, groepen, term, engels, omschrijving, [alinea's], {m: Brock-aanvulling, z: 'id id'})
 *   groepen: L1..L11 = les Celbiologie, B1..B28 = hoofdstuk Brock. Beide => telt voor beide vakken (1 kaart, 1 voortgang).
 * L(id, begrip, titel, volgordeTelt, [[term, uitleg]], groepen?)
 * F(begrip, vraag, [goed, fout, fout, fout], groepen?)   zonder groepen: die van het begrip
 */
window.CONCEPTS = []; window.LISTS = []; window.FACTS = [];
(() => {
  let d = 1, s = '';
  const grp = (g) => (g ? g.split(' ') : undefined);
  window.D = (nd, ns) => { d = nd; s = ns; };
  window.C = (id, g, t, e, o, x, { m = '', z = '' } = {}) => CONCEPTS.push({ id, d, s, g: grp(g), t, e, o, x, m, z: z ? z.split(' ') : [] });
  window.L = (id, c, t, o, i, g) => LISTS.push({ id, c, t, o, i, g: grp(g) });
  window.F = (c, q, a, g) => FACTS.push({ c, q, a, g: grp(g) });
})();
