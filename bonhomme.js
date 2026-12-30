// Le bonhomme : poses de départ (p) et d'arrivée (q) de chaque exercice. MOVES donne le profil, VUES l'écartement
// des bras et des jambes ; les deux sont réunis en un squelette 3D, dessiné en SVG sous l'angle voulu.
// Profil : h hanche, a inclinaison du buste, R/B/H main (depuis l'épaule / la hanche / fixe), A angles du bras, J coude+main, F cheville, ft pied
const PLAT = [[58, 118, 124, 118, 8], [66, 120, 66, 146, 4], [116, 120, 116, 146, 4]];
const BF = 'M86 119 L114 119 M100 121 L100 143';
const PORT = [[134, 8, 134, 146, 5], [134, 14, 100, 14, 6]];
const PARA = [[62, 82, 146, 82, 6], [70, 84, 70, 146, 4], [138, 84, 138, 146, 4]];
const PF = 'M50 14 L150 14 M54 14 L54 146 M146 14 L146 146';
const PAF = 'M76 82 L76 146 M124 82 L124 146';
const STAND = { h: [95, 86.6], a: 2, F: [95, 140], ft: 14 };
export const MOVES = {
pecs_p: { p: { h: [112, 112], a: -50, R: [2, -38], F: [142, 140], ft: 14 }, q: { R: [12, -13] }, load: 'db', hl: 'pec', bench: [[105, 122, 66, 89, 7], [106, 125, 130, 125, 7], [84, 106, 84, 146, 4], [120, 126, 120, 146, 4]] },
pecs_c: { p: { h: [90, 119], a: 70, H: [129, 143], F: [38, 134], ft: 75 }, q: { h: [92, 130], a: 84 }, hl: 'pec' },
epaules_p: { p: { ...STAND, R: [9, -7] }, q: { R: [3, -38] }, load: 'db', hl: 'sh' },
epaules_c: { p: { h: [84, 86], a: 125, H: [136, 143], F: [58, 135], ft: 60 }, q: { h: [89, 92], a: 134 }, hl: 'sh' },
biceps_p: { p: { ...STAND, A: [93, 84] }, q: { A: [84, -58] }, load: 'db', hl: 'arm' },
biceps_c: { p: { ...STAND, A: [93, 80] }, q: { A: [84, -52] }, band: 'foot', hl: 'arm' },
avantbras_p: { p: { h: [95, 90], a: 3, A: [92, 88], F: [80, 137], F2: [110, 139], ft: 14 }, q: { F: [110, 139], F2: [80, 137] }, load: 'db', hl: 'fore' },
avantbras_c: { p: { h: [88, 119], a: 70, H: [129, 143], F: [36, 134], ft: 75 }, q: { h: [98, 118], a: 72, F: [44, 133] }, hl: 'fore' },
abdos_p: { p: { h: [112, 135], a: -89, R: [17, -14], F: [142, 140], ft: 10 }, q: { a: -58, R: [19, -5] }, load: 'disc', hl: 'abs' },
abdos_c: { p: { h: [87, 126], a: 83, A: [91, 2], F: [34, 134], ft: 75 }, q: { h: [87, 124], a: 85 }, hl: 'abs' },
quadris_p: { p: { ...STAND, R: [15, 12] }, q: { h: [73, 117], a: 30 }, load: 'disc', hl: 'thF' },
quadris_c: { p: { h: [92, 91], a: 2, A: [125, 40], F: [120, 140], F2: [60, 135], ft: 10 }, q: { h: [92, 112] }, hl: 'thF' },
trapezes_p: { p: { ...STAND, R: [12, 34] }, q: { R: [13, 3] }, bend: -1, load: 'plate', hl: 'trap' },
trapezes_c: { p: { h: [98, 136], a: 90, R: [38, 2], F: [45, 138], ft: 180 }, q: { a: 68, R: [36, -14], F: [47, 124] }, hl: 'low' },
dorsaux_p: { p: { h: [78, 91], a: 64, R: [2, 38], F: [92, 140], ft: 12 }, q: { R: [-15, 9] }, load: 'db', hl: 'lat' },
dorsaux_c: { p: { h: [76, 134], a: 14, R: [35, 14], F: [128, 137], ft: -80 }, q: { a: -4, R: [8, 23] }, band: 'foot', hl: 'lat' },
triceps_p: { p: { ...STAND, A: [-84, -84] }, q: { A: [-80, -222] }, load: 'db', hl: 'arm' },
triceps_c: { p: { h: [87, 104], a: 0, H: [76, 100], F: [127, 140], ft: 10 }, q: { h: [87, 126] }, hl: 'arm', bench: [[42, 106, 74, 106, 8], [48, 108, 48, 146, 4], [70, 108, 70, 146, 4]] },
fessiers_p: { p: { h: [98, 130], a: -51, B: [2, -12], F: [128, 140], ft: 10 }, q: { h: [108, 105], a: -90 }, load: 'plate', hl: 'glu', bench: [[36, 118, 68, 118, 8], [42, 120, 42, 146, 4], [64, 120, 64, 146, 4]] },
fessiers_c: { p: { h: [104, 136], a: -90, R: [36, 6], F: [132, 140], ft: 10 }, q: { h: [100, 117], a: -115 }, hl: 'glu' },
ischios_p: { p: { ...STAND, R: [4, 38] }, q: { h: [77, 92], a: 70, R: [-2, 38] }, load: 'plate', hl: 'thB' },
ischios_c: { p: { h: [97, 124], a: -107, R: [36, 6], F: [147, 140], ft: -40 }, q: { h: [95, 117], a: -117, F: [118, 140] }, hl: 'thB' },
mollets_p: { p: { ...STAND, R: [3, 38] }, q: { h: [97, 78.6], F: [97, 132], ft: 48 }, load: 'db', hl: 'calf' },
mollets_c: { p: { h: [95, 86.6], a: 6, R: [32, 6], F: [92, 140], ft: 14 }, q: { h: [97, 78.7], F: [94, 132], ft: 48 }, hl: 'calf', bench: [[137, 30, 137, 146, 6]] },
// --- suite
dev_couche: { p: { h: [112, 108], a: -90, R: [2, -38], F: [142, 140], ft: 14 }, q: { R: [12, -12] }, load: 'db', hl: 'pec', bench: PLAT },
ecarte: { p: { h: [112, 108], a: -90, J: [1, -20, 2, -38], F: [142, 140], ft: 14 }, q: { J: [2, -5, 4, -9] }, load: 'db', hl: 'pec', bench: PLAT },
pompes_inclinees: { p: { h: [89, 96], a: 41.6, H: [124, 101], F: [54, 135], ft: 60 }, q: { h: [97, 106], a: 56 }, hl: 'pec', bench: [[114, 106, 160, 106, 8], [120, 108, 120, 146, 4], [154, 108, 154, 146, 4]] },
pompes_declinees: { p: { h: [85, 106], a: 90, H: [128, 143], F: [33, 106], ft: 75 }, q: { h: [84, 118], a: 103 }, hl: 'pec', bench: [[14, 120, 48, 120, 8], [20, 122, 20, 146, 4], [42, 122, 42, 146, 4]] },
pompes_genoux: { p: { h: [88, 125], a: 62, H: [127, 143], F: [39, 129], ft: 215 }, q: { h: [91, 133], a: 80 }, hl: 'pec' },
elevations_lat: { p: { ...STAND, J: [1, 20, 2, 38] }, q: { J: [2, 2, 5, 3] }, load: 'db', hl: 'sh' },
elevations_front: { p: { ...STAND, A: [90, 86] }, q: { A: [2, -4] }, load: 'db', hl: 'sh' },
oiseau: { p: { h: [78, 91], a: 64, J: [1, 20, 2, 38], F: [92, 140], ft: 12 }, q: { J: [2, 3, 5, 5] }, load: 'db', hl: 'post' },
dev_elastique: { p: { ...STAND, R: [9, -7] }, q: { R: [3, -38] }, band: 'foot', hl: 'sh' },
curl_marteau: { p: { ...STAND, A: [92, 86] }, q: { A: [86, -50] }, load: 'db', hl: 'arm' },
curl_barre: { p: { ...STAND, A: [90, 78] }, q: { A: [82, -52] }, load: 'plate', hl: 'arm' },
curl_poignets: { p: { h: [78, 106], a: 14, A: [70, 18], F: [106, 140], ft: 10 }, q: { A: [70, 2] }, load: 'db', hl: 'fore', bench: [[46, 114, 92, 114, 8], [52, 116, 52, 146, 4], [86, 116, 86, 146, 4]] },
pompes_serrees: { p: { h: [90, 119], a: 70, H: [129, 143], F: [38, 134], ft: 75 }, q: { h: [92, 130], a: 84 }, hl: 'arm' },
kickback: { p: { h: [78, 91], a: 64, A: [158, 92], F: [92, 140], ft: 12 }, q: { A: [158, 164] }, load: 'db', hl: 'arm' },
barre_front: { p: { h: [112, 108], a: -90, A: [-92, -90], F: [142, 140], ft: 14 }, q: { A: [-98, -196] }, load: 'plate', hl: 'arm', bench: PLAT },
rowing_barre: { p: { h: [78, 91], a: 64, R: [2, 38], F: [92, 140], ft: 12 }, q: { R: [-13, 14] }, load: 'plate', hl: 'lat' },
ecarte_elastique: { p: { ...STAND, J: [19, 1, 38, 0] }, q: { J: [3, 1, 6, 2] }, hl: 'mid' },
pullover: { p: { h: [112, 108], a: -90, A: [-88, -84], F: [142, 140], ft: 14 }, q: { A: [-160, -168] }, load: 'disc', hl: 'lat', bench: PLAT },
haussements: { p: { ...STAND, R: [2, 38], el: 0 }, q: { el: 7 }, load: 'db', hl: 'trap' },
crunch: { p: { h: [112, 135], a: -89, J: [6, -18, -8, -9], F: [142, 140], ft: 10 }, q: { a: -60, J: [12, -14, -4, -13] }, hl: 'abs' },
releve_jambes: { p: { h: [100, 136], a: -90, R: [36, 6], F: [152, 133], ft: -60 }, q: { F: [106, 84], ft: -10 }, hl: 'abs' },
gainage_lateral: { flanc: 'coude', p: { h: [87, 135], a: 78, F: [35, 137], F2: [35, 140], ft: 180 }, q: { h: [86, 122], a: 74 }, hl: 'obl' },
grimpeur: { p: { h: [90, 114], a: 74, H: [130, 143], F: [38, 134], F2: [92, 137], ft: 70 }, q: { F: [92, 137], F2: [38, 134] }, hl: 'abs' },
insecte: { p: { h: [104, 136], a: -90, J: [0, -20, 0, -38], J2: [0, -20, 0, -38], F: [130, 108], F2: [130, 108], ft: -50 }, q: { J2: [-19, -4, -37, -6], F: [156, 128] }, hl: 'abs' },
rotation_russe: { p: { h: [88, 134], a: -28, R: [24, 15], F: [138, 130], ft: -20 }, q: { a: -24, R: [22, 18] }, load: 'disc', hl: 'obl' },
chien_oiseau: { p: { h: [78, 112], a: 82, H: [121, 143], J2: [0, 19, 2, 37], F: [54, 139], F2: [54, 139], ft: 170 }, q: { J2: [19, -3, 37, -6], F: [26, 102] }, hl: 'abs' },
squat: { p: { ...STAND, R: [14, 32] }, q: { h: [73, 117], a: 32, R: [37, 6] }, hl: 'thF' },
squat_barre: { p: { ...STAND, R: [-5, 1] }, q: { h: [73, 115], a: 34 }, load: 'plate', hl: 'thF' },
fentes_p: { p: { h: [92, 91], a: 2, J: [0, 20, 1, 38], F: [120, 140], F2: [60, 135], ft: 10 }, q: { h: [92, 112] }, load: 'db', hl: 'thF' },
fente_bulgare: { p: { h: [96, 90], a: 6, J: [0, 20, 1, 38], F: [116, 140], F2: [54, 103], ft: 10 }, q: { h: [92, 113], a: 12 }, load: 'db', hl: 'thF', bench: [[28, 112, 62, 112, 8], [34, 114, 34, 146, 4], [56, 114, 56, 146, 4]] },
chaise: { p: { h: [78, 114], a: 0, A: [80, 30], F: [105, 140], ft: 8 }, q: { h: [78, 115] }, hl: 'thF', bench: [[64, 40, 64, 146, 6]] },
montee_banc: { p: { h: [94, 89], a: 14, A: [96, 70], F: [118, 113], F2: [86, 140], ft: 8 }, q: { h: [112, 62], a: 2, F2: [114, 113] }, hl: 'thF', bench: [[102, 122, 146, 122, 8], [108, 124, 108, 146, 4], [140, 124, 140, 146, 4]] },
squat_sumo: { p: { ...STAND, R: [3, 38] }, q: { h: [84, 114], a: 12, R: [8, 37] }, load: 'disc', hl: 'glu' },
pont_une_jambe: { p: { h: [104, 136], a: -90, R: [36, 6], F: [132, 140], F2: [154, 122], ft: 10 }, q: { h: [100, 117], a: -115, F2: [146, 92] }, hl: 'glu' },
ext_hanche: { p: { h: [78, 112], a: 82, H: [121, 143], F: [54, 139], F2: [54, 139], ft: 170 }, q: { F: [32, 88], ft: 200 }, hl: 'glu' },
pas_lateral: { p: { h: [85, 100], a: 20, R: [18, 16], F: [94, 140], ft: 12 }, q: { h: [84, 103] }, hl: 'gmed' },
good_morning: { p: { ...STAND, R: [-5, 1] }, q: { h: [77, 92], a: 70 }, load: 'plate', hl: 'thB' },
souleve_halteres: { p: { ...STAND, R: [4, 38] }, q: { h: [77, 92], a: 70, R: [-2, 38] }, load: 'db', hl: 'thB' },
souleve_une_jambe: { une: 1, p: { ...STAND, R: [4, 38], F2: [92, 140] }, q: { h: [86, 90], a: 76, R: [0, 38], F2: [36, 78] }, load: 'db', hl: 'thB' },
mollets_une_jambe: { une: 1, p: { h: [95, 86.6], a: 6, R: [32, 6], F: [92, 140], F2: [74, 122], ft: 14 }, q: { h: [97, 78.7], F: [94, 132], F2: [76, 114], ft: 48 }, hl: 'calf', bench: [[137, 30, 137, 146, 6]] },
mollets_assis: { p: { h: [78, 112], a: 4, R: [26, 26], F: [106, 140], ft: 10 }, q: { F: [106, 133], R: [26, 21], ft: 42 }, load: 'disc', hl: 'calf', bench: [[46, 120, 90, 120, 8], [52, 122, 52, 146, 4], [84, 122, 84, 146, 4]] },
// --- barre de traction, barres parallèles, élastiques, barre
tractions: { p: { h: [98, 89], a: 0, J: [1, -19, 2, -37], F: [88, 132], ft: 60 }, q: { h: [96, 60], J: [6, 10, 4, -8], F: [86, 103] }, hl: 'lat', bench: PORT },
tractions_elastique: { p: { h: [98, 89], a: 0, J: [1, -19, 2, -37], F: [94, 134], ft: 10 }, q: { h: [96, 60], J: [6, 10, 4, -8], F: [92, 105] }, band: 'barre', hl: 'lat', bench: PORT },
tractions_negatives: { p: { h: [96, 60], a: 0, J: [6, 10, 4, -8], F: [86, 103], ft: 60 }, q: { h: [98, 89], J: [1, -19, 2, -37], F: [88, 132] }, speed: 0.5, hl: 'lat', bench: PORT },
tractions_supination: { p: { h: [98, 89], a: 0, J: [1, -19, 2, -37], F: [88, 132], ft: 60 }, q: { h: [92, 60], J: [12, 8, 8, -8], F: [82, 103] }, hl: 'arm', bench: PORT },
suspension: { p: { h: [98, 89], a: 0, J: [1, -19, 2, -37], F: [90, 133], ft: 60 }, q: { F: [94, 134] }, speed: 0.6, hl: 'fore', bench: PORT },
releve_genoux: { p: { h: [98, 89], a: 0, J: [1, -19, 2, -37], F: [94, 142], ft: 50 }, q: { F: [122, 110], ft: 30 }, hl: 'abs', bench: PORT },
rowing_inverse: { p: { h: [112, 126], a: -75, J: [1, -19, 0, -38], F: [160, 141], ft: -60 }, q: { h: [110, 114], a: -66, J: [8, -3, 0, -20.5] }, hl: 'lat', rails: [19, 78] },
dips: { p: { h: [92, 78], a: 12, J: [-3, 19, -1, 37], F: [76, 118], ft: 60 }, q: { h: [90, 100], J: [-16, 6, 1, 15], F: [74, 136] }, hl: 'pec', bench: PARA },
dips_triceps: { p: { h: [97, 78], a: 2, J: [-2, 19, 0.7, 38], F: [84, 119], ft: 60 }, q: { h: [97, 99], J: [-16, 6, 0.7, 17], F: [84, 137] }, hl: 'arm', bench: PARA },
maintien_dips: { p: { h: [97, 78], a: 2, J: [-2, 19, 0.7, 38], F: [90, 128], ft: 50 }, q: { F: [92, 128] }, speed: 0.6, hl: 'arm', bench: PARA },
genoux_barres: { p: { h: [97, 78], a: 2, J: [-2, 19, 0.7, 38], F: [94, 131], ft: 50 }, q: { F: [121, 99], ft: 30 }, hl: 'abs', bench: PARA },
tirage_haut: { p: { h: [92, 118], a: 0, J: [2, -19, 6, -37], F: [66, 143], ft: 180 }, q: { J: [8, 13, 8, -6] }, band: [100, 14], hl: 'lat', bench: PORT },
triceps_elastique: { p: { ...STAND, A: [84, -40] }, q: { A: [88, 66] }, band: [122, 14], hl: 'arm', portique: 122 },
face_pull: { p: { ...STAND, J: [19, 0, 38, 0] }, q: { J: [-3, -5, 12, -9] }, band: [150, 48], hl: 'post', bench: [[154, 8, 154, 146, 5]] },
pecs_elastique: { p: { ...STAND, J: [-14, 11, 5, 9] }, q: { J: [19, 2, 38, 3] }, band: [40, 56], hl: 'pec', bench: [[36, 8, 36, 146, 5]] },
squat_elastique: { p: { ...STAND, R: [10, -2] }, q: { h: [73, 117], a: 32, R: [10, -2] }, band: 'foot', hl: 'thF' },
souleve_elastique: { p: { ...STAND, R: [4, 38] }, q: { h: [77, 92], a: 70, R: [-2, 38] }, band: 'foot', hl: 'thB' },
dev_barre: { p: { ...STAND, R: [9, -7] }, q: { R: [3, -38] }, load: 'plate', hl: 'sh' },
souleve_terre: { p: { h: [74, 111], a: 52, R: [-2, 38], F: [92, 140], ft: 12 }, q: { h: [95, 86.7], a: 2, R: [4, 38] }, load: 'plate', hl: 'glu' },
dev_couche_barre: { p: { h: [112, 108], a: -90, R: [2, -38], F: [142, 140], ft: 14 }, q: { R: [12, -12] }, load: 'plate', hl: 'pec', bench: [...PLAT, [62, 74, 62, 146, 5]] },
dev_incline_barre: { p: { h: [112, 112], a: -50, R: [2, -38], F: [142, 140], ft: 14 }, q: { R: [12, -13] }, load: 'plate', hl: 'pec', bench: [[105, 122, 66, 89, 7], [106, 125, 130, 125, 7], [84, 106, 84, 146, 4], [120, 126, 120, 146, 4], [54, 50, 54, 146, 5]] },
curl_incline: { p: { h: [112, 112], a: -50, A: [92, 88], F: [142, 140], ft: 14 }, q: { A: [88, -48] }, load: 'db', hl: 'arm', bench: [[105, 122, 66, 89, 7], [106, 125, 130, 125, 7], [84, 106, 84, 146, 4], [120, 126, 120, 146, 4]] },
rowing_incline: { p: { h: [72, 104], a: 50, R: [1, 38], F: [52, 140], ft: 20 }, q: { R: [-12, 14] }, load: 'db', hl: 'lat', bench: [[80, 118, 114, 92, 8], [100, 104, 100, 146, 4]] },
crawl: { p: { h: [82, 97], a: 85, F: [31, 98], F2: [31, 106], ft: 175 }, q: { F: [31, 106], F2: [31, 98] }, spin: true, speed: 2.2, noFloor: true, water: true },
repos: { p: { ...STAND, A: [122, 38] }, q: { h: [95, 89.5], a: 5 }, speed: 0.7 },
bravo: { p: { h: [95, 98], a: 0, R: [8, -34], F: [95, 140], ft: 14 }, q: { h: [95, 78], F: [95, 129], ft: 60 }, speed: 1.8 }
};
// --- six muscles de plus : poses construites à partir des précédentes
const M = MOVES, POTEAU = [[154, 8, 154, 146, 5]], MUR = [[140, 30, 140, 146, 6]];
const VENTRE = { h: [98, 136], a: 90, R: [38, 2], F: [45, 138], ft: 180 };
const DOS_SOL = { h: [104, 136], a: -90, R: [36, 6], F: [132, 140], ft: 10 };
Object.assign(MOVES, {
oiseau_incline: { ...M.rowing_incline, p: { h: [72, 104], a: 50, J: [1, 20, 2, 38], F: [52, 140], ft: 20 }, q: { J: [3, 3, 5, 6] }, hl: 'post' },
rowing_ouvert: { ...M.oiseau, q: { J: [3, 3, 5, 21] }, hl: 'post' },
croise_elastique: { ...M.oiseau, load: '', band: 'foot', hl: 'post' },
y_sol: { p: VENTRE, q: { a: 82, R: [35, -14] }, hl: 'post' },
poignets_inverse: { ...M.curl_poignets, p: { ...M.curl_poignets.p, A: [70, 32] }, q: { A: [70, 8] } },
curl_inverse: { ...M.curl_barre, hl: 'fore' },
flexion_lat: { p: { ...STAND, R: [3, 38] }, q: { R: [3, 38] }, load: 'db', hl: 'obl', mieux: 1 },
crunch_velo: { p: { h: [106, 135], a: -62, J: [12, -14, -4, -13], F: [122, 110], F2: [156, 126], ft: 10 }, q: { F: [156, 126], F2: [122, 110] }, hl: 'obl' },
talons: { p: { h: [108, 135], a: -70, R: [32, 16], F: [138, 140], ft: 10 }, q: { R: [38, 14] }, hl: 'obl', mieux: 1 },
rotation_elastique: { p: { ...STAND, J: [17, 4, 35, 4] }, q: { J: [18, 2, 37, 1] }, hl: 'obl', mieux: 1 },
cosaque: { p: { ...STAND, R: [16, 18] }, q: { h: [80, 114], a: 26, R: [20, 14] }, hl: 'add', mieux: 1 },
fente_laterale: { p: { ...STAND, R: [12, 14] }, q: { h: [80, 110], a: 24, R: [14, 14] }, load: 'disc', hl: 'add', mieux: 1 },
add_elastique: { p: { ...STAND, J: [-13, 16, 0, 30] }, q: { F: [97, 138] }, hl: 'add', mieux: 1 },
serrer_genoux: { ...M.fessiers_c, hl: 'add' },
add_couche: { flanc: 'tete', p: { h: [92, 136], a: 84, F: [66, 139], F2: [39, 140], ft: 180 }, q: { F2: [42, 120] }, devant: 24, hl: 'add' },
haussements_barre: { p: { ...STAND, R: [6, 38], el: 0 }, q: { el: 7 }, load: 'plate', hl: 'trap' },
haussements_elastique: { ...M.haussements, load: '', band: 'foot' },
abaissements: { p: { h: [97, 84], a: 2, J: [-2, 15, 0.7, 32], F: [90, 134], ft: 50, el: 6 }, q: { h: [97, 78], J: [-2, 19, 0.7, 38], F: [90, 128], el: 0 }, hl: 'trap', bench: PARA },
pompes_scap: { p: { h: [88, 114], a: 69, H: [125, 143], F: [36, 134], ft: 75, av: 3 }, q: { h: [88, 121], a: 74, av: -5 }, hl: 'trap' },
ange_sol: { p: { h: [98, 136], a: 84, J: [19, -2, 38, -4], F: [45, 138], ft: 180 }, q: { J: [-17, -9, -36, -10] }, hl: 'mid' },
tractions_omoplates: { p: { ...M.tractions.p, el: 1 }, q: { h: [98, 83], J: [1, -16, 2, -31], F: [88, 126], el: -6 }, hl: 'mid', bench: PORT },
rowing_large: { ...M.rowing_barre, p: { h: [78, 91], a: 64, J: [1, 20, 2, 38], F: [92, 140], ft: 12 }, q: { J: [3, 3, 6, 20] }, hl: 'mid' },
tirage_poitrine: { p: { ...STAND, J: [19, 1, 38, 0] }, q: { J: [-14, 10, 4, 8] }, band: [150, 54], hl: 'mid', bench: POTEAU },
good_halteres: { p: { ...STAND, R: [12, 14] }, q: { h: [77, 92], a: 66, R: [4, 18] }, load: 'disc', hl: 'low' },
good_elastique: { ...M.good_morning, load: '', band: 'foot', hl: 'low' },
nageur: { p: { h: [98, 136], a: 80, J: [18, -7, 36, -14], J2: [18, 3, 36, 8], F: [45, 138], F2: [47, 124], ft: 180 }, q: { J: [18, 3, 36, 8], J2: [18, -7, 36, -14], F: [47, 124], F2: [45, 138] }, hl: 'low' },
planche_inversee: { p: { h: [90, 133], a: -55, H: [56, 143], F: [142, 141], ft: -50 }, q: { h: [92, 121], a: -62 }, hl: 'low' },
fente_croisee: { ...M.fentes_p, hl: 'gmed', mieux: 1 },
abduction_couche: { flanc: 'tete', p: { h: [92, 136], a: 84, F: [38, 134], F2: [38, 141], ft: 180 }, q: { F: [47, 104] }, hl: 'gmed' },
borne: { ...M.ext_hanche, q: { F: [62, 122] }, hl: 'gmed', mieux: 1 },
abduction_debout: { p: { ...STAND, J: [-13, 16, 0, 30] }, q: { F: [97, 136] }, hl: 'gmed', mieux: 1 },
mollets_barre: { p: { ...STAND, R: [-5, 1] }, q: { h: [97, 78.6], F: [97, 132], ft: 48 }, load: 'plate', hl: 'calf' },
// --- échauffement
marche: { p: { h: [95, 88], a: 2, J: [8, 18, 24, 10], J2: [-10, 17, -4, 34], F: [95, 140], F2: [108, 112], ft: 14 }, q: { J: [-10, 17, -4, 34], J2: [8, 18, 24, 10], F: [108, 112], F2: [95, 140] }, speed: 1.6 },
jack: { p: { ...STAND, J: [2, 20, 3, 38] }, q: { J: [2, -19, 3, -37] }, speed: 1.4, mieux: 1 },
cercles_bras: { p: { ...STAND, A: [90, 90] }, q: {}, spin: true, speed: 1.4 },
rotation_buste: { p: { ...STAND, J: [6, 17, 20, 8] }, q: { J: [8, 16, 22, 7] }, mieux: 1 },
balancier: { p: { h: [95, 88], a: 2, J: [6, 19, 14, 36], J2: [4, 14, 6, 14], F: [70, 132], F2: [92, 140], ft: 14 }, q: { F: [126, 126] }, speed: 1.2, poteau: [-46, 104, 58] },
talons_fesses: { p: { h: [95, 88], a: 4, A: [115, 0], F: [95, 140], F2: [74, 108], ft: 30 }, q: { F: [74, 108], F2: [95, 140] }, speed: 1.6 },
charniere: { p: { ...STAND, R: [8, 14] }, q: { h: [77, 92], a: 66, R: [2, 16] } },
roul_epaules: { ...M.haussements, load: '', hl: '' },
// --- étirements
et_pecs: { p: { ...STAND, J: [-18, -1, -35, 2] }, q: { h: [99, 86.9], a: 5, J: [-19, 0, -39, 1] }, speed: 0.5, hl: 'pec', cadre: [53, 60] },
et_dorsaux: { p: { h: [66, 122], a: 92, J: [18, 8, 36, 15], F: [52, 141], ft: 180 }, q: { h: [62, 126], a: 100, J: [18, 4, 37, 8] }, speed: 0.5, hl: 'lat' },
et_triceps: { v2: 'dos', vue: [-38, 14], une: 1, p: { ...STAND, J: [0, -20, -11, -5], J2: [-3, -20, -7, -24] }, q: { J: [-3, -20, -12, -4], J2: [-4, -20, -9, -25] }, speed: 0.5, hl: 'arm', mieux: 1 },
et_epaules: { p: { ...STAND, J: [14, 8, 14, 10] }, q: { J: [12, 8, 10, 10] }, speed: 0.5, hl: 'sh', mieux: 1 },
et_biceps: { vue: [-50, 14], p: { ...STAND, J: [-10, 17, -22, 31] }, q: { a: -3, J: [-16, 11, -33, 20] }, speed: 0.5, hl: 'arm' },
et_quadris: { une: 1, p: { h: [95, 88], a: 2, R: [-13, 37], J2: [18, 5, 36, 6], F: [80, 96], F2: [92, 140], ft: 200 }, q: { F: [82, 88], R: [-13, 34] }, speed: 0.5, hl: 'thF', bench: [[134, 40, 134, 146, 6]] },
et_ischios: { une: 1, p: { h: [84, 91], a: 30, R: [-2, 36], F: [106, 140], F2: [80, 141], ft: -30 }, q: { h: [80, 93], a: 62, R: [-14, 33] }, speed: 0.5, hl: 'thB' },
et_fessiers: { p: { h: [104, 136], a: -88, R: [32, -20], F: [121, 107], F2: [143, 112], ft: -20 }, q: { F: [114, 104], F2: [134, 104], R: [28, -24] }, speed: 0.5, une: 1, hl: 'glu' },
et_mollets: { une: 1, p: { h: [92, 92], a: 12, J: [18, 4, 36, 2], F: [64, 137], F2: [112, 140], ft: 10 }, q: { h: [97, 94], a: 14, J: [15, 9, 30, 4] }, speed: 0.5, hl: 'calf', bench: MUR },
et_abdos: { p: { h: [84, 138], a: 74, H: [118, 143], F: [31, 141], ft: 180 }, q: { a: 48 }, speed: 0.5, hl: 'abs' },
et_adducteurs: { p: { h: [84, 136], a: 2, R: [18, 34], F: [108, 141], ft: 0 }, q: { a: 14, R: [12, 34] }, speed: 0.5, hl: 'add', mieux: 1 },
et_avantbras: { p: { ...STAND, J: [19, 1, 38, 0], J2: [12, 13, 34, 8] }, q: { J: [19, 0, 38, -2], J2: [12, 12, 35, 4] }, speed: 0.5, hl: 'fore' },
et_trapezes: { p: { ...STAND, R: [3, 38] }, q: { R: [3, 38] }, speed: 0.5, hl: 'trap', mieux: 1 },
et_lombaires: { p: { h: [104, 136], a: -90, R: [32, -18], F: [128, 116], ft: 0 }, q: { h: [103, 134], a: -92, F: [114, 113], R: [25, -22] }, speed: 0.5, hl: 'low' },
et_obliques: { p: { ...STAND, J: [0, -19, 2, -36], J2: [2, 20, 3, 38] }, q: { J: [1, -18, 3, -34] }, speed: 0.5, hl: 'obl', mieux: 1 }
});

