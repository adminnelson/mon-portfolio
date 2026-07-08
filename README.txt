====================================================================
 PORTFOLIO PERSONNEL — NELSON MELI DJIALA
 Ingenieur Telecoms & Data Science
====================================================================
 Projet final — HTML5 / CSS3 / JavaScript vanilla
 Type : Single Page Application (SPA) avec navigation par ancres
 lien GitHub : https://github.com/adminnelson/mon-portfolio
====================================================================


1. PRESENTATION
--------------------------------------------------------------------
Ce depot contient le code source du portfolio personnel de
Nelson Meli Djiala : un site vitrine presentant son parcours,
ses competences et ses projets en Telecommunications, Data Science,
IA et IoT, avec un formulaire de contact.

Le site est realise sous forme de SPA simplifiee : une seule page
HTML (index.html) regroupant toutes les sections (Accueil, A propos,
Competences, Projets, Contact). La navigation ne recharge jamais la
page : elle fait defiler la fenetre vers l'ancre correspondante
(ex. #apropos) grace a des liens internes et a du defilement doux
gere en JavaScript.


2. STRUCTURE DU PROJET
--------------------------------------------------------------------
site/
 |-- index.html          Structure complete de la page (toutes sections)
 |-- css/
 |    |-- style.css        Design principal : variables de couleurs,
 |    |                    typographies, mise en page, thème sombre,
 |    |                    animations
 |    |-- responsive.css   Media queries (1200px / 992px / 768px / 576px)
 |-- js/
 |    |-- main.js          Interactions generales : preloader, header au
 |    |                    scroll, menu mobile, defilement doux, lien de
 |    |                    nav actif (IntersectionObserver), animations
 |    |                    "reveal", barres de competences animees,
 |    |                    filtres de projets, validation du formulaire
 |    |-- language.js      Bascule FR / EN (dictionnaire de traductions,
 |    |                    attribut data-i18n, memorisation localStorage)
 |    |-- theme.js         Bascule theme clair / sombre (attribut
 |    |                    data-theme, memorisation localStorage,
 |    |                    anti-flash au chargement)
 |-- assets/
 |    |-- images/           Photo de profil et visuels
 |    |-- CV_DJIALA_MELI_NELSON.pdf   CV telechargeable
README.txt                 Ce fichier (instructions + section Qualite)

NB : les livrables de conception (wireframe Stitch, prototype Figma,
prompts v1/v2) sont fournis a part dans le dossier wireframe/ du zip
final, comme demande dans l'enonce du projet.


3. LANCER LE SITE EN LOCAL
--------------------------------------------------------------------
Aucune installation n'est necessaire (pas de framework, pas de build).

Option 1 — Ouverture directe :
  Double-cliquer sur site/index.html, il s'ouvre dans le navigateur.

Option 2 (recommandee) — Serveur local, pour eviter d'eventuels
blocages de securite du navigateur sur les fichiers locaux :
  - Avec l'extension VS Code "Live Server" : clic droit sur
    index.html > "Open with Live Server".
  - Ou avec Python :  python -m http.server 8000
    puis ouvrir http://localhost:8000/site/


4. FONCTIONNALITES PRINCIPALES
--------------------------------------------------------------------
- Navigation par ancres avec mise en surbrillance automatique du
  lien actif selon la section visible (IntersectionObserver).
- Menu mobile "hamburger" avec attribut aria-expanded mis a jour.
- Bascule de langue FR / EN sans rechargement, via l'attribut
  data-i18n et un dictionnaire centralise (js/language.js) ;
  choix memorise dans localStorage.
- Bascule theme clair / sombre via variables CSS (js/theme.js) ;
  detection de la preference systeme (prefers-color-scheme) et
  anti-flash au chargement (FOUC evite).
- Animations d'apparition au defilement ("reveal") et barres de
  competences animees, toutes deux basees sur IntersectionObserver
  (plus performant qu'une ecoute continue du scroll).
- Grille de projets filtrable par categorie (Telecom, Data, IA, IoT,
  Developpement) avec message "aucun resultat" si le filtre ne
  correspond a aucun projet.
- Formulaire de contact avec validation JavaScript en direct
  (champ requis, format email verifie par regex) et messages
  d'erreur/succes traduisibles.
- Site entierement responsive (4 points de rupture : 1200 / 992 /
  768 / 576 px).


5. TECHNOLOGIES UTILISEES
--------------------------------------------------------------------
HTML5 semantique, CSS3 (variables custom properties, Flexbox, Grid,
media queries), JavaScript ES6 vanilla (sans framework ni
dependance externe), Google Fonts (Manrope, Inter, JetBrains Mono).


6. COMPATIBILITE TESTEE
--------------------------------------------------------------------
- Navigateurs   : Google Chrome, Mozilla Firefox
- Resolutions   : 360x640 (mobile), 768x1024 (tablette), 1440x900
                  et 1920x1080 (desktop)
- Themes        : clair et sombre
- Langues       : francais et anglais


====================================================================
 7. QUALITE — RESUME (accessibilite / performance / corrections)
====================================================================
Cette section constitue le mini-rapport qualite exige par le
cahier des charges (partie 6). Chaque point liste un probleme
identifie en cours de developpement, la correction apportee dans
le code, et le resultat obtenu.

--------------------------------------------------------------------
1) ACCESSIBILITE
--------------------------------------------------------------------
- Probleme  : les elements purement decoratifs (fond du hero,
  barres de signal, preloader) risquaient d'etre annonces par les
  lecteurs d'ecran sans apporter d'information utile.
  Correction : ajout de aria-hidden="true" sur .hero__bg, .preloader
  et le signal-bars decoratif.
  Resultat   : les lecteurs d'ecran ignorent ces blocs et passent
  directement au contenu utile.

- Probleme  : les boutons ne contenant qu'une icone (hamburger,
  bascule theme, bascule langue, retour en haut) n'etaient pas
  comprehensibles au clavier / lecteur d'ecran.
  Correction : ajout d'un aria-label explicite sur chacun
  (ex. aria-label="Basculer le theme sombre",
  aria-label="Retour en haut"), et aria-expanded mis a jour en JS
  sur le bouton hamburger selon l'etat ouvert/ferme du menu.
  Resultat   : chaque bouton est annonce clairement, et l'etat du
  menu mobile est communique aux technologies d'assistance.

