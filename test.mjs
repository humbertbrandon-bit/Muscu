// node test.mjs
import assert from 'node:assert/strict';
import { EXOS, PROGRAMMES, NATATION, MUSCLES, FACE, DOS, GROUPES, DOUX, CHAUFFE, ETIRE, distance } from './donnees.js';
import { MOVES, VUES, dessin, squelette, secondeVue, finPose, rythme } from './bonhomme.js';
import * as L from './logique.js';
const tout = ['halteres', 'barre', 'banc', 'elastiques', 'traction', 'paralleles', 'support'], r = (o) => ({ histo: [], materiel: tout, minutes: 40, total: 70, niveau: 'debutant', ...o });
for (const e of Object.values(EXOS)) {
  assert(MOVES[e.id], 'mouvement ' + e.id); assert(MUSCLES[e.muscle], e.id); e.second.forEach((m) => assert(MUSCLES[m], e.id + ' ' + m));
  assert(e.min < e.max && e.consignes.length === 3, e.id); assert.equal(!!e.charge || e.bande, e.kg > 0, e.id); assert(!(e.charge && e.bande), e.id);
  for (const v of ['trois', secondeVue(e.id)]) for (const t of [0, 0.7, 1.4]) assert(!/NaN|undefined/.test(dessin(e.id, v, t)), e.id + v);
}
for (const id in MOVES) assert(EXOS[id] || DOUX[id] || ['crawl', 'repos', 'bravo'].includes(id), 'sans fiche ' + id);
// os de longueur constante, pieds et mains jamais sous le sol
for (const id in MOVES) { assert(rythme(id, 0) < 0.01 && rythme(id, finPose(id)) > 0.99, id); for (const k of [0, 0.25, 0.5, 0.75, 1]) { const q = squelette(id, k, k * 3), d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  for (const b of q.A) if (!MOVES[id].flanc) assert(Math.abs(d(b[0], b[1]) - 20) < 0.5 && Math.abs(d(b[1], b[2]) - 19) < 0.5, 'bras ' + id + k);
  for (const j of q.M) { assert(Math.abs(d(j.pts[0], j.pts[1]) - 27) < 0.5 && Math.abs(d(j.pts[1], j.pts[2]) - 27) < 0.5, 'jambe ' + id + k); assert(j.pts.every((p) => p[1] < 149), 'sol ' + id + k + j.pts); } } }
