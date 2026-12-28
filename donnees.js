export const MUSCLES = {
  epaules: 'Épaules', pecs: 'Pectoraux', biceps: 'Biceps', avantbras: 'Avant-bras', abdos: 'Abdos', quadris: 'Quadriceps',
  trapezes: 'Trapèzes', dorsaux: 'Dorsaux', triceps: 'Triceps', fessiers: 'Fessiers', ischios: 'Ischio-jambiers', mollets: 'Mollets'
};
export const FACE = ['epaules', 'pecs', 'biceps', 'avantbras', 'abdos', 'quadris'];
export const DOS = ['trapezes', 'dorsaux', 'triceps', 'fessiers', 'ischios', 'mollets'];
export const MATERIEL = { halteres: 'Haltères', barre: 'Barre', banc: 'Banc inclinable', elastiques: 'Élastiques', traction: 'Barre de traction', paralleles: 'Barres parallèles', support: 'Crochets pour la barre' };
// Force des élastiques, en kg
export const BANDES = [15, 30, 40];

// id, nom, muscle principal, muscles secondaires, matériel, min, max, kg de départ, repos (s), consignes, options
// a = élastique d'assistance (plus il est fort, plus c'est facile)
// options : s = en secondes, c = par côté, k = charge ('paire' = par haltère, 'un' = un haltère ou disque, 'barre' = total)
const T = [
  // Pectoraux
  ['pecs_p', 'Développé incliné', 'pecs', 'epaules triceps', 'halteres banc', 8, 12, 8, 90, 'Coudes à 45° du buste.|Omoplates serrées contre le banc.|Descends lentement, remonte sans claquer les haltères.', { k: 'paire' }],
  ['dev_couche', 'Développé couché', 'pecs', 'triceps epaules', 'halteres banc', 8, 12, 8, 90, 'Banc à plat, pieds bien au sol.|Poignets au-dessus des coudes.|Omoplates serrées tout du long.', { k: 'paire' }],
  ['dev_incline_barre', 'Développé incliné à la barre', 'pecs', 'epaules triceps', 'barre banc support', 6, 10, 16, 120, 'Dossier vers 30°, crochets réglés à portée de bras.|Descends vers le haut de la poitrine.|Seul chez toi, arrête-toi 2 répétitions avant l\'échec.', { k: 'barre', d: 1 }],
  ['ecarte', 'Écarté couché', 'pecs', 'epaules', 'halteres banc', 10, 15, 4, 75, 'Garde les coudes légèrement pliés.|Ouvre jusqu\'à sentir l\'étirement, pas plus bas.|Referme comme pour serrer un arbre.', { k: 'paire' }],
  ['dev_couche_barre', 'Développé couché à la barre', 'pecs', 'triceps epaules', 'barre banc support', 6, 10, 20, 120, 'Règle les crochets pour reposer la barre sans forcer.|Descends vers le bas de la poitrine.|Seul chez toi, arrête-toi 2 répétitions avant l\'échec.', { k: 'barre', d: 1 }],
  ['pecs_c', 'Pompes', 'pecs', 'triceps epaules abdos', '', 8, 20, 0, 75, 'Corps droit de la tête aux talons.|Coudes à 45° du buste.|Descends la poitrine près du sol.'],
  ['pompes_genoux', 'Pompes sur les genoux', 'pecs', 'triceps epaules', '', 8, 20, 0, 60, 'Aligne genoux, hanches et épaules.|Ne laisse pas tomber les hanches.|Une bonne étape avant les pompes classiques.', { f: 1 }],
  ['pompes_inclinees', 'Pompes mains surélevées', 'pecs', 'triceps epaules', 'banc', 10, 20, 0, 60, 'Cale le banc contre un mur.|Corps droit, mains sous les épaules.|Plus l\'appui est haut, plus c\'est facile.', { f: 1 }],
  ['pompes_declinees', 'Pompes pieds surélevés', 'pecs', 'epaules triceps', 'banc', 6, 15, 0, 90, 'Pieds sur le banc, ventre serré.|Ne creuse pas le bas du dos.|À tenter quand 15 pompes passent bien.', { d: 1 }],
  ['dips', 'Dips aux barres parallèles', 'pecs', 'triceps epaules', 'paralleles', 5, 12, 0, 90, 'Buste penché en avant, coudes un peu ouverts.|Descends jusqu\'à avoir les bras à l\'horizontale.|Épaules basses, sans rebond en bas.', { d: 1 }],
  ['pecs_elastique', 'Développé à l\'élastique', 'pecs', 'triceps epaules', 'elastiques', 12, 20, 15, 60, 'Accroche l\'élastique derrière toi, à hauteur de poitrine.|Un pied devant pour la stabilité.|Pousse droit devant et freine le retour.'],
  // Épaules
  ['epaules_p', 'Développé épaules', 'epaules', 'triceps trapezes', 'halteres', 8, 12, 6, 90, 'Ventre serré, ne creuse pas le bas du dos.|Pars des oreilles, pousse à la verticale.|Redescends en contrôlant.', { k: 'paire' }],
  ['dev_barre', 'Développé debout à la barre', 'epaules', 'triceps abdos', 'barre', 6, 10, 14, 90, 'Barre au niveau des clavicules au départ.|Serre les fessiers et le ventre.|Recule un peu la tête au passage de la barre.', { k: 'barre' }],
  ['elevations_lat', 'Élévations latérales', 'epaules', 'trapezes', 'halteres', 10, 15, 3, 60, 'Monte jusqu\'à hauteur d\'épaule.|Coudes un peu pliés, épaules basses.|Pas d\'élan avec le dos.', { k: 'paire' }],
  ['elevations_front', 'Élévations frontales', 'epaules', 'pecs', 'halteres', 10, 15, 3, 60, 'Monte à hauteur des yeux, pas plus.|Buste immobile.|Descends en deux secondes.', { k: 'paire' }],
  ['oiseau', 'Oiseau', 'epaules', 'trapezes dorsaux', 'halteres', 10, 15, 3, 60, 'Dos plat, buste penché.|Ouvre les bras sur les côtés.|Pense à écarter, pas à tirer.', { k: 'paire' }],
  ['dev_elastique', 'Développé à l\'élastique', 'epaules', 'triceps', 'elastiques', 10, 15, 15, 60, 'Debout sur l\'élastique.|Pousse à la verticale, ventre serré.|Freine bien le retour.'],
  ['face_pull', 'Tirage visage à l\'élastique', 'epaules', 'trapezes', 'elastiques', 12, 20, 15, 45, 'Accroche l\'élastique à hauteur du visage.|Tire vers le front, coudes hauts.|Serre les omoplates une seconde.'],
  ['epaules_c', 'Pompes piquées', 'epaules', 'triceps', '', 6, 12, 0, 75, 'Fesses hautes, jambes presque tendues.|Le front descend entre les mains.|Repousse le sol.'],
  // Biceps
  ['biceps_p', 'Curl haltères', 'biceps', 'avantbras', 'halteres', 8, 12, 6, 60, 'Coudes collés au corps.|Le buste ne bouge pas.|Descends jusqu\'à tendre les bras.', { k: 'paire' }],
  ['curl_marteau', 'Curl marteau', 'biceps', 'avantbras', 'halteres', 8, 12, 6, 60, 'Paumes face à face.|Coudes fixes.|Remonte sans élan.', { k: 'paire' }],
  ['curl_barre', 'Curl à la barre', 'biceps', 'avantbras', 'barre', 8, 12, 14, 75, 'Mains à largeur d\'épaules.|Coudes le long du corps.|Ne te penche pas en arrière.', { k: 'barre' }],
  ['curl_incline', 'Curl sur banc incliné', 'biceps', 'avantbras', 'halteres banc', 8, 12, 5, 60, 'Dos collé au banc, bras à la verticale.|Les coudes ne partent pas en avant.|Descends complètement, sans élan.', { k: 'paire' }],
  ['biceps_c', 'Curl à l\'élastique', 'biceps', 'avantbras', 'elastiques', 12, 20, 15, 45, 'Pieds sur l\'élastique.|Coudes collés au corps.|Freine la descente.'],
  ['tractions_supination', 'Tractions paumes vers toi', 'biceps', 'dorsaux avantbras', 'traction', 3, 10, 0, 120, 'Mains à largeur d\'épaules, paumes vers toi.|Monte le menton au-dessus de la barre.|Descends en trois secondes.', { d: 1 }],
  // Avant-bras
  ['avantbras_p', 'Marche du fermier', 'avantbras', 'trapezes abdos', 'halteres', 30, 60, 12, 60, 'Épaules basses, dos droit.|Petits pas réguliers.|Serre fort les poignées.', { k: 'paire', s: 1 }],
  ['curl_poignets', 'Curl des poignets', 'avantbras', '', 'halteres banc', 12, 20, 3, 45, 'Avant-bras posés sur les cuisses.|Seuls les poignets bougent.|Mouvement lent et complet.', { k: 'paire' }],
  ['avantbras_c', 'Planche bras tendus', 'avantbras', 'abdos epaules', '', 20, 45, 0, 45, 'Mains sous les épaules, bras tendus.|Avance les épaules, puis reviens.|Corps bien droit.', { s: 1 }],
  ['suspension', 'Suspension à la barre', 'avantbras', 'dorsaux', 'traction', 15, 60, 0, 60, 'Serre la barre à pleine main.|Garde les épaules actives, loin des oreilles.|Redescends en posant les pieds, sans sauter.', { s: 1 }],
  // Abdos
  ['abdos_p', 'Crunch lesté', 'abdos', '', 'halteres', 10, 20, 4, 45, 'Poids tenu contre la poitrine.|Décolle les épaules, bas du dos au sol.|Souffle en montant.', { k: 'un' }],
  ['rotation_russe', 'Rotation russe', 'abdos', '', 'halteres', 12, 24, 4, 45, 'Buste penché en arrière, dos droit.|Tourne les épaules, pas seulement les bras.|Pose les talons si c\'est trop dur.', { k: 'un' }],
  ['abdos_c', 'Planche', 'abdos', 'epaules', '', 20, 60, 0, 45, 'Coudes sous les épaules.|Fesses ni hautes ni basses.|Respire sans bloquer.', { s: 1, f: 1 }],
  ['gainage_lateral', 'Planche latérale', 'abdos', 'fessiers', '', 15, 45, 0, 30, 'Coude sous l\'épaule.|Monte les hanches et garde-les hautes.|Même durée de chaque côté.', { s: 1, c: 1 }],
  ['crunch', 'Crunch', 'abdos', '', '', 12, 25, 0, 45, 'Ne tire pas sur la nuque.|Bas du dos collé au sol.|Souffle en montant.', { f: 1 }],
  ['releve_jambes', 'Relevé de jambes', 'abdos', '', '', 8, 15, 0, 45, 'Mains sous les fesses si besoin.|Le bas du dos reste collé au sol.|Descends lentement.'],
  ['genoux_barres', 'Relevé de genoux aux barres parallèles', 'abdos', 'triceps', 'paralleles', 8, 15, 0, 60, 'Bras tendus, épaules basses.|Monte les genoux vers la poitrine.|Descends lentement, sans balancer.'],
  ['releve_genoux', 'Relevé de genoux suspendu', 'abdos', 'avantbras', 'traction', 6, 15, 0, 60, 'Suspendu, épaules actives.|Enroule le bassin en montant les genoux.|Arrête le balancement entre deux répétitions.', { d: 1 }],
  ['grimpeur', 'Grimpeur', 'abdos', 'epaules quadris', '', 20, 45, 0, 45, 'Mains sous les épaules.|Ramène un genou, puis l\'autre.|Garde les hanches basses.', { s: 1 }],
  ['insecte', 'Insecte mort', 'abdos', '', '', 8, 14, 0, 45, 'Bas du dos collé au sol.|Étends un bras et la jambe opposée.|Lentement, en alternant.', { c: 1, f: 1 }],
  ['chien_oiseau', 'Chien d\'arrêt', 'abdos', 'fessiers dorsaux', '', 8, 12, 0, 45, 'À quatre pattes, dos plat.|Tends un bras et la jambe opposée.|Les hanches ne tournent pas.', { c: 1, f: 1 }],
  // Quadriceps
  ['quadris_p', 'Squat gobelet', 'quadris', 'fessiers abdos', 'halteres', 8, 15, 10, 90, 'Poids contre la poitrine.|Talons au sol, genoux dans l\'axe des pieds.|Descends comme pour t\'asseoir.', { k: 'un' }],
  ['squat_barre', 'Squat à la barre', 'quadris', 'fessiers ischios', 'barre support', 8, 12, 20, 120, 'Crochets un peu sous la hauteur des épaules, puis recule d\'un pas.|Dos droit, ventre serré.|Talons au sol tout du long.', { k: 'barre', d: 1 }],
  ['fentes_p', 'Fentes avec haltères', 'quadris', 'fessiers', 'halteres', 8, 12, 5, 75, 'Le genou arrière descend droit vers le sol.|Buste droit.|Pousse dans le talon avant.', { k: 'paire', c: 1 }],
  ['fente_bulgare', 'Fente bulgare', 'quadris', 'fessiers', 'halteres banc', 8, 12, 4, 90, 'Pied arrière posé sur le banc.|Le poids est sur la jambe avant.|Commence sans charge pour l\'équilibre.', { k: 'paire', c: 1, d: 1 }],
  ['montee_banc', 'Montée sur banc', 'quadris', 'fessiers mollets', 'banc', 8, 15, 0, 60, 'Vérifie que le banc est stable.|Pied entier posé dessus.|Monte sans pousser avec la jambe du bas.', { c: 1 }],
  ['squat', 'Squat', 'quadris', 'fessiers', '', 12, 25, 0, 60, 'Pieds à largeur d\'épaules.|Talons au sol.|Bras devant pour l\'équilibre.', { f: 1 }],
  ['squat_elastique', 'Squat à l\'élastique', 'quadris', 'fessiers', 'elastiques', 12, 20, 15, 60, 'Debout sur l\'élastique, l\'autre bout tenu aux épaules.|Talons au sol, genoux dans l\'axe.|Résiste bien en remontant.'],
  ['quadris_c', 'Fentes', 'quadris', 'fessiers', '', 8, 15, 0, 60, 'Grand pas, buste droit.|Le genou arrière descend droit vers le sol.|Alterne ou fais un côté puis l\'autre.', { c: 1 }],
  ['chaise', 'Chaise contre un mur', 'quadris', '', '', 20, 60, 0, 60, 'Dos plaqué au mur.|Cuisses parallèles au sol.|Respire calmement.', { s: 1, f: 1 }],
  // Trapèzes
  ['trapezes_p', 'Rowing menton', 'trapezes', 'epaules biceps', 'barre', 10, 15, 12, 60, 'Coudes plus hauts que les mains.|Arrête-toi à la poitrine.|Stoppe si l\'épaule pince.', { k: 'barre' }],
  ['haussements', 'Haussements d\'épaules', 'trapezes', 'avantbras', 'halteres', 10, 15, 10, 60, 'Monte les épaules vers les oreilles.|Bras tendus.|Une seconde de pause en haut.', { k: 'paire' }],
  ['ecarte_elastique', 'Écarté à l\'élastique', 'trapezes', 'epaules', 'elastiques', 12, 20, 15, 45, 'Bras tendus devant toi.|Ouvre jusqu\'à toucher la poitrine.|Serre les omoplates.'],
  ['trapezes_c', 'Superman', 'trapezes', 'dorsaux fessiers', '', 10, 15, 0, 45, 'Regarde le sol.|Lève bras et jambes ensemble.|Tiens une seconde en haut.', { f: 1 }],
  // Dorsaux
  ['dorsaux_p', 'Rowing haltères', 'dorsaux', 'biceps trapezes', 'halteres', 8, 12, 8, 90, 'Dos plat, buste penché.|Tire les coudes vers les hanches.|Serre les omoplates en haut.', { k: 'paire' }],
  ['tractions_elastique', 'Tractions avec élastique', 'dorsaux', 'biceps trapezes', 'traction elastiques', 5, 10, 40, 120, 'Accroche l\'élastique à la barre, pose un pied dedans.|Commence en baissant les épaules, puis tire les coudes vers le bas.|L\'élastique est tendu : garde le pied bien calé.', { a: 1 }],
  ['tractions', 'Tractions', 'dorsaux', 'biceps trapezes avantbras', 'traction', 3, 10, 0, 120, 'Mains un peu plus larges que les épaules, paumes devant.|Monte le menton au-dessus de la barre.|Bras presque tendus en bas, sans élan.', { d: 1 }],
  ['rowing_barre', 'Rowing à la barre', 'dorsaux', 'biceps trapezes', 'barre', 8, 12, 20, 90, 'Genoux souples, dos plat.|Tire la barre vers le nombril.|Pas d\'à-coup.', { k: 'barre' }],
  ['rowing_incline', 'Rowing couché sur banc incliné', 'dorsaux', 'trapezes biceps', 'halteres banc', 8, 12, 8, 75, 'Poitrine posée sur le banc, réglé vers 45°.|Tire les coudes vers les hanches.|Idéal pour ménager le bas du dos.', { k: 'paire' }],
  ['pullover', 'Pull-over', 'dorsaux', 'pecs triceps', 'halteres banc', 10, 15, 6, 60, 'Un seul haltère tenu à deux mains.|Bras presque tendus.|Descends derrière la tête sans creuser le dos.', { k: 'un' }],
  ['dorsaux_c', 'Tirage à l\'élastique', 'dorsaux', 'biceps trapezes', 'elastiques', 12, 20, 15, 60, 'Élastique bien calé sous les pieds.|Buste droit, tire vers le nombril.|Serre les omoplates.'],
  ['tirage_haut', 'Tirage vertical à l\'élastique', 'dorsaux', 'biceps', 'elastiques traction', 10, 15, 15, 60, 'À genoux sous la barre, élastique accroché en haut.|Tire les coudes vers les côtes.|Freine la remontée.'],
  ['rowing_inverse', 'Rowing inversé sous les barres', 'dorsaux', 'biceps trapezes', 'paralleles', 6, 15, 0, 75, 'Vérifie d\'abord que les barres ne basculent pas.|Corps droit, talons au sol.|Tire la poitrine entre les barres.'],
  ['tractions_negatives', 'Descente lente à la barre', 'dorsaux', 'biceps', 'traction', 3, 6, 0, 120, 'Monte avec une chaise ou un petit saut.|Descends le plus lentement possible, 3 à 5 secondes.|La meilleure étape vers ta première traction.'],
  // Triceps
  ['triceps_p', 'Extension nuque', 'triceps', '', 'halteres', 10, 15, 6, 60, 'Un seul haltère tenu à deux mains.|Les bras restent verticaux.|Seuls les avant-bras bougent.', { k: 'un' }],
  ['kickback', 'Extension arrière', 'triceps', '', 'halteres', 10, 15, 3, 60, 'Buste penché, coudes hauts.|Tends les bras vers l\'arrière.|Les coudes ne bougent pas.', { k: 'paire' }],
  ['barre_front', 'Barre au front', 'triceps', '', 'barre banc', 8, 12, 10, 75, 'Commence léger.|Descends la barre vers le haut du front.|Coudes serrés et fixes.', { k: 'barre' }],
  ['triceps_c', 'Dips sur banc', 'triceps', 'pecs epaules', 'banc', 8, 15, 0, 60, 'Dos près du banc.|Épaules loin des oreilles.|Ne descends pas trop bas si l\'épaule tire.'],
  ['maintien_dips', 'Appui tendu aux barres parallèles', 'triceps', 'epaules abdos', 'paralleles', 10, 40, 0, 60, 'Bras tendus, épaules loin des oreilles.|Corps gainé, sans balancer.|La première étape avant les dips.', { s: 1, f: 1 }],
  ['dips_triceps', 'Dips buste droit', 'triceps', 'pecs epaules', 'paralleles', 5, 12, 0, 90, 'Buste vertical, coudes près du corps.|Descends sans dépasser l\'horizontale des bras.|Tends complètement les bras en haut.', { d: 1 }],
  ['triceps_elastique', 'Extension à l\'élastique', 'triceps', '', 'elastiques traction', 12, 20, 15, 45, 'Élastique accroché en haut, coudes collés au corps.|Tends les bras vers le bas.|Seuls les avant-bras bougent.'],
  ['pompes_serrees', 'Pompes serrées', 'triceps', 'pecs', '', 6, 15, 0, 75, 'Mains sous la poitrine.|Coudes le long du corps.|Sur les genoux si besoin.'],
  // Fessiers
  ['fessiers_p', 'Hip thrust à la barre', 'fessiers', 'ischios', 'barre banc', 8, 15, 20, 90, 'Haut du dos sur le banc, barre sur les hanches.|Mets une serviette sous la barre.|Serre les fessiers en haut.', { k: 'barre' }],
  ['souleve_terre', 'Soulevé de terre', 'fessiers', 'ischios dorsaux quadris', 'barre', 6, 10, 30, 120, 'Barre contre les tibias ; cale-la plus haut si tes disques sont petits.|Dos plat, ventre serré avant de tirer.|Pousse le sol avec les pieds.', { k: 'barre', d: 1 }],
  ['squat_sumo', 'Squat sumo', 'fessiers', 'quadris', 'halteres', 10, 15, 10, 75, 'Pieds écartés, pointes vers l\'extérieur.|Genoux dans l\'axe des pieds.|Buste droit.', { k: 'un' }],
  ['pas_lateral', 'Pas latéraux à l\'élastique', 'fessiers', '', 'elastiques', 10, 20, 15, 45, 'Élastique au-dessus des genoux.|Reste un peu fléchi.|Garde toujours de la tension.', { c: 1 }],
  ['fessiers_c', 'Pont fessier', 'fessiers', 'ischios', '', 12, 25, 0, 45, 'Pousse dans les talons.|Aligne épaules, hanches et genoux.|Serre en haut.', { f: 1 }],
  ['pont_une_jambe', 'Pont sur une jambe', 'fessiers', 'ischios', '', 8, 15, 0, 45, 'Les hanches restent à la même hauteur.|Pousse dans le talon au sol.|Monte sans à-coup.', { c: 1 }],
  ['ext_hanche', 'Extension de hanche', 'fessiers', 'ischios', '', 12, 20, 0, 40, 'À quatre pattes, dos plat.|Monte la jambe vers l\'arrière.|Ne creuse pas le dos.', { c: 1, f: 1 }],
  // Ischio-jambiers
  ['ischios_p', 'Soulevé roumain à la barre', 'ischios', 'fessiers dorsaux', 'barre', 8, 12, 20, 90, 'Dos plat, recule les hanches.|La barre reste près des jambes.|Descends jusqu\'à mi-tibia.', { k: 'barre' }],
  ['souleve_halteres', 'Soulevé roumain aux haltères', 'ischios', 'fessiers dorsaux', 'halteres', 8, 12, 10, 90, 'Dos plat, genoux souples.|Recule les hanches.|Remonte en serrant les fessiers.', { k: 'paire' }],
  ['souleve_une_jambe', 'Soulevé sur une jambe', 'ischios', 'fessiers abdos', 'halteres', 8, 12, 4, 75, 'Fixe un point devant toi.|Hanches face au sol.|Tiens-toi à un mur si besoin.', { k: 'paire', c: 1, d: 1 }],
  ['souleve_elastique', 'Soulevé roumain à l\'élastique', 'ischios', 'fessiers dorsaux', 'elastiques', 12, 20, 15, 60, 'Debout sur l\'élastique, dos plat.|Recule les hanches, genoux souples.|Remonte en serrant les fessiers.'],
  ['good_morning', 'Flexion du buste à la barre', 'ischios', 'fessiers dorsaux', 'barre', 8, 12, 10, 90, 'Très léger pour commencer.|Dos plat, recule les hanches.|Arrête-toi avant d\'arrondir le dos.', { k: 'barre', d: 1 }],
  ['ischios_c', 'Curl jambes glissé', 'ischios', 'fessiers', '', 6, 15, 0, 60, 'Une serviette sous les talons, sol lisse.|Hanches hautes.|Ramène les talons sans à-coup.'],
  // Mollets
  ['mollets_p', 'Mollets avec haltères', 'mollets', '', 'halteres', 12, 20, 8, 45, 'Monte lentement sur la pointe.|Une seconde de pause en haut.|Redescends complètement.', { k: 'paire' }],
  ['mollets_assis', 'Mollets assis', 'mollets', '', 'halteres banc', 12, 20, 10, 45, 'Poids posé sur les genoux.|Talons le plus haut possible.|Descente lente.', { k: 'un' }],
  ['mollets_c', 'Mollets au mur', 'mollets', '', '', 15, 25, 0, 40, 'Mains au mur pour l\'équilibre.|Talons bien hauts.|Descends en deux secondes.', { f: 1 }],
  ['mollets_une_jambe', 'Mollets sur une jambe', 'mollets', '', '', 8, 15, 0, 40, 'Mains au mur.|Tout le poids sur une jambe.|Amplitude complète.', { c: 1 }]
];
export const EXOS = Object.fromEntries(T.map(([id, nom, muscle, sec, mat, min, max, kg, repos, consignes, o = {}]) => [id, {
  id, nom, muscle, second: sec ? sec.split(' ') : [], materiel: mat ? mat.split(' ') : [], min, max, kg, repos,
  consignes: consignes.split('|'), charge: o.k || null, bande: mat.includes('elastiques'), aide: !!o.a, temps: !!o.s, cote: !!o.c, facile: !!o.f, dur: !!o.d
}]));