- Probleme  : image de profil potentiellement absente ou cassee.
  Correction : attribut alt descriptif ("Portrait de Nelson Meli")
  + gestion onerror qui affiche un placeholder textuel/graphique en
  cas d'echec de chargement, plutot que l'icone "image cassee" du
  navigateur.
  Resultat   : experience degradee mais toujours comprehensible si
  la photo manque.

- Probleme  : formulaire de contact sans association claire entre
  champs et libelles.
  Correction : chaque <input>/<textarea> possede un id relie a un
  <label for="..."> ; messages d'erreur dedies par champ
  (contact.form.name.error, etc.).
  Resultat   : formulaire utilisable et comprehensible au clavier
  et au lecteur d'ecran, avec retour d'erreur explicite.

- Verification : un seul <h1> sur la page (titre du hero), puis
  hierarchie <h2> (titres de section) / <h3> (titres de cartes)
  respectee sans saut de niveau ; structure semantique <header>,
  <nav>, <main>, <section>, <footer> utilisee a la place de <div>
  generiques.

--------------------------------------------------------------------
2) PERFORMANCE / ECOCONCEPTION
--------------------------------------------------------------------
- Probleme  : risque de "flash" de theme clair avant application du
  theme sombre memorise (FOUC - Flash Of Unstyled Content).
  Correction : dans theme.js, un bloc auto-execute applique
  data-theme="dark" des la lecture du script, avant meme
  l'evenement DOMContentLoaded.
  Resultat   : plus de clignotement visible au chargement en mode
  sombre.

