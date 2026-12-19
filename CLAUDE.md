# L'univers de Youssouf — consignes pour les améliorations

Appli éducative pour Youssouf (5 ans), en français. Elle est installée en APK sur sa tablette Lenovo, sur le Pixel et sur le PC.

## Comment l'appli se met à jour
L'APK (android/UniversYoussouf) télécharge au démarrage `version.json` depuis
raw.githubusercontent.com (branche main). Il télécharge ensuite les fichiers qui ont changé (vérification SHA-1) et les applique au prochain retour à l'accueil.
**Après chaque modification : lancer `python3 outils/publier.py`, puis commit + push sur main.** Sans cela, rien n'arrive sur la tablette.
Changer aussi `CACHE` dans sw.js (univers-vNN) pour la version web.

## Structure
- index.html : toute l'interface. Le script principal est dans un bloc `{ ... }` : les const ($, view, esc, flag…) n'y sont pas globales. Ajouter le code DANS ce bloc.
  Le globe 3D est entre /*GLOBE-START*/ et /*GLOBE-END*/ (la copie lisible est dans outils/globe-source.js).
- data.js : les contenus (pays, lettres, sons, histoires, langues…).
- emo.js : icônes vectorielles OpenMoji, style « contour dessiné » (EMO[caractère], grille 72, enveloppées dans <g transform="translate(-4.32 -4.32) scale(1.12)"> pour remplir la case ; licence CC BY-SA 4.0, crédit dans Réglages parents). Les chiffres en carré (1️⃣…8️⃣) restent en Fluent Emoji. Un emoji absent d'EMO s'affiche en emoji système : l'ajouter depuis @iconify-json/openmoji (même enveloppe).
- L’explorateur « comme Google Earth » (MapLibre, carte/) est entre /*EXPLORER-START*/ et /*EXPLORER-END*/ (copie dans outils/explorer-source.js). Il utilise internet : OpenFreeMap, satellite Esri, Wikipédia, Nominatim. Les monuments racontés sont dans monuments.js (MONU).
- L’espace de jeux est entre /*JEUX-START*/ et /*JEUX-END*/ (copie dans outils/jeux-source.js). Attention : course() existe déjà (cours de langue), le jeu de course s’appelle courseJeu().
- L’école virtuelle (maîtresse Christel, Tibile Sara, Kassim), l’atelier de cuisine et les jeux ombres/intrus/labyrinthe/Simon sont entre /*ECOLE-START*/ et /*ECOLE-END*/ (copie dans outils/ecole-source.js). say() accepte un 5e paramètre : la hauteur de voix (pitch) de chaque personnage.
- Le parc des copains (Youssouf, Tibile Sara, Kassim : toboggans, balançoire, bascule, tourniquet, bac à sable, lac et canards) est entre /*PARC-START*/ et /*PARC-END*/ (copie dans outils/parc-source.js).
- Le cinéma des découvertes (40 vidéos libres Wikimedia Commons, lues en streaming) : données dans videos.js (VIDEOS), code entre /*VIDEOS-START*/ et /*VIDEOS-END*/ (copie dans outils/videos-source.js). Progression : localStorage uy_videos.
- Musique d'ambiance : MUS (musique/chanson1-4.mp3, les chansons de Youssouf adoucies). Elle se baisse toute seule pendant say() et se coupe pendant les vidéos. Bouton 🎵 (#bMus), volume dans Réglages parents (uy_musvol), on/off uy_musique.
- Emojis : svgOf() renvoie une <img> (URL blob mise en cache) au lieu d'un gros SVG en ligne : c'est ce qui rend l'appli fluide. Ne pas revenir aux SVG en ligne.
- Accueil : catégories (champ k de SECTIONS : jouer, apprendre, decouvrir, creer, regarder), cartes « À la une », bouton « Continuer » (uy_last), barre de navigation #dock (cachée sur les écrans plein écran via body.nodock dans heroize()).
- Version PC : pc/ n'est pas dans ce dépôt. Le lanceur PC « Gardien de Youssouf » (contrôle parental : temps par jour, horaires, pauses, historique, code parent) est dans outils/lanceur-verrouille.ps1.
- Mon corps (anatomie : dehors, dedans, jeu « montre-moi ») est entre /*CORPS-START*/ et /*CORPS-END*/ (copie dans outils/corps-source.js).
- Les métiers (16 fiches METIERS : lieu, outils, mission « touche 5 choses », jeu des outils, devinettes) : code entre /*METIERS-START*/ et /*METIERS-END*/ (copie outils/metiers-source.js). Missions réussies : uy_metiers (liste de clés). METPROCHE = métiers jamais proposés ensemble dans les jeux.
- Jeux en plus (tri des déchets, marchande, cris d’animaux, petit→grand, pêche aux nombres, météo, morpion) entre /*JEUX2-START*/ et /*JEUX2-END*/ (copie outils/jeux2-source.js). Le labyrinthe a 10 niveaux (LABLV, progression uy_labniv).
- L’atelier de cuisine : 50 recettes dans recettes.js (RECETTES) avec des gestes animés (wash, add, cut, mix, whisk, pour, knead, spread, shape, oven, pan, boil, mixer, cold, wait) ; PLATS = vraies photos de plats (France, Sénégal, Mauritanie), Wikimedia Commons. Recettes faites : uy_cuisine.
- Petite Lune : l’appli complète « Les 1000 histoires de Petite Lune » est dans petitelune/ (index.html + audio/*.mp3 en voix humaine), ouverte dans une iframe par contes(). Sur Android, sa voix passe par window.__plSay (le narrateur de l’appli). Les anciennes histoires de l’univers sont dans contesUnivers().
- Ousmane est le 4e copain de classe (PERSOS.ousmane), aussi au parc.
- Soninké : SONINKE / SONINKE_THEMES dans data.js, d’après le LLACAN-CNRS, l’ASAWAN, Soninkara et la page Facebook « Xanlango Snk » (thèmes 7 à 11). Nouveaux thèmes À LA FIN (corrections des parents rangées par numéro uy_lang_sk_tN). Ne pas changer l’orthographe d’un mot existant sans raison : les voix enregistrées par la famille sont rangées par mot.
- La maison de Youssouf en 3D (deux étages, jardin potager, balcon ; chaque pièce mène à une partie de l’appli) est entre /*MAISON-START*/ et /*MAISON-END*/ (copie outils/maison-source.js). Refaite en déc. 2026 en style dessin animé : maison3D(T3, conteneur, style, {onRoom}) — matériaux toon + contours, ombres douces, façade qui s’ouvre en deux comme une maison de poupée, caméra douce. Style « savane » (maison sahélienne, choisi par le papa) par défaut ; « poupee » et « ile » existent aussi (localStorage uy_maison_style). three-lite.js (three 0.187) a été reconstruit avec plus d’exports : MeshToonMaterial, DataTexture, ExtrudeGeometry, Shape, CapsuleGeometry, InstancedMesh, Object3D, Sprite, PCFSoftShadowMap, etc. (garder tous les anciens exports).
- Voix Azure : AZ (clé, région et voix dans localStorage uy_azure, réglées dans Réglages parents ; jamais de clé dans le dépôt). say() passe par AZ si une clé est là, sinon sayLocal() (voix de l’appareil). Les audios sont gardés dans IndexedDB univers_tts.
- planetes/*.jpg : textures Solar System Scope (CC BY 4.0), affichées en 3D par planet3D().
- geolib.js (d3-geo + topojson), globe-data.js (frontières, noms FR), three-lite.js (three.js), globe/*.jpg (images NASA Blue Marble).
- La navigation se fait avec go(fonction, argument). La voix se fait avec say(texte, callback, "fr-FR", vitesse). Les étoiles se donnent avec addStar().

## Règles
- Contenu adapté à un enfant de 5 ans, phrases courtes, tout est lu à voix haute.
- Pas de personnages ni de marques protégés (Disney, Pokémon…), pas de photos de personnes réelles.
- Garder les données des enfants (localStorage uy_*, IndexedDB univers_photos) : ne jamais changer leur format sans migration.
- Tester avec Playwright (node --check sur le script, puis capture d'écran) avant de pousser.
- Ne rien casser du verrouillage (lockOn, AndroidApp) ni des voix enregistrées par le parent.
- Wolof : WOLOF / WOLOF_THEMES dans data.js (29 thèmes ; les nouveaux thèmes s’ajoutent À LA FIN, car les corrections des parents sont rangées par numéro de thème uy_lang_wo_tN). Alphabet et lecture d’après le manuel CI « Njàng » (CC BY 4.0 IGO). Thème 32 « À table au Sénégal » d’après la page Facebook « Apprendre le Wolof » (Ludovic Baron, 59 K abonnés ; surtout des vidéos, peu de texte). Thèmes 33 « Ce que je ressens », 34 « Ma semaine » et 35 « Saluer comme à Ndar » d’après la page Facebook « Wolof Ak Becks Prof ».
- Sur Android (AndroidApp/AndroidTTS) le globe 3D est retiré (trop lent) : globe() renvoie vers monde().
- Langue de l’appli : UIL (uy_uilang fr/wo/sk, traductions des parents uy_uitr_wo / uy_uitr_sk « français = traduction »), remplace les textes affichés via un MutationObserver ; .noTr pour exclure.
- Thèmes : « Savane » par défaut (body.th-savane), « Pastel doux » (body.th-pastel), « Nuit bleue » (aucune classe). CSS « THÈME SAVANE » et « THÈME PASTEL DOUX » à la fin du gros bloc <style> (avant </style> après .hcard), posé par un petit script juste après <body> ; choix parents uy_theme (savane / pastel / nuit) dans Réglages parents (.thbt). Les nouveaux fonds sombres doivent avoir leur version body.th-savane et body.th-pastel.
- Design 2027 (logo, écran de démarrage, vague au toucher, entrées en cascade, nuages/ballon/étoiles filantes de l’accueil) : CSS « DESIGN 2027 » juste avant <div id="mod">, JS entre /*DESIGN27-START*/ et /*DESIGN27-END*/. Logo : logo.svg (+ icon-*.png, univers.ico, univers-verrou.ico régénérés depuis le même dessin).
- Grand écran PC : bigText() (appelé par heroize) agrandit #view avec CSS zoom (auto = largeur/1000, max 2,2) sauf accueil, écrans nodock et pages avec canvas ; réglage parents uy_zoom (auto/1/1.3/1.6/2). main.zm ajuste la largeur.
- La télé de Youssouf : tvKids() (accueil, catégorie regarder) ; TV = Netflix seulement (YouTube Kids retiré à la demande du papa, déc. 2026 ; Netflix refuse l’iframe). Sur le PC verrouillé (?pc=verrou) tvOpen() charge le site dans la fenêtre de l’univers ; le Gardien affiche une maison 🏠 (en bas à gauche) qui relance l’univers. Ailleurs : fenêtre popup. La connexion du parent reste dans le profil Edge de l’univers.
- PC (déc. 2026) : l’univers s’ouvre TOUJOURS verrouillé (fenêtre --app --start-fullscreen + clavier bloqué par KioskHook ; PAS --kiosk, qui est InPrivate et efface connexions et localStorage ; Ctrl+Maj+Q + code parent), démarre avec Windows (clé Run GardienYoussouf, posée une fois : verrou-auto.done), règles du temps désactivées (actif=false, réactivables dans l’espace parent).
- Pronoms illustrés : pronSVG(p) (p = 0 je … 5 ils/elles) dessine des enfants qui se montrent du doigt avec des flèches ; PRON_DIT = la phrase lue. Utilisés dans verbe(), jeuConj() et la leçon « Les pronoms » (.pronrow .prc).
- Personnages : persoSVG(k) dessine Youssouf, Christel, Sara, Kassim, Ousmane (dégradés, yeux qui clignent .eye).
- Le Hibou Savant : GEM (dans DESIGN27). Ordre des IA : Jarvis (FreeLLMAPI sur le PC, API OpenAI http://127.0.0.1:31415/v1, clé unifiée uy_gemini.jk, modèle jm « auto », adresse ju) → Ollama (lm/lu) → Gemini (key). Sur le PC, FreeLLMAPI doit accepter l’origine de la page : variable d’environnement utilisateur DASHBOARD_ORIGINS=null,file:// puis redémarrer FreeLLMAPI. Clé, modèle, limite/jour dans localStorage uy_gemini (Réglages parents, #gemset) ; compteur uy_gem_cnt ; historique pour les parents uy_gem_log. Bouton flottant #bAsk, bouton « Demande au Hibou » ajouté aux cartes .glcard du globe/explorateur. Jamais de clé dans le dépôt.
- Lanceur PC : un 2e clic sur l’icône écrit relance.flag (le gardien déjà lancé remet l’appli devant, ou est remplacé s’il est bloqué). Mises à jour : tout est téléchargé en .nouveau puis remplacé d’un coup.
