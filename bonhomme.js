// Le bonhomme : poses de départ (p) et d'arrivée (q) de chaque exercice, dessinées en SVG.
// Profil : h hanche, a inclinaison du buste, R/B/H main (depuis l'épaule / la hanche / fixe), A angles du bras, J coude+main, F cheville, ft pied
const PLAT = [[58, 118, 124, 118, 8], [66, 120, 66, 146, 4], [116, 120, 116, 146, 4]];
const BF = 'M86 119 L114 119 M100 121 L100 143';
const PORT = [[134, 8, 134, 146, 5], [134, 14, 100, 14, 6]];
const PARA = [[62, 82, 146, 82, 6], [70, 84, 70, 146, 4], [138, 84, 138, 146, 4]];
const PF = 'M50 14 L150 14 M54 14 L54 146 M146 14 L146 146';
const PAF = 'M76 82 L76 146 M124 82 L124 146';
const STAND = { h: [95, 88], a: 2, F: [95, 140], ft: 14 };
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
trapezes_c: { p: { h: [98, 136], a: 90, R: [38, 2], F: [45, 138], ft: 180 }, q: { a: 68, R: [36, -14], F: [47, 124] }, hl: 'trap' },
dorsaux_p: { p: { h: [78, 91], a: 64, R: [2, 38], F: [92, 140], ft: 12 }, q: { R: [-15, 9] }, load: 'db', hl: 'lat' },
dorsaux_c: { p: { h: [76, 134], a: 14, R: [35, 14], F: [128, 137], ft: -80 }, q: { a: -4, R: [8, 23] }, band: 'foot', hl: 'lat' },
triceps_p: { p: { ...STAND, A: [-84, -84] }, q: { A: [-80, -222] }, load: 'db', hl: 'arm' },
triceps_c: { p: { h: [87, 104], a: 0, H: [76, 100], F: [127, 140], ft: 10 }, q: { h: [87, 126] }, hl: 'arm', bench: [[42, 106, 74, 106, 8], [48, 108, 48, 146, 4], [70, 108, 70, 146, 4]] },
fessiers_p: { p: { h: [98, 130], a: -51, B: [2, -12], F: [128, 140], ft: 10 }, q: { h: [108, 105], a: -90 }, load: 'plate', hl: 'glu', bench: [[36, 118, 68, 118, 8], [42, 120, 42, 146, 4], [64, 120, 64, 146, 4]] },
fessiers_c: { p: { h: [104, 136], a: -90, R: [36, 6], F: [132, 140], ft: 10 }, q: { h: [100, 117], a: -115 }, hl: 'glu' },
ischios_p: { p: { ...STAND, R: [4, 38] }, q: { h: [77, 92], a: 70, R: [-2, 38] }, load: 'plate', hl: 'thB' },
ischios_c: { p: { h: [97, 124], a: -107, R: [36, 6], F: [147, 140], ft: -40 }, q: { h: [95, 117], a: -117, F: [118, 140] }, hl: 'thB' },
mollets_p: { p: { ...STAND, R: [3, 38] }, q: { h: [97, 80], F: [97, 132], ft: 48 }, load: 'db', hl: 'calf' },
mollets_c: { p: { h: [95, 88], a: 6, R: [32, 6], F: [92, 140], ft: 14 }, q: { h: [97, 80], F: [94, 132], ft: 48 }, hl: 'calf', bench: [[137, 30, 137, 146, 6]] },
// --- suite
dev_couche: { p: { h: [112, 108], a: -90, R: [2, -38], F: [142, 140], ft: 14 }, q: { R: [12, -12] }, load: 'db', hl: 'pec', bench: PLAT },
ecarte: { p: { h: [112, 108], a: -90, J: [1, -20, 2, -38], F: [142, 140], ft: 14 }, q: { J: [2, -5, 4, -9] }, load: 'db', hl: 'pec', bench: PLAT },
pompes_inclinees: { p: { h: [89, 96], a: 41.6, H: [124, 101], F: [54, 135], ft: 60 }, q: { h: [97, 106], a: 56 }, hl: 'pec', bench: [[114, 106, 160, 106, 8], [120, 108, 120, 146, 4], [154, 108, 154, 146, 4]] },
pompes_declinees: { p: { h: [85, 106], a: 90, H: [128, 143], F: [33, 106], ft: 75 }, q: { h: [84, 118], a: 103 }, hl: 'pec', bench: [[14, 120, 48, 120, 8], [20, 122, 20, 146, 4], [42, 122, 42, 146, 4]] },
pompes_genoux: { p: { h: [88, 125], a: 62, H: [127, 143], F: [39, 129], ft: 215 }, q: { h: [91, 133], a: 80 }, hl: 'pec' },
elevations_lat: { p: { ...STAND, J: [1, 20, 2, 38] }, q: { J: [2, 2, 5, 3] }, load: 'db', hl: 'sh' },
elevations_front: { p: { ...STAND, A: [90, 86] }, q: { A: [2, -4] }, load: 'db', hl: 'sh' },
oiseau: { p: { h: [78, 91], a: 64, J: [1, 20, 2, 38], F: [92, 140], ft: 12 }, q: { J: [2, 3, 5, 5] }, load: 'db', hl: 'sh' },
dev_elastique: { p: { ...STAND, R: [9, -7] }, q: { R: [3, -38] }, band: 'foot', hl: 'sh' },
curl_marteau: { p: { ...STAND, A: [92, 86] }, q: { A: [86, -50] }, load: 'db', hl: 'arm' },
curl_barre: { p: { ...STAND, A: [90, 78] }, q: { A: [82, -52] }, load: 'plate', hl: 'arm' },
curl_poignets: { p: { h: [78, 106], a: 14, A: [70, 18], F: [106, 140], ft: 10 }, q: { A: [70, 2] }, load: 'db', hl: 'fore', bench: [[46, 114, 92, 114, 8], [52, 116, 52, 146, 4], [86, 116, 86, 146, 4]] },
pompes_serrees: { p: { h: [90, 119], a: 70, H: [129, 143], F: [38, 134], ft: 75 }, q: { h: [92, 130], a: 84 }, hl: 'arm' },
kickback: { p: { h: [78, 91], a: 64, A: [158, 92], F: [92, 140], ft: 12 }, q: { A: [158, 164] }, load: 'db', hl: 'arm' },
barre_front: { p: { h: [112, 108], a: -90, A: [-92, -90], F: [142, 140], ft: 14 }, q: { A: [-98, -196] }, load: 'plate', hl: 'arm', bench: PLAT },
rowing_barre: { p: { h: [78, 91], a: 64, R: [2, 38], F: [92, 140], ft: 12 }, q: { R: [-13, 14] }, load: 'plate', hl: 'lat' },
ecarte_elastique: { p: { ...STAND, J: [19, 1, 38, 0] }, q: { J: [3, 1, 6, 2] }, hl: 'trap' },
pullover: { p: { h: [112, 108], a: -90, A: [-88, -84], F: [142, 140], ft: 14 }, q: { A: [-160, -168] }, load: 'disc', hl: 'lat', bench: PLAT },
haussements: { p: { ...STAND, R: [2, 38] }, q: { R: [2, 33] }, load: 'db', hl: 'trap' },
crunch: { p: { h: [112, 135], a: -89, J: [6, -18, -8, -9], F: [142, 140], ft: 10 }, q: { a: -60, J: [12, -14, -4, -13] }, hl: 'abs' },
releve_jambes: { p: { h: [100, 136], a: -90, R: [36, 6], F: [152, 133], ft: -60 }, q: { F: [106, 84], ft: -10 }, hl: 'abs' },
gainage_lateral: { p: { h: [87, 134], a: 74, A: [91, 2], F: [35, 139], ft: -70 }, q: { h: [86, 124], a: 84 }, hl: 'abs' },
grimpeur: { p: { h: [90, 114], a: 74, H: [130, 143], F: [38, 134], F2: [92, 137], ft: 70 }, q: { F: [92, 137], F2: [38, 134] }, hl: 'abs' },
insecte: { p: { h: [104, 136], a: -90, J: [0, -20, 0, -38], J2: [0, -20, 0, -38], F: [130, 108], F2: [130, 108], ft: -50 }, q: { J2: [-19, -4, -37, -6], F: [156, 128] }, hl: 'abs' },
rotation_russe: { p: { h: [88, 134], a: -28, R: [24, 15], F: [138, 130], ft: -20 }, q: { a: -24, R: [22, 18] }, load: 'disc', hl: 'abs' },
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
pas_lateral: { p: { h: [85, 100], a: 20, R: [18, 16], F: [94, 140], ft: 12 }, q: { h: [84, 103] }, hl: 'glu' },
good_morning: { p: { ...STAND, R: [-5, 1] }, q: { h: [77, 92], a: 70 }, load: 'plate', hl: 'thB' },
souleve_halteres: { p: { ...STAND, R: [4, 38] }, q: { h: [77, 92], a: 70, R: [-2, 38] }, load: 'db', hl: 'thB' },
souleve_une_jambe: { p: { ...STAND, R: [4, 38], F2: [92, 140] }, q: { h: [86, 90], a: 76, R: [0, 38], F2: [36, 78] }, load: 'db', hl: 'thB' },
mollets_une_jambe: { p: { h: [95, 88], a: 6, R: [32, 6], F: [92, 140], F2: [74, 122], ft: 14 }, q: { h: [97, 80], F: [94, 132], F2: [76, 114], ft: 48 }, hl: 'calf', bench: [[137, 30, 137, 146, 6]] },
mollets_assis: { p: { h: [78, 112], a: 4, R: [26, 26], F: [106, 140], ft: 10 }, q: { F: [106, 133], R: [26, 21], ft: 42 }, load: 'disc', hl: 'calf', bench: [[46, 120, 90, 120, 8], [52, 122, 52, 146, 4], [84, 122, 84, 146, 4]] },
// --- barre de traction, barres parallèles, élastiques, barre
tractions: { p: { h: [98, 89], a: 0, J: [1, -19, 2, -37], F: [88, 132], ft: 60 }, q: { h: [96, 60], J: [6, 10, 4, -8], F: [86, 103] }, hl: 'lat', bench: PORT },
tractions_elastique: { p: { h: [98, 89], a: 0, J: [1, -19, 2, -37], F: [94, 134], ft: 10 }, q: { h: [96, 60], J: [6, 10, 4, -8], F: [92, 105] }, band: 'foot', hl: 'lat', bench: PORT },
tractions_negatives: { p: { h: [96, 60], a: 0, J: [6, 10, 4, -8], F: [86, 103], ft: 60 }, q: { h: [98, 89], J: [1, -19, 2, -37], F: [88, 132] }, speed: 0.5, hl: 'lat', bench: PORT },
tractions_supination: { p: { h: [98, 89], a: 0, J: [1, -19, 2, -37], F: [88, 132], ft: 60 }, q: { h: [92, 60], J: [12, 8, 8, -8], F: [82, 103] }, hl: 'arm', bench: PORT },
suspension: { p: { h: [98, 89], a: 0, J: [1, -19, 2, -37], F: [90, 133], ft: 60 }, q: { F: [94, 134] }, speed: 0.6, hl: 'fore', bench: PORT },
releve_genoux: { p: { h: [98, 89], a: 0, J: [1, -19, 2, -37], F: [94, 142], ft: 50 }, q: { F: [122, 110], ft: 30 }, hl: 'abs', bench: PORT },
rowing_inverse: { p: { h: [112, 126], a: -75, J: [1, -19, 0, -38], F: [160, 141], ft: -60 }, q: { h: [110, 114], a: -66, J: [8, -3, 0, -20.5] }, hl: 'lat', bench: [[62, 78, 146, 78, 6], [66, 80, 66, 146, 4], [142, 80, 142, 146, 4]] },
dips: { p: { h: [92, 78], a: 12, J: [-3, 19, -1, 37], F: [76, 118], ft: 60 }, q: { h: [90, 100], J: [-16, 6, 1, 15], F: [74, 136] }, hl: 'pec', bench: PARA },
dips_triceps: { p: { h: [97, 78], a: 2, J: [-2, 19, 0.7, 38], F: [84, 119], ft: 60 }, q: { h: [97, 99], J: [-16, 6, 0.7, 17], F: [84, 137] }, hl: 'arm', bench: PARA },
maintien_dips: { p: { h: [97, 78], a: 2, J: [-2, 19, 0.7, 38], F: [90, 128], ft: 50 }, q: { F: [92, 128] }, speed: 0.6, hl: 'arm', bench: PARA },
genoux_barres: { p: { h: [97, 78], a: 2, J: [-2, 19, 0.7, 38], F: [94, 131], ft: 50 }, q: { F: [121, 99], ft: 30 }, hl: 'abs', bench: PARA },
tirage_haut: { p: { h: [92, 118], a: 0, J: [2, -19, 6, -37], F: [66, 143], ft: 180 }, q: { J: [8, 13, 8, -6] }, band: [100, 14], hl: 'lat', bench: PORT },
triceps_elastique: { p: { ...STAND, A: [84, -40] }, q: { A: [88, 66] }, band: [122, 14], hl: 'arm', bench: [[142, 8, 142, 146, 5], [142, 14, 122, 14, 6]] },
face_pull: { p: { ...STAND, J: [19, 0, 38, 0] }, q: { J: [-3, -5, 12, -9] }, band: [150, 48], hl: 'sh', bench: [[154, 8, 154, 146, 5]] },
pecs_elastique: { p: { ...STAND, J: [-14, 11, 5, 9] }, q: { J: [19, 2, 38, 3] }, band: [40, 56], hl: 'pec', bench: [[36, 8, 36, 146, 5]] },
squat_elastique: { p: { ...STAND, R: [10, -2] }, q: { h: [73, 117], a: 32, R: [10, -2] }, band: 'foot', hl: 'thF' },
souleve_elastique: { p: { ...STAND, R: [4, 38] }, q: { h: [77, 92], a: 70, R: [-2, 38] }, band: 'foot', hl: 'thB' },
dev_barre: { p: { ...STAND, R: [9, -7] }, q: { R: [3, -38] }, load: 'plate', hl: 'sh' },
souleve_terre: { p: { h: [74, 111], a: 52, R: [-2, 38], F: [92, 140], ft: 12 }, q: { h: [95, 88], a: 2, R: [4, 38] }, load: 'plate', hl: 'glu' },
dev_couche_barre: { p: { h: [112, 108], a: -90, R: [2, -38], F: [142, 140], ft: 14 }, q: { R: [12, -12] }, load: 'plate', hl: 'pec', bench: [...PLAT, [62, 74, 62, 146, 5]] },
dev_incline_barre: { p: { h: [112, 112], a: -50, R: [2, -38], F: [142, 140], ft: 14 }, q: { R: [12, -13] }, load: 'plate', hl: 'pec', bench: [[105, 122, 66, 89, 7], [106, 125, 130, 125, 7], [84, 106, 84, 146, 4], [120, 126, 120, 146, 4], [54, 50, 54, 146, 5]] },
curl_incline: { p: { h: [112, 112], a: -50, A: [92, 88], F: [142, 140], ft: 14 }, q: { A: [88, -48] }, load: 'db', hl: 'arm', bench: [[105, 122, 66, 89, 7], [106, 125, 130, 125, 7], [84, 106, 84, 146, 4], [120, 126, 120, 146, 4]] },
rowing_incline: { p: { h: [72, 104], a: 50, R: [1, 38], F: [52, 140], ft: 20 }, q: { R: [-12, 14] }, load: 'db', hl: 'lat', bench: [[80, 118, 114, 92, 8], [100, 104, 100, 146, 4]] },
crawl: { p: { h: [82, 97], a: 85, F: [31, 98], F2: [31, 106], ft: 175 }, q: { F: [31, 106], F2: [31, 98] }, spin: true, speed: 2.2, noFloor: true, water: true },
repos: { p: { ...STAND, A: [122, 38] }, q: { h: [95, 89.5], a: 5 }, speed: 0.7 },
bravo: { p: { h: [95, 98], a: 0, R: [8, -34], F: [95, 140], ft: 14 }, q: { h: [95, 78], F: [95, 129], ft: 60 }, speed: 1.8 }
};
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
export const NOMVUE = { face: 'De face', dos: 'De dos', dessus: 'Du dessus' };