const DEB = { t: 30, s: [15, 49], e: [21, 68], w: [23, 87], h: [7, 90], k: [9, 116], f: [10, 141] };
const SOL = { t: 24, s: [15, 43], e: [25, 62], w: [27, 80], h: [7, 82], k: [8, 108], f: [8, 134] };
export const VUES = {
tractions: ['dos', { t: 31, s: [15, 51], e: [22, 33], w: [26, 14], h: [8, 89], k: [10, 113], f: [9, 133] }, { t: 3, s: [15, 23], e: [33, 35], w: [26, 14], h: [8, 61], k: [10, 85], f: [9, 105] }, { banc: PF }],
tractions_elastique: ['dos', { t: 31, s: [15, 51], e: [22, 33], w: [26, 14], h: [8, 89], k: [10, 113], f: [9, 133] }, { t: 3, s: [15, 23], e: [33, 35], w: [26, 14], h: [8, 61], k: [10, 85], f: [9, 105] }, { banc: PF, elas: true }],
tractions_negatives: ['dos', { t: 3, s: [15, 23], e: [33, 35], w: [26, 14], h: [8, 61], k: [10, 85], f: [9, 105] }, { t: 31, s: [15, 51], e: [22, 33], w: [26, 14], h: [8, 89], k: [10, 113], f: [9, 133] }, { banc: PF }],
tractions_supination: ['face', { t: 31, s: [15, 51], e: [15, 32], w: [13, 14], h: [8, 89], k: [10, 113], f: [9, 133] }, { t: 3, s: [15, 23], e: [19, 36], w: [13, 14], h: [8, 61], k: [10, 85], f: [9, 105] }, { banc: PF }],
suspension: ['face', { t: 31, s: [15, 51], e: [22, 33], w: [26, 14], h: [8, 89], k: [10, 113], f: [9, 133] }, { f: [10, 134] }, { banc: PF }],
releve_genoux: ['face', { t: 31, s: [15, 51], e: [22, 33], w: [26, 14], h: [8, 89], k: [10, 113], f: [9, 133] }, { k: [11, 92], f: [10, 114] }, { banc: PF }],
rowing_inverse: ['dessus', { ...SOL, e: [17, 44], w: [18, 47] }, { e: [32, 54], w: [18, 47] }, { cache: true, banc: 'M82 8 L82 98 M118 8 L118 98' }],
dips: ['face', { t: 20, s: [15, 41], e: [21, 60], w: [24, 78], h: [8, 78], k: [10, 101], f: [9, 119] }, { t: 42, s: [15, 63], e: [35, 61], h: [8, 100], k: [10, 121], f: [9, 137] }, { banc: PAF }],
dips_triceps: ['face', { t: 20, s: [15, 41], e: [21, 60], w: [24, 78], h: [8, 78], k: [10, 101], f: [9, 119] }, { t: 42, s: [15, 63], e: [25, 61], h: [8, 100], k: [10, 121], f: [9, 137] }, { banc: PAF }],
maintien_dips: ['face', { t: 20, s: [15, 41], e: [21, 60], w: [24, 78], h: [8, 78], k: [10, 101], f: [9, 119] }, { f: [10, 120] }, { banc: PAF }],
genoux_barres: ['face', { t: 20, s: [15, 41], e: [21, 60], w: [24, 78], h: [8, 78], k: [10, 101], f: [9, 119] }, { k: [11, 81], f: [10, 103] }, { banc: PAF }],
tirage_haut: ['dos', { t: 60, s: [15, 80], e: [20, 62], w: [22, 43], h: [8, 118], k: [12, 140], f: [12, 141] }, { e: [33, 92], w: [24, 75] }, { banc: PF, ancre: [12, 14] }],
triceps_elastique: ['dos', { ...DEB, e: [20, 69], w: [14, 55] }, { w: [17, 88] }, { banc: PF, ancre: [4, 14] }],
face_pull: ['face', { ...DEB, e: [13, 50], w: [8, 50] }, { e: [34, 45], w: [20, 32] }, {}],
pecs_elastique: ['face', { ...DEB, e: [31, 62], w: [24, 57] }, { e: [16, 54], w: [9, 53] }, {}],
squat_elastique: ['face', { ...DEB, e: [24, 64], w: [17, 47], k: [13, 116], f: [15, 141] }, { t: 60, s: [15, 79], e: [24, 94], w: [17, 77], h: [9, 116], k: [27, 115] }, { elas: true }],
souleve_elastique: ['dos', { ...DEB, e: [20, 69], w: [18, 88] }, { t: 70, s: [15, 78], e: [18, 95], w: [18, 114], h: [9, 90], k: [10, 116] }, { elas: true }],
dev_barre: ['face', { ...DEB, e: [32, 66], w: [29, 44] }, { e: [27, 32], w: [22, 13] }, { load: 'bar' }],
souleve_terre: ['face', { t: 62, s: [15, 78], e: [20, 98], w: [21, 122], h: [9, 110], k: [15, 116], f: [11, 141] }, { ...DEB, e: [20, 69], w: [20, 88] }, { load: 'bar', cache: true }],
dev_couche_barre: ['face', { t: 95, s: [15, 107], e: [23, 90], w: [25, 70], h: [8, 114], k: [17, 116], f: [18, 141] }, { e: [36, 114], w: [27, 95] }, { load: 'bar', banc: BF }],
dev_incline_barre: ['face', { t: 60, s: [15, 78], e: [24, 61], w: [25, 42], h: [8, 114], k: [17, 116], f: [18, 141] }, { e: [35, 88], w: [27, 70] }, { load: 'bar', banc: 'M88 72 L88 116 L112 116 L112 72 Z M100 118 L100 143' }],
curl_incline: ['face', { t: 60, s: [15, 78], e: [22, 97], w: [23, 115], h: [8, 114], k: [17, 116], f: [18, 141] }, { w: [22, 82] }, { load: 'db', banc: 'M88 72 L88 116 L112 116 L112 72 Z M100 118 L100 143' }],
rowing_incline: ['face', { t: 62, s: [15, 74], e: [18, 93], w: [18, 112], h: [8, 100], k: [11, 120], f: [12, 141] }, { e: [31, 72], w: [21, 88] }, { load: 'db', banc: 'M90 86 L110 86 L110 112 L90 112 Z M100 114 L100 143' }],
pecs_p: ['face', { t: 60, s: [15, 78], e: [22, 62], w: [14, 42], h: [8, 114], k: [17, 116], f: [18, 141] }, { e: [35, 90], w: [32, 68] }, { load: 'db', banc: 'M88 72 L88 116 L112 116 L112 72 Z M100 118 L100 143' }],
pecs_c: ['dessus', { ...SOL, e: [24, 45], w: [26, 47], k: [7, 110], f: [6, 137] }, { e: [37, 62] }, { cache: true }],
epaules_p: ['face', { ...DEB, e: [32, 66], w: [29, 44] }, { e: [26, 32], w: [15, 12] }, { load: 'db' }],
epaules_c: ['dessus', { t: 47, s: [15, 58], e: [22, 46], w: [25, 32], h: [7, 86], k: [8, 102], f: [9, 118] }, { t: 36, s: [15, 50], e: [36, 48] }, {}],
biceps_p: ['face', { ...DEB, e: [21, 69], w: [23, 88] }, { w: [22, 53] }, { load: 'db' }],
biceps_c: ['face', { ...DEB, e: [21, 69], w: [23, 86] }, { w: [22, 53] }, { elas: true }],
avantbras_p: ['face', { ...DEB, w: [23, 88], k: [9, 116], f: [10, 141], Lk: [9, 107], Lf: [10, 130] }, { k: [9, 107], f: [10, 130], Lk: [9, 116], Lf: [10, 141] }, { load: 'db' }],
avantbras_c: ['dessus', { ...SOL, e: [18, 43], w: [20, 42], k: [7, 110], f: [6, 137] }, { t: 18, s: [15, 36], h: [7, 76], k: [7, 105], f: [6, 133], e: [18, 39] }, {}],
abdos_p: ['dessus', { ...SOL, e: [25, 60], w: [6, 58], k: [10, 100], f: [10, 120] }, { t: 38, s: [15, 52], e: [25, 66], w: [6, 63] }, { load: 'one' }],
abdos_c: ['dessus', { ...SOL, e: [18, 43], w: [11, 24], k: [7, 110], f: [6, 137] }, { h: [7, 81] }, { cache: true }],
quadris_p: ['face', { ...DEB, e: [19, 70], w: [6, 62], k: [13, 116], f: [15, 141] }, { t: 60, s: [15, 79], e: [19, 99], w: [6, 91], h: [9, 116], k: [27, 115] }, { load: 'one' }],
quadris_c: ['face', { ...DEB, e: [29, 68], w: [11, 85], Lk: [9, 114], Lf: [9, 134] }, { t: 52, s: [15, 71], e: [29, 90], w: [11, 107], h: [7, 112], k: [10, 114], Lk: [9, 135], Lf: [9, 131] }, {}],
trapezes_p: ['face', { ...DEB, e: [23, 68], w: [12, 84] }, { e: [35, 50], w: [12, 58] }, { load: 'bar' }],
trapezes_c: ['dessus', { ...SOL, t: 28, s: [15, 46], e: [18, 26], w: [18, 8], f: [8, 136] }, { t: 31, s: [15, 48], e: [21, 30], w: [25, 14], h: [7, 82], f: [13, 132] }, {}],
dorsaux_p: ['face', { t: 62, s: [15, 72], e: [17, 90], w: [17, 108], h: [8, 90], k: [10, 116], f: [11, 141] }, { e: [31, 66], w: [22, 84] }, { load: 'db' }],
dorsaux_c: ['dos', { t: 74, s: [15, 93], e: [17, 104], w: [12, 108], h: [9, 134], k: [14, 136], f: [16, 136] }, { e: [31, 110], w: [21, 114] }, {}],
triceps_p: ['dos', { ...DEB, e: [17, 29], w: [6, 10] }, { e: [17, 28], w: [5, 46] }, { load: 'one' }],
triceps_c: ['face', { t: 50, s: [15, 69], e: [20, 87], w: [21, 104], h: [8, 106], k: [10, 116], f: [11, 141] }, { t: 71, s: [15, 90], e: [30, 92], h: [8, 125], k: [10, 114] }, { banc: 'M60 107 L140 107 M66 110 L66 143 M134 110 L134 143' }],
fessiers_p: ['face', { t: 97, s: [16, 110], e: [25, 122], w: [21, 126], h: [9, 130], k: [15, 110], f: [16, 141] }, { t: 93, s: [16, 106], e: [25, 108], w: [21, 104], h: [9, 108], k: [15, 108] }, { load: 'bar', dy: -2, banc: 'M56 118 L144 118 M62 121 L62 143 M138 121 L138 143' }],
fessiers_c: ['dessus', { ...SOL, k: [11, 100], f: [11, 116] }, { h: [8, 79], k: [11, 104] }, { cache: true }],
ischios_p: ['dos', { ...DEB, e: [20, 69], w: [20, 88] }, { t: 70, s: [15, 78], e: [19, 95], w: [20, 114], h: [9, 90], k: [10, 116] }, { load: 'bar', derriere: true }],
ischios_c: ['dessus', { ...SOL, k: [8, 108], f: [8, 135] }, { h: [8, 79], k: [11, 103], f: [10, 112] }, { cache: true }],
mollets_p: ['dos', { ...DEB }, { t: 22, s: [15, 41], e: [21, 60], w: [23, 79], h: [7, 82], k: [9, 108], f: [10, 134] }, { load: 'db' }],
mollets_c: ['dos', { ...DEB, e: [22, 62], w: [18, 52] }, { t: 22, s: [15, 41], e: [22, 56], h: [7, 82], k: [9, 108], f: [10, 134] }, {}],
dev_couche: ['face', { t: 95, s: [15, 107], e: [22, 90], w: [14, 70], h: [8, 114], k: [17, 116], f: [18, 141] }, { e: [36, 114], w: [33, 93] }, { load: 'db', banc: BF }],
ecarte: ['face', { t: 95, s: [15, 107], e: [20, 88], w: [9, 70], h: [8, 114], k: [17, 116], f: [18, 141] }, { e: [33, 104], w: [51, 98] }, { load: 'db', banc: BF }],
pompes_inclinees: ['dessus', { ...SOL, e: [24, 45], w: [26, 47], k: [7, 110], f: [6, 137] }, { e: [37, 62] }, { cache: true }],
pompes_declinees: ['dessus', { ...SOL, e: [24, 45], w: [26, 47], k: [7, 110], f: [6, 137] }, { e: [37, 62] }, { cache: true }],
pompes_genoux: ['dessus', { ...SOL, e: [24, 45], w: [26, 47], k: [7, 108], f: [6, 126] }, { e: [37, 62] }, { cache: true }],
elevations_lat: ['face', { ...DEB }, { e: [34, 47], w: [52, 45] }, { load: 'db' }],
elevations_front: ['face', { ...DEB, e: [18, 68], w: [16, 87] }, { e: [16, 51], w: [14, 50] }, { load: 'db' }],
oiseau: ['face', { t: 62, s: [15, 72], e: [16, 90], w: [15, 108], h: [8, 90], k: [10, 116], f: [11, 141] }, { e: [33, 70], w: [51, 64] }, { load: 'db' }],
dev_elastique: ['face', { ...DEB, e: [32, 66], w: [29, 44] }, { e: [26, 32], w: [15, 12] }, { elas: true }],
curl_marteau: ['face', { ...DEB, e: [20, 69], w: [21, 88] }, { w: [18, 53] }, { load: 'marteau' }],
curl_barre: ['face', { ...DEB, e: [20, 69], w: [17, 88] }, { w: [17, 54] }, { load: 'bar' }],
curl_poignets: ['face', { t: 50, s: [15, 69], e: [18, 89], w: [16, 98], h: [8, 108], k: [16, 110], f: [16, 141] }, { w: [16, 90] }, { load: 'db', banc: 'M66 114 L134 114 M70 117 L70 143 M130 117 L130 143' }],
pompes_serrees: ['dessus', { ...SOL, e: [13, 46], w: [6, 50], k: [7, 110], f: [6, 137] }, { e: [20, 63] }, {}],
kickback: ['face', { t: 62, s: [15, 72], e: [19, 78], w: [19, 96], h: [8, 90], k: [10, 116], f: [11, 141] }, { w: [20, 80] }, { load: 'db' }],
barre_front: ['face', { t: 95, s: [15, 107], e: [17, 88], w: [15, 69], h: [8, 114], k: [17, 116], f: [18, 141] }, { w: [15, 88] }, { load: 'bar', banc: BF }],
rowing_barre: ['face', { t: 62, s: [15, 72], e: [19, 90], w: [19, 108], h: [8, 90], k: [10, 116], f: [11, 141] }, { e: [31, 68], w: [20, 86] }, { load: 'bar' }],
ecarte_elastique: ['face', { ...DEB, e: [13, 51], w: [10, 52] }, { e: [34, 50], w: [52, 50] }, { elasM: true }],
pullover: ['face', { t: 95, s: [15, 107], e: [13, 88], w: [4, 70], h: [8, 114], k: [17, 116], f: [18, 141] }, { e: [15, 90], w: [5, 86] }, { load: 'one', banc: BF }],
haussements: ['face', { ...DEB }, { s: [15, 43], e: [21, 62], w: [23, 81] }, { load: 'db' }],
crunch: ['dessus', { ...SOL, e: [31, 34], w: [12, 24], k: [10, 100], f: [10, 120] }, { t: 36, s: [15, 52], e: [31, 45], w: [12, 36] }, {}],
releve_jambes: ['dessus', { ...SOL, k: [6, 108], f: [6, 135] }, { k: [6, 89], f: [6, 94] }, {}],
grimpeur: ['dessus', { ...SOL, e: [18, 44], w: [20, 44], k: [7, 110], f: [6, 137], Lk: [10, 82], Lf: [9, 100] }, { k: [10, 82], f: [9, 100], Lk: [7, 110], Lf: [6, 137] }, { cache: true }],
rotation_russe: ['face', { t: 74, s: [15, 92], e: [18, 108], w: [5, 112], h: [9, 132], k: [13, 116], f: [12, 136], mx: -24 }, { mx: 24 }, { load: 'one' }],
squat: ['face', { ...DEB, e: [20, 66], w: [12, 74], k: [13, 116], f: [15, 141] }, { t: 60, s: [15, 79], e: [15, 82], w: [12, 80], h: [9, 116], k: [27, 115] }, {}],
squat_barre: ['face', { ...DEB, e: [29, 64], w: [25, 47], k: [13, 116], f: [15, 141] }, { t: 60, s: [15, 79], e: [29, 94], w: [25, 77], h: [9, 116], k: [27, 115] }, { load: 'bar', derriere: true }],
fentes_p: ['face', { ...DEB, Lk: [9, 114], Lf: [9, 134] }, { t: 52, s: [15, 71], e: [21, 90], w: [23, 109], h: [7, 112], k: [10, 114], Lk: [9, 135], Lf: [9, 131] }, { load: 'db' }],
fente_bulgare: ['face', { ...DEB, Lk: [10, 112], Lf: [10, 106] }, { t: 54, s: [15, 73], e: [21, 92], w: [23, 111], h: [7, 113], k: [10, 116], Lk: [11, 134], Lf: [11, 108] }, { load: 'db', banc: 'M60 110 L140 110 M66 113 L66 143 M134 113 L134 143' }],
chaise: ['face', { t: 56, s: [15, 75], e: [19, 94], w: [15, 108], h: [9, 114], k: [12, 114], f: [12, 141] }, { t: 57 }, {}],
montee_banc: ['face', { ...DEB, k: [10, 104], f: [10, 118], Lk: [9, 116], Lf: [9, 141] }, { t: 4, s: [15, 23], e: [21, 42], w: [23, 60], h: [7, 64], k: [9, 91], f: [10, 118], Lk: [9, 91], Lf: [10, 118] }, { banc: 'M60 124 L140 124 M66 127 L66 143 M134 127 L134 143' }],
squat_sumo: ['face', { ...DEB, e: [14, 68], w: [4, 86], k: [18, 115], f: [28, 141] }, { t: 54, s: [15, 73], e: [13, 92], w: [4, 109], h: [9, 113], k: [35, 116] }, { load: 'one' }],
pont_une_jambe: ['dessus', { ...SOL, k: [11, 100], f: [11, 116], Lk: [8, 108], Lf: [8, 135] }, { h: [8, 79], Lk: [8, 100], Lf: [8, 124] }, { cache: true }],
ext_hanche: ['dos', { t: 96, s: [15, 106], e: [16, 124], w: [16, 141], h: [9, 112], k: [9, 138], f: [9, 140] }, { k: [9, 104], f: [9, 88] }, {}],
pas_lateral: ['face', { t: 40, s: [15, 59], e: [20, 75], w: [8, 76], h: [8, 100], k: [13, 119], f: [12, 141] }, { k: [24, 119], f: [27, 141] }, { elasK: true }],
good_morning: ['face', { ...DEB, e: [29, 64], w: [25, 47] }, { t: 78, s: [15, 78], e: [29, 92], w: [25, 74], h: [9, 90], k: [10, 116] }, { load: 'bar', derriere: true, cache: true }],
souleve_halteres: ['dos', { ...DEB, e: [20, 69], w: [18, 88] }, { t: 70, s: [15, 78], e: [18, 95], w: [18, 114], h: [9, 90], k: [10, 116] }, { load: 'db', derriere: true }],
souleve_une_jambe: ['dos', { ...DEB, Lk: [9, 116], Lf: [9, 141] }, { t: 76, s: [15, 82], e: [20, 98], w: [21, 116], h: [8, 90], k: [9, 116], Lk: [8, 84], Lf: [8, 78] }, { load: 'db', derriere: true }],
mollets_une_jambe: ['dos', { ...DEB, e: [22, 62], w: [18, 52], Lk: [9, 114], Lf: [9, 122] }, { t: 22, s: [15, 41], e: [22, 56], h: [7, 82], k: [9, 108], f: [10, 134], Lk: [9, 106], Lf: [9, 114] }, {}],
mollets_assis: ['face', { t: 56, s: [15, 75], e: [22, 92], w: [15, 104], h: [8, 114], k: [14, 113], f: [14, 141] }, { k: [14, 106], f: [14, 134], w: [15, 98] }, { cache: true, banc: 'M66 120 L134 120 M70 123 L70 143 M130 123 L130 143' }]
};