const ch = { nom: 'x', tours: 2, etapes: [{ nom: '', s: 45, repos: false }, { nom: '', s: 30, repos: true }] }, kk = L.demarrerChrono(ch, 0);
assert.equal(L.dureeChrono(ch), 150); assert.equal(L.avancerChrono(kk, 4999), 'suite'); assert(kk.prep); L.avancerChrono(kk, 5000); assert(!kk.prep && kk.n === 0 && kk.fin === 50000);
L.avancerChrono(kk, 50000); assert(kk.n === 1 && kk.fin === 80000); L.avancerChrono(kk, 130000); assert(kk.n === 3 && kk.fin === 155000); assert.equal(L.avancerChrono(kk, 155000), 'fini');
assert.deepEqual(['90', '1:30', '1.30', '45 s', 'abc', '0', '1:75', ''].map(L.lireDuree), [90, 90, 90, 45, 0, 0, 0, 0]);
assert.equal(L.chronoValide({ etapes: 3 }), null); assert.equal(L.nettoyer({ histo: [] }).chronos.length, 3); assert.equal(L.nettoyer({ histo: [], chronos: [] }).chronos.length, 0); assert.equal(L.nettoyer({ histo: [], chronos: [ch, 4] }).chronos.length, 1);
for (const id in VUES) assert(EXOS[id] || DOUX[id], id);
for (const id in DOUX) { assert(MOVES[id], id); for (const v of ['trois', secondeVue(id)]) for (const t of [0, 0.7, 1.4]) assert(!/NaN|undefined/.test(dessin(id, v, t)), id + v); }
assert.deepEqual([...FACE, ...DOS].sort(), Object.keys(MUSCLES).sort());
for (const m in MUSCLES) { assert(Object.values(EXOS).filter((e) => e.muscle === m).length >= 5, m); assert(CHAUFFE[m].every((x) => DOUX[x]) && DOUX[ETIRE[m]], m); }
for (const p of PROGRAMMES) for (const minutes of [20, 30, 40, 50]) for (const materiel of [tout, [], ['halteres'], ['elastiques']]) for (let f = 0; f < p.series.length * 3; f++) {
  const s = L.seanceDuProgramme(p.id, f, r({ minutes, materiel })), d = L.duree(s.exos);
  assert(s.exos.length >= 2, p.id + f); assert(d <= minutes * 1.08 + 1, `${p.id} ${f} ${d}/${minutes}`);
  assert(s.exos.every((x) => L.disponible(EXOS[x.id], materiel))); assert.equal(new Set(s.exos.map((x) => x.id)).size, s.exos.length);
}
for (const m in MUSCLES) for (const mode of ['tous', 'poids', 'corps']) for (const niveau of ['debutant', 'inter']) {
  const s = L.seanceMuscles([m], mode, r({ niveau })); assert(s.exos.length >= 1, `${m} ${mode} ${niveau}`);
  assert(s.exos.every((x) => mode === 'tous' || !!EXOS[x.id].charge === (mode === 'poids')));
}
for (const m in MUSCLES) assert.equal(L.seanceMuscles([m], 'corps', r({ materiel: [] })).exos.length === 0, m === 'biceps', m + ' sans rien');
for (const [, g] of GROUPES) for (const minutes of [20, 30, 40, 50]) for (const mode of ['tous', 'poids', 'corps']) {
  const s = L.seanceMuscles(g, mode, r({ minutes })), ids = s.exos.map((x) => x.id);
  assert(ids.length >= 2 && new Set(ids).size === ids.length); assert(L.duree(s.exos) <= minutes * 1.08 + 1); if (minutes >= 30) assert.deepEqual(s.absents, [], g + mode + minutes);
}
// 5 et 6 muscles : toutes les combinaisons, plus le conseil de durée
{ const M = Object.keys(MUSCLES), bilan = {}; const parmi = (n, d = 0) => n ? M.slice(d).flatMap((m, i) => parmi(n - 1, d + i + 1).map((x) => [m, ...x])) : [[]];
  for (const g of [...parmi(5), ...parmi(6)].filter((_, i) => i % 23 === 0)) for (const minutes of L.DUREES) {
    const s = L.seanceMuscles(g, 'tous', r({ minutes })), k = g.length + ' muscles ' + minutes; assert.deepEqual(s.absents, [], g + ''); assert(L.duree(s.exos) <= minutes * 1.08 + 1, g + minutes); assert.equal(new Set(s.exos.map((x) => x.id)).size, s.exos.length);
    if (s.conseil) assert.deepEqual(L.seanceMuscles(g, 'tous', r({ minutes: s.conseil })).courts, []);
    const b = bilan[k] ??= { ok: 0, conseil: 0, trop: 0 }; b[!s.courts.length ? 'ok' : s.conseil ? 'conseil' : 'trop']++; }
  if (process.argv.includes('-v')) console.table(bilan); }