const RAD = Math.PI / 180, n1 = (v) => Math.round(v * 10) / 10;
const chemin = (pts) => 'M' + pts.map((p) => n1(p[0]) + ' ' + n1(p[1])).join(' L');
const mix = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
const vers = (o, l, d) => [o[0] + l * Math.cos(d * RAD), o[1] + l * Math.sin(d * RAD)];
const trait = (d, c, w, plus = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}"${plus}/>`;
const CORPS = '#1C363C', BRAS = '#35545B', LOIN = '#527680', OR = '#E0A100', FONTE = '#12262B', BOIS = '#8CA8AE', ELAS = '#C8553D';
const interpole = (p, q, k) => Object.fromEntries(Object.keys(p).map((c) => {
  const b = q[c] ?? p[c];
  return [c, Array.isArray(p[c]) ? p[c].map((v, i) => v + (b[i] - v) * k) : p[c] + (b - p[c]) * k];
}));
// membre à deux segments : place le coude ou le genou
function membre(o, e, l1, l2, s) {
  const dx = e[0] - o[0], dy = e[1] - o[1], d = Math.max(4, Math.min(l1 + l2 - 0.2, Math.hypot(dx, dy))), th = Math.atan2(dy, dx);
  const an = th + s * Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  return [o, [o[0] + l1 * Math.cos(an), o[1] + l1 * Math.sin(an)], [o[0] + d * Math.cos(th), o[1] + d * Math.sin(th)]];
}
const FIL = '<g fill="none" stroke-linecap="round" stroke-linejoin="round">';

