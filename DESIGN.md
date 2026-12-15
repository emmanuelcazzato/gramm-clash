# Gramm'Clash — Direction artistique

Ce document fixe l'identité visuelle et sonore du jeu. Toute nouvelle page, tout personnage, tout effet doit le respecter.

## 1. L'idée

**Un duel littéraire, la nuit, sur le parvis d'une cathédrale.** Le décor est en pierre bleu-violet, éclairé par la lune et par deux projecteurs de théâtre qui découpent le centre de la scène. L'or sert d'accent : titres, combos, coups spéciaux, réponses justes. Les personnages viennent du domaine public de la littérature française. On les dessine à notre manière, sans jamais imiter une adaptation existante (Disney, comédies musicales, films).

Trois exigences guident chaque choix :

- **Lisible au fond d'une classe**, projeté sur un écran clair ou délavé.
- **Lisible sur téléphone en portrait**, à deux joueurs face à face.
- **Jamais d'information par la seule couleur.** Toute couleur s'accompagne d'une forme, d'une icône ou d'un mot.

## 2. Palette (fixe)

| Rôle | Nom | Hex | Usage |
|---|---|---|---|
| Fond profond | Nuit | `#0d0c24` | ciel haut, fond des panneaux |
| Fond | Violet de vitrail | `#241f52` | ciel bas, cartes |
| Surface | Pierre sombre | `#3a3570` | murs, bordures de panneaux |
| Surface claire | Pierre de lune | `#8f8ab4` | arêtes de pierre, texte secondaire sur fond sombre |
| Lumière | Lune | `#f4eed8` | texte principal, halos |
| Accent | Or | `#f2c14e` | titres, focus, combo, bonne réponse (avec ✓) |
| Accent sombre | Or brûlé | `#b07d14` | ombre des éléments dorés |
| Danger | Cramoisi | `#d6344f` | erreur (avec ✗ et fissure), vie perdue |
| Réussite | Vert-de-gris | `#36c29a` | bonne réponse (toujours avec ✓ et pulsation) |
| Encre | Encre | `#0e0b1f` | tous les contours (4 px à l'échelle du sprite) |

Chaque personnage a en plus **une couleur signature**, utilisée pour ses particules et sa traînée de combo (voir §6).

Contrastes à respecter : texte Lune sur Violet ≥ 10:1 ; texte Encre sur Or ≥ 9:1 ; jamais de texte or sur pierre claire.

## 3. Typographie (deux familles maximum)

- **Display — Cinzel** (900 et 700), lettres d'inscription lapidaire. Pour : titre du jeu, noms des personnages, bannières (« K.O. », « Boss »), numéros de combo. Toujours en capitales, interlettrage +2 %.
- **Lecture — Atkinson Hyperlegible** (400 et 700), conçue pour la lisibilité. Pour : questions, réponses, règles, menus, bulles.

Échelle (téléphone → projection, via `clamp`) :

| Élément | Taille |
|---|---|
| Titre du jeu | 40 → 72 px |
| Bannière | 44 → 96 px |
| Question | 20 → 38 px, gras |
| Réponses | 16 → 24 px |
| Règle | 16 → 22 px |
| Bulles | 13 → 18 px |
| Plancher absolu | 13 px |

## 4. Espacements, rayons, traits

- Espacements : multiples de 4 — `4, 8, 12, 16, 24, 32, 48`.
- Rayons : `8` (touches, étiquettes), `14` (boutons, réponses), `22` (cartes, panneaux).
- Contours : 4 px d'encre pour tout ce qui est illustré ; 2 px pour l'interface (bordures de cartes en Pierre sombre, Or au focus).
- Ombres : une seule ombre « portée de BD », décalée de 0 × 6 px, opaque, couleur Encre à 60 %. Pas de flous mous sur l'interface.
- Cibles tactiles : 48 px minimum.

## 5. Décor

Couches, de l'arrière vers l'avant :

1. Ciel en dégradé Nuit → Violet, étoiles fixes.
2. Lune pleine, en haut à gauche, avec halo.
3. Façade de cathédrale : deux tours, rosace centrale (lueur dorée faible), blocs de pierre tracés en Pierre sombre, gargouilles en silhouette.
4. Deux cônes de projecteur dorés, depuis les coins hauts, qui se croisent au centre de la scène.
5. Sol : dalles de pierre en perspective, bord avant en Or brûlé (le « plateau »).

Le décor ne bouge pas, sauf la lueur de la rosace et l'entrée des boss (projecteur unique, voir §8).

## 6. Personnages

### Style commun

Bande dessinée : contours d'encre épais, aplats, une ombre portée par volume (côté gauche), un reflet (côté droit, celui de la lune), visages expressifs. Proportions trapues et lisibles en silhouette noire. Chaque personnage a **quatre poses cohérentes** : repos, attaque, touché, K.O. Tous sont tournés vers la droite ; celui de droite est retourné en miroir (le texte n'est jamais en miroir).

