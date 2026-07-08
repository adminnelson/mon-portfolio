/* ============================================================
   MAIN.JS — comportements et interactions générales du site
   ============================================================
   Ce fichier gère : le préchargeur, l'effet de flou du header au
   scroll, le menu mobile, le défilement doux, la mise en avant du
   lien de navigation actif, les animations d'apparition au scroll,
   les barres de compétences animées, les filtres de projets et la
   validation du formulaire de contact.

   Rappel pour débutant :
   - Un commentaire JS sur une ligne commence par //
   - Un commentaire JS sur plusieurs lignes est entre /* et * /
   - "const" déclare une variable qui ne sera jamais réaffectée
   - "document.getElementById('x')" récupère l'élément HTML dont
     l'attribut est id="x"
   - "document.querySelectorAll('.x')" récupère TOUS les éléments
     qui ont la classe "x" (sous forme de liste)
============================================================ */

/* On enveloppe tout le fichier dans une fonction immédiatement
   exécutée : (function () { ... })();
   Cela crée un espace privé pour nos variables, afin qu'elles
   n'entrent pas en conflit avec d'autres scripts de la page.
   'use strict' active un mode plus strict de JavaScript qui aide
   à repérer des erreurs (ex: variable non déclarée). */
(function () {
  'use strict';

  /* ============================================================
     1. PRÉCHARGEUR — on le cache une fois la page bien chargée
     ============================================================
     'load' se déclenche quand TOUTE la page a fini de charger
     (images comprises), contrairement à 'DOMContentLoaded' qui se
     déclenche dès que le HTML est prêt mais avant les images. */
  window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      // petit délai de 300ms pour laisser le temps de voir l'animation
      // avant qu'elle ne disparaisse (sinon ça clignote trop vite)
      setTimeout(() => preloader.classList.add('is-hidden'), 300);
    }
  });

  /* ============================================================
     2. HEADER — devient flou/opaque dès qu'on scrolle un peu
     ============================================================ */
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');

  // Cette fonction est appelée à chaque scroll pour mettre à jour
  // l'apparence du header et la visibilité du bouton "retour en haut"
  function onScroll() {
    const scrolled = window.scrollY > 12; // true si on a scrollé de plus de 12 pixels
    // classList.toggle(classe, condition) : ajoute la classe si condition=true,
    // la retire si condition=false. Pratique pour éviter un if/else.
    header.classList.toggle('is-scrolled', scrolled);
    backToTop.classList.toggle('is-visible', window.scrollY > 500);
  }

  // { passive: true } indique au navigateur qu'on ne va jamais annuler
  // le scroll dans cette fonction, ce qui améliore les performances
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // on appelle la fonction une première fois immédiatement,
              // au cas où la page s'ouvrirait déjà scrollée (ex: retour en arrière du navigateur)

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // remonte en haut de la page en douceur
  });

  /* ============================================================
     3. MENU MOBILE — ouverture/fermeture du hamburger
     ============================================================ */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  // petite fonction réutilisable pour fermer le menu (appelée à plusieurs endroits)
  function closeMobileMenu() {
    mobileMenu.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false'); // informe les lecteurs d'écran que le menu est fermé
  }

  hamburger.addEventListener('click', () => {
    // .toggle() sans deuxième argument bascule la classe : l'ajoute si absente, la retire si présente
    // et RENVOIE true/false selon le nouvel état, qu'on récupère dans isOpen
    const isOpen = mobileMenu.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', String(isOpen)); // String(true) => "true"
  });

  // quand on clique sur un lien du menu mobile, on ferme automatiquement
  // le menu (sinon il resterait ouvert après avoir changé de section)
  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* ============================================================
     4. DÉFILEMENT DOUX vers les ancres (liens du type #section)
     ============================================================
     Même si le CSS a déjà "scroll-behavior: smooth", on gère ici
     le défilement en JavaScript pour pouvoir décaler l'arrivée
     de la hauteur du header (sinon le titre de la section serait
     caché DERRIÈRE le header fixe). */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    // 'a[href^="#"]' = sélectionne tous les liens <a> dont l'attribut
    // href COMMENCE PAR le caractère #
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId.length <= 1) return; // ignore les liens href="#" tout seuls (sans cible réelle)

      const target = document.querySelector(targetId); // ex : document.querySelector('#apropos')
      if (!target) return; // si la section n'existe pas, on ne fait rien de spécial

      e.preventDefault(); // empêche le saut brutal par défaut du navigateur
      // calcule la position de la section, moins la hauteur du header (74px)
      // pour que le titre ne soit pas masqué derrière la barre fixe
      const offset = target.getBoundingClientRect().top + window.scrollY - 74;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });

  /* ============================================================
     5. NAVIGATION ACTIVE — surligne le lien de la section visible
     ============================================================
     On utilise ici un "IntersectionObserver" : un outil natif du
     navigateur qui nous PRÉVIENT automatiquement quand un élément
     entre ou sort de la zone visible à l'écran, sans avoir à
     recalculer nous-mêmes les positions à chaque scroll (beaucoup
     plus performant qu'une vérification manuelle). */
  const sections = document.querySelectorAll('main section[id]'); // toutes les <section> qui ont un id
  const navLinks = document.querySelectorAll('.nav__link');

  const navObserver = new IntersectionObserver(
    (entries) => {
      // "entries" = liste des sections dont la visibilité vient de changer
      entries.forEach((entry) => {
        if (entry.isIntersecting) { // true = cette section est actuellement visible dans la zone définie
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            // on active uniquement le lien dont le href correspond à cette section
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    // rootMargin réduit artificiellement la zone de détection : on considère
    // qu'une section est "active" quand elle occupe la bande centrale de l'écran
    // (on ignore les 40% du haut et 55% du bas de l'écran)
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  );
  sections.forEach((section) => navObserver.observe(section)); // on demande à surveiller chaque section

  /* ============================================================
     6. SCROLL REVEAL — apparition en douceur des éléments .reveal
     ============================================================
     Le CSS place déjà les éléments .reveal en opacity:0 (invisibles).
     Ici, dès qu'un élément .reveal entre dans l'écran, on lui ajoute
     la classe .is-visible, ce qui déclenche la transition CSS
     définie dans style.css (fondu + léger glissement vers le haut). */
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // observer.unobserve() arrête de surveiller cet élément une fois révélé :
          // inutile de continuer à vérifier un élément déjà apparu, ça évite du travail inutile
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 } // se déclenche dès que 15% de l'élément est visible à l'écran
  );
  revealElements.forEach((el) => revealObserver.observe(el));

  /* ============================================================
     7. BARRES DE COMPÉTENCES ANIMÉES
     ============================================================
     Chaque barre (.skill-bar__fill) a un attribut data-value="90"
     dans le HTML. Par défaut sa largeur CSS est 0. Quand la barre
     devient visible à l'écran, on lit sa valeur cible et on met à
     jour sa largeur en JavaScript : la transition CSS "width 1.4s"
     définie dans style.css se charge ensuite d'animer le remplissage. */
  const skillFills = document.querySelectorAll('.skill-bar__fill');
  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const value = el.getAttribute('data-value') || 0; // ex : "90"
          // requestAnimationFrame attend que le navigateur soit prêt à dessiner
          // la prochaine image avant de changer le style : ça garantit que la
          // transition CSS parte bien de 0% et ne "saute" pas directement à la valeur finale
          requestAnimationFrame(() => { el.style.width = `${value}%`; });
          observer.unobserve(el); // on ne l'anime qu'une seule fois
        }
      });
    },
    { threshold: 0.4 } // se déclenche quand 40% de la barre est visible
  );
  skillFills.forEach((el) => skillObserver.observe(el));

  /* ============================================================
     8. FILTRES DE PROJETS
     ============================================================
     Chaque bouton de filtre a un attribut data-filter (ex: "telecom").
     Chaque carte de projet a un attribut data-category listant
     (séparées par des espaces) toutes les catégories auxquelles
     elle appartient (ex: data-category="dev telecom"). */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const filtersEmpty = document.getElementById('filtersEmpty');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // on retire la classe "active" de TOUS les boutons...
      filterButtons.forEach((b) => b.classList.remove('active'));
      // ...puis on l'ajoute uniquement sur le bouton qui vient d'être cliqué
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter'); // ex : "telecom" ou "all"
      let visibleCount = 0; // compte le nombre de projets affichés, pour savoir si le résultat est vide

      projectCards.forEach((card) => {
        const categories = card.getAttribute('data-category') || '';
        // "all" affiche tout ; sinon on vérifie si la catégorie choisie fait partie
        // de la liste des catégories de la carte (categories.split(' ') transforme
        // la chaîne "dev telecom" en tableau ["dev", "telecom"])
        const match = filter === 'all' || categories.split(' ').includes(filter);
        card.style.display = match ? '' : 'none'; // '' = valeur CSS par défaut (affiché), 'none' = caché
        if (match) visibleCount++;
      });

      // si aucun projet ne correspond au filtre, on affiche le message "aucun résultat"
      filtersEmpty.hidden = visibleCount !== 0;
    });
  });

  /* ============================================================
     9. FORMULAIRE DE CONTACT — validation + simulation d'envoi
     ============================================================ */
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  // Vérifie qu'UN SEUL champ est valide, et met à jour son affichage d'erreur.
  // Renvoie true (valide) ou false (invalide).
  function validateField(field) {
    const group = field.closest('.form-group'); // remonte au parent .form-group le plus proche
    let valid = field.value.trim().length > 0; // .trim() retire les espaces avant/après : un champ rempli uniquement d'espaces est considéré comme vide

    // Pour le champ email, en plus d'être rempli, on vérifie qu'il a une forme
    // valide grâce à une expression régulière (regex) simple :
    // "quelque chose" + @ + "quelque chose" + . + "quelque chose"
    if (field.type === 'email' && valid) {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
    }

    group.classList.toggle('has-error', !valid); // affiche le message d'erreur si invalide
    return valid;
  }

  if (form) {
    // on ajoute la validation en "live" : dès qu'on quitte un champ (blur)
    form.querySelectorAll('input, textarea').forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      // et si l'utilisateur corrige un champ déjà en erreur, on revalide
      // en direct pendant qu'il tape, pour faire disparaître l'erreur dès que possible
      field.addEventListener('input', () => {
        if (field.closest('.form-group').classList.contains('has-error')) {
          validateField(field);
        }
      });
    });

    // Gère l'envoi du formulaire
    form.addEventListener('submit', (e) => {
      e.preventDefault(); // empêche le rechargement de page par défaut d'un <form>
      formSuccess.hidden = true; // cache un éventuel ancien message de succès

      // Array.from() transforme la liste de champs en vrai tableau JavaScript
      // pour pouvoir utiliser .map() et .every()
      const fields = Array.from(form.querySelectorAll('input, textarea'));
      // on valide TOUS les champs (même si l'un d'eux est déjà invalide,
      // pour que TOUS les messages d'erreur s'affichent d'un coup)
      const allValid = fields.map(validateField).every(Boolean);
      if (!allValid) return; // si au moins un champ est invalide, on arrête l'envoi ici

      submitBtn.classList.add('is-loading'); // affiche le petit spinner de chargement
      submitBtn.disabled = true; // empêche de cliquer plusieurs fois pendant l'envoi

      // ⚠️ Ceci est une SIMULATION d'envoi avec un simple délai (setTimeout).
      // Pour un vrai envoi de message, il faudra remplacer ce bloc par un
      // appel à un vrai service (ex : Formspree, EmailJS, ou ton propre serveur).
      setTimeout(() => {
        submitBtn.classList.remove('is-loading');
        submitBtn.disabled = false;
        formSuccess.hidden = false; // affiche le message "Message envoyé !"
        form.reset(); // vide tous les champs du formulaire
      }, 1400); // 1400 millisecondes = 1,4 seconde, pour simuler un temps de chargement réaliste
    });
  }

})();