function profil(m, k, t) {
  const P = interpole(m.p, m.q, k), a = P.a * RAD, up = [Math.sin(a), -Math.cos(a)], fr = [Math.cos(a), Math.sin(a)], h = P.h;
  const at = (o, u, f) => [o[0] + up[0] * u + fr[0] * f, o[1] + up[1] * u + fr[1] * f], sh = at(h, 38, 0);
  const fk = (A) => { const e = vers(sh, 20, A[0]); return [sh, e, vers(e, 19, A[1])]; };
  const js = (J) => [sh, [sh[0] + J[0], sh[1] + J[1]], [sh[0] + J[2], sh[1] + J[3]]];
  let arm;
  if (m.spin) { const g = t * 57.3 * 0.6; arm = fk([g, g + 12]); }
  else if (P.J) arm = js(P.J);
  else if (P.A) arm = fk(P.A);
  else arm = membre(sh, P.R ? [sh[0] + P.R[0], sh[1] + P.R[1]] : P.B ? [h[0] + P.B[0], h[1] + P.B[1]] : P.H, 20, 19, m.bend || 1);
  const arm2 = m.spin ? fk([t * 34.4 + 180, t * 34.4 + 192]) : P.J2 ? js(P.J2) : arm;
  const leg = membre(h, P.F, 27, 27, -1), leg2 = P.F2 ? membre(h, P.F2, 27, 27, -1) : leg, hand = arm[2], hd = at(h, 58, 1);
  const pied = (l) => chemin([l[2], vers(l[2], 11, P.ft)]);
  const cote = (p, o, f) => { const n = Math.hypot(o[0] - p[0], o[1] - p[1]) || 1, x = (o[1] - p[1]) / n * f, y = -(o[0] - p[0]) / n * f; return [mix(p, o, 0.22), mix(p, o, 0.82)].map((c) => [c[0] + x, c[1] + y]); };
  const HL = {
    pec: () => [at(h, 27, 5), at(h, 37, 5)], abs: () => [at(h, 10, 6), at(h, 25, 6)], trap: () => [at(h, 32, -6), at(h, 44, -3)], lat: () => [at(h, 16, -5), at(h, 32, -5)],
    sh: () => [sh, mix(sh, arm[1], 0.25)], arm: () => [mix(arm[0], arm[1], 0.3), mix(arm[0], arm[1], 0.8)], fore: () => [mix(arm[1], arm[2], 0.15), mix(arm[1], arm[2], 0.7)],
    glu: () => [at(h, 3, -5), at(h, -4, -4)], thF: () => cote(leg[0], leg[1], 2.5), thB: () => cote(leg[0], leg[1], -2.5), calf: () => cote(leg[1], leg[2], -2)
  }[m.hl];
  const dessus = ['sh', 'arm', 'fore'].includes(m.hl), or = HL ? trait(chemin(HL()), OR, { sh: 11, arm: 7, fore: 6.5, glu: 9, thF: 6, thB: 6, calf: 5.5 }[m.hl] || 7) : '';
  const r = { db: 8.5, disc: 10, plate: 15 }[m.load];
  return (m.noFloor ? '' : '<rect x="-400" y="146" width="1000" height="60" fill="#B4CACC"/>') + FIL
    + (m.bench || []).map((b) => `<path d="M${b[0]} ${b[1]} L${b[2]} ${b[3]}" stroke="${BOIS}" stroke-width="${b[4]}"/>`).join('')
    + '<g transform="translate(4 -1)">' + trait(chemin(arm2), LOIN, 8) + trait(chemin(leg2), LOIN, 11) + trait(pied(leg2), LOIN, 7) + '</g>'
    + trait(chemin(leg), CORPS, 11) + trait(chemin([h, mix(h, leg[1], 0.5)]), CORPS, 15) + trait(pied(leg), CORPS, 7.5) + trait(chemin([at(h, 5, 0), at(h, 37, 0)]), CORPS, 19)
    + (dessus ? '' : or) + '</g>' + `<circle cx="${n1(hd[0])}" cy="${n1(hd[1])}" r="10" fill="${CORPS}"/>` + FIL
    + (m.band ? trait(chemin([m.band === 'foot' ? vers(leg[2], 8, P.ft) : m.band, hand]), ELAS, 3) : '')
    + (r ? `<circle cx="${n1(hand[0])}" cy="${n1(hand[1])}" r="${r}" fill="${FONTE}"/><circle cx="${n1(hand[0])}" cy="${n1(hand[1])}" r="${r * 0.55}" stroke="#DCE8E6" stroke-width="2"/>` : '')
    + trait(chemin(arm), BRAS, 9) + (dessus ? or : '') + '</g>'
    + (m.water ? '<rect x="-400" y="98" width="1000" height="160" fill="#1A6A8F" fill-opacity=".88"/>' : '');
}