for (const p of PROGRAMMES) for (const [, ids] of p.seances) {
  const a = L.echauffement(ids), b = L.etirements(ids); assert(a.length === 6 && b.length >= 3 && b.length <= 5); assert(L.dureeDoux(a) <= 4 && L.dureeDoux(b) <= 4);
}
assert.deepEqual(L.etirements(['pecs_c']).slice(0, 1), ['et_pecs']); assert(L.echauffement(['squat']).includes('squat'));
const h = (id, sets) => [{ date: 1, type: 'muscu', exos: [{ id, sets }] }];
assert.deepEqual([L.objectif('pecs_p', []).kg, L.objectif('pecs_p', []).but], [8, 8]);
let o = L.objectif('pecs_p', h('pecs_p', [{ v: 12, kg: 10 }, { v: 12, kg: 10 }])); assert.deepEqual([o.kg, o.but], [11, 8]);
o = L.objectif('pecs_p', h('pecs_p', [{ v: 10, kg: 10 }, { v: 9, kg: 10 }])); assert.deepEqual([o.kg, o.but], [10, 10]);
o = L.objectif('pecs_p', h('pecs_p', [{ v: 6, kg: 10 }])); assert.deepEqual([o.kg, o.but], [9, 8]);
o = L.objectif('pecs_p', h('pecs_p', [{ v: 12, kg: 35 }])); assert.equal(o.kg, 35);
o = L.objectif('abdos_c', h('abdos_c', [{ v: 30, kg: 0 }])); assert.equal(o.but, 35);
const el = (id, v, kg) => { const x = L.objectif(id, h(id, [{ v, kg }])); return [x.kg, x.but]; };
assert.deepEqual(el('biceps_c', 20, 15), [30, 12]); assert.deepEqual(el('biceps_c', 20, 40), [40, 20]); assert.deepEqual(el('biceps_c', 8, 30), [15, 12]); assert.deepEqual(el('biceps_c', 15, 0), [15, 12]);
assert.deepEqual(el('tractions_elastique', 10, 40), [30, 5]); assert.deepEqual(el('tractions_elastique', 3, 30), [40, 5]); assert.deepEqual(el('tractions_elastique', 10, 15), [15, 10]);
assert.deepEqual([L.bandeVoisine(15, -1), L.bandeVoisine(15, 1), L.bandeVoisine(40, 1)], [15, 30, 40]);
assert.deepEqual(L.nettoyer({ histo: [], reglages: { materiel: ['banc'] } }).reglages.materiel, ['banc', 'traction', 'paralleles', 'support']);
assert.deepEqual(L.nettoyer({ histo: [], reglages: { v: 3, materiel: ['banc', 'x'] } }).reglages.materiel, ['banc']);
assert(L.nettoyer({ histo: [] }).reglages.materiel.includes('support'));
const hh = [{ date: +new Date(2026, 11, 22), type: 'muscu', exos: [{ id: 'pecs_p', sets: [{ v: 8, kg: 8 }, { v: 8, kg: 10 }] }] }, { date: +new Date(2026, 11, 28), type: 'muscu', exos: [{ id: 'squat', sets: [{ v: 12, kg: 0 }, { v: 15, kg: 0 }] }] }];
assert.deepEqual([L.progression('pecs_p', hh)[0].v, L.progression('squat', hh)[0].v, L.progression('dips', hh).length], [10, 15, 0]);
assert.deepEqual(L.seriesParMuscle(hh, L.lundi(new Date(2026, 11, 28))), { quadris: 2 });
assert.deepEqual(L.semaines(3, +new Date(2026, 3, 1)).map(L.cleJour), ['2026-03-16', '2026-03-23', '2026-03-30']);
const vieux = L.nettoyer({ histo: hh, reglages: { v: 3, materiel: ['banc'] } }); assert.equal(vieux.histo.length, 2); assert.equal(vieux.reglages.volume, 'fort'); assert(vieux.reglages.echauf && vieux.reglages.etire); assert.deepEqual([vieux.poids, vieux.buts], [[], {}]);
const neuf = L.nettoyer({ histo: [], poids: [{ date: 2, kg: 71.5 }, { date: 1, kg: 5 }, 'x'], buts: { pecs_p: 20, zz: 3, squat: 'a', constructor: 4 } }); assert.deepEqual([neuf.poids, neuf.buts], [[{ date: 2, kg: 71.5 }], { pecs_p: 20 }]);
assert.deepEqual(NATATION.map(distance), [400, 500, 600, 700, 800, 1000]);
assert.equal(L.nettoyer({}), null); assert.equal(L.nettoyer('x'), null);
const n = L.nettoyer({ histo: [{ date: 5, type: 'muscu', titre: '<b>', exos: [{ id: 'zzz', sets: [] }, { id: 'squat', sets: [{ v: 'a' }] }] }, null], prog: { id: 'x' }, echanges: { 'muscle.0.1': 'squat', bad: 'squat' } });
assert.equal(n.histo[0].exos.length, 1); assert.equal(n.prog.id, 'muscle'); assert.deepEqual(n.echanges, { 'muscle.0.1': 'squat' });
assert.equal(L.lundi(new Date(2026, 11, 28, 15)), new Date(2026, 11, 28).getTime()); assert.equal(L.lundi(new Date(2027, 0, 3)), new Date(2026, 11, 28).getTime());
console.log(Object.keys(EXOS).length, 'exercices, tout est bon');