// Chaque programme : 3 séances par semaine, séries par semaine
export const PROGRAMMES = [
  { id: 'debut', nom: 'Bien démarrer', resume: 'Tout le corps à chaque séance, pour apprendre les mouvements.', niveau: 'Débutant', series: [2, 3, 3, 3], seances: [
    ['Corps entier A', ['quadris_p', 'dev_couche', 'dorsaux_p', 'fessiers_c', 'epaules_p', 'abdos_c']],
    ['Corps entier B', ['souleve_halteres', 'pecs_p', 'dorsaux_c', 'quadris_c', 'biceps_p', 'insecte']],
    ['Corps entier C', ['squat', 'pecs_c', 'rowing_barre', 'fessiers_p', 'triceps_p', 'gainage_lateral']]] },
  { id: 'muscle', nom: 'Prendre du muscle', resume: 'Haut du corps, bas du corps, puis tout le corps.', niveau: 'Débutant à intermédiaire', series: [3, 3, 4, 4, 4, 3], seances: [
    ['Haut du corps', ['pecs_p', 'tractions_elastique', 'epaules_p', 'rowing_incline', 'curl_incline', 'triceps_elastique']],
    ['Bas du corps', ['quadris_p', 'ischios_p', 'fentes_p', 'fessiers_p', 'mollets_p', 'abdos_c']],
    ['Corps entier', ['dev_couche', 'rowing_barre', 'squat_sumo', 'elevations_lat', 'maintien_dips', 'genoux_barres']]] },
  { id: 'ppl', nom: 'Pousser, tirer, jambes', resume: 'Un groupe de muscles par séance, avec plus de volume.', niveau: 'Intermédiaire', series: [3, 3, 4, 3, 4, 4, 4, 3], seances: [
    ['Pousser', ['dev_couche_barre', 'dev_barre', 'dips', 'elevations_lat', 'pecs_elastique', 'triceps_elastique']],
    ['Tirer', ['tractions', 'rowing_barre', 'face_pull', 'haussements', 'curl_barre', 'curl_marteau']],
    ['Jambes', ['squat_barre', 'souleve_halteres', 'fente_bulgare', 'fessiers_p', 'mollets_assis', 'releve_genoux']]] },
  { id: 'barres', nom: 'Première traction et premiers dips', resume: 'Avec la barre de traction, les barres parallèles et les élastiques.', niveau: 'Débutant à intermédiaire', series: [3, 3, 4, 3, 4, 4], seances: [
    ['Traction', ['tractions_elastique', 'rowing_inverse', 'tractions_negatives', 'biceps_c', 'suspension', 'genoux_barres']],
    ['Dips et jambes', ['maintien_dips', 'pecs_c', 'squat_elastique', 'triceps_elastique', 'souleve_elastique', 'abdos_c']],
    ['Tout le corps', ['tirage_haut', 'pecs_elastique', 'quadris_c', 'triceps_c', 'face_pull', 'pont_une_jambe']]] },
  { id: 'corps', nom: 'Sans matériel', resume: 'Au poids du corps, chez toi ou en déplacement.', niveau: 'Tous niveaux', series: [2, 3, 3, 4], seances: [
    ['Haut et abdos', ['pecs_c', 'epaules_c', 'trapezes_c', 'pompes_serrees', 'abdos_c', 'crunch']],
    ['Jambes et fessiers', ['squat', 'quadris_c', 'fessiers_c', 'ischios_c', 'mollets_une_jambe', 'chaise']],
    ['Corps entier', ['pompes_genoux', 'squat', 'chien_oiseau', 'pont_une_jambe', 'grimpeur', 'gainage_lateral']]] }
];