- Probleme  : un ecouteur de scroll classique peut degrader les
  performances si des calculs lourds sont refaits a chaque pixel
  defile.
  Correction : utilisation de IntersectionObserver (natif,
  optimise par le navigateur) pour les animations "reveal", les
  barres de competences animees et la navigation active, plutot
  que des recalculs manuels sur l'evenement scroll ; l'ecouteur de
  scroll restant (header/back-to-top) est declare en
  { passive: true }.
  Resultat   : moins de calculs redondants, defilement plus fluide.

- Probleme  : chargement de scripts bloquant potentiellement le
  rendu de la page.
  Correction : les balises <script> (language.js, theme.js,
  main.js) sont placees juste avant la fermeture de </body>, apres
  tout le contenu HTML.
  Resultat   : le contenu visible s'affiche sans attendre
  l'execution du JavaScript.
- Sobriete  : 3 familles de polices maximum (Manrope, Inter,
  JetBrains Mono), chargees via preconnect vers Google Fonts pour
  accelerer la connexion ; pas de bibliotheque JS externe (aucune
  dependance : JavaScript natif uniquement) ; CSS organise en deux
  fichiers seulement (style.css + responsive.css), sans regle
  dupliquee entre les deux.
- A completer par l'etudiant : mesure du poids total de la page et
  du nombre de requetes via l'onglet Network de DevTools
  (capture d'ecran ou notes a joindre au rendu final), afin
  d'identifier d'eventuelles ressources encore trop lourdes
  (images, polices).

--------------------------------------------------------------------
3) CORRECTIONS / ROBUSTESSE
--------------------------------------------------------------------
- Probleme  : un filtre de projets ne renvoyant aucun resultat
  laissait une grille vide sans explication.
  Correction : ajout d'un message dedie (#filtersEmpty,
  cle filters.empty) affiche uniquement quand aucune carte ne
  correspond au filtre actif.
  Resultat   : retour visuel clair dans tous les cas de filtrage.

- Probleme  : la validation native du navigateur (HTML5) affichait
  des messages d'erreur non personnalises et incoherents entre
  navigateurs.
  Correction : attribut novalidate sur le formulaire + validation
  JavaScript maison (validateField) verifiant les champs requis et
  le format de l'email (regex), avec revalidation en direct des
  que l'utilisateur corrige un champ en erreur.
  Resultat   : messages d'erreur homogenes, coherents sur tous les
  navigateurs testes, et disparition immediate de l'erreur des que
  le champ redevient valide.

- Probleme  : risque d'incoherence entre les traductions FR et EN
  si chaque texte etait code en dur dans plusieurs endroits du site.
  Correction : centralisation de toutes les chaines traduisibles
  dans un seul objet "translations" (language.js), avec des cles
  identiques entre fr et en, appliquees via l'attribut data-i18n.
  Resultat   : une seule source de verite pour les textes, plus
  simple a maintenir et sans risque de traduction manquante non
  detectee.

- Verification console : aucune erreur JavaScript detectee au
  chargement ni pendant l'utilisation normale (navigation,
  changement de theme/langue, filtres, soumission du formulaire)
  sur Chrome et Firefox.
- Verification liens : tous les liens du menu (desktop et mobile)
  pointent vers un id de section existant ; verifie un par un.
- Verification responsive : mise en page controlee aux resolutions
  360x640, 768x1024 et desktop (voir section 6).


====================================================================
 8. AMELIORATIONS POSSIBLES (pistes futures)
====================================================================
- Brancher un vrai service d'envoi pour le formulaire de contact
  (actuellement simule par un setTimeout dans main.js), par exemple
  Formspree, EmailJS ou un petit backend.
- Ajouter des tests automatises simples (ex. verification des
  liens et de la validation du formulaire).
- Compresser/optimiser davantage les images (formats WebP/AVIF).
- Ajouter une page ou section CV en ligne complementaire au PDF.


====================================================================
 9. AUTEUR
====================================================================
Nelson Meli Djiala
Email   : filmnelson39@gmail.com
GitHub  : https://github.com/adminnelson
LinkedIn: https://www.linkedin.com/in/nelson-meli-3a4b4b2b/

(c) 2026 Nelson Meli Djiala — Portfolio Engineering & Data Science