const V = VUES, HANCHES = { ...DEB, e: [29, 66], w: [11, 84] };
Object.assign(VUES, {
oiseau_incline: ['face', V.rowing_incline[1], { e: [33, 72], w: [51, 66] }, V.rowing_incline[3]],
rowing_ouvert: ['face', V.oiseau[1], { e: [34, 71], w: [33, 90] }, { load: 'db' }],
croise_elastique: ['face', V.oiseau[1], V.oiseau[2], { elas: true }],
y_sol: ['dessus', { ...SOL, t: 28, s: [15, 46], e: [26, 30], w: [36, 14], f: [8, 136] }, { e: [28, 32], w: [40, 18] }, {}],
poignets_inverse: V.curl_poignets, curl_inverse: V.curl_barre,
flexion_lat: ['face', { ...DEB, tx: -3, Le: [33, 42], Lw: [13, 32] }, { tx: 15, s: [15, 53], t: 36, e: [20, 73], w: [21, 93], Le: [34, 44], Lw: [12, 37] }, { load: 'seul' }],
crunch_velo: ['dessus', { ...SOL, t: 36, s: [15, 52], e: [31, 45], w: [12, 36], tx: -5, k: [9, 86], f: [9, 100], Lk: [8, 108], Lf: [8, 134] }, { tx: 5, k: [8, 108], f: [8, 134], Lk: [9, 86], Lf: [9, 100] }, {}],
talons: ['dessus', { ...SOL, t: 28, s: [15, 46], e: [20, 64], w: [20, 83], k: [12, 100], f: [15, 114], tx: -8 }, { tx: 8 }, {}],
rotation_elastique: ['face', { ...DEB, e: [16, 58], w: [3, 62], mx: -26, tx: -4 }, { mx: 28, tx: 4 }, { banc: 'M34 14 L34 146', tire: [36, 58] }],
cosaque: ['face', { ...DEB, e: [16, 64], w: [4, 62], tx: 0, hx: 0, h: [8, 92], k: [22, 115], f: [34, 141], Lk: [22, 115], Lf: [34, 141] }, { t: 54, s: [15, 73], e: [17, 88], w: [4, 86], tx: 17, hx: 20, h: [8, 114], k: [48, 116], Lk: [11, 128] }, {}],
fente_laterale: ['face', { ...DEB, e: [18, 64], w: [4, 62], tx: 0, hx: 0, k: [12, 116], f: [15, 141], Lk: [14, 116], Lf: [24, 141] }, { t: 50, s: [15, 69], e: [18, 84], w: [4, 82], tx: 20, hx: 22, h: [8, 110], k: [50, 115], f: [42, 141], Lk: [5, 126] }, { load: 'one' }],
add_elastique: ['face', { ...HANCHES, k: [18, 114], f: [27, 137], Lk: [9, 116], Lf: [10, 141] }, { k: [5, 115], f: [-3, 137] }, { banc: 'M164 60 L164 146', tireP: [162, 137] }],
serrer_genoux: ['dessus', { ...SOL, k: [9, 100], f: [10, 116] }, { h: [8, 79], k: [6, 104] }, {}],
haussements_barre: ['face', { ...DEB, e: [20, 68], w: [19, 87] }, { s: [15, 43], e: [20, 62], w: [19, 81] }, { load: 'bar' }],
haussements_elastique: ['face', V.haussements[1], V.haussements[2], { elas: true }],
abaissements: ['face', { t: 27, s: [15, 44], e: [21, 61], w: [24, 78], h: [8, 84], k: [10, 107], f: [9, 125] }, { t: 20, s: [15, 42], h: [8, 78], k: [10, 101], f: [9, 119] }, { banc: PAF }],
pompes_scap: ['dessus', V.avantbras_c[1], { s: [11, 43] }, {}],
ange_sol: ['dessus', { ...SOL, t: 28, s: [15, 46], e: [25, 30], w: [28, 11], f: [8, 136] }, { e: [30, 60], w: [24, 78] }, {}],
tractions_omoplates: ['dos', V.tractions[1], { t: 24, s: [14, 46], e: [22, 30], h: [8, 84], k: [10, 108], f: [9, 128] }, { banc: PF }],
rowing_large: ['face', { ...V.rowing_barre[1], e: [26, 88], w: [31, 105] }, { e: [36, 71], w: [31, 88] }, { load: 'bar' }],
tirage_poitrine: ['dos', { ...DEB, e: [13, 52], w: [8, 52] }, { e: [31, 64], w: [20, 60] }, {}],
good_halteres: ['dos', { ...DEB, e: [21, 67], w: [5, 60] }, { t: 74, s: [15, 78], e: [20, 95], w: [5, 94], h: [9, 90], k: [10, 116] }, { load: 'one', derriere: true }],
good_elastique: ['dos', V.good_morning[1], V.good_morning[2], { elas: true }],
nageur: ['dessus', { ...SOL, t: 28, s: [15, 46], e: [18, 26], w: [19, 8], Le: [20, 30], Lw: [24, 15], f: [8, 136], Lk: [8, 106], Lf: [8, 129] }, { e: [20, 30], w: [24, 15], Le: [18, 26], Lw: [19, 8], f: [8, 129], Lf: [8, 136] }, {}],
planche_inversee: ['dessus', { ...SOL, e: [21, 56], w: [23, 66], k: [7, 109], f: [7, 135] }, { h: [8, 79] }, { cache: true }],
fente_croisee: ['face', { ...DEB, Lk: [9, 116], Lf: [10, 141] }, { t: 52, s: [15, 71], e: [21, 90], w: [23, 109], h: [7, 112], k: [15, 117], Lk: [-4, 132], Lf: [-26, 136] }, { load: 'db' }],
borne: ['dos', { ...V.ext_hanche[1], Lk: [9, 138], Lf: [9, 140] }, { k: [31, 114], f: [35, 130] }, {}],
abduction_debout: ['face', { ...HANCHES, tx: 0, Lk: [9, 116], Lf: [10, 141] }, { tx: -4, k: [22, 113], f: [35, 133] }, { elasF: true }],
pas_lateral: V.pas_lateral,
mollets_barre: ['dos', { ...DEB, e: [29, 64], w: [25, 47] }, { ...V.mollets_c[2], e: [29, 56], w: [25, 39] }, { load: 'bar' }],
marche: ['face', { ...DEB, w: [21, 85], Le: [21, 67], Lw: [17, 58], Lk: [10, 100], Lf: [10, 117] }, { k: [10, 100], f: [10, 117], Lk: [9, 116], Lf: [10, 141], e: [21, 67], w: [17, 58], Le: [21, 68], Lw: [21, 85] }, {}],
jack: ['face', { ...DEB }, { e: [30, 34], w: [22, 16], k: [18, 115], f: [27, 141] }, {}],
cercles_bras: ['face', { ...DEB, e: [33, 45], w: [51, 39] }, { e: [34, 54], w: [52, 61] }, {}],
rotation_buste: ['face', { ...DEB, e: [30, 60], w: [11, 60], mx: -15, tx: -4 }, { mx: 15, tx: 4 }, {}],
balancier: ['face', { ...DEB, Le: [30, 62], Lw: [45, 64], k: [9, 112], f: [10, 131], Lk: [9, 116], Lf: [10, 141] }, { f: [10, 124] }, {}],
talons_fesses: ['dos', { ...DEB, e: [22, 66], w: [16, 76], Lk: [9, 114], Lf: [10, 98] }, { f: [10, 98], Lf: [10, 141] }, {}],
charniere: ['face', { ...DEB, e: [22, 66], w: [5, 58] }, { t: 74, s: [15, 78], e: [21, 94], w: [5, 92], h: [9, 90], k: [10, 116] }, {}],
roul_epaules: ['face', V.haussements[1], V.haussements[2], {}],
et_pecs: ['face', { ...DEB, e: [33, 52], w: [51, 50] }, { e: [34, 49], w: [52, 45] }, { banc: 'M44 20 L44 146 M156 20 L156 146' }],
et_dorsaux: ['dessus', { t: 32, s: [15, 50], e: [17, 32], w: [16, 14], h: [10, 96], k: [16, 84], f: [10, 114] }, { t: 28, s: [15, 46], e: [17, 27], w: [16, 8] }, {}],
et_triceps: ['dos', { ...DEB, e: [16, 30], w: [5, 46], Le: [17, 24], Lw: [-13, 24] }, { e: [11, 29], w: [3, 47], Lw: [-9, 24] }, {}],
et_epaules: ['face', { ...DEB, e: [0, 58], w: [-18, 58], Le: [27, 64], Lw: [2, 62] }, { e: [-4, 56], w: [-22, 55], Lw: [6, 60] }, {}],
et_biceps: ['dos', { ...DEB, e: [19, 67], w: [4, 82] }, { e: [20, 63], w: [4, 72] }, {}],
et_quadris: ['dos', { ...DEB, e: [20, 68], w: [13, 88], k: [9, 114], f: [11, 96], Lk: [9, 116], Lf: [10, 141], Le: [25, 60], Lw: [28, 54] }, { f: [11, 91], w: [13, 84] }, {}],
et_ischios: ['face', { ...DEB, t: 48, s: [15, 64], e: [19, 82], w: [12, 98] }, { t: 70, s: [15, 78], e: [19, 95], w: [11, 110], h: [9, 91] }, { cache: true }],
et_fessiers: ['dessus', { ...SOL, e: [18, 60], w: [9, 72], k: [34, 88], f: [-7, 92], Lk: [9, 78], Lf: [9, 100] }, { k: [35, 80] }, {}],
et_mollets: ['dos', { ...DEB, e: [22, 58], w: [17, 48], Lk: [9, 112], Lf: [10, 133] }, { t: 33, s: [15, 51], e: [24, 61] }, {}],
et_abdos: ['dessus', { ...SOL, t: 30, s: [15, 48], e: [20, 56], w: [18, 44], f: [8, 136] }, { t: 36, s: [15, 52] }, { cache: true }],
et_adducteurs: ['face', { t: 72, s: [15, 91], e: [20, 111], w: [6, 130], h: [9, 131], k: [36, 122], f: [5, 139] }, { t: 76, s: [15, 94], k: [39, 135] }, {}],
et_avantbras: ['face', { ...DEB, e: [12, 54], w: [3, 55] }, { e: [13, 53], w: [3, 52] }, {}],
et_trapezes: ['face', { ...DEB, tt: 2, e: [30, 38], w: [16, 24], Le: [21, 68], Lw: [23, 87] }, { tt: 11, t: 33, e: [33, 40], w: [21, 28] }, {}],
et_lombaires: ['dessus', { ...SOL, e: [24, 58], w: [13, 74], k: [10, 72], f: [9, 96] }, { e: [25, 56], w: [13, 68], k: [10, 62], f: [9, 86] }, { cache: true }],
et_obliques: ['face', { ...DEB, tx: 3, Le: [14, 29], Lw: [3, 12] }, { tx: 17, s: [15, 53], t: 36, e: [20, 73], w: [21, 92], Le: [10, 33], Lw: [-6, 19] }, {}]
});


