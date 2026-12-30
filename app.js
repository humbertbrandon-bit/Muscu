import { EXOS, MUSCLES, FACE, DOS, MATERIEL, PROGRAMMES, NATATION, GROUPES, DOUX, distance } from './donnees.js';
import { dessin, secondeVue, finPose, NOMVUE } from './bonhomme.js';
import * as L from './logique.js';
import { courbe, colonnes, court, nb } from './graphes.js';

const CLE = 'muscu.v1', $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const mmss = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const jour = (d) => new Date(d).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const maj = (s) => s[0].toUpperCase() + s.slice(1);

// --- données gardées sur le téléphone
let lu = null;
try { lu = JSON.parse(localStorage.getItem(CLE)); } catch { /* sauvegarde illisible : on repart à neuf */ }
let S = L.nettoyer(lu || { histo: [] }) || L.nettoyer({ histo: [] });
let C = lu?.encours?.exos?.length && lu.encours.exos.every((x) => EXOS[x.id]) ? lu.encours : null; // séance en cours
if (C?.doux && !C.doux.ids?.every((id) => DOUX[id])) { if (C.fini) C = null; else { C.doux = null; C.phase = 'pret'; } }
let K = L.chronoValide(lu?.chronoActif); // enchaînement en cours
if (K && L.avancerChrono(K, Date.now()) === 'fini') K = null;
let U = { page: K ? 'minuteur' : 'accueil', cote: 'face', muscle: 'pecs', muscles: ['pecs'], mode: 'tous', sous: 'histo', mois: 0 }, prevu = null, sons = null, sonDouteux = false, finEclair = 0, veille = null;
const VOLUMES = { doux: 0.12, moyen: 0.25, fort: 0.45 };
function garder() {
  try { localStorage.setItem(CLE, JSON.stringify({ ...S, encours: C, chronoActif: K })); } catch { toast('Mémoire pleine : exporte ta sauvegarde.'); }
}
const R = () => ({ histo: S.histo, echanges: S.echanges, ...S.reglages });
let finToast;
function toast(t) { $('#toast').textContent = t; clearTimeout(finToast); finToast = setTimeout(() => { $('#toast').textContent = ''; }, 3500); }

// --- bonhomme : une seule boucle pour toutes les animations visibles
const calme = matchMedia('(prefers-reduced-motion: reduce)');
const bouge = () => S.reglages.animer ?? !calme.matches;
let temps = 0, avant = 0;
const cadre = (id, vue, t, tour) => `<svg viewBox="${id === 'crawl' ? '10 40 160 150' : '20 -8 160 160'}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${dessin(id, vue, t, tour)}</svg>`;
function boucle(now) {
  requestAnimationFrame(boucle);
  if (now - avant < 33) return;
  const dt = Math.min(0.1, (now - avant) / 1000); avant = now;
  if (!bouge() || C?.pause) return;
  temps += dt;
  document.querySelectorAll('.bon[data-vif]').forEach((b) => { peindre(b); });
}
const peindre = (b) => { b.innerHTML = cadre(b.dataset.ex, b.dataset.vue, b.dataset.t ? +b.dataset.t : temps, +b.dataset.tour || 0); };
// t : instant figé ; sans lui, le bonhomme suit l'animation. Les vignettes montrent la position d'arrivée.
const bon = (id, h, { vue = 'trois', vif = true, bouton = false, t = vif ? '' : finPose(id) * 0.85 } = {}) => {
  const attrs = `class="bon" style="height:${h}px" data-ex="${id}" data-vue="${vue}"${t === '' ? ' data-vif' : ` data-t="${t}"`}`, svg = cadre(id, vue, t === '' ? temps : t);
  return bouton ? `<button type="button" ${attrs} data-tourne data-a="animer" aria-label="Lancer ou arrêter l'animation. Glisse pour tourner.">${svg}</button>` : `<div ${attrs}>${svg}</div>`;
};
// animation lancée : deux angles ; arrêtée : départ et arrivée côte à côte
const deuxVues = (id, h) => { const v2 = secondeVue(id), vue = (nom, o) => `<div class="vue">${nom}${bon(id, h, { ...o, bouton: true })}</div>`; return `<div class="vues">${bouge() ? vue(NOMVUE.trois, {}) + vue(NOMVUE[v2], { vue: v2 }) : vue('Départ', { t: 0 }) + vue('Arrivée', { t: finPose(id) })}</div>`; };
// glisser le doigt fait tourner le bonhomme ; un simple toucher lance ou arrête l'animation
let prise = null, glisse = false;
document.addEventListener('pointerdown', (ev) => { const b = ev.target.closest('[data-tourne]'); glisse = false; prise = b && { b, x: ev.clientX, tour: +b.dataset.tour || 0 }; });
document.addEventListener('pointermove', (ev) => {
  if (!prise) return; const dx = ev.clientX - prise.x; if (!glisse && Math.abs(dx) < 8) return;
  glisse = true; for (const b of prise.b.closest('.vues').querySelectorAll('[data-tourne]')) if (b === prise.b || !bouge()) { b.dataset.tour = prise.tour - dx * 0.9; peindre(b); }
});
for (const e of ['pointerup', 'pointercancel']) document.addEventListener(e, () => { prise = null; });