### Roster

| Personnage | Thème / rôle | Accessoire | Coup spécial (combo ×5) | Couleur signature |
|---|---|---|---|---|
| Quasimodo | Participe passé | cloche de bronze | onde de cloche (anneaux dorés) | `#e0a43a` |
| Cyrano | Figures de style | plume et rapière | tirade (rafale de mots) | `#ef6f8a` |
| Tartuffe | Homophones | masque doré sur bâtonnet (tombe quand il est touché) | bas les masques (pluie de masques) | `#a98bff` |
| Arsène Lupin | Accords piégeux | haut-de-forme, monocle, canne, cape doublée de rouge | carte de visite « A. L. » | `#5fc3e4` |
| Gavroche | Conjugaison | casquette trop grande, écharpe rouge, pavé | barricade (pluie de pavés) | `#ff9a3c` |
| Esmeralda | Classes et fonctions | tambourin, chèvre Djali aux cornes dorées ; jupe sarcelle pailletée, corsage safran, tresse | danse de Djali (anneaux sarcelle) | `#3fd0c0` |
| Candide | Accueil · complément du nom | binette, jeune pousse | cultivons notre jardin (feuilles) | `#7fd6a0` |
| d'Artagnan | Accueil · tout mélangé | casaque bleue à croix blanche, feutre à plume rouge, rapière | botte secrète | `#4a8df0` |
| Milady | Boss du niveau Difficile (solo) | lettre scellée de cire rouge, col de dentelle, robe émeraude | sceau fatal | `#c04ad6` |
| Carmen | Boss final (solo, niveau Boss) | éventail rouge, rose, robe à volants | habanera (pluie de roses) | `#e8463a` |
| La Diva | Boss secret, débloqué en battant Carmen · accords piégeux en mode boss | perruque sculpturale à étages, lunettes œil-de-chat, ongles immenses, micro, épaulettes dorées | onde de basse (l'écran et les lettres tremblent) | `#ff4fb3` |

La Diva est un archétype original de diva pop : elle ne nomme ni ne représente aucune artiste réelle (pas de ressemblance avec une personne vivante, pas de paroles de chansons, pas de voix clonée). Une fois débloquée, elle devient aussi jouable en duel.

Progression des boss dans le menu : Milady (1) → Carmen, boss final (2) → La Diva, boss secret (3). Chaque carte montre le boss, son niveau et son état (à affronter / battue ✓). Tant que La Diva est verrouillée, sa carte « teaser » montre sa silhouette stylisée (noire, halo magenta), son nom et trois de ses répliques tirées au hasard, pour donner envie de l'atteindre. Ses répliques sont originales ; ton piquant mais scolaire : on se moque de l'erreur, jamais de l'élève.


## 7. Animation et retour

Règle d'or : **une conséquence visible en moins de 300 ms, puis la règle se lit au calme.**

| Événement | Séquence | Durée |
|---|---|---|
| Bonne réponse | micro-gel 70 ms → bond de l'attaquant → recul de l'adversaire en écrasement-étirement → éclats de lettres et de ponctuation (couleur signature) → barre de vie : segment blanc qui fond avec retard → bulle de réplique → carte « règle » qui monte du bas | 0 → 1 200 ms |
| Mauvaise réponse | secousse d'écran 150 ms → trébuchement → l'option choisie se fissure (✗) → la bonne pulse (✓) → réplique de l'adversaire → la question s'envole vers « À revoir » | 0 → 1 000 ms |
| Combo ×2, ×3 | traînée lumineuse derrière l'attaquant, son qui monte d'un demi-ton | — |
| Combo ×5 | coup spécial du personnage, plein écran, 900 ms | — |
| Boss | noir, un projecteur, nom en Cinzel 96 px, réplique d'entrée, musique propre | 2 500 ms |
| K.O. | chute comique, pages qui volent, puis bilan « À revoir » | 1 800 ms |

Courbes : départs vifs (`cubic-bezier(.2,.8,.2,1)`), retours souples. Rien ne clignote plus de 3 fois par seconde.

Réglages joueur, mémorisés : **Son** oui/non, **Vibration** oui/non (téléphones compatibles), **Animations réduites** oui/non. Par défaut, ce dernier suit `prefers-reduced-motion`. En mode réduit : pas de secousse, pas de gel, pas de particules. Les états restent visibles par icônes et textes.

## 8. Son

Sons courts (moins de 400 ms), synthétisés, désactivables : frappe, erreur, combo (note qui monte), K.O., entrée de boss. Chaque boss a un motif musical distinct.

Voix : emplacements prévus pour des répliques enregistrées plus tard, avec le nom de fichier `voix/<personnage>-<évènement>-<n>.mp3` (évènements : `reussite`, `faute`, `marque`, `combo`, `defaite`, `entree`). Si le fichier manque, le jeu affiche seulement la bulle.

## 9. Répliques

- Le ton est piquant, mordant, sans mollesse : **on se moque de l'erreur, jamais de l'élève**. Les piques visent le participe oublié, l'homophone déguisé, la terminaison de travers ; jamais la personne, son intelligence ou ses habitudes.
- Chaque personnage a ses propres répliques par moment (bonne réponse, pique sur la faute adverse, sa propre faute, combo, concession, K.O.) ; les phrases génériques du gagnant visent aussi la faute, pas l'adversaire.
- Le perdant parle de plus en plus wesh à mesure qu'il perd de la vie : soutenu (vie pleine) → relâché (« frère », « tkt ») → wesh léger → wesh (« wallah », « c'est dead ») → full wesh, en orthographe massacrée, à partir de 20 % de vie et au K.O. Une jauge « Langue » sous chaque barre de vie rend la progression visible. Le gagnant parle en français soutenu.
- Toutes les répliques sont inventées pour le jeu. Les écrivains-coachs parlent en leur nom, sans mention ajoutée.

