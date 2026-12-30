import { EXOS, PROGRAMMES, MATERIEL, BANDES, DOUX, CHAUFFE, ETIRE } from './donnees.js';

export const disponible = (e, mat) => e.materiel.every((m) => mat.includes(m));
const placeCharge = (e, total) => e.charge === 'paire' ? Math.floor(total / 2) : total;

// Durée estimée d'une séance, en minutes
export const duree = (exos) => Math.round(exos.reduce((t, x) => {
  const e = EXOS[x.id], effort = (e.temps ? x.but : x.but * 3.5) * (e.cote ? 2 : 1);
  return t + 40 + x.series * effort + (x.series - 1) * e.repos + 30;
}, 0) / 60);

// Ce qu'on propose aujourd'hui d'après la dernière fois : d'abord des reps, puis du poids
export function objectif(id, histo, total = 70) {
  const e = EXOS[id], pas = e.charge === 'barre' ? 2 : 1, plafond = placeCharge(e, total);
  const der = dernier(id, histo);
  if (e.bande) return objectifBande(e, der);
  if (!der) return { but: e.min, kg: Math.min(e.kg, plafond), conseil: e.charge ? 'Première fois : choisis un poids qui te laisse 2 répétitions en réserve.' : '' };
  const mini = Math.min(...der.sets.map((s) => s.v)), kg = der.sets.at(-1).kg || 0;
  if (e.charge && mini >= e.max && kg < plafond) { const neuf = Math.min(kg + pas, plafond); return { but: e.min, kg: neuf, conseil: `Tu as réussi toutes tes séries : passe à ${neuf} kg.` }; }
  if (e.charge && mini < e.min && kg > pas) return { but: e.min, kg: kg - pas, conseil: `C'était un peu lourd : reprends à ${kg - pas} kg.` };
  if (mini >= e.max) return { but: e.max, kg, conseil: 'Tu maîtrises : ralentis la descente ou choisis une variante plus dure.' };
  const but = Math.max(e.min, Math.min(e.max, mini + (e.temps ? 5 : 1)));
  return { but, kg, conseil: e.temps ? `Vise ${but} secondes aujourd'hui.` : `Vise ${but} répétitions aujourd'hui.` };
}
// Élastiques : on change de bande au lieu d'ajouter des kilos. Pour une aide, progresser = prendre plus léger.
export const bandeVoisine = (kg, sens) => BANDES[Math.min(BANDES.length - 1, Math.max(0, BANDES.indexOf(kg) + sens))] ?? BANDES[0];
function objectifBande(e, der) {
  const kg = der?.sets.at(-1).kg;
  if (!BANDES.includes(kg)) return { but: e.min, kg: e.kg, conseil: e.aide ? 'Plus l\'élastique est fort, plus il t\'aide.' : 'Première fois : commence avec l\'élastique le plus léger.' };
  const mini = Math.min(...der.sets.map((s) => s.v)), plus = bandeVoisine(kg, e.aide ? -1 : 1), moins = bandeVoisine(kg, e.aide ? 1 : -1);
  if (mini >= e.max && plus !== kg) return { but: e.min, kg: plus, conseil: `Tu as réussi toutes tes séries : prends l'élastique de ${plus} kg.` };
  if (mini < e.min && moins !== kg) return { but: e.min, kg: moins, conseil: `C'était un peu dur : prends l'élastique de ${moins} kg.` };
  if (mini >= e.max) return { but: e.max, kg, conseil: e.aide ? 'Essaie maintenant quelques tractions sans élastique.' : 'Tu maîtrises : ralentis le retour ou choisis une variante plus dure.' };
  const but = Math.max(e.min, Math.min(e.max, mini + 1));
  return { but, kg, conseil: `Vise ${but} répétitions aujourd'hui.` };
}
export function dernier(id, histo) {
  for (let i = histo.length - 1; i >= 0; i--) { const x = (histo[i].exos || []).find((y) => y.id === id && y.sets.length); if (x) return { ...x, date: histo[i].date }; }
  return null;
}

