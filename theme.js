/* ============================================================
   THEME.JS — bascule entre thème clair et thème sombre
   ============================================================
   Principe général :
   1) Tout le design "sombre" est déjà écrit dans style.css, dans
      le bloc [data-theme="dark"]{ ... } qui redéfinit les variables
      de couleur (voir la section 1 de style.css).
   2) Ce fichier se contente d'ajouter ou de retirer l'attribut
      data-theme="dark" sur la balise <html>. Comme TOUT le CSS du
      site est écrit avec var(--couleur) plutôt que des couleurs en
      dur, le simple fait d'ajouter cet attribut suffit à changer
      l'apparence de la page entière.
   3) Le choix est mémorisé dans le localStorage du navigateur pour
      être conservé d'une visite à l'autre.
============================================================ */
(function () {
  // Clé utilisée pour enregistrer le thème choisi dans le localStorage
  const STORAGE_KEY = 'portfolio-theme';

  /* ============================================================
     applyTheme(theme) — applique et mémorise le thème choisi
     ============================================================
     "theme" vaut 'dark' ou 'light'. */
  function applyTheme(theme) {
    if (theme === 'dark') {
      // ajoute l'attribut data-theme="dark" sur <html>, ce qui active
      // le bloc de variables sombres défini dans style.css
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      // en thème clair, on retire complètement l'attribut :
      // le CSS retombe alors sur les variables par défaut définies dans :root
      document.documentElement.removeAttribute('data-theme');
    }

    // sauvegarde le choix pour la prochaine visite
    localStorage.setItem(STORAGE_KEY, theme);

    // met à jour le texte d'accessibilité du bouton (utile pour les
    // lecteurs d'écran, qui annoncent cet attribut aux utilisateurs malvoyants)
    const btn = document.getElementById('themeSwitch');
    if (btn) {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre');
    }
  }

  /* ============================================================
     initTheme() — détermine le thème de départ et branche le bouton
     ============================================================ */
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEY); // thème déjà choisi précédemment, si disponible

    // window.matchMedia('(prefers-color-scheme: dark)') permet de savoir
    // si le système d'exploitation de la personne (Windows, macOS, téléphone...)
    // est lui-même configuré en mode sombre. On l'utilise comme "valeur par
    // défaut" intelligente si la personne n'a encore jamais choisi manuellement.
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved || (prefersDark ? 'dark' : 'light'));

    const btn = document.getElementById('themeSwitch');
    if (btn) {
      btn.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        applyTheme(isDark ? 'light' : 'dark'); // bascule simplement vers l'autre thème
      });
    }
  }

  /* ============================================================
     Application anticipée du thème (avant même le rendu complet)
     ============================================================
     Pourquoi ce bloc séparé, exécuté immédiatement tout en bas du
     fichier (et pas seulement dans initTheme) ?
     Si on attendait "DOMContentLoaded" pour appliquer le thème sombre,
     la page s'afficherait d'abord brièvement en thème CLAIR par défaut,
     puis basculerait en sombre une fraction de seconde plus tard.
     Ce clignotement s'appelle le "flash de contenu non stylé" (FOUC).
     En exécutant ce petit bloc tout de suite (dès que le fichier est
     chargé, sans attendre le reste du HTML), on applique le thème
     sombre AVANT que quoi que ce soit ne s'affiche à l'écran. */
  (function preapply() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  })();

  // le reste de l'initialisation (branchement du bouton, détection des
  // préférences système) attend que le HTML soit prêt, car on a besoin
  // d'accéder à #themeSwitch qui doit déjà exister dans la page
  document.addEventListener('DOMContentLoaded', initTheme);
})();