// --- silhouette
const O = (x, y, rx, ry) => `<ellipse cx="${80 - x}" cy="${y}" rx="${rx}" ry="${ry}"/><ellipse cx="${80 + x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
const FORMES = {
  epaules: O(36, 66, 13, 14), biceps: O(44, 98, 9, 19), triceps: O(44, 98, 9, 19), avantbras: O(51, 140, 7.5, 23), mollets: O(12, 258, 9, 28), fessiers: O(12, 160, 13, 15),
  pecs: '<path d="M56 62Q78 58 79 64V88Q64 96 54 84Z"/><path d="M104 62Q82 58 81 64V88Q96 96 106 84Z"/>',
  abdos: '<rect x="65" y="95" width="30" height="16" rx="5"/><rect x="65" y="112" width="30" height="16" rx="5"/><rect x="66" y="129" width="28" height="20" rx="6"/>',
  quadris: '<path d="M57 156L78 164L76 222Q66 232 60 220Z"/><path d="M103 156L82 164L84 222Q94 232 100 220Z"/>',
  ischios: '<rect x="58" y="172" width="20" height="56" rx="9"/><rect x="82" y="172" width="20" height="56" rx="9"/>',
  dorsaux: '<path d="M55 68L79 98V136L60 128Z"/><path d="M105 68L81 98V136L100 128Z"/>', trapezes: '<path d="M80 44L106 60L80 74L54 60Z"/>',
  hautdos: '<path d="M62 67L79 77V104L66 92Z"/><path d="M98 67L81 77V104L94 92Z"/>', lombaires: O(8, 130, 6, 15), arriere: O(35, 67, 9, 10), moyenfess: O(23, 147, 7, 9),
  obliques: '<path d="M55 92L63 97V146L58 150L56 110Z"/><path d="M105 92L97 97V146L102 150L104 110Z"/>', adducteurs: '<path d="M78 166L79 206L73 190Z"/><path d="M82 166L81 206L87 190Z"/>'
};
function corps(liste, prim, sec = [], clic = false) {
  const fixe = liste === FACE ? ['mollets'] : ['epaules', 'avantbras'], ordre = liste === DOS ? ['dorsaux', 'hautdos', 'trapezes', 'lombaires', 'arriere', 'triceps', 'ischios', 'moyenfess', 'fessiers', 'mollets'] : liste, prims = [].concat(prim);
  const g = (m, c, a = '') => `<g fill="${c}"${a}>${FORMES[m]}</g>`;
  return `<svg viewBox="16 0 128 300" aria-hidden="true"><g fill="#2E6377"><ellipse cx="80" cy="24" rx="15" ry="19"/><rect x="72" y="38" width="16" height="16"/><path d="M50 56Q80 48 110 56L104 110L102 152Q80 168 58 152L56 110Z"/>${O(54, 168, 6, 6)}${O(15, 292, 11, 6)}</g><g stroke="#0F3443" stroke-width="1.5">${fixe.map((m) => g(m, sec.includes(m) ? '#8FD0E8' : '#2E6377')).join('')}${ordre.map((m) => g(m, prims.includes(m) ? '#FFD23F' : sec.includes(m) ? '#8FD0E8' : '#5F93A6', clic ? ` data-a="basculer" data-v="${m}"` : '')).join('')}</g></svg>`;
}

// --- petits morceaux d'interface
const choix = (a, items, val) => `<div class="choix">${items.map(([v, t]) => `<button type="button" data-a="${a}" data-v="${v}" aria-pressed="${v == val}">${t}</button>`).join('')}</div>`;
const dose = (x) => { const e = EXOS[x.id]; return `${x.series} × ${x.but}${e.temps ? ' s' : ''}${e.cote ? ' par côté' : ''}`; };
const poids = (e, kg) => e.bande && kg ? `élastique ${kg} kg` : !e.charge || !kg ? '' : e.charge === 'paire' ? `2 × ${kg} kg` : `${kg} kg`;
const avec = (e, kg) => (e.bande ? ' avec ' : ' à ') + poids(e, kg);
const ou = (l) => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l.at(-1);
const nomSeance = (l) => GROUPES.find(([, g]) => g.length === l.length && g.every((m) => l.includes(m)))?.[0] || (l.length > 4 ? `Séance sur ${l.length} muscles` : 'Séance ' + ou(l.map((m) => MUSCLES[m].toLowerCase())));
const resultat = (x) => { const e = EXOS[x.id], kg = x.sets.at(-1).kg; return `${x.sets.map((s) => s.v).join(', ')} ${e.temps ? 's' : 'reps'}${poids(e, kg) ? avec(e, kg) : ''}`; };
const genre = (e) => e.charge ? 'Avec poids' : e.bande ? 'Avec élastique' : 'Sans poids';
const noms = (l) => l.map((m) => MUSCLES[m].toLowerCase()).join(', ');
const ligne = (e, sous, fin = '') => `<li><button type="button" class="nu" data-a="fiche" data-v="${e.id}"><span class="scene">${bon(e.id, 66, { vif: false })}</span><span class="txt"><b>${e.nom}</b><span class="doux">${sous}</span></span></button>${fin}</li>`;
const duJour = () => L.seanceDuProgramme(S.prog.id, S.prog.fait, R());
const programme = () => PROGRAMMES.find((p) => p.id === S.prog.id);
const fini = () => S.prog.fait >= programme().series.length * 3;

// --- écrans
const VUE = {
  accueil() {
    const p = programme(), sem = L.cetteSemaine(S.histo, 'muscu'), ok = fini(), s = ok ? null : duJour(), nat = NATATION[S.natation % NATATION.length];
    const tous = (U.cote === 'face' ? FACE : DOS), dernierM = U.muscles.at(-1), c = Object.values(EXOS).filter((e) => e.muscle === dernierM && L.disponible(e, S.reglages.materiel) && !(e.dur && S.reglages.niveau === 'debutant'));
    const avec = c.find((e) => e.charge), sans = c.find((e) => !e.charge), paire = [avec, sans].filter(Boolean);
    const vedette = s?.exos[Math.floor(Date.now() / 864e5) % s.exos.length]?.id;
    return `<div class="pile large"><section class="pile">
      <div class="scene haut">${vedette ? `<div class="barre"><span>${EXOS[vedette].nom}</span></div>${deuxVues(vedette, 178)}` : `<div class="barre"></div>${bon('bravo', 190)}`}</div>
      ${C ? `<h1>${esc(C.titre)}</h1><p class="doux">${C.fini ? 'Séance enregistrée, il reste les étirements.' : C.doux ? 'Échauffement en cours' : `Séance commencée, exercice ${C.i + 1} sur ${C.exos.length}`}</p><button type="button" class="btn" data-a="reprendre">${C.fini ? 'Reprendre les étirements' : 'Reprendre la séance'}</button><button type="button" class="lien" data-a="abandon">${C.fini ? 'Passer les étirements' : 'Abandonner cette séance'}</button>`
        : ok ? `<h1>Programme terminé</h1><p class="doux">${p.series.length} semaines de « ${p.nom} » : bravo !</p><button type="button" class="btn" data-a="page" data-v="programmes">Choisir la suite</button>`
        : s.exos.length ? `<h1>${s.titre}</h1><p class="doux">${s.exos.length} exercices, environ ${L.duree(s.exos)} minutes. ${sem ? `Déjà ${sem} séance${sem > 1 ? 's' : ''} cette semaine.` : 'Première séance de la semaine.'}</p><button type="button" class="btn" data-a="voirjour">Commencer</button>`
        : `<h1>${s.titre}</h1><p class="doux">Aucun exercice ne correspond à ton matériel.</p><button type="button" class="btn" data-a="sous" data-v="reglages">Modifier mon matériel</button>`}
    </section>
    <section class="pile"><div class="rang"><h2>Choisir mes muscles</h2>${choix('cote', [['face', 'Face'], ['dos', 'Dos']], U.cote)}</div>
      <p class="doux">De 1 à ${L.MAX_MUSCLES} muscles, devant et derrière.</p>
      <div class="corps">${corps(tous, U.muscles, [], true)}<div class="muscles">${tous.map((m) => `<button type="button" data-a="basculer" data-v="${m}" aria-pressed="${U.muscles.includes(m)}">${MUSCLES[m]}</button>`).join('')}</div></div>
      <div class="puces">${GROUPES.map(([n, g], i) => `<button type="button" data-a="groupe" data-v="${i}" aria-pressed="${g.length === U.muscles.length && g.every((m) => U.muscles.includes(m))}">${n}</button>`).join('')}</div>
      ${paire.length ? `<div class="duo">${paire.map((e) => `<button type="button" class="tuile" data-a="fiche" data-v="${e.id}"><div class="scene carte">${bon(e.id, 136)}</div><b>${e.nom}</b><span class="doux">${genre(e)}</span></button>`).join('')}</div>` : ''}
      ${U.muscles.length ? `<button type="button" class="btn contour" data-a="creer">Créer : ${nomSeance(U.muscles).toLowerCase()}</button>` : '<p class="doux">Touche au moins un muscle pour créer une séance.</p>'}</section>
    <button type="button" class="bloc carteChrono" data-a="page" data-v="chrono"><span><h2>Chronomètre</h2><span class="doux">Exercices libres et enchaînements de temps</span></span><svg viewBox="0 0 48 48" width="52" height="52" fill="none" stroke="#FFD23F" stroke-width="4" stroke-linecap="round" aria-hidden="true"><circle cx="24" cy="27" r="16"/><path d="M24 27V18M19 4h10M24 4v7M38 11l3 3"/></svg></button>
    <button type="button" class="piscine" data-a="page" data-v="natation">${bon('crawl', 210)}<span class="leg"><h2>Natation, séance ${S.natation % NATATION.length + 1} sur ${NATATION.length}</h2>${distance(nat)} m, environ ${nat.minutes} minutes</span></button></div>`;
  },

  programmes() {
    return `<div class="pile"><h1>Programmes</h1><p class="doux">3 séances par semaine. Les exercices s'adaptent à ton matériel.</p>${PROGRAMMES.map((p) => {
      const actif = p.id === S.prog.id, total = p.series.length * 3;
      return `<section class="bloc pile${actif ? ' actif' : ''}"><div><h2>${p.nom}</h2><p class="doux">${p.niveau}, ${p.series.length} semaines</p></div><p>${p.resume}</p>
        ${actif ? `<div><div class="jauge"><i style="width:${Math.min(100, S.prog.fait / total * 100)}%"></i></div><p class="doux" style="margin-top:8px">${fini() ? 'Terminé' : `Semaine ${Math.floor(S.prog.fait / 3) + 1}, ${S.prog.fait} séance${S.prog.fait > 1 ? 's' : ''} sur ${total}`}</p></div>` : ''}
        <ul class="liste">${p.seances.map(([t], n) => `<li><button type="button" class="nu" data-a="apercu" data-v="${p.id}.${n}"><span class="num">${n + 1}</span><span class="txt"><b>${t}</b></span><span class="doux">Voir</span></button></li>`).join('')}</ul>
        ${actif ? (S.prog.fait ? '<button type="button" class="btn calme" data-a="programme" data-v="' + p.id + '">Reprendre au début</button>' : '<p class="doux">C\'est ton programme en cours.</p>') : `<button type="button" class="btn contour" data-a="programme" data-v="${p.id}">Suivre ce programme</button>`}</section>`;
    }).join('')}</div>`;
  },

  exercices() {
    const l = Object.values(EXOS).filter((e) => e.muscle === U.muscle && (U.mode === 'tous' || (U.mode === 'poids') === !!e.charge));
    return `<div class="pile"><h1>Exercices</h1><div class="puces">${Object.entries(MUSCLES).map(([m, t]) => `<button type="button" data-a="muscle" data-v="${m}" aria-pressed="${m === U.muscle}">${t}</button>`).join('')}</div>
      ${choix('mode', [['tous', 'Tous'], ['poids', 'Avec poids'], ['corps', 'Sans poids']], U.mode)}
      ${l.length ? `<ul class="liste">${l.map((e) => ligne(e, L.disponible(e, S.reglages.materiel) ? genre(e) : 'Matériel manquant')).join('')}</ul>` : '<p class="doux">Aucun exercice dans cette catégorie.</p>'}
      <button type="button" class="btn contour" data-a="creer" data-v="un">Créer une séance ${MUSCLES[U.muscle].toLowerCase()}</button></div>`;
  },

  fiche() {
    const e = EXOS[U.fiche], d = L.dernier(e.id, S.histo), pts = L.progression(e.id, S.histo), dos = DOS.includes(e.muscle);
    return `<div class="pile"><div class="scene haut"><div class="barre"><button type="button" data-a="retour">Retour</button></div>${deuxVues(e.id, 190)}</div>
      <h1>${e.nom}</h1><div class="rang"><div class="pile" style="gap:6px"><span class="leg-m">${MUSCLES[e.muscle]}</span>${e.second.length ? `<span class="leg-m b">${maj(noms(e.second))}</span>` : ''}
      <p class="doux">${e.materiel.length ? e.materiel.map((m) => MATERIEL[m]).join(', ') : 'Aucun matériel'}</p></div><div style="width:92px;flex:none">${corps(dos ? DOS : FACE, e.muscle, e.second)}</div></div>
      <section class="pile" style="gap:6px"><h2>Bien faire le mouvement</h2><ol class="pas">${e.consignes.map((c) => `<li>${c}</li>`).join('')}</ol></section>
      <p>${e.min} à ${e.max} ${e.temps ? 'secondes' : 'répétitions'}${e.cote ? ' par côté' : ''}, ${e.repos} s de repos.</p>
      ${d ? `<p class="doux">La dernière fois, ${jour(d.date)} : ${resultat(d)}.</p>` : ''}
      <section class="bloc pile"><h2>Ma progression</h2>${pts.length ? courbe('fiche', pts, { u: L.unite(e), but: S.buts[e.id], choisi: point('fiche'), titre: `Meilleure série de ${e.nom} par séance` }) : '<p class="doux">La courbe apparaîtra après ta première séance avec cet exercice.</p>'}
        ${S.buts[e.id] ? barreBut(e.id, pts) : ''}<label class="champ">Mon but (${e.charge ? e.charge === 'paire' ? 'kg par haltère' : 'kg' : e.temps ? 'secondes' : 'répétitions'})<input type="text" id="but" inputmode="decimal" value="${S.buts[e.id] ? nb(S.buts[e.id]) : ''}" placeholder="${e.charge ? e.kg * 2 : e.max}"></label><button type="button" class="btn contour" data-a="viser" data-v="${e.id}">Enregistrer mon but</button></section>
      <button type="button" class="btn calme" data-a="animer">${bouge() ? 'Arrêter l\'animation' : 'Lancer l\'animation'}</button></div>`;
  },

  prevue() {
    const s = prevu, r = S.reglages, idsP = s.exos.map((x) => x.id);
    return `<div class="pile"><button type="button" class="lien" data-a="retour">Retour</button><h1>${esc(s.titre)}</h1>
      ${s.muscles?.length > 4 ? `<p>${maj(noms(s.muscles))}.</p>` : ''}${s.exos.length ? `<p class="doux">${s.exos.length} exercice${s.exos.length > 1 ? 's' : ''}, environ ${L.duree(s.exos)} minutes${r.echauf || r.etire ? `, plus ${(r.echauf ? L.dureeDoux(L.echauffement(idsP)) : 0) + (r.etire ? L.dureeDoux(L.etirements(idsP)) : 0)} minutes d'${ou([r.echauf && 'échauffement', r.etire && 'étirements'].filter(Boolean))}` : ''}</p>` : ''}
      ${s.muscles ? choix('modeseance', [['tous', 'Les deux'], ['poids', 'Avec poids'], ['corps', 'Sans poids']], U.mode) : ''}
      ${choix('minutes', L.DUREES.map((m) => [m, m + ' min']), r.minutes)}
      <div class="puces"><button type="button" data-a="option" data-v="echauf" aria-pressed="${r.echauf}">Échauffement</button><button type="button" data-a="option" data-v="etire" aria-pressed="${r.etire}">Étirements</button></div>
      ${s.absents?.length && s.exos.length ? `<p class="doux">Rien pour ${ou(s.absents.map((m) => MUSCLES[m].toLowerCase()))}  : ${U.mode === 'tous' ? 'il te manque le matériel' : 'choisis « Les deux »'}.</p>` : ''}
      ${s.courts?.length && s.exos.length ? `<div class="bloc alerte" role="status"><b>Séance trop courte pour ${s.muscles.length > 1 ? `ces ${s.muscles.length} muscles` : 'ce muscle'}</b><p>Pas assez de séries pour ${ou(s.courts.map((m) => MUSCLES[m].toLowerCase()))}. ${s.conseil ? `En ${s.conseil} minutes, chacun a sa part.` : s.muscles.length > 1 ? 'Enlève un muscle ou deux.' : ''}</p>${s.conseil ? `<button type="button" class="lien" data-a="minutes" data-v="${s.conseil}">Passer à ${s.conseil} minutes</button>` : ''}</div>` : ''}
      ${s.exos.length ? `<ul class="liste">${s.exos.map((x, i) => { const e = EXOS[x.id], o = L.objectif(x.id, S.histo, r.total); return ligne(e, `${dose(x)}${poids(e, o.kg) ? ', ' + poids(e, o.kg) : ''}`, `<button type="button" class="lien" data-a="changer" data-v="${i}" aria-label="Changer ${e.nom}">Changer</button>`); }).join('')}</ul>
      ${C ? '<p class="doux">Une séance est déjà commencée : elle sera remplacée.</p>' : ''}<button type="button" class="btn" data-a="demarrer">C'est parti</button>` : '<p>Aucun exercice ne correspond. Essaie « Les deux » ou ajoute du matériel dans Suivi, Réglages.</p>'}</div>`;
  },

  changer() {
    const x = prevu.exos[U.rang], alt = L.alternatives(x.id, S.reglages.materiel, prevu.exos.map((y) => y.id));
    return `<div class="pile"><button type="button" class="lien" data-a="retour">Retour</button><h1>Changer d'exercice</h1><p class="doux">À la place de : ${EXOS[x.id].nom}</p>
      ${alt.length ? `<ul class="liste">${alt.map((e) => ligne(e, genre(e), `<button type="button" class="lien" data-a="choisir" data-v="${e.id}">Choisir</button>`)).join('')}</ul>` : '<p>Pas d\'autre exercice pour ce muscle avec ton matériel.</p>'}
      ${prevu.exos.length > 1 ? '<button type="button" class="btn calme" data-a="retirer">Retirer de cette séance</button>' : ''}</div>`;
  },

  doux() {
    const d = C.doux, e = DOUX[d.ids[d.i]], suite = DOUX[d.ids[d.i + 1]], ech = d.type === 'echauf', deux = e.cote && !d.prep;
    return `<div class="scene haut"><div class="barre"><button type="button" data-a="quitter">Quitter</button><span>${ech ? 'Échauffement' : 'Étirements'}, ${d.i + 1} sur ${d.ids.length}</span></div>${deuxVues(e.id, 170)}</div>
      <div style="padding-top:16px"><h2>${e.nom}</h2><p style="margin-top:6px">${e.texte}</p></div>
      <div class="compte"><div class="gros" id="chrono" style="color:${d.prep ? 'var(--ciel)' : 'inherit'}">${mmss(reste())}</div><div style="font-size:20px;font-weight:600">${C.pause ? 'En pause' : d.prep ? 'Prépare-toi' : deux ? (d.mi ? 'Change de côté' : 'Premier côté') : ech ? 'En douceur' : 'Respire, sans forcer'}</div></div>
      <div class="pile"><p class="doux">${suite ? `Ensuite : ${suite.nom.toLowerCase()}` : ech ? 'Ensuite : ta séance. Fais ta première série avec un poids léger.' : 'Dernier étirement'}</p>
      <button type="button" class="btn${d.prep && !C.pause ? ' bleu' : ''}" data-a="${C.pause ? 'pause' : 'douxsuite'}">${C.pause ? 'Reprendre' : d.prep ? 'Commencer maintenant' : suite ? 'Mouvement suivant' : ech ? 'Commencer la séance' : 'Terminer'}</button>
      <div class="duo">${C.pause ? '<span></span>' : '<button type="button" class="btn calme" data-a="pause">Pause</button>'}<button type="button" class="btn calme" data-a="douxfin">${ech ? 'Passer l\'échauffement' : 'Passer les étirements'}</button></div></div>`;
  },

  seance() {
    if (C.doux) return VUE.doux();
    const x = C.exos[C.i], e = EXOS[x.id], repos = C.phase === 'repos', effort = C.phase === 'effort', der = L.dernier(e.id, S.histo), faits = C.log[C.i].length;
    const actif = repos || effort, conseil = L.objectif(e.id, S.histo, S.reglages.total).conseil;
    const reglage = (nom, a, v, u, n) => `<div><div class="val">${v}</div><div>${u}</div><div class="pm"><button type="button" class="rond" data-a="${a}" data-v="-1" aria-label="Moins de ${n}">−</button><button type="button" class="rond" data-a="${a}" data-v="1" aria-label="Plus de ${n}">+</button></div></div>`;
    return `<div class="scene haut"><div class="barre"><button type="button" data-a="quitter">Quitter</button><span>Exercice ${C.i + 1} sur ${C.exos.length}</span></div>${deuxVues(e.id, 136)}</div>
      <div style="padding-top:16px"><h2>${repos && !faits ? 'Ensuite : ' : ''}${e.nom}</h2><div class="rang" style="justify-content:flex-start;margin:6px 0"><span class="leg-m">${MUSCLES[e.muscle]}</span>${e.second.length ? `<span class="leg-m b">${maj(noms(e.second.slice(0, 2)))}</span>` : ''}</div><p>${e.consignes[faits % 3]}</p></div>
      <div class="compte">${actif ? `<div class="gros" id="chrono" style="color:${repos ? 'var(--ciel)' : 'inherit'}">${mmss(reste())}</div><div style="font-size:20px;font-weight:600">${C.pause ? 'En pause' : repos ? 'de repos' : 'Tiens la position'}</div>${repos ? `<div class="regle"><div class="pm"><button type="button" class="rond" style="width:auto;padding:0 18px;font-size:18px" data-a="repos" data-v="-15">− 15 s</button><button type="button" class="rond" style="width:auto;padding:0 18px;font-size:18px" data-a="repos" data-v="15">+ 15 s</button></div></div>` : ''}`
        : `<div class="regle">${reglage('but', 'but', C.but, e.temps ? 'secondes' : 'répétitions', e.temps ? 'secondes' : 'répétitions')}${e.charge || e.bande ? reglage('kg', 'kg', C.kg, e.aide ? 'kg d\'aide' : e.bande ? 'kg d\'élastique' : e.charge === 'paire' ? 'kg par haltère' : e.charge === 'barre' ? 'kg avec la barre' : 'kg', 'poids') : ''}</div>
          <p class="doux" style="margin-top:8px">${e.cote ? (e.temps ? `${C.cote ? 'Deuxième' : 'Premier'} côté. ` : 'De chaque côté. ') : ''}${!faits && conseil ? conseil : der ? `La dernière fois : ${der.sets.map((s) => s.v).join(', ')}${poids(e, der.sets.at(-1).kg) ? avec(e, der.sets.at(-1).kg) : ''}` : ''}</p>`}</div>
      <div class="pile"><div class="rang"><div class="halt" aria-hidden="true">${Array.from({ length: x.series }, (_, i) => `<i class="${i < faits ? 'ok' : ''}"></i>`).join('')}</div><b>Série ${Math.min(faits + 1, x.series)} sur ${x.series}</b></div>
      <button type="button" class="btn${repos ? ' bleu' : ''}" data-a="${C.pause ? 'pause' : repos ? 'passer' : e.temps && !effort ? 'chrono' : 'faite'}">${C.pause ? 'Reprendre' : repos ? 'Passer le repos' : e.temps && !effort ? 'Démarrer' : 'Série terminée'}</button>
      <div class="duo">${actif && !C.pause ? '<button type="button" class="btn calme" data-a="pause">Pause</button>' : '<button type="button" class="btn calme" data-a="fiche" data-v="' + e.id + '">Voir les consignes</button>'}<button type="button" class="btn calme" data-a="suivant">${C.i < C.exos.length - 1 || (repos && !faits) ? 'Exercice suivant' : 'Finir la séance'}</button></div></div>`;
  },

  bilan() {
    const h = S.histo.at(-1);
    return `<div class="pile"><div class="scene haut"><div class="barre"></div>${bon('bravo', 210)}</div><h1>Séance terminée</h1><p class="doux">${esc(h.titre)}, ${h.minutes} minute${h.minutes > 1 ? 's' : ''}</p><ul class="liste">${h.exos.map((x) => { const e = EXOS[x.id]; return ligne(e, resultat(x)); }).join('')}</ul>${atteints(h).map((n) => `<p><b>But atteint : ${n} !</b></p>`).join('')}<button type="button" class="btn" data-a="page" data-v="accueil">Retour à l'accueil</button></div>`;
  },

  natation() {
    const i = U.nage ?? S.natation % NATATION.length, s = NATATION[i];
    return `<div class="pile large"><section class="pile"><h1>Natation</h1><div class="piscine">${bon('crawl', 190)}<span class="leg"><b>Séance ${i + 1} sur ${NATATION.length}</b><br>${distance(s)} m, environ ${s.minutes} minutes</span></div>
      <div class="puces">${NATATION.map((_, n) => `<button type="button" data-a="nage" data-v="${n}" aria-pressed="${n === i}" aria-label="Séance ${n + 1}">${n + 1}</button>`).join('')}</div>
      <h2>${s.nom}</h2><ul class="liste">${s.blocs.map(([n, m, t, r]) => `<li><span class="num" style="width:auto;min-width:104px;font-size:21px;white-space:nowrap">${n} × ${m} m</span><span class="txt"><b>${maj(t)}</b><span class="doux">${r} s de repos entre chaque</span></span></li>`).join('')}</ul></section>
      <section class="bloc pile"><h2>Noter ma séance</h2><label class="champ">Distance nagée (m)<input type="number" id="metres" inputmode="numeric" min="0" max="20000" step="25" value="${distance(s)}"></label><label class="champ">Durée (min)<input type="number" id="minutes" inputmode="numeric" min="1" max="600" value="${s.minutes}"></label><button type="button" class="btn" data-a="nagee" data-v="${i}">Séance faite</button></section>
      <section class="bloc pile"><h2>La mettre sur l'Apple Watch</h2><p>À faire une fois par séance : elle reste ensuite sur ta montre.</p><ol class="pas"><li>Ouvre <b>Exercice</b> et va sur <b>Nage en piscine</b>.</li><li>Touche le bouton des objectifs, puis <b>Personnalisé</b> et <b>Ajouter</b>.</li>
        ${s.blocs.map(([n, m, , r], k) => `<li>${k === 0 ? 'Premier bloc' : k === s.blocs.length - 1 ? 'Dernier bloc' : 'Bloc suivant'} : effort de <b>${m} m</b>, récupération de <b>${r} s</b>, à répéter <b>${n} fois</b>.</li>`).join('')}<li>Touche <b>Créer l'exercice</b>, puis règle le bassin sur <b>25 m</b> au départ.</li></ol><p class="doux">Les noms peuvent changer un peu selon la version de watchOS. La montre compte les longueurs, l'appli ne les reçoit pas : note ta distance ci-dessus.</p></section></div>`;
  },

  chrono() {
    const c = S.chrono, sel = S.chronos.findIndex((x) => JSON.stringify(x) === JSON.stringify(c));
    return `<div class="pile"><h1>Chronomètre</h1><p class="doux">Un temps seul, ou plusieurs qui s'enchaînent. Ça bipe à la fin de chacun.</p>
      ${S.chronos.length ? `<div class="puces">${S.chronos.map((x, i) => `<button type="button" data-a="chargerchrono" data-v="${i}" aria-pressed="${i === sel}">${esc(x.nom)}</button>`).join('')}</div>` : ''}
      <section class="pile" style="gap:10px">${c.etapes.map((e, i) => `<div class="bloc etape${e.repos ? ' repos' : ''}"><div class="rang">${choix('typeetape', [[i + '.0', 'Effort'], [i + '.1', 'Repos']], i + (e.repos ? '.1' : '.0'))}<div>${i ? `<button type="button" class="rond petit" data-a="monteretape" data-v="${i}" aria-label="Monter l'étape ${i + 1}">↑</button> ` : ''}${c.etapes.length > 1 ? `<button type="button" class="rond petit" data-a="oteretape" data-v="${i}" aria-label="Supprimer l'étape ${i + 1}">×</button>` : ''}</div></div>
        <div class="rang duree"><button type="button" class="rond" data-a="temps" data-v="${i}.-5" aria-label="5 secondes de moins">−</button><input type="text" inputmode="numeric" data-etape="${i}" value="${mmss(e.s)}" aria-label="Durée de l'étape ${i + 1}"><button type="button" class="rond" data-a="temps" data-v="${i}.5" aria-label="5 secondes de plus">+</button></div>
        <input type="text" class="nom" data-nom="${i}" maxlength="30" value="${esc(e.nom)}" placeholder="Nom, si tu veux" aria-label="Nom de l'étape ${i + 1}"></div>`).join('')}
        ${c.etapes.length < 20 ? '<button type="button" class="btn contour" data-a="ajouteretape">Ajouter un temps</button>' : ''}</section>
      <div class="rang"><b>Répéter le tout</b><div class="rang"><button type="button" class="rond petit" data-a="tours" data-v="-1" aria-label="Un tour de moins">−</button><b class="tours">${c.tours} fois</b><button type="button" class="rond petit" data-a="tours" data-v="1" aria-label="Un tour de plus">+</button></div></div>
      ${C && !C.fini ? '<p class="doux">Ta séance en cours reste en pause pendant ce temps.</p>' : ''}
      <button type="button" class="btn" data-a="lancerchrono">Démarrer, ${mmss(L.dureeChrono(c))}</button>
      <p class="doux">Pour écrire une durée : 90 ou 1:30 donnent une minute trente.</p>
      ${sel >= 0 ? `<button type="button" class="btn calme" data-a="effacerchrono" data-v="${sel}">Supprimer « ${esc(c.nom)} »</button>` : `<div class="bloc pile"><h2>Garder cet enchaînement</h2><input type="text" class="nom" id="nomchrono" maxlength="24" placeholder="Exemple : gainage du matin" aria-label="Nom de l'enchaînement"><button type="button" class="btn contour" data-a="gardechrono">Enregistrer</button></div>`}</div>`;
  },

  minuteur() {
    const e = L.etape(K), n = K.etapes.length * K.tours, nom = (x) => esc(x.nom || (x.repos ? 'Repos' : 'Effort')), suite = K.prep ? e : K.n + 1 < n ? K.etapes[(K.n + 1) % K.etapes.length] : null, bleu = K.prep || e.repos;
    return `<div class="rang" style="min-height:64px;padding-top:env(safe-area-inset-top)"><button type="button" class="lien" data-a="arreterchrono">Arrêter</button><b>${K.tours > 1 ? `Tour ${Math.floor(K.n / K.etapes.length) + 1} sur ${K.tours}` : `Temps ${K.n + 1} sur ${n}`}</b></div>
      <div class="compte"><h1 style="color:${bleu ? 'var(--ciel)' : 'var(--or)'}">${K.prep ? 'Prépare-toi' : nom(e)}</h1><div class="gros geant" id="chrono">${mmss(resteK())}</div><p style="font-size:20px">${K.pause != null ? 'En pause' : suite ? `Ensuite : ${nom(suite)}, ${mmss(suite.s)}` : 'Dernier temps'}</p></div>
      <div class="pile"><div class="pas" aria-hidden="true">${K.etapes.map((x, i) => `<i class="${x.repos ? 'repos' : ''}${!K.prep && i < K.n % K.etapes.length ? ' ok' : !K.prep && i === K.n % K.etapes.length ? ' ici' : ''}" style="flex:${x.s}"></i>`).join('')}</div>
      <button type="button" class="btn${bleu ? ' bleu' : ''}" data-a="pausechrono">${K.pause != null ? 'Reprendre' : 'Pause'}</button><div class="duo"><button type="button" class="btn calme" data-a="retourchrono">Recommencer ce temps</button><button type="button" class="btn calme" data-a="sautechrono">Passer au suivant</button></div></div>`;
  },

  suivi() {
    return `<div class="pile large"><section class="pile"><h1>Suivi</h1>${choix('sous', [['histo', 'Historique'], ['progres', 'Progrès'], ['reglages', 'Réglages']], U.sous)}</section>${SUIVI[U.sous]()}</div>`;
  }
};
const bilanDe = (l) => { const m = l.filter((x) => x.type === 'muscu').length, n = l.filter((x) => x.type === 'natation'), min = l.reduce((t, x) => t + x.minutes, 0), d = n.reduce((t, x) => t + x.metres, 0); return l.length ? `${[m && `${m} musculation`, n.length && `${n.length} natation`].filter(Boolean).join(', ')}<br><span class="doux">${min >= 60 ? `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')}` : `${min} min`}${d ? `, ${nb(d)} m nagés` : ''}</span>` : '<span class="doux">Aucune séance</span>'; };
const point = (cle) => U.pt?.[0] === cle ? +U.pt[1] : undefined;
const meilleur = (pts) => pts.length ? Math.max(...pts.map((p) => p.v)) : 0;
function barreBut(id, pts) {
  const e = EXOS[id], b = S.buts[id], m = meilleur(pts), u = L.unite(e);
  return `<div><div class="jauge"><i style="width:${Math.min(100, m / b * 100)}%"></i></div><p class="doux" style="margin-top:6px">${m >= b ? `But atteint : ${nb(m)} ${u}. Vise plus haut !` : `${nb(m)} sur ${nb(b)} ${u}`}</p></div>`;
}
const atteints = (h) => h.exos.filter((x) => { const b = S.buts[x.id], p = b && L.progression(x.id, S.histo); return b && p.at(-1).v >= b && !(meilleur(p.slice(0, -1)) >= b); }).map((x) => EXOS[x.id].nom);
const SUIVI = {
  histo() {
    const now = new Date(), m = new Date(now.getFullYear(), now.getMonth() + U.mois, 1), fin = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(), vide = (m.getDay() + 6) % 7, auj = L.cleJour(now);
    const duMois = S.histo.filter((h) => { const d = new Date(h.date); return d.getFullYear() === m.getFullYear() && d.getMonth() === m.getMonth(); }), sem = S.histo.filter((h) => L.lundi(h.date) === L.lundi(now));
    const jours = Array.from({ length: fin }, (_, i) => {
      const cle = L.cleJour(new Date(m.getFullYear(), m.getMonth(), i + 1)), l = duMois.filter((h) => L.cleJour(h.date) === cle), t = [...new Set(l.map((h) => h.type))].sort().join(' ');
      return `<button type="button" class="${t}${cle === auj ? ' auj' : ''}" data-a="jour" data-v="${cle}" aria-pressed="${U.jour === cle}"${l.length ? '' : ' disabled'} aria-label="${i + 1}${l.length ? ` : ${l.map((h) => esc(h.titre)).join(', ')}` : ', pas de séance'}">${i + 1}</button>`;
    }).join('');
    const vues = duMois.filter((h) => !U.jour || L.cleJour(h.date) === U.jour).reverse();
    return `<section class="duo"><div class="bloc"><h3>Cette semaine</h3><p>${bilanDe(sem)}</p></div><div class="bloc"><h3>${maj(m.toLocaleDateString('fr-FR', { month: 'long' }))}</h3><p>${bilanDe(duMois)}</p></div></section>
      <section class="pile"><div class="rang"><button type="button" class="rond petit" data-a="mois" data-v="-1" aria-label="Mois précédent">‹</button><h2>${maj(m.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }))}</h2><button type="button" class="rond petit" data-a="mois" data-v="1" aria-label="Mois suivant"${U.mois >= 0 ? ' disabled' : ''}>›</button></div>
      <div class="cal">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((x) => `<span>${x}</span>`).join('')}${'<i></i>'.repeat(vide)}${jours}</div>
      <div class="rang" style="justify-content:flex-start"><span class="leg-m">Musculation</span><span class="leg-m b">Natation</span></div></section>
      <section class="pile">${U.jour ? `<div class="rang"><h2>${maj(jour(U.jour + 'T12:00'))}</h2><button type="button" class="lien" data-a="jour">Tout le mois</button></div>` : '<h2>Séances du mois</h2>'}
      ${vues.length ? vues.map((h) => `<details class="bloc"${U.jour ? ' open' : ''}><summary><b>${esc(h.titre)}</b><span class="doux">${maj(jour(h.date))}, ${h.type === 'natation' ? `${nb(h.metres)} m, ` : ''}${h.minutes} min</span></summary>${h.exos.length ? `<ul class="simple">${h.exos.map((x) => `<li><b>${EXOS[x.id].nom}</b><span class="doux">${resultat(x)}</span></li>`).join('')}</ul>` : ''}<button type="button" class="lien" data-a="effacer" data-v="${h.date}">Effacer cette séance</button></details>`).join('') : '<p class="doux">Aucune séance ce mois-ci. Elles apparaîtront ici dès la première.</p>'}</section>`;
  },
  progres() {
    const faits = [...new Set([...S.histo].reverse().flatMap((h) => h.exos.map((x) => x.id)))], id = faits.includes(U.exo) ? U.exo : faits[0], e = EXOS[id], sems = L.semaines(8), parSem = sems.map((l) => L.seriesParMuscle(S.histo, l)), mg = U.mg || '';
    const total = (o) => mg ? o[mg] || 0 : Object.values(o).reduce((a, b) => a + b, 0), cette = Object.entries(parSem.at(-1)).sort((a, b) => b[1] - a[1]), max = cette[0]?.[1], nage = S.histo.filter((h) => h.type === 'natation').slice(-8), buts = Object.keys(S.buts), kg = S.poids.at(-1);
    return `<section class="bloc pile"><h2>Mes exercices</h2>${e ? `<select data-s="exo" aria-label="Exercice">${faits.map((f) => `<option value="${f}"${f === id ? ' selected' : ''}>${EXOS[f].nom}</option>`).join('')}</select>${courbe('exo', L.progression(id, S.histo), { u: L.unite(e), but: S.buts[id], choisi: point('exo'), titre: `Meilleure série de ${e.nom} par séance` })}<button type="button" class="lien" data-a="fiche" data-v="${id}">${S.buts[id] ? 'Changer mon but' : 'Me fixer un but'}</button>` : '<p class="doux">Tes courbes apparaîtront après ta première séance. Tu peux déjà fixer un but depuis la fiche d\'un exercice.</p>'}</section>
      ${buts.length ? `<section class="bloc pile"><h2>Mes buts</h2>${buts.map((b) => `<div><button type="button" class="lien" data-a="fiche" data-v="${b}">${EXOS[b].nom}</button>${barreBut(b, L.progression(b, S.histo))}</div>`).join('')}</section>` : ''}
      <section class="bloc pile"><h2>Séries par semaine</h2><select data-s="mg" aria-label="Muscle"><option value="">Tous les muscles</option>${Object.entries(MUSCLES).map(([m, t]) => `<option value="${m}"${m === mg ? ' selected' : ''}>${t}</option>`).join('')}</select>
        ${colonnes('series', sems.map((l, i) => ({ v: total(parSem[i]), nom: court(l), detail: `semaine du ${court(l)}` })), { u: (v) => v > 1 ? 'séries' : 'série', choisi: point('series'), titre: 'Nombre de séries par semaine' })}
        ${cette.length ? `<h3>Cette semaine, par muscle</h3><div class="barres">${cette.map(([m, n]) => `<span>${MUSCLES[m]}</span><i><b style="width:${n / max * 100}%"></b></i><span>${n}</span>`).join('')}</div>` : ''}</section>
      ${nage.length ? `<section class="bloc pile"><h2>Natation</h2>${colonnes('nage', nage.map((h) => ({ v: h.metres, nom: court(h.date), detail: `le ${court(h.date)}` })), { u: () => 'm', choisi: point('nage'), titre: 'Distance nagée par séance', couleur: '#8FD0E8' })}</section>` : ''}
      <section class="bloc pile"><h2>Mon poids</h2>${S.poids.length ? courbe('poids', S.poids.map((p) => ({ date: p.date, v: p.kg })), { u: 'kg', choisi: point('poids'), titre: 'Poids du corps' }) : '<p class="doux">Facultatif. Pèse-toi toujours au même moment pour comparer.</p>'}
        <label class="champ">Aujourd'hui (kg)<input type="text" id="kilos" inputmode="decimal" placeholder="${kg ? nb(kg.kg) : '70'}"></label><button type="button" class="btn contour" data-a="peser">Enregistrer</button>${kg ? '<button type="button" class="lien" data-a="depeser">Effacer la dernière pesée</button>' : ''}</section>`;
  },
  reglages() {
    const r = S.reglages;
    return `<section class="pile"><h2>Mon matériel</h2><div class="puces">${Object.entries(MATERIEL).map(([k, t]) => `<button type="button" data-a="materiel" data-v="${k}" aria-pressed="${r.materiel.includes(k)}">${t}</button>`).join('')}</div><label class="champ">Poids total disponible (kg)<input type="number" data-r="total" inputmode="numeric" min="2" max="300" value="${r.total}"></label></section>
      <section class="pile"><h2>Mes séances</h2>${choix('minutes', [20, 30, 40, 50].map((v) => [v, v + ' min']), r.minutes)}${choix('niveau', [['debutant', 'Débutant'], ['inter', 'Intermédiaire']], r.niveau)}
        ${[['echauf', 'Échauffement avant', r.echauf], ['etire', 'Étirements après', r.etire], ['son', 'Son à la fin des chronos', r.son], ['animer', 'Animer les bonshommes', bouge()]].map(([k, t, v]) => `<label class="champ">${t}<input type="checkbox" data-r="${k}"${v ? ' checked' : ''}></label>`).join('')}</section>
      <section class="pile"><h2>Bips</h2>${choix('volume', [['doux', 'Doux'], ['moyen', 'Moyen'], ['fort', 'Fort']], r.volume)}<button type="button" class="btn contour" data-a="testson">Tester le son</button>
        <p class="doux">Lance ta musique avant de tester : tu dois entendre 3 bips par-dessus. Si tu n'entends rien, désactive le mode silencieux de l'iPhone et monte le volume. L'écran s'entoure aussi de jaune à chaque bip.</p></section>
      <section class="pile"><h2>Sauvegarde</h2><p class="doux">Tes données restent sur ce téléphone. Exporte-les de temps en temps.</p><button type="button" class="btn contour" data-a="exporter">Exporter mes données</button><button type="button" class="btn calme" data-a="importer">Importer une sauvegarde</button><input type="file" id="fichier" accept="application/json,.json" hidden></section>`;
  }
};
const ONGLETS = [['accueil', 'Accueil', 'M4 11 12 4l8 7v9h-5v-6H9v6H4z'], ['programmes', 'Programmes', 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4'], ['exercices', 'Exercices', 'M3 12h18M6 7v10M9 5v14M15 5v14M18 7v10'], ['natation', 'Natation', 'M3 16q3-3 6 0t6 0 6 0M3 20q3-3 6 0t6 0 6 0M6 12l5-4 5 4M17 7h.01'], ['suivi', 'Suivi', 'M4 20V10M10 20V4M16 20v-8M21 20H3']];

function rendre(haut = false) {
  const page = U.page === 'seance' && !C ? (U.page = 'accueil') : U.page === 'minuteur' && !K ? (U.page = 'chrono') : U.page, plein = page === 'seance' || page === 'minuteur', a = document.activeElement?.dataset, foc = a?.a ? `[data-a="${a.a}"]${a.v !== undefined ? `[data-v="${a.v}"]` : ''}` : null;
  document.body.className = (['accueil', 'fiche', 'seance', 'bilan', 'minuteur'].includes(page) ? 'plein ' : '') + (plein ? 'seance' : '');
  $('#app').innerHTML = VUE[page]();
  $('#nav').hidden = plein;
  const ong = { prevue: 'accueil', changer: 'accueil', bilan: 'accueil', chrono: 'accueil', fiche: U.avant?.[0]?.page || 'exercices' }[page] || page;
  $('#nav').innerHTML = ONGLETS.map(([id, t, d]) => `<button type="button" data-a="page" data-v="${id}"${id === ong ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>${t}</button>`).join('');
  if (haut) scrollTo(0, 0); else if (foc) document.querySelector(foc)?.focus({ preventScroll: true });
}
const aller = (page, plus = {}) => { U = { ...U, ...plus, avant: [...(U.avant || []), { page: U.page, y: scrollY }].slice(-10), page }; rendre(true); };

// --- séance guidée
const reste = () => Math.max(0, Math.ceil((C.pause ?? C.fin - Date.now()) / 1000));
function charger() { const x = C.exos[C.i], o = L.objectif(x.id, S.histo, S.reglages.total); C.but = x.but; C.kg = o.kg; C.cote = 0; }
// Bips par-dessus la musique : « ambient » demande à l'iPhone de mélanger les sons sans couper l'autre appli
function ouvrirSon() { // à appeler pendant un toucher, sinon l'iPhone refuse le son
  if (sons && !sonDouteux) { if (sons.state !== 'running') { sonDouteux = true; sons.resume().then(() => { sonDouteux = false; }, () => {}); } return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch { /* réglage non pris en charge */ }
  sons?.close().catch(() => {}); sons = new AC(); sonDouteux = false; sons.resume().catch(() => {});
}
function bip(n = 1) {
  const html = document.documentElement; html.classList.add('eclair'); clearTimeout(finEclair); finEclair = setTimeout(() => html.classList.remove('eclair'), n > 1 ? 700 : 250);
  if (!S.reglages.son || !sons) return;
  const ctx = sons, debut = Date.now(), jouer = () => {
    for (let i = 0; i < n; i++) { const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + 0.02 + i * 0.32, v = VOLUMES[S.reglages.volume]; o.type = 'square'; o.frequency.value = 1050; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.01); g.gain.setValueAtTime(v, t + 0.18); g.gain.linearRampToValueAtTime(0, t + 0.24); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.25); }
  };
  if (ctx.state === 'running') jouer(); else ctx.resume().then(() => { if (Date.now() - debut < 800) jouer(); }, () => {}); // trop tard : on ne joue pas un vieux bip
}
async function eveil(oui) {
  try { if (oui && !veille && document.visibilityState === 'visible') { veille = await navigator.wakeLock?.request('screen'); veille?.addEventListener('release', () => { veille = null; }); } else if (!oui) { await veille?.release(); veille = null; } } catch { /* refusé, par exemple batterie faible */ }
}
function reposer(id) { C.phase = 'repos'; C.pause = null; C.fin = Date.now() + EXOS[id].repos * 1000; }
function serieFaite(v = C.but) {
  const x = C.exos[C.i], e = EXOS[x.id];
  if (e.temps && e.cote && !C.cote) { C.cote = 1; C.v1 = v; C.phase = 'pret'; return; }
  C.log[C.i].push({ v: e.temps && e.cote ? Math.min(v, C.v1) : v, kg: e.charge || e.bande ? C.kg : 0 }); C.cote = 0;
  if (C.log[C.i].length < x.series) reposer(x.id);
  else if (C.i < C.exos.length - 1) { C.i++; charger(); reposer(x.id); }
  else terminer();
}
function terminer() {
  const exos = C.exos.map((x, i) => ({ id: x.id, sets: C.log[i] })).filter((x) => x.sets.length), src = C;
  C = null;
  if (!exos.length) { eveil(false); toast('Aucune série faite : rien n\'est enregistré.'); U.page = 'accueil'; return; }
  S.histo.push({ date: Date.now(), type: 'muscu', titre: src.titre, minutes: Math.max(1, Math.round((Date.now() - src.debut) / 60000)), metres: 0, exos });
  if (src.prog === S.prog.id && src.fait === S.prog.fait) S.prog.fait++;
  if (S.reglages.etire) { C = { titre: src.titre, exos: src.exos, log: [], i: 0, fini: true, debut: src.debut }; lancerDoux('etire', L.etirements(exos.map((x) => x.id))); } else { eveil(false); U.page = 'bilan'; }
}
// échauffement et étirements : les mouvements s'enchaînent seuls, avec quelques secondes pour se placer
function lancerDoux(type, ids) { C.doux = { type, ids, i: 0 }; placer(); }
function placer() { C.doux.prep = true; C.doux.mi = false; C.phase = 'doux'; C.pause = null; C.fin = Date.now() + L.PREPA * 1000; }
function tenir() { C.doux.prep = false; C.pause = null; C.fin = Date.now() + DOUX[C.doux.ids[C.doux.i]].s * 1000; }
function finDoux() { if (C.doux.type === 'echauf') { C.doux = null; C.phase = 'pret'; C.pause = null; } else { C = null; eveil(false); U.page = 'bilan'; } }
function douxSuite() { if (C.doux.i < C.doux.ids.length - 1) { C.doux.i++; placer(); } else finDoux(); }
// --- enchaînement de chronos
const resteK = () => Math.max(0, Math.ceil((K.pause ?? K.fin - Date.now()) / 1000));
function finChrono() { K = null; eveil(false); garder(); if (U.page === 'minuteur') { U.page = 'chrono'; rendre(true); } toast('Terminé, bien joué !'); }
setInterval(() => {
  if (!K || K.pause != null) return;
  if (Date.now() >= K.fin) {
    const r = L.avancerChrono(K, Date.now()); bip(r === 'fini' ? 5 : 3);
    if (r === 'fini') finChrono(); else { garder(); if (U.page === 'minuteur') rendre(); }
  } else { const el = $('#chrono'), t = mmss(resteK()); if (el && U.page === 'minuteur' && el.textContent !== t) { el.textContent = t; if (resteK() <= 3) bip(); } }
}, 100);
setInterval(() => {
  if (!C || K || C.pause != null || !['repos', 'effort', 'doux'].includes(C.phase)) return;
  const d = C.doux;
  if (Date.now() >= C.fin) {
    if (d) { if (d.prep) { bip(); tenir(); } else { bip(2); douxSuite(); } } else if (C.phase === 'effort') { bip(3); serieFaite(); } else { bip(2); C.phase = 'pret'; }
    garder(); if (['seance', 'bilan', 'accueil'].includes(U.page)) rendre();
  } else { const el = $('#chrono'), t = mmss(reste()); if (el && el.textContent !== t) { el.textContent = t; if (reste() <= 3) bip(); }
    if (d && !d.prep && !d.mi && DOUX[d.ids[d.i]].cote && reste() <= DOUX[d.ids[d.i]].s / 2) { d.mi = true; bip(2); garder(); if (U.page === 'seance') rendre(); } }
}, 200);

// --- actions
const refaire = () => {
  const r = R();
  if (prevu.muscles) Object.assign(prevu, L.seanceMuscles(prevu.muscles, U.mode, r));
  else if (prevu.prog) prevu.exos = L.seanceDuProgramme(prevu.prog, prevu.fait, r).exos;
};
const nombre = (t) => parseFloat(String(t).replace(',', '.'));
const A = {
  page: (v) => { U = { ...U, page: v, avant: [], nage: undefined, jour: undefined, mois: 0, pt: undefined, sous: v === 'suivi' ? U.sous : 'histo' }; rendre(true); },
  retour: () => { const a = U.avant?.pop() || { page: 'accueil', y: 0 }; U.page = a.page; rendre(); scrollTo(0, a.y); },
  cote: (v) => { U.cote = v; rendre(); },
  basculer: (v) => { if (U.muscles.includes(v)) U.muscles = U.muscles.filter((m) => m !== v); else if (U.muscles.length < L.MAX_MUSCLES) U.muscles = [...U.muscles, v]; else return toast(`${L.MAX_MUSCLES} muscles au maximum : enlèves-en un d'abord.`); rendre(); },
  groupe: (v) => { U.muscles = [...GROUPES[v][1]]; if (!U.muscles.some((m) => (U.cote === 'face' ? FACE : DOS).includes(m))) U.cote = U.cote === 'face' ? 'dos' : 'face'; rendre(); },
  muscle: (v) => { U.muscle = v; rendre(); },
  mode: (v) => { U.mode = v; rendre(); },
  modeseance: (v) => { U.mode = v; refaire(); rendre(); },
  minutes: (v) => { S.reglages.minutes = +v; garder(); if (U.page === 'prevue') refaire(); rendre(); },
  volume: (v) => { S.reglages.volume = v; garder(); rendre(); bip(); },
  testson: () => {
    if (!S.reglages.son) return toast('Les sons sont coupés : active « Son à la fin des chronos » juste au-dessus.');
    bip(3); setTimeout(() => toast(sons?.state === 'running' ? 'Bips envoyés. Rien entendu ? Désactive le mode silencieux.' : 'Le son est bloqué : ferme l\'appli complètement, puis rouvre-la.'), 1100);
  },
  niveau: (v) => { S.reglages.niveau = v; garder(); rendre(); },
  materiel: (v) => { const m = S.reglages.materiel; S.reglages.materiel = m.includes(v) ? m.filter((x) => x !== v) : [...m, v]; garder(); rendre(); },
  animer: () => { S.reglages.animer = !bouge(); garder(); rendre(); },
  fiche: (v) => aller('fiche', { fiche: v }),
  sous: (v) => { U = { ...U, page: 'suivi', sous: v, jour: undefined, pt: undefined }; rendre(true); },
  mois: (v) => { U.mois = Math.min(0, U.mois + +v); U.jour = undefined; rendre(); },
  jour: (v) => { U.jour = U.jour === v ? undefined : v; rendre(); },
  point: (v) => { U.pt = v.split(':'); rendre(); },
  option: (v) => { S.reglages[v] = !S.reglages[v]; garder(); rendre(); },
  viser: (v) => {
    const t = $('#but').value.trim(), n = Math.round(nombre(t) * 10) / 10;
    if (!t) { delete S.buts[v]; toast('But retiré.'); } else if (n >= 1 && n <= 1000) { S.buts[v] = n; toast('But enregistré.'); } else return toast('Indique un nombre, par exemple 20.');
    garder(); rendre();
  },
  peser: () => {
    const kg = Math.round(nombre($('#kilos').value) * 10) / 10; if (!(kg >= 20 && kg <= 400)) return toast('Indique ton poids en kg, par exemple 72,5.');
    S.poids = [...S.poids.filter((p) => L.cleJour(p.date) !== L.cleJour(Date.now())), { date: Date.now(), kg }]; U.pt = undefined; garder(); toast('Poids enregistré.'); rendre();
  },
  depeser: () => { if (!confirm('Effacer la dernière pesée ?')) return; S.poids.pop(); U.pt = undefined; garder(); rendre(); },
  douxsuite: () => { if (C.doux.prep) tenir(); else douxSuite(); garder(); rendre(true); },
  douxfin: () => { finDoux(); garder(); rendre(true); },
  creer: (v) => { const l = v ? [U.muscle] : [...U.muscles]; if (!v) U.mode = 'tous'; prevu = { titre: nomSeance(l), muscles: l, ...L.seanceMuscles(l, U.mode, R()) }; aller('prevue'); },
  voirjour: () => { const s = duJour(); prevu = { ...s, fait: S.prog.fait }; aller('prevue'); },
  apercu: (v) => {
    const [id, n] = v.split('.'), memeProg = id === S.prog.id && !fini(), fait = memeProg ? Math.floor(S.prog.fait / 3) * 3 + +n : +n;
    prevu = { ...L.seanceDuProgramme(id, fait, R()), fait }; aller('prevue');
  },
  programme: (v) => { if (v === S.prog.id && S.prog.fait && !fini() && !confirm('Reprendre ce programme à la première séance ? Ton historique est conservé.')) return; if (v !== S.prog.id && S.prog.fait && !fini() && !confirm('Changer de programme ? Ton avancement dans le programme actuel repart de zéro.')) return; S.prog = { id: v, fait: 0 }; garder(); toast('Programme prêt.'); A.page('accueil'); },
  changer: (v) => aller('changer', { rang: +v }),
  choisir: (v) => {
    const ancien = prevu.exos[U.rang];
    if (prevu.prog) { // retenu pour les prochaines fois
      const p = PROGRAMMES.find((q) => q.id === prevu.prog), rang = p.seances[prevu.n][1].findIndex((id, i) => id === ancien.id || S.echanges[`${prevu.prog}.${prevu.n}.${i}`] === ancien.id);
      if (rang >= 0) S.echanges[`${prevu.prog}.${prevu.n}.${rang}`] = v;
    }
    prevu.exos[U.rang] = { id: v, series: ancien.series, but: L.objectif(v, S.histo, S.reglages.total).but }; garder(); A.retour();
  },
  retirer: () => { prevu.exos.splice(U.rang, 1); A.retour(); },
  demarrer: () => { toast(''); C = { titre: prevu.titre, prog: prevu.prog, fait: prevu.fait, exos: prevu.exos, i: 0, log: prevu.exos.map(() => []), phase: 'pret', pause: null, fin: 0, debut: Date.now() }; charger(); if (S.reglages.echauf) lancerDoux('echauf', L.echauffement(C.exos.map((x) => x.id))); garder(); A.reprendre(); },
  reprendre: () => { U.page = 'seance'; U.avant = []; eveil(true); rendre(true); },
  abandon: () => { if (!C.fini && !confirm('Abandonner cette séance ? Les séries déjà faites seront perdues.')) return; C = null; garder(); rendre(); },
  quitter: () => { eveil(false); if (C.phase !== 'pret' && C.pause == null) C.pause = Math.max(1, C.fin - Date.now()); garder(); A.page('accueil'); },
  but: (v) => { const e = EXOS[C.exos[C.i].id]; C.but = Math.max(e.temps ? 5 : 1, C.but + v * (e.temps ? 5 : 1)); garder(); rendre(); },
  kg: (v) => { C.kg = EXOS[C.exos[C.i].id].bande ? L.bandeVoisine(C.kg, +v) : Math.min(300, Math.max(0, C.kg + +v)); garder(); rendre(); },
  chrono: () => { C.phase = 'effort'; C.pause = null; C.fin = Date.now() + C.but * 1000; garder(); rendre(); },
  faite: () => { const v = C.phase === 'effort' ? Math.max(1, C.but - reste()) : C.but; serieFaite(v); garder(); rendre(U.page === 'bilan' || !!C?.fini); },
  passer: () => { C.phase = 'pret'; C.pause = null; garder(); rendre(); },
  repos: (v) => { if (C.pause != null) C.pause = Math.max(1000, C.pause + v * 1000); else C.fin = Math.max(Date.now() + 1000, C.fin + v * 1000); garder(); rendre(); },
  pause: () => { if (C.pause != null) { C.fin = Date.now() + C.pause; C.pause = null; } else C.pause = Math.max(1, C.fin - Date.now()); garder(); rendre(); },
  suivant: () => { if (C.phase === 'repos' && !C.log[C.i].length) return A.passer(); if (C.i < C.exos.length - 1) { C.i++; C.phase = 'pret'; C.pause = null; charger(); } else terminer(); garder(); rendre(true); },
  nage: (v) => { U.nage = +v; rendre(); },
  nagee: (v) => {
    const m = Math.round(+$('#metres').value), min = Math.round(+$('#minutes').value);
    if (!(m > 0 && m <= 20000 && min > 0 && min <= 600)) return toast('Indique une distance et une durée.');
    S.histo.push({ date: Date.now(), type: 'natation', titre: 'Natation : ' + NATATION[v].nom.toLowerCase(), minutes: min, metres: m, exos: [] });
    if (+v === S.natation % NATATION.length) S.natation++;
    garder(); toast('Séance de natation enregistrée.'); A.page('suivi'); A.sous('histo');
  },
  effacer: (v) => { if (!confirm('Effacer cette séance ? Tu ne pourras pas la récupérer.')) return; S.histo = S.histo.filter((h) => h.date !== +v); garder(); rendre(); },
  exporter: async () => {
    const nom = `muscu-${new Date().toISOString().slice(0, 10)}.json`, f = new File([JSON.stringify(S)], nom, { type: 'application/json' });
    if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = nom; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4);
  },
  chargerchrono: (v) => { S.chrono = structuredClone(S.chronos[v]); garder(); rendre(); },
  typeetape: (v) => { const [i, r] = v.split('.'); S.chrono.etapes[i].repos = r === '1'; garder(); rendre(); },
  temps: (v) => { const i = v.indexOf('.'), e = S.chrono.etapes[v.slice(0, i)]; e.s = Math.min(3600, Math.max(5, e.s + +v.slice(i + 1))); garder(); rendre(); },
  tours: (v) => { S.chrono.tours = Math.min(50, Math.max(1, S.chrono.tours + +v)); garder(); rendre(); },
  ajouteretape: () => { const d = S.chrono.etapes.at(-1); S.chrono.etapes.push({ nom: '', s: d.repos ? 45 : 30, repos: !d.repos }); garder(); rendre(); },
  oteretape: (v) => { S.chrono.etapes.splice(v, 1); garder(); rendre(); },
  monteretape: (v) => { const l = S.chrono.etapes; [l[v - 1], l[v]] = [l[v], l[v - 1]]; garder(); rendre(); },
  gardechrono: () => { const nom = $('#nomchrono').value.trim(); if (!nom) return toast('Donne-lui un nom.'); S.chrono.nom = nom; S.chronos = [...S.chronos.filter((x) => x.nom !== nom), structuredClone(S.chrono)].slice(-20); garder(); toast('Enchaînement enregistré.'); rendre(); },
  effacerchrono: (v) => { if (!confirm(`Supprimer « ${S.chronos[v].nom} » ?`)) return; S.chronos.splice(v, 1); garder(); rendre(); },
  lancerchrono: () => { K = L.demarrerChrono(S.chrono, Date.now()); if (C && C.pause == null && C.phase !== 'pret') C.pause = Math.max(1, C.fin - Date.now()); toast(''); garder(); eveil(true); U.page = 'minuteur'; rendre(true); },
  pausechrono: () => { if (K.pause != null) { K.fin = Date.now() + K.pause; K.pause = null; } else K.pause = Math.max(1, K.fin - Date.now()); garder(); rendre(); },
  retourchrono: () => { const ms = (K.prep ? L.PREPA : L.etape(K).s) * 1000; if (K.pause != null) K.pause = ms; else K.fin = Date.now() + ms; garder(); rendre(); },
  sautechrono: () => { const p = K.pause != null; K.pause = null; K.fin = Date.now(); if (L.avancerChrono(K, Date.now()) === 'fini') return finChrono(); if (p) K.pause = K.fin - Date.now(); garder(); rendre(); },
  arreterchrono: () => { if (!confirm('Arrêter ce chrono ?')) return; K = null; eveil(false); garder(); A.page('chrono'); },
  importer: () => $('#fichier').click()
};
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-a]'); if (!b) return;
  if (glisse && b.dataset.tourne !== undefined) { glisse = false; return; }
  ouvrirSon();
  A[b.dataset.a](b.dataset.v);
});
document.addEventListener('change', async (ev) => {
  const t = ev.target;
  if (t.id === 'fichier' && t.files[0]) {
    let d = null; try { d = L.nettoyer(JSON.parse(await t.files[0].text())); } catch { /* fichier illisible */ }
    t.value = '';
    if (!d) return toast('Ce fichier n\'est pas une sauvegarde de l\'appli.');
    if (!confirm(`Remplacer tes données par cette sauvegarde (${d.histo.length} séance${d.histo.length > 1 ? 's' : ''}) ?`)) return;
    S = d; C = null; K = null; garder(); rendre(); toast('Sauvegarde importée.');
  }
  if (t.dataset.r === 'total') { S.reglages.total = Math.min(300, Math.max(2, Math.round(+t.value) || 70)); t.value = S.reglages.total; garder(); }
  if (t.dataset.etape) { const e = S.chrono.etapes[t.dataset.etape], v = L.lireDuree(t.value); if (v) e.s = v; else toast('Écris une durée, par exemple 45 ou 1:30.'); garder(); rendre(); }
  if (t.dataset.nom) { S.chrono.etapes[t.dataset.nom].nom = t.value.trim(); garder(); }
  if (t.dataset.s) { U[t.dataset.s] = t.value; U.pt = undefined; rendre(); }
  if (['son', 'animer', 'echauf', 'etire'].includes(t.dataset.r)) { S.reglages[t.dataset.r] = t.checked; garder(); }
});
document.addEventListener('visibilitychange', () => {
  // l'iPhone peut endormir le son quand on change d'appli : on le réveille au retour, et on le recrée au prochain toucher
  if (document.visibilityState === 'hidden') sonDouteux = !!sons; else sons?.resume().catch(() => {});
  if (document.visibilityState === 'visible' && ['seance', 'minuteur'].includes(U.page)) eveil(true);
});

navigator.storage?.persist?.().catch(() => {});
rendre(); requestAnimationFrame(boucle);
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