// --- moteur 3D. Repère : X vers la droite du bonhomme, Y vers le bas (sol à 146), Z devant lui (centre à 100)
const RAD = Math.PI / 180, n1 = (v) => Math.round(v * 10) / 10;
const CORPS = '#1C363C', BRAS = '#35545B', LOIN = '#4A6C75', OR = '#E0A100', FONTE = '#12262B', FER = '#5C7A80', BOIS = '#8CA8AE', DESSUS = '#A3BBC0', ELAS = '#C8553D', FOND = '#DCE8E6', SOLC = '#B4CACC', OMBRE = '#9DB7BA';
const add = (a, b, f = 1) => a.map((v, i) => v + b[i] * f), moins = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const mix = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f), norme = (a) => Math.hypot(...a), unit = (a) => { const n = norme(a) || 1; return a.map((v) => v / n); };
const vers = (o, l, d) => [o[0] + l * Math.cos(d * RAD), o[1] + l * Math.sin(d * RAD)];
const interpole = (p, q, k) => Object.fromEntries(Object.keys(p).map((c) => {
  const b = q[c] ?? p[c];
  return [c, Array.isArray(p[c]) ? p[c].map((v, i) => v + ((b[i] ?? v) - v) * k) : p[c] + (b - p[c]) * k];
}));
// coude ou genou dans le plan du profil
function membre(o, e, l1, l2, s) {
  const dx = e[0] - o[0], dy = e[1] - o[1], d = Math.max(4, Math.min(l1 + l2 - 0.2, Math.hypot(dx, dy))), th = Math.atan2(dy, dx);
  const an = th + s * Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  return [o, [o[0] + l1 * Math.cos(an), o[1] + l1 * Math.sin(an)], [o[0] + d * Math.cos(th), o[1] + d * Math.sin(th)]];
}
// coude ou genou en 3D : longueurs fixes, plié du côté de l'indication
function plier(o, but, ind, l1, l2) {
  const v = moins(but, o), d = Math.max(Math.abs(l1 - l2) + 3, Math.min(l1 + l2 - 0.15, norme(v))), u = unit(v), a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const c = add(o, u, a), h = moins(ind, c); let n = add(h, u, -dot(h, u)); if (norme(n) < 0.5) { const z = Math.abs(u[2]) > 0.8 ? [0, 1, 0] : [0, 0.3, 1]; n = add(z, u, -dot(z, u)); }
  return [o, add(c, unit(n), Math.sqrt(Math.max(0, l1 * l1 - a * a))), add(o, u, d)];
}