function devant(V, hl, k) {
  const P = interpole(V[1], V[2], k), o = V[3], mx = P.mx || 0;
  const ligne = (pts, s) => 'M' + pts.map((c) => n1(100 + s * c[0] + (c[2] || 0)) + ' ' + n1(c[1])).join(' L'), deux = (pts) => ligne(pts, 1) + ' ' + ligne(pts, -1);
  const tr = (t, f) => { const c = mix(P.s, P.h, t); return [c[0] * f, c[1]]; }, lk = P.Lk || P.k, lf = P.Lf || P.f, w = [P.w[0], P.w[1], mx], e = [P.e[0], P.e[1], mx * 0.5], y = P.w[1] + (o.dy || 0);
  const HL = {
    pec: () => [tr(0.2, 0.35), tr(0.2, 0.8)], abs: () => [tr(0.45, 0.2), tr(0.85, 0.3)], trap: () => [tr(-0.08, 0.3), tr(0, 0.8)], lat: () => [tr(0.3, 0.75), tr(0.65, 0.65)],
    sh: () => [P.s, mix(P.s, P.e, 0.25)], arm: () => [mix(P.s, P.e, 0.3), mix(P.s, P.e, 0.8)], fore: () => [mix(P.e, P.w, 0.15), mix(P.e, P.w, 0.7)],
    glu: () => [tr(0.95, 0.8), tr(1, 0.9)], thF: () => [mix(P.h, P.k, 0.35), mix(P.h, P.k, 0.8)], thB: () => [mix(P.h, P.k, 0.35), mix(P.h, P.k, 0.8)], calf: () => [mix(P.k, P.f, 0.2), mix(P.k, P.f, 0.55)]
  }[o.cache ? '' : hl], br = ['sh', 'arm', 'fore'].includes(hl), or = HL ? trait(deux(HL()), OR, { abs: 7, trap: 6, lat: 7, glu: 8, calf: 6 }[hl] || 6.5) : '';
  let fer = '';
  const barre = (d, f) => trait(d, FONTE, 3.5) + trait(f, FONTE, 7);
  if (o.load === 'bar') fer = barre('M36 ' + n1(y) + ' L164 ' + n1(y), deux([[56, y - 11], [56, y + 11]]));
  if (o.load === 'db') fer = barre(deux([[P.w[0] - 6, y], [P.w[0] + 6, y]]), deux([[P.w[0] - 7, y - 3], [P.w[0] - 7, y + 3]]) + ' ' + deux([[P.w[0] + 7, y - 3], [P.w[0] + 7, y + 3]]));
  if (o.load === 'marteau') fer = barre(deux([[P.w[0], y - 7], [P.w[0], y + 7]]), deux([[P.w[0] - 3, y - 8], [P.w[0] + 3, y - 8]]) + ' ' + deux([[P.w[0] - 3, y + 8], [P.w[0] + 3, y + 8]]));
  if (o.load === 'one') { const x = 100 + mx; fer = trait(`M${n1(x - 3)} ${n1(y - 5)} L${n1(x + 3)} ${n1(y - 5)} L${n1(x + 3)} ${n1(y + 5)} L${n1(x - 3)} ${n1(y + 5)} Z`, FONTE, 7); }
  const elas = o.elas ? deux([P.f, P.w]) : o.elasM ? ligne([[-P.w[0], P.w[1]], P.w], 1) : o.elasK ? ligne([[-P.k[0], P.k[1]], P.k], 1) : '';
  return (V[0] === 'dessus' ? '<rect x="58" y="2" width="84" height="144" rx="8" fill="#B4CACC"/>' : '<rect x="-400" y="146" width="1000" height="60" fill="#B4CACC"/>') + FIL
    + (o.banc ? trait(o.banc, BOIS, o.banc === PF || o.banc === PAF ? 5 : 8) : '') + (o.ancre ? trait(deux([o.ancre, P.w]), ELAS, 3) : '') + (o.derriere ? fer : '') + trait(ligne([P.h, P.k, P.f], 1) + ' ' + ligne([P.h, lk, lf], -1), CORPS, 11.5)
    + trait(`M${n1(96 + P.s[0])} ${n1(P.s[1])} L${n1(99 + P.h[0])} ${n1(P.h[1])} L${n1(101 - P.h[0])} ${n1(P.h[1])} L${n1(104 - P.s[0])} ${n1(P.s[1])} Z`, CORPS, 10, ` fill="${CORPS}"`)
    + (br ? '' : or) + '</g>' + `<circle cx="100" cy="${n1(P.t)}" r="10.5" fill="${CORPS}" stroke="#DCE8E6" stroke-width="1.5"/>` + FIL
    + (elas ? trait(elas, ELAS, 3) : '') + trait(deux([P.s, e, w]), BRAS, 9) + (br ? or : '') + (o.derriere ? '' : fer) + '</g>';
}

export const aAutreVue = (id) => !!VUES[id];
export function dessin(id, vue, t) {
  const m = MOVES[id], x = t * (m.speed || 1) * 2.3, k = (1 - Math.cos(x)) / 2;
  return vue === 'autre' && VUES[id] ? devant(VUES[id], m.hl, k) : profil(m, k, x);
}
