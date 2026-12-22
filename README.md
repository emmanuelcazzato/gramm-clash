# Gramm'Clash

Un jeu de combat arcade pour réviser la grammaire française (niveau 10e) : chaque bonne réponse fait frapper ton écrivain avec sa plume géante. Celui qui mène prend des lunettes puis une couronne de laurier ; celui qui perd louche, tire la langue et finit avec le bonnet d'âne.

**Jouer en ligne : https://emmanuelcazzato.github.io/gramm-clash/** (en 3D)

Première version du jeu, toujours jouable : https://emmanuelcazzato.github.io/gramm-clash/classique/

## Le jeu en 3D

Un combat en 3D sur le parvis de la cathédrale : https://emmanuelcazzato.github.io/gramm-clash/

- La phrase est l'arme : le mot écrit part en lettres d'or, et les lettres de l'accord frappent le plus fort.
- Coup rapide : la bonne réponse. Coup lourd : la bonne réponse et sa preuve.
- Parade : relire une phrase et toucher le mot fautif, ou dire qu'il n'y a aucune faute.
- Après une erreur, la règle reste affichée jusqu'à « J'ai compris », et la même règle revient deux questions plus tard.
- La « Langue » dérape avec les coups reçus et les erreurs, de Soutenue à Full wesh.
- Les écrivains expliquent : Hugo pour le participe passé, Molière pour les homophones.
- Interlude Instagrammaire avant la revanche : photo du K.O., trois posts à corriger expliqués par un écrivain, puis sa story avec une méthode tirée des erreurs du combat. Trois sur trois donnent 25 % de pouvoir.
- Deux thèmes pour commencer : participe passé et homophones (91 questions reprises du jeu). Six personnages, un pouvoir chacun.
- Contre l'ordi, à 2 sur un écran (téléphone posé à plat ou un seul clavier), à 2 en ligne (code de 4 lettres, QR code ou lien).
- En ligne : quatre relais MQTT publics utilisés en même temps. Ils sont publics : prendre un pseudo.
- Three.js et qrcode-generator (Kazuhiko Arase), licence MIT. Tout est à la racine du dépôt.

## Thèmes (236 questions)

- Homophones (a/à, et/est, on/ont, son/sont, ou/où, ces/ses/c'est/s'est, ce/se, la/là/l'a, peu/peut/peux, quand/quant/qu'en, leur/leurs, quel/qu'elle, ni/n'y, davantage/d'avantage, sans/s'en)
- Accord du participe passé (sans auxiliaire, avec être, avec avoir et COD placé avant, verbes pronominaux, ci-joint, excepté)
- Complément du nom (et comment le distinguer du COI et du complément circonstanciel)
- Figures de style (comparaison, métaphore, personnification, hyperbole, oxymore, antithèse, litote, euphémisme, anaphore, chiasme)
- Accords piégeux (sujet inversé ou éloigné, la plupart, couleurs composées, demi, nu)
- Conjugaison (subjonctif après bien que, futur ou conditionnel, si + imparfait)
- Classes et fonctions (attribut ou COD, complément d'agent, apposition, proposition relative)

## Niveaux

- **Normal** : le jeu habituel.
- **Difficile** : temps réduit, phrases à deux pièges, 3 vies par joueur, combo qui rapporte de plus en plus mais retombe à zéro à la première erreur.
- **Boss** : 10 questions tirées des erreurs enregistrées (liste « À revoir »), une seule vie.

## Pour apprendre, pas seulement jouer

- Une seule tentative par question : une erreur bloque jusqu'à la question suivante.
- Après chaque question, la bonne réponse et la règle s'affichent.
- En fin de combat, une liste « À revoir » reprend les erreurs de chaque joueur avec la correction.
- Bouton « Revoir les règles » dans le menu.

## Modes (pensé d'abord pour iPhone)

- **Même téléphone · face à face** : le téléphone posé à plat entre les deux joueurs, en mode portrait ; la moitié du haut est retournée pour le joueur d'en face.
- **2 téléphones · en ligne** : l'un crée la partie et donne son code de 4 lettres, l'autre le tape (via PeerJS). Certains Wi-Fi d'école bloquent ce mode : la 4G marche en général.
- **Solo** : contre le Stylo Rouge.
- **Ordinateur · 1 clavier** (visible seulement sur ordinateur) : Joueur 1 répond avec A S D F, Joueur 2 avec H J K L.

Astuce iPhone : dans Safari, Partager → « Sur l'écran d'accueil » installe le jeu comme une app, en plein écran.

Réglages : thème, temps par question (30, 20 ou 12 s), durée (5 ou 10 coups pour le K.O.).