// squelette à l'instant k (0 = départ, 1 = arrivée)
export function squelette(id, k, x = 0) {
  const m = MOVES[id], V = VUES[id], P = interpole(m.p, m.q, k), a = P.a * RAD, h = P.h, G = V ? interpole(V[1], V[2], k) : {};
  const F = { s: [15], h: [8], e: [19], w: [19], k: [9], f: [10], tx: 0, hx: 0, mx: 0, tt: 0, ...G }, libre = m.mieux && V && V[0] !== 'dessus';
  if (m.flanc) { // vu de profil, le bonhomme est face à nous : une hanche et une épaule au-dessus de l'autre
    const u = [0, -Math.cos(a), Math.sin(a)], n = [1, 0, 0], l = [0, -Math.sin(a), -Math.cos(a)], B = [0, h[1] - 6, h[0]], E = add(B, u, 38), coude = m.flanc === 'coude', tete = add(E, u, 20), ha = add(E, l, 13), ba = add(E, l, -12);
    const jb = (z, f, av) => { const g = plier(z, [av, f[1], f[0]], [40, (z[1] + f[1]) / 2 - 8, (z[2] + f[0]) / 2], 27, 27); return { pts: g, pied: add(g[2], [9, 0, -4]) }; };
    const A = [plier(ha, add(add(B, l, 9), n, 5), add(mix(ha, B, 0.5), l, 25), 20, 19), coude ? [ba, [2, 142, ba[2] + 1], [20, 143, ba[2] + 4]] : plier(ba, add(tete, l, -9), [6, 142, ba[2] + 26], 20, 19)];
    const M = [jb(add(B, l, 6.5), P.F, m.devant || 0), jb(add(B, l, -6.5), P.F2, 0)];
    return { m, V, F: {}, B, E, u, l, n, lt: l, nt: n, A, M, tete, mains: A[0][2] };
  }
  const sh = [h[0] + Math.sin(a) * 38, h[1] - Math.cos(a) * 38];
  const fk = (A) => { const e = vers(sh, 20, A[0]); return [sh, e, vers(e, 19, A[1])]; }, js = (J) => [sh, [sh[0] + J[0], sh[1] + J[1]], [sh[0] + J[2], sh[1] + J[3]]];
  let b1;
  if (m.spin) { const g = x * 57.3 * 0.6; b1 = fk([g, g + 12]); } else if (P.J) b1 = js(P.J); else if (P.A) b1 = fk(P.A);
  else b1 = membre(sh, P.R ? [sh[0] + P.R[0], sh[1] + P.R[1]] : P.B ? [h[0] + P.B[0], h[1] + P.B[1]] : P.H, 20, 19, m.bend || 1);
  const b2 = m.spin ? fk([x * 34.4 + 180, x * 34.4 + 192]) : P.J2 ? js(P.J2) : b1, j1 = membre(h, P.F, 27, 27, -1), j2 = P.F2 ? membre(h, P.F2, 27, 27, m.s2 || -1) : j1;
  // buste : u vers la tête, n vers l'avant, l vers la droite ; penché sur le côté (tx, hx) et tourné (mx)
  let u = unit([(F.tx - F.hx) / 38, -Math.cos(a), Math.sin(a)]), l = unit(add([1, 0, 0], u, -u[0])), n = [u[1] * l[2] - u[2] * l[1], u[2] * l[0] - u[0] * l[2], u[0] * l[1] - u[1] * l[0]];
  const el = P.el || 0, tour = Math.atan2(F.mx, 34) * 0.75, lt = add(l.map((v) => v * Math.cos(tour)), n, Math.sin(tour)), nt = add(n.map((v) => v * Math.cos(tour)), l, -Math.sin(tour));
  const B = [F.hx, h[1], h[0]], jambe = (j, s, kn, f, far) => ({ s, hip: add(B, l, s * 7.5), kn: [s * kn[0], libre && kn.length > 1 ? kn[1] : j[1][1], j[1][0]], f: [s * f[0], libre && f.length > 1 ? f[1] : j[2][1], j[2][0]], far });
  const J = [jambe(j1, 1, F.k, F.f, 0), jambe(j2, -1, F.Lk || F.k, F.Lf || F.f, 1)];
  // pieds écartés au sol : on descend le bassin plutôt que de décoller les pieds
  let bas = 0;
  for (const j of J) if (j.f[1] > 128 && j.hip[1] < j.f[1] - 25) { const d = moins(j.f, j.hip), v = Math.sqrt(Math.max(0, 53.7 ** 2 - d[0] ** 2 - d[2] ** 2)); bas = Math.max(bas, d[1] - v); }
  const dy = [0, bas, 0]; B[1] += bas; for (const j of J) j.hip = add(j.hip, dy);
  const E = add(B, u, 38), Ep = add(add(B, u, 38 + el), n, P.av || 0), bras = (b, s, e, w) => {
    const epaule = add(Ep, lt, s * F.s[0] * 0.9), decal = P.H ? 0 : bas;
    const cy = libre && e.length > 1 ? e[1] : e.length > 1 && V[0] !== 'dessus' ? (e[1] + b[1][1]) / 2 : b[1][1], wy = libre && w.length > 1 ? w[1] : b[2][1];
    const but = [s * w[0] + F.mx + F.tx, wy + decal - (m.p.R && el ? el : 0), b[2][0]], ind = [s * e[0] + F.mx * 0.5 + F.tx, cy + decal, b[1][0]];
    return plier(epaule, but, ind, 20, 19);
  };
  const A = [bras(b1, 1, F.e, F.w), bras(b2, -1, F.Le || F.e, F.Lw || F.w)];
  const M = J.map((j) => { const g = plier(j.hip, j.f, j.kn, 27, 27), p = vers([0, 0], 11, P.ft); return { pts: g, pied: add(g[2], [j.s * (Math.abs(p[0]) > 6 ? 2.5 : 0), p[1], p[0]]) }; });
  const tete = add(add(E, u, 20), add(n, l, F.tt), 1);
  return { m, V, F, B, E, u, l, n, lt, nt, A, M, tete, mains: mix(A[0][2], A[1][2], 0.5) };
}

