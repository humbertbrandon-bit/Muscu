// node test.mjs
import assert from 'node:assert/strict';
import { EXOS, PROGRAMMES, NATATION, MUSCLES, distance } from './donnees.js';
import { MOVES, VUES, dessin } from './bonhomme.js';
import * as L from './logique.js';
const tout = ['halteres', 'barre', 'banc', 'elastiques', 'traction', 'paralleles', 'support'], r = (o) => ({ histo: [], materiel: tout, minutes: 40, total: 70, niveau: 'debutant', ...o });
for (const e of Object.values(EXOS)) {
  assert(MOVES[e.id], 'mouvement ' + e.id); assert(MUSCLES[e.muscle], e.id); e.second.forEach((m) => assert(MUSCLES[m], e.id + ' ' + m));
  assert(e.min < e.max && e.consignes.length === 3, e.id); assert.equal(!!e.charge || e.bande, e.kg > 0, e.id); assert(!(e.charge && e.bande), e.id);
  for (const v of ['profil', 'autre']) for (const t of [0, 0.7, 1.4]) assert(!/NaN|undefined/.test(dessin(e.id, v, t)), e.id + v);
}
for (const id in MOVES) assert(EXOS[id] || ['crawl', 'repos', 'bravo'].includes(id), 'sans fiche ' + id);
for (const id in VUES) assert(EXOS[id], id);
for (const p of PROGRAMMES) for (const minutes of [20, 30, 40, 50]) for (const materiel of [tout, [], ['halteres'], ['elastiques']]) for (let f = 0; f < p.series.length * 3; f++) {
  const s = L.seanceDuProgramme(p.id, f, r({ minutes, materiel })), d = L.duree(s.exos);
  assert(s.exos.length >= 2, p.id + f); assert(d <= minutes * 1.08 + 1, `${p.id} ${f} ${d}/${minutes}`);
  assert(s.exos.every((x) => L.disponible(EXOS[x.id], materiel))); assert.equal(new Set(s.exos.map((x) => x.id)).size, s.exos.length);
}
for (const m in MUSCLES) for (const mode of ['tous', 'poids', 'corps']) for (const niveau of ['debutant', 'inter']) {
  const s = L.seanceMuscle(m, mode, r({ niveau })); assert(s.exos.length >= 1, `${m} ${mode} ${niveau}`);
  assert(s.exos.every((x) => mode === 'tous' || !!EXOS[x.id].charge === (mode === 'poids')));
}
for (const m in MUSCLES) assert.equal(L.seanceMuscle(m, 'corps', r({ materiel: [] })).exos.length === 0, m === 'biceps', m + ' sans rien');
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
assert.deepEqual(NATATION.map(distance), [400, 500, 600, 700, 800, 1000]);
assert.equal(L.nettoyer({}), null); assert.equal(L.nettoyer('x'), null);
const n = L.nettoyer({ histo: [{ date: 5, type: 'muscu', titre: '<b>', exos: [{ id: 'zzz', sets: [] }, { id: 'squat', sets: [{ v: 'a' }] }] }, null], prog: { id: 'x' }, echanges: { 'muscle.0.1': 'squat', bad: 'squat' } });
assert.equal(n.histo[0].exos.length, 1); assert.equal(n.prog.id, 'muscle'); assert.deepEqual(n.echanges, { 'muscle.0.1': 'squat' });
assert.equal(L.lundi(new Date(2026, 11, 28, 15)), new Date(2026, 11, 28).getTime()); assert.equal(L.lundi(new Date(2027, 0, 3)), new Date(2026, 11, 28).getTime());
console.log(Object.keys(EXOS).length, 'exercices, tout est bon');