// Exercices interchangeables : même muscle, matériel présent
export const alternatives = (id, mat, pris = []) => Object.values(EXOS).filter((e) => e.muscle === EXOS[id].muscle && e.id !== id && !pris.includes(e.id) && disponible(e, mat));

function ajuster(exos, minutes) {
  const x = exos.map((e) => ({ ...e }));
  while (duree(x) > minutes * 1.08) {
    const i = x.findLastIndex((e) => e.series > 2);
    if (i >= 0) x[i].series--; else if (x.length > 2) x.pop(); else break;
  }
  return x;
}
const preparer = (ids, series, r) => ids.map((id) => ({ id, series, but: objectif(id, r.histo, r.total).but }));

export function seanceDuProgramme(prog, fait, r) {
  const p = PROGRAMMES.find((q) => q.id === prog), n = fait % 3, semaine = Math.floor(fait / 3), [titre, ids] = p.seances[n], pris = [...ids];
  const choix = ids.map((id, i) => {
    let v = r.echanges?.[`${prog}.${n}.${i}`] || id;
    if (!EXOS[v]) v = id;
    if (!disponible(EXOS[v], r.materiel)) v = alternatives(v, r.materiel, pris)[0]?.id;
    if (v) pris.push(v);
    return v;
  }).filter((v, i, t) => v && t.indexOf(v) === i);
  return { titre, prog, n, semaine, exos: ajuster(preparer(choix, p.series[Math.min(semaine, p.series.length - 1)], r), r.minutes) };
}

// Séance à partir de 1 à 6 muscles ; mode : tous, poids, corps
export const MAX_MUSCLES = 6, DUREES = [20, 30, 40, 50];
// séries reçues par un muscle ; un muscle secondaire compte pour moitié
const volume = (exos, m) => exos.reduce((t, x) => t + (EXOS[x.id].muscle === m ? x.series : EXOS[x.id].second.includes(m) ? x.series / 2 : 0), 0);
// absents : aucun exercice possible ; courts : moins de 3 séries, faute de temps ; conseil : la durée qui suffit, s'il y en a une
export function seanceMuscles(muscles, mode, r) {
  const { exos, complet } = composer(muscles, mode, r), absents = muscles.filter((m) => !volume(complet, m));
  const manque = (l) => muscles.filter((m) => volume(l, m) < Math.min(3, volume(complet, m))), courts = manque(exos);
  const conseil = courts.length ? DUREES.find((d) => d > r.minutes && !manque(composer(muscles, mode, { ...r, minutes: d }).exos).length) || 0 : 0;
  return { exos, absents, courts, conseil };
}
function composer(muscles, mode, r) {
  const ok = (e) => disponible(e, r.materiel) && (mode === 'tous' || (mode === 'poids') === !!e.charge) && !(r.niveau === 'debutant' && e.dur) && !(r.niveau !== 'debutant' && e.facile && !e.temps);
  const tous = Object.values(EXOS).filter(ok), files = muscles.map((m) => {
    const direct = tous.filter((e) => e.muscle === m), a = direct.filter((e) => e.charge), b = direct.filter((e) => !e.charge), l = [];
    while (a.length || b.length) l.push(...a.splice(0, 1), ...b.splice(0, 1)); // on alterne avec et sans poids
    return [...l.slice(0, 5), ...tous.filter((e) => e.second.includes(m))].map((e) => e.id);
  });
  const ids = [], max = muscles.length > 3 ? 8 : 6;
  while (ids.length < max && files.some((f) => f.length)) for (const f of files) { // un exercice par muscle, à tour de rôle
    while (f.length && ids.includes(f[0])) f.shift();
    if (f.length && ids.length < max) ids.push(f.shift());
  }
  const complet = preparer(ids, 3, r); let exos = ids.length ? ajuster(complet, r.minutes) : [];
  // beaucoup de muscles : mieux vaut moins d'exercices et 3 séries pour chacun
  if (muscles.length > 4) for (let n = ids.length; n >= muscles.length; n--) { const l = ajuster(complet.slice(0, n), r.minutes); if (muscles.every((m) => volume(l, m) >= Math.min(3, volume(complet, m)))) { exos = l; break; } }
  return { exos, complet };
}

