/* =========================================================
   LANGUAGE SWITCHER (FR / EN) — sans rechargement, avec localStorage
========================================================= */
(function () {
  const STORAGE_KEY = 'portfolio-lang';

  const translations = {
    fr: {
      'nav.home': 'Accueil',
      'nav.about': 'À propos',
      'nav.skills': 'Compétences',
      'nav.projects': 'Projets',
      'nav.contact': 'Contact',
      'nav.resume': 'Télécharger CV',

      'hero.badge': 'DISPONIBLE POUR COLLABORATION',
      'hero.title.pre': 'Construire des',
      'hero.title.mid': 'systèmes intelligents',
      'hero.title.post': "grâce aux données, à l'IA et aux télécoms",
      'hero.desc': "Je suis Nelson Meli Djiala, étudiant ingénieur passionné par la Data Science, l'Intelligence Artificielle, les Télécommunications et l'IoT. Je développe des solutions innovantes répondant à des problématiques concrètes.",
      'hero.cta1': 'Explorer les Projets',
      'hero.cta2': 'Télécharger CV',
      'hero.stat1': 'PROJETS RÉALISÉS',
      'hero.stat2val': 'Télécom & IA',
      'hero.stat2': "DOMAINES D'EXPERTISE",

      'about.eyebrow': 'Parcours',
      'about.title': 'Mon Parcours',
      'about.subtitle': "De la maîtrise des couches physiques des télécommunications à la création de modèles intelligents pour résoudre des problèmes concrets.",
      'about.item1.title': 'Nexus AI-Telecom',
      'about.item1.desc': "Focus sur l'intégration des solutions de santé IoT avec des infrastructures cloud avancées.",
      'about.item2.title': 'Formation & Stages',
      'about.item2.desc': "Expérience pratique chez Inchtech Sarl sur les architectures logicielles et l'optimisation réseau.",
      'about.item3.title': "Formation à SUP'PTIC",
      'about.item3.desc': "Cursus d'ingénieur des travaux en Télécommunications.",

      'skills.eyebrow': 'Expertise',
      'skills.title': 'Maîtrise Technique',
      'skills.subtitle': 'Un arsenal polyvalent sur toute la chaîne technologique',
      'skills.card1': 'Télécom',
      'skills.card1.item2': 'Fibre Optique',
      'skills.card2': 'Data & IA',
      'skills.card3': 'Logiciel',
      'skills.card3.item2': 'Flutter / Mobile',
      'skills.card4': 'Cloud & Ops',

      'projects.eyebrow': 'Portfolio',
      'projects.title': 'Travaux Sélectionnés',
      'projects.subtitle': "Des solutions d'ingénierie pour des défis concrets",

      'filters.all': 'Tous',
      'filters.telecom': 'Télécom',
      'filters.data': 'Data Science',
      'filters.ia': 'IA',
      'filters.iot': 'IoT',
      'filters.dev': 'Développement',
      'filters.empty': 'Aucun projet ne correspond à ce filtre pour le moment.',

      'project.savecardio.desc': 'Écosystème IoT intégré pour le suivi des patients cardiovasculaires.',
      'project.netcam.desc': 'Carte interactive de couverture réseau mobile au Cameroun, comparaison multi-opérateurs et conformité ART.',
      'project.helpfind.desc': 'Plateforme communautaire pour accélérer la recherche de personnes disparues.',
      'project.nelflix.desc': 'Application de streaming vidéo bâtie avec Next.js et une authentification sécurisée.',
      'project.sig.desc': "Système d'information géographique pour l'aide à la décision de déploiement d'infrastructures télécoms.",
      'project.antenna.desc': "Conception et simulation d'une antenne microstrip pour applications RF.",
      'project.link.case': 'Étude de cas →',
      'project.link.github': 'GitHub →',
      'project.link.demo': 'Démo →',

      'contact.title.pre': 'Bâtissons des technologies',
      'contact.title.highlight': 'impactantes',
      'contact.title.post': 'ensemble.',
      'contact.desc': "Qu'il s'agisse d'un défi technique en IA ou d'un déploiement réseau, je suis prêt à concrétiser votre vision.",
      'contact.form.name': 'Nom complet',
      'contact.form.name.error': 'Merci de renseigner votre nom.',
      'contact.form.email': 'Adresse email',
      'contact.form.email.error': 'Merci de renseigner une adresse email valide.',
      'contact.form.message': 'Message',
      'contact.form.message.error': 'Merci de renseigner votre message.',
      'contact.form.submit': 'Envoyer Message',
      'contact.form.success': 'Message envoyé ! Je vous répondrai rapidement.',

      'footer.copy': '© 2024 Nelson Meli Djiala.<br>Engineering & Data Science Portfolio.',
      'footer.linkedin': 'LinkedIn',
      'footer.github': 'GitHub',
      'footer.email': 'Email'
    },

    en: {
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.contact': 'Contact',
      'nav.resume': 'Download CV',

      'hero.badge': 'AVAILABLE FOR COLLABORATION',
      'hero.title.pre': 'Building',
      'hero.title.mid': 'intelligent systems',
      'hero.title.post': 'through data, AI and telecoms',
      'hero.desc': "I'm Nelson Meli Djiala, an engineering student passionate about Data Science, Artificial Intelligence, Telecommunications and IoT. I build innovative solutions to real-world problems.",
      'hero.cta1': 'Explore Projects',
      'hero.cta2': 'Download CV',
      'hero.stat1': 'PROJECTS DELIVERED',
      'hero.stat2val': 'Telecom & AI',
      'hero.stat2': 'AREAS OF EXPERTISE',

      'about.eyebrow': 'Journey',
      'about.title': 'My Journey',
      'about.subtitle': 'From mastering the physical layers of telecommunications to building intelligent models that solve real problems.',
      'about.item1.title': 'Nexus AI-Telecom',
      'about.item1.desc': 'Focused on integrating IoT health solutions with advanced cloud infrastructure.',
      'about.item2.title': 'Training & Internships',
      'about.item2.desc': 'Hands-on experience at Inchtech Sarl on software architecture and network optimization.',
      'about.item3.title': 'Studies at SUP\'PTIC',
      'about.item3.desc': 'Engineering degree program in Telecommunications.',

      'skills.eyebrow': 'Expertise',
      'skills.title': 'Technical Proficiency',
      'skills.subtitle': 'A versatile arsenal across the entire technology stack',
      'skills.card1': 'Telecom',
      'skills.card1.item2': 'Fiber Optics',
      'skills.card2': 'Data & AI',
      'skills.card3': 'Software',
      'skills.card3.item2': 'Flutter / Mobile',
      'skills.card4': 'Cloud & Ops',

      'projects.eyebrow': 'Portfolio',
      'projects.title': 'Selected Work',
      'projects.subtitle': 'Engineering solutions for real-world challenges',

      'filters.all': 'All',
      'filters.telecom': 'Telecom',
      'filters.data': 'Data Science',
      'filters.ia': 'AI',
      'filters.iot': 'IoT',
      'filters.dev': 'Development',
      'filters.empty': 'No projects match this filter yet.',

      'project.savecardio.desc': 'Integrated IoT ecosystem for cardiovascular patient monitoring.',
      'project.netcam.desc': 'Interactive mobile network coverage map for Cameroon, multi-operator comparison and regulatory compliance.',
      'project.helpfind.desc': 'Community platform to speed up the search for missing persons.',
      'project.nelflix.desc': 'Video streaming application built with Next.js and secure authentication.',
      'project.sig.desc': 'Geographic information system supporting telecom infrastructure deployment decisions.',
      'project.antenna.desc': 'Design and simulation of a microstrip antenna for RF applications.',
      'project.link.case': 'Case study →',
      'project.link.github': 'GitHub →',
      'project.link.demo': 'Live demo →',

      'contact.title.pre': "Let's build impactful",
      'contact.title.highlight': 'technology',
      'contact.title.post': 'together.',
      'contact.desc': "Whether it's a technical AI challenge or a network rollout, I'm ready to bring your vision to life.",
      'contact.form.name': 'Full name',
      'contact.form.name.error': 'Please enter your name.',
      'contact.form.email': 'Email address',
      'contact.form.email.error': 'Please enter a valid email address.',
      'contact.form.message': 'Message',
      'contact.form.message.error': 'Please enter your message.',
      'contact.form.submit': 'Send Message',
      'contact.form.success': "Message sent! I'll get back to you shortly.",

      'footer.copy': '© 2024 Nelson Meli Djiala.<br>Engineering & Data Science Portfolio.',
      'footer.linkedin': 'LinkedIn',
      'footer.github': 'GitHub',
      'footer.email': 'Email'
    }
  };

  function applyLanguage(lang) {
    document.documentElement.setAttribute('lang', lang);
    const dict = translations[lang] || translations.fr;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('.lang-option').forEach((el) => {
      el.classList.toggle('active', el.getAttribute('data-lang') === lang);
    });

    localStorage.setItem(STORAGE_KEY, lang);
  }

  function initLanguage() {
    const saved = localStorage.getItem(STORAGE_KEY);
    const preferred = saved || (navigator.language && navigator.language.startsWith('en') ? 'en' : 'fr');
    applyLanguage(preferred);

    const switchBtn = document.getElementById('langSwitch');
    if (switchBtn) {
      switchBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('lang') || 'fr';
        applyLanguage(current === 'fr' ? 'en' : 'fr');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initLanguage);
})();
