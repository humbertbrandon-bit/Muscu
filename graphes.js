// Petits graphiques en SVG, sans bibliothèque. On touche un point ou une colonne pour lire sa valeur.
const L = 340, H = 176, G = 34, D = 14, HA = 14, B = 26;
const nb = (v) => (Math.round(v * 10) / 10).toLocaleString('fr-FR');
const court = (d) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
export function graduations(min, max) {
  const brut = Math.max(max - min, 1) / 3, p = 10 ** Math.floor(Math.log10(brut)), pas = Math.max(1, [1, 2, 5, 10].map((m) => m * p).find((x) => x >= brut));
  const l = []; for (let v = Math.floor(min / pas) * pas; ; v += pas) { l.push(v); if (v >= max) break; }
  return l.length > 1 ? l : [l[0], l[0] + pas];
}
const grille = (g, y) => g.map((v) => `<path d="M${G} ${y(v)} H${L - D}" stroke="#2E6377"/><text x="${G - 7}" y="${y(v) + 4}" text-anchor="end">${nb(v)}</text>`).join('');
const cadre = (titre, lecture, dessin) => `<figure class="graphe"><figcaption>${lecture}</figcaption><svg viewBox="0 0 ${L} ${H}" role="img" aria-label="${titre}" fill="#A8CAD3" font-size="12">${dessin}</svg></figure>`;

export function courbe(cle, pts, { u, but, choisi, titre }) {
  const vals = pts.map((p) => p.v).concat(but || []), g = graduations(Math.min(...vals), Math.max(...vals)), t0 = pts[0].date, t1 = pts.at(-1).date;
  const x = (d) => t1 === t0 ? (G + L - D) / 2 : G + 8 + (d - t0) / (t1 - t0) * (L - D - G - 16), y = (v) => HA + (g.at(-1) - v) / (g.at(-1) - g[0]) * (H - HA - B);
  const s = pts[choisi] ? choisi : pts.length - 1;
  return cadre(titre, `<b>${nb(pts[s].v)} ${u}</b> <span class="doux">le ${court(pts[s].date)}</span>${but ? `<span class="cible">But : ${nb(but)} ${u}</span>` : ''}`,
    grille(g, y) + (but ? `<path d="M${G} ${y(but)} H${L - D}" stroke="#F3F8F7" stroke-width="2" stroke-dasharray="5 5"/>` : '')
    + `<path d="M${pts.map((p) => `${x(p.date).toFixed(1)} ${y(p.v).toFixed(1)}`).join(' L')}" fill="none" stroke="#FFD23F" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`
    + pts.map((p, i) => `<g data-a="point" data-v="${cle}:${i}"><circle cx="${x(p.date)}" cy="${y(p.v)}" r="16" fill="transparent"/><circle cx="${x(p.date)}" cy="${y(p.v)}" r="${i === s ? 6.5 : 4}" fill="#FFD23F" stroke="#0F3443" stroke-width="2"/></g>`).join('')
    + (t1 === t0 ? `<text x="${x(t0)}" y="${H - 7}" text-anchor="middle">${court(t0)}</text>` : `<text x="${G}" y="${H - 7}">${court(t0)}</text><text x="${L - D}" y="${H - 7}" text-anchor="end">${court(t1)}</text>`));
}
export function colonnes(cle, items, { u, choisi, titre, couleur = '#FFD23F' }) {
  const g = graduations(0, Math.max(...items.map((i) => i.v), 1)), l = (L - D - G) / items.length, w = Math.min(24, l - 4), y = (v) => HA + (g.at(-1) - v) / g.at(-1) * (H - HA - B), bas = y(0), s = items[choisi] ? choisi : items.length - 1;
  return cadre(titre, `<b>${nb(items[s].v)} ${u(items[s].v)}</b> <span class="doux">${items[s].detail}</span>`,
    grille(g, y) + items.map((it, i) => {
      const x = G + l * i + (l - w) / 2, h = y(it.v), r = Math.min(4, bas - h);
      return `<g data-a="point" data-v="${cle}:${i}"><rect x="${G + l * i}" y="0" width="${l}" height="${H}" fill="transparent"/>${it.v ? `<path d="M${x} ${bas} V${h + r} Q${x} ${h} ${x + r} ${h} H${x + w - r} Q${x + w} ${h} ${x + w} ${h + r} V${bas} Z" fill="${couleur}" opacity="${i === s ? 1 : 0.6}"/>` : ''}${i === s || i === 0 || i === items.length - 1 ? `<text x="${x + w / 2}" y="${H - 7}" text-anchor="middle">${i === s || Math.abs(i - s) * l > 56 ? it.nom : ''}</text>` : ''}</g>`;
    }).join(''));
}
export { court, nb };