// Muscles d'une liste d'exercices, du plus au moins travaillé
function musclesDe(ids) {
  const n = {};
  for (const id of ids) { n[EXOS[id].muscle] = (n[EXOS[id].muscle] || 0) + 1; for (const m of EXOS[id].second) n[m] = (n[m] || 0) + 0.4; }
  return Object.keys(n).sort((a, b) => n[b] - n[a]);
}
export function echauffement(ids) {
  const l = ['marche', 'jack'], files = musclesDe(ids).map((m) => [...CHAUFFE[m]]);
  while (l.length < 6 && files.some((f) => f.length)) for (const f of files) { const x = f.shift(); if (x && !l.includes(x) && l.length < 6) l.push(x); }
  return l;
}
export const etirements = (ids) => [...new Set(musclesDe(ids).map((m) => ETIRE[m]))].slice(0, 5);
export const PREPA = 5; // secondes pour se placer
export const dureeDoux = (l) => Math.max(1, Math.round(l.reduce((t, id) => t + DOUX[id].s + PREPA, 0) / 60));

// --- progrès
export const unite = (e) => e.charge ? 'kg' : e.temps ? 's' : 'reps';
export const progression = (id, histo) => histo.flatMap((h) => { const x = (h.exos || []).find((y) => y.id === id && y.sets.length); return x ? [{ date: h.date, v: Math.max(...x.sets.map((s) => EXOS[id].charge ? s.kg : s.v)) }] : []; });
export function seriesParMuscle(histo, lun) {
  const n = {};
  for (const h of histo) if (h.type === 'muscu' && lundi(h.date) === lun) for (const x of h.exos) n[EXOS[x.id].muscle] = (n[EXOS[x.id].muscle] || 0) + x.sets.length;
  return n;
}
export function semaines(n, now = Date.now()) { // lundis des n dernières semaines
  return Array.from({ length: n }, (_, i) => { const d = new Date(lundi(now)); d.setDate(d.getDate() - 7 * (n - 1 - i)); return d.getTime(); });
}
export const cleJour = (d) => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };

export const lundi = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x.getTime(); };
export const cetteSemaine = (histo, type, now = Date.now()) => histo.filter((h) => h.type === type && lundi(h.date) === lundi(now)).length;