## 10. Pédagogie visible

- **La règle passe avant le spectacle** : la carte règle reste lisible, sans effet par-dessus.
- **Indice gradué** : trois niveaux, jamais la réponse : 1) rappel de la règle du cours, 2) méthode adaptée à la question (ex. pour les homophones, les tests de remplacement des mots proposés), 3) une mauvaise réponse est retirée (seulement s'il en reste au moins deux). Chaque indice coûte 1 point de combo ; à combo nul, il « gèle » la prochaine bonne réponse.
- **Mode prédiction** : avant de voir les choix, l'élève s'engage (« Je suis sûr·e » / « J'hésite ») ; en solo il peut écrire sa réponse (+5 si elle est juste). Temps de réponse rallongé de 8 s.
- **Transfert** : après une erreur, la même règle revient deux questions plus tard dans un autre contexte (SMS, recette, notice, article…), étiquetée « Transfert ».
- **Pièges assumés** : annoncés (« Piège assumé ! »), environ une question sur quatre hors niveau Boss ; si l'élève tombe dedans, pas de moquerie : son personnage dit que c'est ainsi qu'on apprend, et l'adversaire ne frappe qu'à moitié.
- **Journal de bord enseignant** : chaque réponse est enregistrée sur l'appareil (thème, résultat, temps, indices, engagement, confiance, transfert, piège). Synthèse par thème, calibration « sûr / hésite », export CSV (tableur) ou JSON, et tâche de transfert différée imprimable (avec corrigé séparé) construite sur les thèmes les plus ratés.
- **Erreurs** : visibles mais jamais humiliantes. Pas de rire enregistré, pas de mot dévalorisant.

## Planches dessinées (validées le 15 décembre)

Les personnages et les écrivains coachs sont désormais des **planches dessinées**, quatre poses chacun, découpées sur fond transparent comme pour Bit Clash : `sprites/<id>-<pose>.webp`, manifeste `sprites/poses.js` (taille, point d'ancrage aux pieds, sommet de la tête).

- Personnages (repos, attaque, touché, K.O.) : Quasimodo (version Hugo : bure brune à capuche, cheveux bruns, cloche de bronze), Cyrano, Tartuffe, Arsène Lupin, Gavroche, Esmeralda (avec Djali), Candide, d'Artagnan, Milady, Carmen, La Diva (planche v3). Échelle commune : un personnage au repos fait 480 px de haut (Quasimodo 450, voûté, Gavroche 430, Candide 460, Esmeralda 470, Milady et Carmen 500, La Diva 610 avec sa perruque sculpturale).
- Poses **victoire** (lauriers dessinés sur le personnage) et **défaite** (bonnet d'âne dessiné sur le personnage) pour les 11 duellistes, découpées des planches du 15 décembre ; rien n'est superposé en SVG. Personnages à chapeau (Cyrano, d'Artagnan, Lupin, Milady) : lauriers autour du chapeau, chapeau tombé et bonnet à la place. Victoire affichée quand le personnage mène de 15 points de vie ou plus, défaite quand il est mené de 40 ou plus. Planches coupées à la taille (Quasimodo, Cyrano, Tartuffe, Milady, Carmen, La Diva) : fondu en bas de la découpe, poses victoire/défaite à mi-corps pour ces six personnages, à régénérer en pied avec le même costume que le repos (décision du 15 décembre au soir : personnages en pied, costumes cohérents partout). Esmeralda (patchwork → rouge et or) et Gavroche (brun → gilet vert, pantalon gris-bleu) : victoire/défaite recoloriées le 15 décembre au soir pour retrouver le costume du repos.
- Écrivains coachs (repos, encouragement, réaction à l'erreur, applaudissement) : Hugo, Molière, Voltaire, Dumas, Rostand, Mérimée, Maurice Leblanc, Flaubert, Baudelaire. Coach par thème : homophones → Molière, participe passé → Hugo, complément du nom → Voltaire, figures de style → Rostand, accords piégeux → Leblanc, conjugaison → Dumas, classes et fonctions → Flaubert ; contre Carmen → Mérimée, contre Milady → Dumas, contre La Diva → Baudelaire. Ils apparaissent dans la carte « Règle » (erreur ou applaudissement, avec une bulle) et dans les indices (encouragement). Leurs répliques sont inventées, « dans l'esprit de » chaque auteur, et le disent.
- **Vie en continu** : respiration et balancement permanents, petit saut quand on choisit une réponse ou qu'on s'engage, tension quand le temps baisse (respiration accélérée, frisson, goutte de sueur). Tout s'arrête en mode « Animations réduites ».

## Choix des duellistes et bios

Écran « Choisis ton duelliste » (bouton « Choisir · bio » sur chaque carte de la ligne Duellistes) : tout le roster avec portrait dessiné, thème de prédilection, coup spécial et bio. Jouables : Quasimodo, Cyrano, Tartuffe, Arsène Lupin, Gavroche, Esmeralda, Candide, d'Artagnan, Milady, Carmen, et La Diva une fois débloquée (avant : silhouette et « ? »). En solo aux niveaux Difficile et Boss, l'adversaire reste imposé (Milady, Carmen, La Diva).

Ton des bios et des répliques : piquant et mordant, sans mollesse ; on se moque de l'erreur, jamais de l'élève.

## Lecture guidée (rythme, charge cognitive)

Une information à la fois, et pas de chrono avant que le joueur ait compris la tâche :
1. **Étape 1/2 · Consigne** : thème et consigne seuls, en grand (« Complément du nom · Quelle est la fonction du groupe en MAJUSCULES ? »). Les bandeaux « Transfert » et « Piège assumé » s'affichent ici, avec une phrase d'explication, au lieu de clignoter par-dessus le combat. Bouton « Suivant › ».
2. **Étape 2/2 · La phrase** : la phrase seule, la consigne en rappel discret. Bouton « Prêt ! ▶ ».
3. **Réponses + chrono** : les choix n'apparaissent qu'après « Prêt », et le chrono démarre à ce moment-là (le cadran reste grisé pendant la lecture).

À deux (même téléphone, clavier, en ligne), le chrono part quand les deux sont prêts ; si l'un est prêt et l'autre traîne, il part tout seul au bout de 20 s, avec le décompte affiché. Au clavier, n'importe quelle touche du joueur fait avancer. En ligne, l'invité envoie « prêt » à l'hôte, qui lance le chrono sur les deux téléphones en même temps. Les temps de réponse du journal enseignant sont mesurés depuis « Prêt ».

## Interlude « Insta-grammaire »

Entre deux duels (Revanche ou nouveau combat depuis le menu, jamais pendant un combat, donc aucun chrono touché ; pas en mode en ligne), un court interlude de 20 à 30 s :
1. Un ado scrolle « Scrollo », un fil de réseau social inventé (aucun logo ni nom réel) : trois posts aux légendes fautives, le temps d'écran grimpe.
2. Bascule (glitch) : « Et si, au lieu de scroller… tu corrigeais ? » L'appli devient **Insta-grammaire**.
3. Trois posts à corriger en un toucher (homophones, participe passé, accords, figures de style, complément du nom), avec explication piquante et cœur si c'est juste.
4. Retour au duel.

Bouton « Passer › » à tout moment (ou Échap / Entrée au clavier). 14 posts dans la banque, tirés au hasard.

## Visages animés (rigs OpenBone)

Planches en couches d'Emmanuel (15 décembre), découpées et montées en rigs **OpenBone** (licence MIT), exportés en atlas WebP + JSON dans `faces/`. Le lecteur web OpenBone est embarqué (`faces/openbone-player.js`, licence dans `faces/LICENSE-openbone.txt`) : aucun appel extérieur, zéro token.

- **Couches** (tête vierge + blancs, pupilles, paupières mi-closes et fermées, bouches fermée/parole/panique, sourcils neutre/inquiet/content, têtes lauriers et bonnet d'âne) : Quasimodo, Cyrano, Tartuffe, Arsène Lupin, Milady, Carmen, La Diva ; coachs Hugo, Molière, Voltaire, Dumas, Rostand, Leblanc, Baudelaire.
- **Visages entiers** (on change d'expression image par image) : Gavroche, Esmeralda, Candide, d'Artagnan ; coachs Mérimée, Flaubert.
- 20 personnages sur 20 animés (planches régénérées du 15 décembre au soir pour Cyrano, Lupin, La Diva, Voltaire, Rostand). Têtes manquantes intégrées le 15 décembre au soir : Cyrano lauriers autour du chapeau à plume, Lupin bonnet d'âne à longues oreilles (monocle conservé), rigs et atlas mis à jour, transitions tenue 0/1/2 complètes pour les deux.

Machine à états `visage` : entrées `talk` (la bouche parle tant que la bulle est affichée), `mood` (0 calme, 1 inquiet, 2 panique, 3 soulagé), `tenue` (0 normal, 1 lauriers, 2 bonnet d'âne), `lookX`/`lookY` (regard). Clignement automatique. Le stress monte quand la vie baisse et quand le chrono passe sous 30 % (panique sous 3 s) ; un coup reçu fait paniquer un instant, un coup porté soulage. Lauriers à 15 points d'avance, bonnet d'âne à 40 de retard ; en fin de partie, lauriers et soulagement pour le gagnant, bonnet d'âne pour le perdant.

Où : médaillons ronds sous chaque barre de vie pendant le duel, portraits de l'écran « Choisis ton duelliste », coach de la carte Règle (il parle pendant sa bulle, inquiet après une erreur, content après une bonne réponse).


## 15 décembre soir — visages et corps animés, Instagrammaire
- Rigs OpenBone recalibrés : tête taillée dans le sprite du personnage lui-même (même costume), pièces paupières/pupilles/sourcils/bouches redessinées propres, lecteur MIT, machines à états talk/mood/tenue/lookX/lookY. Médaillons en OpenBone, overlay visage mesuré sur le corps en pied.
- Corps animés en code réutilisable, zéro génération ensuite : respiration, balancement, saut à la réponse, tension, attaque, touché, trébuchement, K.O., victoire qui saute, défaite affaissée.
- Poses victoire/défaite en pied pour Quasimodo, Cyrano, Tartuffe, Milady, Carmen, La Diva (Carmen victoire : repos en pied + lauriers dessinés, génération refusée par l'outil).
- Interlude Instagrammaire (pas Insta-grammaire) : une info à la fois, bouton Suivant, Passer toujours visible, notifications vivantes (cœur, la prof a liké, mention), logo original dégradé appareil photo stylisé + texte Instagrammaire, aucun logo Instagram copié.