// Natation, bassin de 25 m. bloc : [répétitions, mètres, texte, repos en secondes]
export const NATATION = [
  { nom: 'Prendre ses repères', minutes: 30, blocs: [[4, 25, 'échauffement, brasse tranquille', 20], [8, 25, 'crawl et brasse en alternance', 30], [4, 25, 'retour au calme, brasse lente', 15]] },
  { nom: 'Tenir 50 mètres', minutes: 30, blocs: [[4, 25, 'échauffement au choix', 20], [6, 50, 'aller en crawl, retour en brasse', 30], [2, 50, 'retour au calme, brasse lente', 20]] },
  { nom: 'Plus de crawl', minutes: 35, blocs: [[2, 50, 'échauffement, brasse', 20], [8, 25, 'crawl, souffle bien dans l\'eau', 20], [4, 50, 'aller en crawl, retour en brasse', 30], [2, 50, 'retour au calme', 20]] },
  { nom: 'Premiers 100 mètres', minutes: 40, blocs: [[2, 50, 'échauffement au choix', 20], [5, 100, '50 m crawl puis 50 m brasse', 45], [2, 50, 'retour au calme', 20]] },
  { nom: 'Endurance', minutes: 40, blocs: [[2, 50, 'échauffement au choix', 20], [4, 50, 'crawl à allure régulière', 25], [4, 100, 'crawl, brasse si tu fatigues', 40], [2, 50, 'retour au calme', 20]] },
  { nom: 'Le kilomètre', minutes: 45, blocs: [[4, 50, 'échauffement au choix', 20], [3, 200, 'crawl et brasse à ton rythme', 60], [4, 25, 'crawl plus rapide', 30], [2, 50, 'retour au calme', 20]] }
];
export const distance = (s) => s.blocs.reduce((t, b) => t + b[0] * b[1], 0);