// --- enchaînements de chronos : { nom, tours, etapes: [{ nom, s, repos }] }
const CHRONOS = () => [
  { nom: '45 s / 30 s', tours: 4, etapes: [{ nom: '', s: 45, repos: false }, { nom: '', s: 30, repos: true }] },
  { nom: 'Rapide 20 s / 10 s', tours: 8, etapes: [{ nom: '', s: 20, repos: false }, { nom: '', s: 10, repos: true }] },
  { nom: 'Un seul temps', tours: 1, etapes: [{ nom: '', s: 60, repos: false }] }
];
export function chronoPropre(c) {
  if (!c || !Array.isArray(c.etapes)) return null;
  const borne = (v, a, b) => Math.min(b, Math.max(a, Math.round(v))), etapes = c.etapes.filter((e) => e && Number.isFinite(e.s)).slice(0, 20).map((e) => ({ nom: String(e.nom || '').slice(0, 30), s: borne(e.s, 1, 3600), repos: !!e.repos }));
  return etapes.length ? { nom: String(c.nom || '').slice(0, 24), tours: borne(+c.tours || 1, 1, 50), etapes } : null;
}
export const dureeChrono = (c) => c.tours * c.etapes.reduce((t, e) => t + e.s, 0);
// « 90 » = 90 secondes, « 1:30 », « 1.30 » et « 1 30 » = une minute trente
export function lireDuree(t) {
  const m = String(t).trim().match(/^(?:(\d{1,2})\s*[:. ,mh']\s*)?(\d{1,4})\s*s?$/); if (!m || (m[1] && +m[2] > 59)) return 0;
  const s = +(m[1] || 0) * 60 + +m[2]; return s >= 1 && s <= 3600 ? s : 0;
}
export const etape = (k) => k.etapes[k.n % k.etapes.length];
export const demarrerChrono = (c, now) => ({ ...chronoPropre(c), n: 0, prep: true, pause: null, fin: now + PREPA * 1000 });
// passe aux temps suivants ; si le téléphone a dormi, on rattrape le temps réel
export function avancerChrono(k, now) {
  while (k.pause == null && k.fin <= now) {
    if (k.prep) k.prep = false; else k.n++;
    if (k.n >= k.etapes.length * k.tours) return 'fini';
    k.fin += etape(k).s * 1000;
  }
  return 'suite';
}
export function chronoValide(k) {
  const c = chronoPropre(k); if (!c || !Number.isFinite(k.fin) || !(k.n >= 0 && k.n < c.etapes.length * c.tours)) return null;
  return { ...c, n: Math.floor(k.n), prep: !!k.prep, pause: Number.isFinite(k.pause) ? k.pause : null, fin: k.fin };
}

// Contrôle d'une sauvegarde importée : on ne garde que ce qu'on connaît
export function nettoyer(d) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.histo)) return null;
  const num = (v, a, b, def) => Number.isFinite(+v) ? Math.min(b, Math.max(a, +v)) : def;
  const histo = d.histo.filter((h) => h && Number.isFinite(h.date) && ['muscu', 'natation'].includes(h.type)).map((h) => ({
    date: h.date, type: h.type, titre: String(h.titre || '').slice(0, 80), minutes: num(h.minutes, 0, 600, 0), metres: num(h.metres, 0, 20000, 0),
    exos: (Array.isArray(h.exos) ? h.exos : []).filter((x) => x && EXOS[x.id] && Array.isArray(x.sets)).map((x) => ({ id: x.id, sets: x.sets.slice(0, 20).map((s) => ({ v: num(s?.v, 0, 3600, 0), kg: num(s?.kg, 0, 500, 0) })) }))
  })).sort((a, b) => a.date - b.date);
  const r = d.reglages || {}, p = d.prog || {};
  return {
    histo, natation: num(d.natation, 0, 1000, 0),
    prog: PROGRAMMES.some((q) => q.id === p.id) ? { id: p.id, fait: Math.floor(num(p.fait, 0, 24, 0)) } : { id: 'muscle', fait: 0 },
    reglages: {
      v: 3, materiel: [...new Set(Array.isArray(r.materiel) ? [...r.materiel, ...(r.v === 3 ? [] : r.v === 2 ? ['support'] : ['traction', 'paralleles', 'support'])] : Object.keys(MATERIEL))].filter((m) => Object.hasOwn(MATERIEL, m)),
      minutes: num(r.minutes, 20, 60, 40), total: num(r.total, 2, 300, 70), niveau: r.niveau === 'inter' ? 'inter' : 'debutant', son: r.son !== false, animer: r.animer === true || (r.animer === false ? false : null),
      echauf: r.echauf !== false, etire: r.etire !== false,
      volume: ['doux', 'moyen', 'fort'].includes(r.volume) ? r.volume : 'fort'
    },
    chronos: Array.isArray(d.chronos) ? d.chronos.map(chronoPropre).filter(Boolean).slice(0, 20) : CHRONOS(),
    chrono: chronoPropre(d.chrono) || CHRONOS()[0],
    poids: (Array.isArray(d.poids) ? d.poids : []).filter((x) => x && Number.isFinite(x.date) && x.kg >= 20 && x.kg <= 400).map((x) => ({ date: x.date, kg: +x.kg })).sort((a, b) => a.date - b.date),
    buts: Object.fromEntries(Object.entries(d.buts || {}).filter(([k, v]) => Object.hasOwn(EXOS, k) && v >= 1 && v <= 1000).map(([k, v]) => [k, +v])),
    echanges: Object.fromEntries(Object.entries(d.echanges || {}).filter(([k, v]) => /^\w+\.\d\.\d$/.test(k) && EXOS[v]))
  };
}