const ANGLES = { profil: [0, 4], face: [90, 6], dos: [-90, 6], dessus: [0, 78] };
const DERRIERE = new Set(['lat', 'trap', 'mid', 'low', 'glu', 'gmed', 'thB', 'calf', 'post']);
const TRAVERS = new Set(['triceps_c', 'fessiers_p', 'fente_bulgare', 'pompes_inclinees', 'pompes_declinees', 'montee_banc', 'curl_poignets', 'poignets_inverse', 'mollets_assis']);
// angle de trois quarts : devant, ou derrière quand le muscle est dans le dos et que le corps est redressé
function angle(id) {
  const m = MOVES[id]; if (m.vue) return m.vue;
  if (m.flanc) return [14, 20];
  const pench = (Math.abs(m.p.a) + Math.abs(m.q.a ?? m.p.a)) / 2;
  if (pench > 60 && m.p.h[1] > 100) return [24, 22];
  return DERRIERE.has(m.hl) && pench < 45 ? [-38, 14] : [40, 14];
}
export const tournable = (id) => id !== 'crawl';
export const NOMVUE = { trois: 'De trois quarts', profil: 'De profil', face: 'De face', dos: 'De dos', dessus: 'Du dessus' };
const V2 = { face: 'tractions_elastique epaules_p dev_elastique dev_barre elevations_lat oiseau rowing_ouvert croise_elastique oiseau_incline pas_lateral squat_sumo suspension haussements haussements_barre haussements_elastique roul_epaules abaissements rotation_russe cercles_bras et_pecs', dos: 'ecarte_elastique tractions tractions_negatives tractions_omoplates tirage_haut rowing_large', dessus: 'ecarte y_sol ange_sol trapezes_c nageur crunch_velo pompes_serrees gainage_lateral add_couche abduction_couche' };
for (const v in V2) for (const id of V2[v].split(' ')) MOVES[id].v2 = v;
for (const id of 'avantbras_p fentes_p fente_bulgare haussements mollets_p dorsaux_p kickback fente_croisee flexion_lat elevations_lat ecarte oiseau oiseau_incline souleve_halteres souleve_une_jambe'.split(' ')) MOVES[id].neutre = 1;
export const secondeVue = (id) => MOVES[id].v2 || (MOVES[id].mieux && VUES[id] ? VUES[id][0] : 'profil');

function rendu(id, vue, k, x, plus) {
  const q = squelette(id, k, x), { m, V, B, E, u, l, n, lt, nt, A, M, tete, mains } = q, o = V?.[3] || {}, eau = m.water;
  const [yaw, pitch] = eau ? [0, 0] : vue === 'trois' ? angle(id) : ANGLES[vue], c = Math.cos((yaw + plus) * RAD), s = Math.sin((yaw + plus) * RAD), cp = Math.cos(pitch * RAD), sp = Math.sin(pitch * RAD);
  const oeil = [c * cp, -sp, s * cp], y0 = vue === 'dessus' ? 118 : 146, pre = vue === 'dessus' ? 60 : 0;
  const pj = (p) => { const z = p[2] - 100, d = p[0] * c + z * s; return [100 + z * c - p[0] * s, y0 + (p[1] - y0) * cp + d * sp - pre, d * cp - (p[1] - y0) * sp]; };
  const L2 = (pts) => 'M' + pts.map((p) => { const a = pj(p); return n1(a[0]) + ' ' + n1(a[1]); }).join(' L'), prof = (...p) => p.reduce((t, a) => t + pj(a)[2], 0) / p.length;
  const T = (pts, coul, w, a = '') => `<path d="${L2(pts)}" stroke="${coul}" stroke-width="${w}"${a}/>`;
  const plein = (pts, coul, w = 2) => `<path d="${env(pts.map(pj))}" fill="${coul}" stroke="${coul}" stroke-width="${w}"/>`;
  const couches = []; const poser = (d, svg) => couches.push([d, svg]);
  const visible = (v, seuil = 0.05) => dot(v, oeil) > seuil;
  let fond = '';

  // ombre au sol
  const plat = (p) => [p[0], 146, p[2]], ombre = m.noFloor ? '' : [...M.map((j) => [j.pts[0], j.pts[1], j.pts[2]]), [B, E, tete], ...A].map((p) => T(p.map(plat), OMBRE, 12)).join('');

  // matériel fixe
  const boite = (z1, y1, z2, y2, w, x1, x2) => {
    const nx = unit([0, -(z2 - z1), y2 - y1]), haut = nx[1] > 0 ? nx.map((v) => -v) : nx, co = (t) => [[x1, y1, z1], [x2, y1, z1], [x2, y2, z2], [x1, y2, z2]].map((p) => add(p, haut, t));
    return plein([...co(w / 2), ...co(-w / 2)], BOIS) + (visible(haut, 0.02) ? plein(co(w / 2), DESSUS, 1) : '');
  };
  const pied = (X, z, y1, y2 = 146, w = 4) => T([[X, y1, z], [X, y2, z]], BOIS, w), barreX = (X, y, z) => T([[-X, y, z], [X, y, z]], FER, 5);
  const bn = m.bench || [], portique = (z) => { fond += pied(-50, z, 14, 146, 5) + pied(50, z, 14, 146, 5) + barreX(50, 14, z); };
  if (bn === PORT) portique(100);
  else if (m.portique) portique(m.portique);
  else if (bn === PARA || m.rails) { const [X, y] = m.rails || [24, 82]; for (const e of [-1, 1]) poser(prof([e * X, 100, 100]) - 6, pied(e * X, 68, y) + pied(e * X, 140, y) + T([[e * X, y, 60], [e * X, y, 148]], FER, 5)); }
  else for (const [z1, y1, z2, y2, w] of bn) {
    const X = m.large || (TRAVERS.has(id) ? 36 : 10), debout = z1 === z2;
    if (debout && y1 < 12) fond += pied(m.cote || 0, z1, y1, 146, 5);
    else if (debout && w === 6) fond += plein([[-30, y1, z1], [30, y1, z1], [30, 146, z1], [-30, 146, z1]], '#C6D7D7');
    else if (debout && w === 5) fond += pied(-32, z1, y1, 146, 4.5) + pied(32, z1, y1, 146, 4.5);
    else if (debout) fond = pied(-X + 3, z1, y1) + pied(X - 3, z1, y1) + fond;
    else fond += boite(z1, y1, z2, y2, w, -X, X);
  }
  if (m.cadre) fond += pied(-m.cadre[0], m.cadre[1], 14, 146, 6) + pied(m.cadre[0], m.cadre[1], 14, 146, 6);
  if (m.poteau) fond += pied(m.poteau[0], m.poteau[1], m.poteau[2] || 14, 146, 5);

  // muscle travaillé : une bande posée sur la peau, visible seulement du bon côté
  const sur = (b, w, dx, dn, lat = l, av = n) => add(add(add(B, u, b), lat, dx), av, dn), or = (pts, w, dir, seuil) => (!dir || visible(dir, seuil) ? T(pts, OR, w) : '');
  const deux = (f) => f(1) + f(-1), hl = m.hl; let peau = '';
  const neg = (v) => v.map((z) => -z);
  if (hl === 'pec') peau = deux((e) => or([sur(29, 0, e * 4.5, 7, lt, nt), sur(30, 0, e * 10, 6, lt, nt)], 8, nt));
  if (hl === 'abs') peau = or([sur(9, 0, 0, 7), sur(23, 0, 0, 7)], 8.5, n);
  if (hl === 'obl') peau = deux((e) => or([sur(8, 0, e * 8, 4), sur(22, 0, e * 10.5, 4)], 5.5, unit(add(n, l, e * 1.2))));
  if (hl === 'trap') peau = deux((e) => or([sur(34, 0, e * 3, -6), sur(40, 0, e * 9, -3)], 6.5, unit(add(neg(n), u, 0.9))));
  if (hl === 'mid') peau = deux((e) => or([sur(24, 0, e * 4, -7), sur(35, 0, e * 5, -7)], 7, neg(n), -0.05));
  if (hl === 'lat') peau = deux((e) => or([sur(15, 0, e * 6, -6), sur(29, 0, e * 10, -5)], 7, unit(add(neg(n), l, e * 0.8)), -0.05));
  if (hl === 'low') peau = deux((e) => or([sur(3, 0, e * 3.5, -7), sur(15, 0, e * 3.5, -7)], 6, neg(n), -0.05));
  if (hl === 'glu') peau = deux((e) => or([sur(-3, 0, e * 7, -5), sur(2, 0, e * 7.5, -5)], 9, unit(add(neg(n), l, e * 0.9))));
  if (hl === 'gmed') peau = deux((e) => or([sur(1, 0, e * 9, -4), sur(6, 0, e * 9.5, -3)], 7, unit(add(neg(n), l, e * 1.5))));

  // buste, cou, tête
  const vol = (b, w, d, lat, av) => [[-w, -d], [w, -d], [w, d], [-w, d]].map(([p, r]) => add(add(add(B, u, b), lat, p), av, r));
  const col = pj(add(E, u, 8)), t2 = pj(tete), nez = pj(add(tete, add(nt, u, -0.12), 10.2));
  poser(prof(add(B, u, 19)), plein([...vol(36, 11.5, 2.5, lt, nt), ...vol(16, 7.5, 2, l, n), ...vol(0, 7, 2.5, l, n)], CORPS, 11) + peau);
  poser(prof(tete), `<path d="M${n1(col[0])} ${n1(col[1])} L${n1(t2[0])} ${n1(t2[1])}" stroke="${CORPS}" stroke-width="8"/><circle cx="${n1(nez[0])}" cy="${n1(nez[1])}" r="2.6" fill="${CORPS}"/><circle cx="${n1(t2[0])}" cy="${n1(t2[1])}" r="10" fill="${CORPS}" stroke="${FOND}" stroke-width="1.2"/>` + (nez[2] > t2[2] + 1 ? `<circle cx="${n1(nez[0])}" cy="${n1(nez[1])}" r="2.4" fill="${CORPS}"/>` : ''));

  // jambes et bras ; le membre le plus éloigné est plus clair, un filet clair les détache du corps
  const cuisse = (j) => { const [h, g, f] = j.pts, t = unit(moins(g, h)), r = moins(g, mix(h, f, 0.5)); let a = norme(r) > 4 ? r : n; a = unit(add(a, t, -dot(a, t))); return a; };
  const dM = M.map((j) => prof(j.pts[1], j.pts[2])), dA = A.map((b) => prof(b[1], b[2]));
  M.forEach((j, i) => {
    const [h, g, f] = j.pts, loin = dM[i] < dM[1 - i] - 6, coul = loin ? '#2B4950' : CORPS, a = cuisse(j), e = i ? -1 : 1;
    let g1 = '';
    if (m.une && i) g1 = ''; else if (hl === 'thF' || hl === 'thB') { const v = hl === 'thF' ? a : neg(a); g1 = or([add(mix(h, g, 0.28), v, 2.6), add(mix(h, g, 0.82), v, 2.6)], 6.5, v, -0.35); }
    if (hl === 'add') g1 = or([add(mix(h, g, 0.2), l, -e * 3), add(mix(h, g, 0.8), l, -e * 2.5)], 5.5);
    if (hl === 'calf' && !(m.une && i)) { const t = unit(moins(f, g)), v = unit(add(neg(a), t, dot(a, t))); g1 = or([add(mix(g, f, 0.18), v, 2), add(mix(g, f, 0.55), v, 2)], 6, v, -0.45); }
    poser(Math.max(dM[i], prof(g)) - 1, T([mix(h, g, 0.35), g, mix(g, f, 0.92)], FOND, 13.5) + T([h, mix(h, g, 0.6)], coul, 14) + T([h, g, f], coul, 11.5) + T([f, j.pied], coul, 7.5) + g1);
  });
  A.forEach((b, i) => {
    const loin = dA[i] < dA[1 - i] - 6, [ep, co, ma] = b, coul = loin ? LOIN : BRAS;
    const g1 = hl === 'sh' ? or([ep, mix(ep, co, 0.3)], 10) : hl === 'post' ? or([add(ep, nt, -2.5), add(mix(ep, co, 0.25), nt, -1.5)], 8.5, neg(nt), -0.3) : hl === 'arm' ? or([mix(ep, co, 0.3), mix(ep, co, 0.8)], 7) : hl === 'fore' ? or([mix(co, ma, 0.12), mix(co, ma, 0.7)], 6.5) : '';
    poser(prof(co, ma) + 1, T([ep, co, ma], FOND, 11) + T([ep, co, ma], coul, 9) + T([ma, ma], coul, 10) + g1);
  });

  // charge et élastiques
  const charge = o.load || (m.load === 'plate' ? 'bar' : m.load === 'disc' ? 'one' : m.load), disque = (p, axe, r) => { const v = unit(Math.abs(axe[1]) > 0.9 ? [axe[1], -axe[0], 0] : [axe[2], 0, -axe[0]]), w = [axe[1] * v[2] - axe[2] * v[1], axe[2] * v[0] - axe[0] * v[2], axe[0] * v[1] - axe[1] * v[0]]; return Array.from({ length: 16 }, (_, i) => add(add(p, v, r * Math.cos(i / 8 * Math.PI)), w, r * Math.sin(i / 8 * Math.PI))); };
  const poidsRond = (p, axe, a, b, r) => plein([...disque(add(p, axe, a), axe, r), ...disque(add(p, axe, b), axe, r)], FONTE, 1);
  const altere = (p, axe, g = 1) => { const e = dot(axe, oeil) > 0 ? 1 : -1; return poidsRond(p, axe, -e * 9.5 * g, -e * 5 * g, 4.6 * g) + T([add(p, axe, 7 * g), add(p, axe, -7 * g)], FER, 3.5) + poidsRond(p, axe, e * 5 * g, e * 9.5 * g, 4.6 * g); };
  if (charge === 'bar') {
    const [y, z] = [mains[1], mains[2]], r = m.petite ? 9 : 14; poser(prof(mains) + (m.epaules ? -9 : 0.5), T([[-46, y, z], [46, y, z]], FER, 3.5));
    for (const X of [-40, 40]) poser(prof([X, y, z]) + (X > 0) * 2, poidsRond([X, y, z], [1, 0, 0], -2, 2, r) + `<path d="${L2(disque([X + (oeil[0] >= 0 ? 2.5 : -2.5), y, z], [1, 0, 0], r * 0.55))} Z" stroke="${BOIS}" stroke-width="1.5"/>`);
  } else if (charge === 'one') poser(prof(mains) + 7, altere(mains, m.axe || [0, 1, 0], 1.25));
  else if (charge) A.forEach((b, i) => {
    if (charge === 'seul' && i) return;
    const av = unit(moins(b[2], b[1])), axe = charge === 'marteau' ? unit([0, -av[2], av[1]]) : m.neutre ? unit(add([0, 0, 1], av, -av[2])) : [1, 0, 0];
    poser(prof(b[1], b[2]) + 4, altere(b[2], axe));
  });
  const fil = (a, b, d = 3) => poser(Math.max(prof(a), prof(b)) + d, T([a, b], ELAS, 2.8));
  if (m.band === 'barre') { const c = mix(A[0][2], A[1][2], 0.5), p = add(mix(M[0].pts[2], M[0].pied, 0.5), [0, 1, 0], 4); for (const e of [5, -5]) poser(prof(add(mix(B, E, 0.5), n, 16)), T([[c[0] + e, c[1], c[2] + 3], [p[0] + e * 0.6, p[1], p[2]]], ELAS, 2.8)); }
  else if (m.band === 'foot') M.forEach((j, i) => { const p = mix(j.pts[2], j.pied, 0.5); fil([p[0], 145, p[2]], A[i][2]); });
  else if (m.band) A.forEach((b, i) => fil([(i ? -1 : 1) * (o.ancre?.[0] || 1), m.band[1], m.band[0]], b[2]));
  if (o.elasM) fil(A[0][2], A[1][2]);
  if (o.elasK) fil(M[0].pts[1], M[1].pts[1], 5);
  if (o.elasF) fil(M[0].pts[2], M[1].pts[2], 5);
  if (o.tire) { fond += pied(-64, 100, 14, 146, 5); fil([-64, o.tire[1], 100], mains); }
  if (o.tireP) { fond += pied(62, 100, 60, 146, 5); fil([62, o.tireP[1], 100], M[0].pts[2]); }

  couches.sort((a, b) => a[0] - b[0]);
  const sol = m.noFloor ? '' : vue === 'dessus' ? `<rect x="-400" y="-300" width="1000" height="800" fill="${SOLC}" opacity=".55"/>` : `<rect x="-400" y="${n1(146 - 30 * sp / 0.24 * (vue === 'trois' ? 1 : 0.4))}" width="1000" height="200" fill="${SOLC}"/>`;
  return sol + '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' + ombre + fond + couches.map((z) => z[1]).join('') + '</g>' + (eau ? '<rect x="-400" y="98" width="1000" height="160" fill="#1A6A8F" fill-opacity=".88"/>' : '');
}
// contour qui entoure un nuage de points
function env(p) {
  const a = [...p].sort((x, y) => x[0] - y[0] || x[1] - y[1]), cr = (o, b, d) => (b[0] - o[0]) * (d[1] - o[1]) - (b[1] - o[1]) * (d[0] - o[0]);
  const moitie = (l) => { const r = []; for (const q of l) { while (r.length > 1 && cr(r.at(-2), r.at(-1), q) <= 0) r.pop(); r.push(q); } r.pop(); return r; };
  return 'M' + [...moitie(a), ...moitie(a.reverse())].map((q) => n1(q[0]) + ' ' + n1(q[1])).join(' L') + ' Z';
}

// rythme : une répétition marque un court arrêt au départ et à l'arrivée ; les gestes continus restent fluides
export const CYCLE = 3.6;
export function rythme(id, t) {
  const v = MOVES[id].speed || 1;
  if (v > 1) return (1 - Math.cos(t * v * 2.3)) / 2;
  const x = ((t * v) % CYCLE + CYCLE) % CYCLE, d = (z) => z * z * (3 - 2 * z);
  return x < 0.45 ? 0 : x < 1.65 ? d((x - 0.45) / 1.2) : x < 2.2 ? 1 : d(1 - (x - 2.2) / (CYCLE - 2.2));
}
export const finPose = (id) => { const v = MOVES[id].speed || 1; return v > 1 ? Math.PI / 2.3 / v : 1.9 / v; };
export function dessin(id, vue, t, tour = 0) { return rendu(id, vue, rythme(id, t), t * (MOVES[id].speed || 1) * 2.3, tour); }
