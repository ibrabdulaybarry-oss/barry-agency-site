/* ==========================================================================
   Barry Agency — Structured Internationalization Module (i18n)
   Supported Languages: en (default), de, pt, fr, es, it
   Brand ("Barry Agency") & Phone ("+258 85 549 5166") remain invariant.
   ========================================================================== */

(function (global) {
  'use strict';

  const WHATSAPP_NUMBER = '258855495166';
  const STORAGE_KEY = 'barry_agency_lang';
  const DEFAULT_LANG = 'en';
  const SUPPORTED_LANGS = ['en', 'de', 'pt', 'fr', 'es', 'it'];

  const LANG_META = [
    { code: 'en', label: 'EN', nativeName: 'English' },
    { code: 'de', label: 'DE', nativeName: 'Deutsch' },
    { code: 'pt', label: 'PT', nativeName: 'Português' },
    { code: 'fr', label: 'FR', nativeName: 'Français' },
    { code: 'es', label: 'ES', nativeName: 'Español' },
    { code: 'it', label: 'IT', nativeName: 'Italiano' },
  ];

  const TRANSLATIONS = {
    en: {
      lang: 'en',
      meta: {
        title: 'Barry Agency — Curated Digital Presence',
        description:
          'We select high-potential businesses to elevate their digital presence. Minimalist, fast landing pages designed for direct WhatsApp conversion.',
      },
      a11y: {
        skipToContent: 'Skip to content',
        brandHome: 'Barry Agency — Home',
        navMain: 'Main navigation',
        navMobile: 'Mobile navigation',
        menuOpen: 'Open navigation menu',
        menuClose: 'Close navigation menu',
        langSwitcher: 'Select language',
        scrollToPhilosophy: 'Scroll to Philosophy section',
        specimenLabel: 'Barry Agency architectural landing page specimen',
        backToTop: 'Back to top of page',
      },
      nav: {
        philosophy: 'Philosophy',
        services: 'Services',
        process: 'Process',
        whatsappCta: 'Chat on WhatsApp',
        cursorOpen: 'OPEN ↗',
      },
      hero: {
        availability: 'Limited Availability — Projects by Selection',
        titleLine1: 'We select businesses',
        titleLine2: 'with <em>potential</em> to elevate',
        titleLine3: 'their <em>digital presence</em>.',
        subtitle:
          'We take on a limited number of projects at a time, crafting minimalist, fast-loading pages for companies that already stand out through quality.',
        primaryCta: 'Chat on WhatsApp',
        secondaryCta: 'See how we work',
        cursorWhatsapp: 'WHATSAPP ↗',
        cursorPreview: 'PREVIEW',
        sealText: 'BARRY AGENCY · DIGITAL CURATION · ',
        specimenCode: 'LIVE PREVIEW · ED. 2026',
        specimenEyebrow: 'EDITORIAL ARCHITECTURE',
        specimenHeadline: 'A presence worthy of your business’s <em>excellence</em>.',
        specimenPill: 'Direct WhatsApp ↗',
        specimenMetric: 'MOBILE-FIRST · <1S',
        spec1Label: 'Model',
        spec1Value: 'By Selection',
        spec2Label: 'Review',
        spec2Value: 'Live Preview',
        spec3Label: 'Focus',
        spec3Value: 'Conversion',
        scrollLabel: 'SCROLL',
        statement: 'Digital curation for standout businesses.',
      },
      marquee: [
        { text: 'CURATION & SELECTION', strong: true },
        { text: 'MINIMALIST LANDING PAGES', strong: false },
        { text: 'LIVE PREVIEW WITH NO OBLIGATION', strong: true },
        { text: 'DIRECT WHATSAPP CONVERSION', strong: false },
        { text: 'FEW PROJECTS AT A TIME', strong: true },
      ],
      philosophy: {
        tag: '[ 01 — CURATION ]',
        title: 'Curation & <em>Selection</em>',
        copy: 'We do not work at scale. We review ratings, reputation, and growth potential before taking on each project. Our focus is ensuring a business’s online presence matches the excellence it already delivers to its clients.',
        pillars: [
          {
            index: 'PILLAR 01 / 03',
            title: 'Few projects',
            desc: 'Undivided attention to every client.',
          },
          {
            index: 'PILLAR 02 / 03',
            title: 'High standards',
            desc: 'Businesses with a proven reputation.',
          },
          {
            index: 'PILLAR 03 / 03',
            title: 'Conversion focus',
            desc: 'Clarity and direct contact.',
          },
        ],
      },
      services: {
        tag: '[ 02 — SERVICES ]',
        title: 'Our <em>Work</em>',
        aside:
          'Three pillars designed to translate your business’s reputation into a digital presence worthy of it.',
        cursorExplore: 'EXPLORE',
        items: [
          {
            title: 'Curation & Selection',
            desc: 'We work on a select number of projects at a time, partnering exclusively with well-reviewed businesses with clear potential.',
            cta: 'Check availability ↗',
          },
          {
            title: 'Landing Page Creation',
            desc: 'Minimalist, fast-loading pages engineered to turn visitors into direct WhatsApp conversations.',
            cta: 'Discuss my project ↗',
          },
          {
            title: 'No-Obligation Live Preview',
            desc: 'Before any commitment, we present a working preview crafted around your business’s identity.',
            cta: 'Request a live preview ↗',
          },
        ],
      },
      process: {
        tag: '[ 03 — PROCESS ]',
        title: 'Simple & <em>Direct</em>',
        aside: 'From initial review to launch, with zero friction or surprises.',
        counterSuffix: '/ 03 STEPS',
        steps: [
          {
            tag: 'Discovery',
            title: 'Selection & Analysis',
            desc: 'We identify your positioning, core offering, and what sets your business apart.',
          },
          {
            tag: 'Live Prototype',
            title: 'Working Preview',
            desc: 'We build a real first version for you to experience and evaluate, with no obligation.',
          },
          {
            tag: 'Launch',
            title: 'Publishing & Support',
            desc: 'We refine the final details and take the page live, optimized for mobile and instant contact.',
          },
        ],
      },
      cta: {
        tag: '[ 04 — CONTACT ]',
        title: 'Ready to elevate your business’s <em>image</em>?',
        subtitle:
          'Send a direct message so we can review availability for upcoming projects.',
        button: 'Contact via WhatsApp',
        phoneLabel: 'WhatsApp: +258 85 549 5166',
      },
      footer: {
        copyright: '© 2026 Barry Agency. All rights reserved.',
        whatsapp: 'WhatsApp',
        backToTop: 'Back to top',
      },
      whatsappMessage:
        'Hello Barry Agency, I visited your website and would like to know more about creating a landing page for my restaurant.',
    },

    de: {
      lang: 'de',
      meta: {
        title: 'Barry Agency — Kuratierte Digitale Präsenz',
        description:
          'Wir wählen Unternehmen mit Potenzial aus, um deren digitale Präsenz auf ein neues Niveau zu heben. Minimalistische, schnelle Landingpages für direkte WhatsApp-Anfragen.',
      },
      a11y: {
        skipToContent: 'Zum Inhalt springen',
        brandHome: 'Barry Agency — Startseite',
        navMain: 'Hauptnavigation',
        navMobile: 'Mobile Navigation',
        menuOpen: 'Navigationsmenü öffnen',
        menuClose: 'Navigationsmenü schließen',
        langSwitcher: 'Sprache wählen',
        scrollToPhilosophy: 'Zum Bereich Philosophie scrollen',
        specimenLabel: 'Architektonische Landingpage-Vorschau von Barry Agency',
        backToTop: 'Nach oben scrollen',
      },
      nav: {
        philosophy: 'Philosophie',
        services: 'Leistungen',
        process: 'Ablauf',
        whatsappCta: 'WhatsApp-Kontakt',
        cursorOpen: 'ÖFFNEN ↗',
      },
      hero: {
        availability: 'Limitierte Kapazität — Projekte nach Auswahl',
        titleLine1: 'Wir wählen Betriebe',
        titleLine2: 'mit <em>Potenzial</em> für eine neue',
        titleLine3: '<em>digitale Präsenz</em>.',
        subtitle:
          'Wir betreuen stets nur wenige Projekte gleichzeitig und gestalten minimalistische, blitzschnelle Seiten für Häuser, die bereits durch Qualität überzeugen.',
        primaryCta: 'Per WhatsApp schreiben',
        secondaryCta: 'So arbeiten wir',
        cursorWhatsapp: 'WHATSAPP ↗',
        cursorPreview: 'VORSCHAU',
        sealText: 'BARRY AGENCY · DIGITALE KURATIERUNG · ',
        specimenCode: 'ECHTE VORSCHAU · ED. 2026',
        specimenEyebrow: 'EDITORIAL-ARCHITEKTUR',
        specimenHeadline: 'Ein Auftritt auf dem Niveau Ihrer <em>Qualität</em>.',
        specimenPill: 'Direkt via WhatsApp ↗',
        specimenMetric: 'MOBILE-FIRST · <1S',
        spec1Label: 'Modell',
        spec1Value: 'Nach Auswahl',
        spec2Label: 'Prüfung',
        spec2Value: 'Live-Vorschau',
        spec3Label: 'Ziel',
        spec3Value: 'Anfragen',
        scrollLabel: 'SCROLLEN',
        statement: 'Digitale Kuratierung für erstklassige Betriebe.',
      },
      marquee: [
        { text: 'KURATIERUNG & AUSWAHL', strong: true },
        { text: 'MINIMALISTISCHE LANDINGPAGES', strong: false },
        { text: 'UNVERBINDLICHE LIVE-VORSCHAU', strong: true },
        { text: 'DIREKTE WHATSAPP-ANFRAGEN', strong: false },
        { text: 'WENIGE PROJEKTE GLEICHZEITIG', strong: true },
      ],
      philosophy: {
        tag: '[ 01 — KURATIERUNG ]',
        title: 'Kuratierung & <em>Auswahl</em>',
        copy: 'Wir arbeiten nicht nach Masse. Vor jedem Projekt prüfen wir Bewertungen, Reputation und Wachstumspotenzial. Unser Anspruch ist es, dass Ihr digitaler Auftritt exakt jene Exzellenz widerspiegelt, die Sie Ihren Gästen und Kunden täglich bieten.',
        pillars: [
          {
            index: 'PRINZIP 01 / 03',
            title: 'Wenige Projekte',
            desc: 'Volle Aufmerksamkeit für jeden Auftrag.',
          },
          {
            index: 'PRINZIP 02 / 03',
            title: 'Hoher Anspruch',
            desc: 'Betriebe mit überzeugender Reputation.',
          },
          {
            index: 'PRINZIP 03 / 03',
            title: 'Fokus auf Wirkung',
            desc: 'Klarheit und direkter Kontakt.',
          },
        ],
      },
      services: {
        tag: '[ 02 — LEISTUNGEN ]',
        title: 'Unsere <em>Arbeit</em>',
        aside:
          'Drei Säulen, um den guten Ruf Ihres Unternehmens in eine souveräne digitale Präsenz zu übersetzen.',
        cursorExplore: 'ENTDECKEN',
        items: [
          {
            title: 'Kuratierung & Auswahl',
            desc: 'Wir betreuen nur wenige Projekte parallel und wählen gezielt gut bewertete Betriebe mit starkem Potenzial aus.',
            cta: 'Verfügbarkeit prüfen ↗',
          },
          {
            title: 'Gestaltung von Landingpages',
            desc: 'Minimalistische, extrem schnelle Seiten, konzipiert um Besucher in direkte WhatsApp-Gespräche zu verwandeln.',
            cta: 'Über Ihr Projekt sprechen ↗',
          },
          {
            title: 'Unverbindliche Live-Vorschau',
            desc: 'Vor jeder Entscheidung präsentieren wir Ihnen eine funktionale Vorschau in der Identität Ihres Hauses.',
            cta: 'Vorschau anfragen ↗',
          },
        ],
      },
      process: {
        tag: '[ 03 — ABLAUF ]',
        title: 'Klar & <em>Direkt</em>',
        aside: 'Von der ersten Analyse bis zur Veröffentlichung — ohne Umwege oder Überraschungen.',
        counterSuffix: '/ 03 SCHRITTE',
        steps: [
          {
            tag: 'Analyse',
            title: 'Auswahl & Analyse',
            desc: 'Wir erfassen Positionierung, Angebot und die besonderen Stärken Ihres Betriebs.',
          },
          {
            tag: 'Prototyp',
            title: 'Funktionale Vorschau',
            desc: 'Wir erstellen eine echte erste Version zur ruhigen Bewertung — völlig unverbindlich.',
          },
          {
            tag: 'Start',
            title: 'Veröffentlichung & Begleitung',
            desc: 'Wir verfeinern die letzten Details und schalten Ihre Seite live — optimiert für Mobilgeräte und raschen Kontakt.',
          },
        ],
      },
      cta: {
        tag: '[ 04 — KONTAKT ]',
        title: 'Bereit, den <em>Auftritt</em> Ihres Betriebs zu veredeln?',
        subtitle:
          'Schreiben Sie uns direkt, damit wir die aktuelle Verfügbarkeit für neue Projekte prüfen können.',
        button: 'Via WhatsApp kontaktieren',
        phoneLabel: 'WhatsApp: +258 85 549 5166',
      },
      footer: {
        copyright: '© 2026 Barry Agency. Alle Rechte vorbehalten.',
        whatsapp: 'WhatsApp',
        backToTop: 'Nach oben',
      },
      whatsappMessage:
        'Hallo Barry Agency, ich habe Ihre Website besucht und möchte mehr über eine Landingpage für mein Restaurant erfahren.',
    },

    pt: {
      lang: 'pt',
      meta: {
        title: 'Barry Agency — Presença Digital Selecionada',
        description:
          'Selecionamos negócios com potencial para elevar a sua presença digital. Landing pages minimalistas, rápidas e focadas em conversão direta no WhatsApp.',
      },
      a11y: {
        skipToContent: 'Saltar para o conteúdo',
        brandHome: 'Barry Agency — Início',
        navMain: 'Navegação principal',
        navMobile: 'Navegação móvel',
        menuOpen: 'Abrir menu de navegação',
        menuClose: 'Fechar menu de navegação',
        langSwitcher: 'Selecionar idioma',
        scrollToPhilosophy: 'Descer para a secção Filosofia',
        specimenLabel: 'Espécime arquitetónico de landing page Barry Agency',
        backToTop: 'Voltar ao topo da página',
      },
      nav: {
        philosophy: 'Filosofia',
        services: 'Serviços',
        process: 'Processo',
        whatsappCta: 'Falar no WhatsApp',
        cursorOpen: 'ABRIR ↗',
      },
      hero: {
        availability: 'Disponibilidade Limitada — Projetos por Seleção',
        titleLine1: 'Selecionamos negócios',
        titleLine2: 'com <em>potencial</em> para elevar',
        titleLine3: 'a sua <em>presença digital</em>.',
        subtitle:
          'Trabalhamos com um número limitado de projetos de cada vez, criando páginas minimalistas e rápidas para empresas que já se destacam pela qualidade.',
        primaryCta: 'Conversar no WhatsApp',
        secondaryCta: 'Ver como trabalhamos',
        cursorWhatsapp: 'WHATSAPP ↗',
        cursorPreview: 'PRÉVIA',
        sealText: 'BARRY AGENCY · CURADORIA DIGITAL · ',
        specimenCode: 'PRÉVIA REAL · ED. 2026',
        specimenEyebrow: 'ARQUITETURA EDITORIAL',
        specimenHeadline: 'Presença à altura da <em>excelência</em> do seu negócio.',
        specimenPill: 'WhatsApp Direto ↗',
        specimenMetric: 'MOBILE-FIRST · <1S',
        spec1Label: 'Modelo',
        spec1Value: 'Por Seleção',
        spec2Label: 'Avaliação',
        spec2Value: 'Prévia Real',
        spec3Label: 'Objetivo',
        spec3Value: 'Conversão',
        scrollLabel: 'SCROLL',
        statement: 'Curadoria digital para negócios de referência.',
      },
      marquee: [
        { text: 'CURADORIA E SELEÇÃO', strong: true },
        { text: 'LANDING PAGES MINIMALISTAS', strong: false },
        { text: 'PRÉVIA REAL SEM COMPROMISSO', strong: true },
        { text: 'CONVERSÃO DIRETA NO WHATSAPP', strong: false },
        { text: 'POUCOS PROJETOS DE CADA VEZ', strong: true },
      ],
      philosophy: {
        tag: '[ 01 — CURADORIA ]',
        title: 'Curadoria e <em>Seleção</em>',
        copy: 'Não trabalhamos em massa. Analisamos avaliações, reputação e potencial de crescimento antes de iniciar cada projeto. O nosso foco é garantir que a presença online de um negócio esteja à altura da excelência que já entrega aos seus clientes.',
        pillars: [
          {
            index: 'PILAR 01 / 03',
            title: 'Poucos projetos',
            desc: 'Atenção total a cada cliente.',
          },
          {
            index: 'PILAR 02 / 03',
            title: 'Critério elevado',
            desc: 'Negócios com boa reputação.',
          },
          {
            index: 'PILAR 03 / 03',
            title: 'Foco em conversão',
            desc: 'Clareza e contacto direto.',
          },
        ],
      },
      services: {
        tag: '[ 02 — SERVIÇOS ]',
        title: 'O Nosso <em>Trabalho</em>',
        aside:
          'Três pilares desenhados para transformar a reputação do seu negócio numa presença digital à altura.',
        cursorExplore: 'EXPLORAR',
        items: [
          {
            title: 'Curadoria e Seleção',
            desc: 'Trabalhamos com poucos projetos de cada vez, selecionando apenas negócios bem avaliados e com potencial.',
            cta: 'Consultar disponibilidade ↗',
          },
          {
            title: 'Criação de Landing Pages',
            desc: 'Páginas minimalistas e rápidas, pensadas para transformar visitas em contactos no WhatsApp.',
            cta: 'Falar sobre o meu projeto ↗',
          },
          {
            title: 'Prévia Real Sem Compromisso',
            desc: 'Antes de qualquer decisão, apresentamos uma prévia funcional com a identidade do seu negócio.',
            cta: 'Pedir prévia funcional ↗',
          },
        ],
      },
      process: {
        tag: '[ 03 — PROCESSO ]',
        title: 'Simples e <em>Direto</em>',
        aside: 'Da análise inicial à publicação, sem burocracia nem surpresas.',
        counterSuffix: '/ 03 ETAPAS',
        steps: [
          {
            tag: 'Diagnóstico',
            title: 'Seleção & Análise',
            desc: 'Identificamos o posicionamento, serviços e diferenciais do negócio.',
          },
          {
            tag: 'Protótipo Real',
            title: 'Prévia Funcional',
            desc: 'Construímos uma primeira versão real para avaliação, sem compromisso.',
          },
          {
            tag: 'Lançamento',
            title: 'Publicação & Suporte',
            desc: 'Ajustamos os detalhes finais e colocamos a página no ar, otimizada para mobile e contacto rápido.',
          },
        ],
      },
      cta: {
        tag: '[ 04 — CONTACTO ]',
        title: 'Pronto para elevar a <em>imagem</em> do seu negócio?',
        subtitle:
          'Envie uma mensagem direta para analisarmos a disponibilidade para novos projetos.',
        button: 'Contactar via WhatsApp',
        phoneLabel: 'WhatsApp: +258 85 549 5166',
      },
      footer: {
        copyright: '© 2026 Barry Agency. Todos os direitos reservados.',
        whatsapp: 'WhatsApp',
        backToTop: 'Voltar ao topo',
      },
      whatsappMessage:
        'Olá Barry Agency, visitei o vosso site e gostaria de saber mais sobre a criação de uma landing page para o meu restaurante.',
    },

    fr: {
      lang: 'fr',
      meta: {
        title: 'Barry Agency — Présence Digitale Sélectionnée',
        description:
          'Nous sélectionnons des entreprises à fort potentiel pour élever leur présence digitale. Des landing pages minimalistes et rapides, pensées pour la conversion directe sur WhatsApp.',
      },
      a11y: {
        skipToContent: 'Aller au contenu',
        brandHome: 'Barry Agency — Accueil',
        navMain: 'Navigation principale',
        navMobile: 'Navigation mobile',
        menuOpen: 'Ouvrir le menu de navigation',
        menuClose: 'Fermer le menu de navigation',
        langSwitcher: 'Choisir la langue',
        scrollToPhilosophy: 'Défiler vers la section Philosophie',
        specimenLabel: 'Spécimen architectural de landing page Barry Agency',
        backToTop: 'Retour en haut de page',
      },
      nav: {
        philosophy: 'Philosophie',
        services: 'Services',
        process: 'Processus',
        whatsappCta: 'Parler sur WhatsApp',
        cursorOpen: 'OUVRIR ↗',
      },
      hero: {
        availability: 'Disponibilité Limitée — Projets sur Sélection',
        titleLine1: 'Nous sélectionnons',
        titleLine2: 'des maisons à <em>potentiel</em> pour',
        titleLine3: 'sublimer leur <em>image digitale</em>.',
        subtitle:
          'Nous accompagnons un nombre restreint de projets à la fois, en concevant des pages minimalistes et rapides pour les entreprises déjà reconnues pour leur qualité.',
        primaryCta: 'Échanger sur WhatsApp',
        secondaryCta: 'Découvrir notre méthode',
        cursorWhatsapp: 'WHATSAPP ↗',
        cursorPreview: 'APERÇU',
        sealText: 'BARRY AGENCY · CURATION DIGITALE · ',
        specimenCode: 'APERÇU RÉEL · ÉD. 2026',
        specimenEyebrow: 'ARCHITECTURE ÉDITORIALE',
        specimenHeadline: 'Une présence à la hauteur de votre <em>excellence</em>.',
        specimenPill: 'WhatsApp Direct ↗',
        specimenMetric: 'MOBILE-FIRST · <1S',
        spec1Label: 'Modèle',
        spec1Value: 'Sur Sélection',
        spec2Label: 'Validation',
        spec2Value: 'Aperçu Réel',
        spec3Label: 'Objectif',
        spec3Value: 'Conversion',
        scrollLabel: 'DÉFILER',
        statement: 'Curation digitale pour entreprises de référence.',
      },
      marquee: [
        { text: 'CURATION & SÉLECTION', strong: true },
        { text: 'LANDING PAGES MINIMALISTES', strong: false },
        { text: 'APERÇU RÉEL SANS ENGAGEMENT', strong: true },
        { text: 'CONVERSION DIRECTE SUR WHATSAPP', strong: false },
        { text: 'PEU DE PROJETS À LA FOIS', strong: true },
      ],
      philosophy: {
        tag: '[ 01 — CURATION ]',
        title: 'Curation & <em>Sélection</em>',
        copy: 'Nous ne travaillons pas en volume. Nous étudions les avis, la réputation et le potentiel de croissance avant chaque collaboration. Notre exigence : que votre présence en ligne reflète l’excellence que vous offrez déjà à vos clients.',
        pillars: [
          {
            index: 'PILIER 01 / 03',
            title: 'Peu de projets',
            desc: 'Une attention absolue accordée à chaque client.',
          },
          {
            index: 'PILIER 02 / 03',
            title: 'Exigence élevée',
            desc: 'Des établissements à la réputation établie.',
          },
          {
            index: 'PILIER 03 / 03',
            title: 'Orienté conversion',
            desc: 'Clarté et prise de contact directe.',
          },
        ],
      },
      services: {
        tag: '[ 02 — SERVICES ]',
        title: 'Notre <em>Savoir-Faire</em>',
        aside:
          'Trois piliers conçus pour traduire la réputation de votre entreprise en une présence digitale d’exception.',
        cursorExplore: 'EXPLORER',
        items: [
          {
            title: 'Curation & Sélection',
            desc: 'Nous menons peu de projets simultanément, en sélectionnant uniquement des établissements bien notés et prometteurs.',
            cta: 'Vérifier la disponibilité ↗',
          },
          {
            title: 'Création de Landing Pages',
            desc: 'Des pages minimalistes et rapides, pensées pour transformer vos visites en échanges directs sur WhatsApp.',
            cta: 'Parler de mon projet ↗',
          },
          {
            title: 'Aperçu Réel Sans Engagement',
            desc: 'Avant toute décision, nous vous présentons une maquette fonctionnelle fidèle à l’identité de votre maison.',
            cta: 'Demander un aperçu ↗',
          },
        ],
      },
      process: {
        tag: '[ 03 — PROCESSUS ]',
        title: 'Simple & <em>Direct</em>',
        aside: 'De l’analyse initiale à la mise en ligne, sans lourdeur ni surprise.',
        counterSuffix: '/ 03 ÉTAPES',
        steps: [
          {
            tag: 'Diagnostic',
            title: 'Sélection & Analyse',
            desc: 'Nous identifions le positionnement, les prestations et les atouts distinctifs de votre activité.',
          },
          {
            tag: 'Prototype Réel',
            title: 'Aperçu Fonctionnel',
            desc: 'Nous concevons une première version concrète pour évaluation, sans aucun engagement.',
          },
          {
            tag: 'Lancement',
            title: 'Publication & Suivi',
            desc: 'Nous affinons les derniers détails et mettons la page en ligne, optimisée pour mobile et contact immédiat.',
          },
        ],
      },
      cta: {
        tag: '[ 04 — CONTACT ]',
        title: 'Prêt à élever l’<em>image</em> de votre établissement ?',
        subtitle:
          'Envoyez-nous un message direct afin d’étudier nos disponibilités pour de nouveaux projets.',
        button: 'Contacter via WhatsApp',
        phoneLabel: 'WhatsApp: +258 85 549 5166',
      },
      footer: {
        copyright: '© 2026 Barry Agency. Tous droits réservés.',
        whatsapp: 'WhatsApp',
        backToTop: 'Haut de page',
      },
      whatsappMessage:
        "Bonjour Barry Agency, j'ai visité votre site web et je souhaite en savoir plus sur la création d'une landing page pour mon restaurant.",
    },

    es: {
      lang: 'es',
      meta: {
        title: 'Barry Agency — Presencia Digital Seleccionada',
        description:
          'Seleccionamos negocios con potencial para elevar su presencia digital. Landing pages minimalistas y rápidas enfocadas en la conversión directa por WhatsApp.',
      },
      a11y: {
        skipToContent: 'Saltar al contenido',
        brandHome: 'Barry Agency — Inicio',
        navMain: 'Navegación principal',
        navMobile: 'Navegación móvil',
        menuOpen: 'Abrir menú de navegación',
        menuClose: 'Cerrar menú de navegación',
        langSwitcher: 'Seleccionar idioma',
        scrollToPhilosophy: 'Desplazar a la sección Filosofía',
        specimenLabel: 'Espécimen arquitectónico de landing page Barry Agency',
        backToTop: 'Volver arriba',
      },
      nav: {
        philosophy: 'Filosofía',
        services: 'Servicios',
        process: 'Proceso',
        whatsappCta: 'Hablar por WhatsApp',
        cursorOpen: 'ABRIR ↗',
      },
      hero: {
        availability: 'Disponibilidad Limitada — Proyectos por Selección',
        titleLine1: 'Seleccionamos negocios',
        titleLine2: 'con <em>potencial</em> para elevar',
        titleLine3: 'su <em>presencia digital</em>.',
        subtitle:
          'Trabajamos con un número limitado de proyectos a la vez, creando páginas minimalistas y rápidas para empresas que ya destacan por su calidad.',
        primaryCta: 'Conversar por WhatsApp',
        secondaryCta: 'Ver cómo trabajamos',
        cursorWhatsapp: 'WHATSAPP ↗',
        cursorPreview: 'VISTA PREVIA',
        sealText: 'BARRY AGENCY · CURADURÍA DIGITAL · ',
        specimenCode: 'VISTA PREVIA · ED. 2026',
        specimenEyebrow: 'ARQUITECTURA EDITORIAL',
        specimenHeadline: 'Presencia a la altura de la <em>excelencia</em> de su negocio.',
        specimenPill: 'WhatsApp Directo ↗',
        specimenMetric: 'MOBILE-FIRST · <1S',
        spec1Label: 'Modelo',
        spec1Value: 'Por Selección',
        spec2Label: 'Evaluación',
        spec2Value: 'Vista Real',
        spec3Label: 'Objetivo',
        spec3Value: 'Conversión',
        scrollLabel: 'EXPLORAR',
        statement: 'Curaduría digital para negocios de referencia.',
      },
      marquee: [
        { text: 'CURADURÍA Y SELECCIÓN', strong: true },
        { text: 'LANDING PAGES MINIMALISTAS', strong: false },
        { text: 'VISTA PREVIA SIN COMPROMISO', strong: true },
        { text: 'CONVERSIÓN DIRECTA POR WHATSAPP', strong: false },
        { text: 'POCOS PROYECTOS A LA VEZ', strong: true },
      ],
      philosophy: {
        tag: '[ 01 — CURADURÍA ]',
        title: 'Curaduría y <em>Selección</em>',
        copy: 'No trabajamos en masa. Analizamos reseñas, reputación y potencial de crecimiento antes de iniciar cada proyecto. Nuestro objetivo es que la presencia online de su negocio esté a la altura de la excelencia que ya ofrece a sus clientes.',
        pillars: [
          {
            index: 'PILAR 01 / 03',
            title: 'Pocos proyectos',
            desc: 'Atención total a cada cliente.',
          },
          {
            index: 'PILAR 02 / 03',
            title: 'Criterio elevado',
            desc: 'Negocios con sólida reputación.',
          },
          {
            index: 'PILAR 03 / 03',
            title: 'Enfoque en conversión',
            desc: 'Claridad y contacto directo.',
          },
        ],
      },
      services: {
        tag: '[ 02 — SERVICIOS ]',
        title: 'Nuestro <em>Trabajo</em>',
        aside:
          'Tres pilares diseñados para transformar la reputación de su negocio en una presencia digital a la altura.',
        cursorExplore: 'EXPLORAR',
        items: [
          {
            title: 'Curaduría y Selección',
            desc: 'Trabajamos en pocos proyectos a la vez, seleccionando únicamente negocios bien valorados y con potencial.',
            cta: 'Consultar disponibilidad ↗',
          },
          {
            title: 'Creación de Landing Pages',
            desc: 'Páginas minimalistas y rápidas, diseñadas para convertir visitas en contactos directos por WhatsApp.',
            cta: 'Hablar sobre mi proyecto ↗',
          },
          {
            title: 'Vista Previa Sin Compromiso',
            desc: 'Antes de cualquier decisión, presentamos una vista previa funcional con la identidad de su negocio.',
            cta: 'Solicitar vista previa ↗',
          },
        ],
      },
      process: {
        tag: '[ 03 — PROCESO ]',
        title: 'Simple y <em>Directo</em>',
        aside: 'Desde el análisis inicial hasta la publicación, sin burocracia ni sorpresas.',
        counterSuffix: '/ 03 PASOS',
        steps: [
          {
            tag: 'Diagnóstico',
            title: 'Selección y Análisis',
            desc: 'Identificamos el posicionamiento, los servicios y los diferenciales de su negocio.',
          },
          {
            tag: 'Prototipo Real',
            title: 'Vista Previa Funcional',
            desc: 'Construimos una primera versión real para su evaluación, sin ningún compromiso.',
          },
          {
            tag: 'Lanzamiento',
            title: 'Publicación y Soporte',
            desc: 'Ajustamos los detalles finales y publicamos la página, optimizada para móvil y contacto rápido.',
          },
        ],
      },
      cta: {
        tag: '[ 04 — CONTACTO ]',
        title: '¿Listo para elevar la <em>imagen</em> de su negocio?',
        subtitle:
          'Envíe un mensaje directo para analizar la disponibilidad de nuevos proyectos.',
        button: 'Contactar vía WhatsApp',
        phoneLabel: 'WhatsApp: +258 85 549 5166',
      },
      footer: {
        copyright: '© 2026 Barry Agency. Todos los derechos reservados.',
        whatsapp: 'WhatsApp',
        backToTop: 'Volver arriba',
      },
      whatsappMessage:
        'Hola Barry Agency, visité su sitio web y me gustaría saber más sobre la creación de una landing page para mi restaurante.',
    },

    it: {
      lang: 'it',
      meta: {
        title: 'Barry Agency — Presenza Digitale Selezionata',
        description:
          'Selezioniamo attività ad alto potenziale per elevare la loro presenza digitale. Landing page minimaliste e veloci, pensate per la conversione diretta su WhatsApp.',
      },
      a11y: {
        skipToContent: 'Vai al contenuto',
        brandHome: 'Barry Agency — Home',
        navMain: 'Navigazione principale',
        navMobile: 'Navigazione mobile',
        menuOpen: 'Apri il menu di navigazione',
        menuClose: 'Chiudi il menu di navigazione',
        langSwitcher: 'Seleziona la lingua',
        scrollToPhilosophy: 'Scorri alla sezione Filosofia',
        specimenLabel: 'Anteprima architettonica landing page Barry Agency',
        backToTop: 'Torna in cima alla pagina',
      },
      nav: {
        philosophy: 'Filosofia',
        services: 'Servizi',
        process: 'Processo',
        whatsappCta: 'Scrivi su WhatsApp',
        cursorOpen: 'APRI ↗',
      },
      hero: {
        availability: 'Disponibilità Limitata — Progetti su Selezione',
        titleLine1: 'Selezioniamo realtà',
        titleLine2: 'con <em>potenziale</em> per elevare',
        titleLine3: 'la loro <em>presenza digitale</em>.',
        subtitle:
          'Seguiamo un numero limitato di progetti alla volta, creando pagine minimaliste e veloci per aziende che si distinguono già per qualità.',
        primaryCta: 'Parla su WhatsApp',
        secondaryCta: 'Scopri come lavoriamo',
        cursorWhatsapp: 'WHATSAPP ↗',
        cursorPreview: 'ANTEPRIMA',
        sealText: 'BARRY AGENCY · CURATELA DIGITALE · ',
        specimenCode: 'ANTEPRIMA REALE · ED. 2026',
        specimenEyebrow: 'ARCHITETTURA EDITORIALE',
        specimenHeadline: 'Una presenza all’altezza dell’<em>eccellenza</em> della tua attività.',
        specimenPill: 'WhatsApp Diretto ↗',
        specimenMetric: 'MOBILE-FIRST · <1S',
        spec1Label: 'Modello',
        spec1Value: 'Su Selezione',
        spec2Label: 'Valutazione',
        spec2Value: 'Anteprima',
        spec3Label: 'Obiettivo',
        spec3Value: 'Conversione',
        scrollLabel: 'SCORRI',
        statement: 'Curatela digitale per attività di riferimento.',
      },
      marquee: [
        { text: 'CURATELA E SELEZIONE', strong: true },
        { text: 'LANDING PAGE MINIMALISTE', strong: false },
        { text: 'ANTEPRIMA REALE SENZA IMPEGNO', strong: true },
        { text: 'CONVERSIONE DIRETTA SU WHATSAPP', strong: false },
        { text: 'POCHI PROGETTI ALLA VOLTA', strong: true },
      ],
      philosophy: {
        tag: '[ 01 — CURATELA ]',
        title: 'Curatela e <em>Selezione</em>',
        copy: 'Non lavoriamo in serie. Analizziamo recensioni, reputazione e potenziale di crescita prima di avviare ogni progetto. Il nostro obiettivo è garantire che la presenza online sia all’altezza dell’eccellenza che offrite già ai vostri clienti.',
        pillars: [
          {
            index: 'PILASTRO 01 / 03',
            title: 'Pochi progetti',
            desc: 'Attenzione totale a ogni cliente.',
          },
          {
            index: 'PILASTRO 02 / 03',
            title: 'Criterio elevato',
            desc: 'Attività con solida reputazione.',
          },
          {
            index: 'PILASTRO 03 / 03',
            title: 'Focus sulla conversione',
            desc: 'Chiarezza e contatto diretto.',
          },
        ],
      },
      services: {
        tag: '[ 02 — SERVIZI ]',
        title: 'Il Nostro <em>Lavoro</em>',
        aside:
          'Tre pilastri pensati per trasformare la reputazione della vostra attività in una presenza digitale all’altezza.',
        cursorExplore: 'ESPLORA',
        items: [
          {
            title: 'Curatela e Selezione',
            desc: 'Lavoriamo su pochi progetti alla volta, selezionando solo attività ben recensite e con forte potenziale.',
            cta: 'Verifica disponibilità ↗',
          },
          {
            title: 'Creazione di Landing Page',
            desc: 'Pagine minimaliste e veloci, progettate per trasformare le visite in contatti diretti su WhatsApp.',
            cta: 'Parla del mio progetto ↗',
          },
          {
            title: 'Anteprima Reale Senza Impegno',
            desc: 'Prima di qualsiasi decisione, presentiamo un’anteprima funzionante con l’identità della vostra attività.',
            cta: 'Richiedi anteprima ↗',
          },
        ],
      },
      process: {
        tag: '[ 03 — PROCESSO ]',
        title: 'Semplice e <em>Diretto</em>',
        aside: 'Dall’analisi iniziale alla messa online, senza burocrazia né sorprese.',
        counterSuffix: '/ 03 FASI',
        steps: [
          {
            tag: 'Analisi',
            title: 'Selezione & Analisi',
            desc: 'Identifichiamo posizionamento, servizi e punti di forza distintivi dell’attività.',
          },
          {
            tag: 'Prototipo Reale',
            title: 'Anteprima Funzionante',
            desc: 'Costruiamo una prima versione reale da valutare con calma, senza alcun impegno.',
          },
          {
            tag: 'Lancio',
            title: 'Pubblicazione & Supporto',
            desc: 'Definiamo gli ultimi dettagli e pubblichiamo la pagina, ottimizzata per mobile e contatto rapido.',
          },
        ],
      },
      cta: {
        tag: '[ 04 — CONTATTO ]',
        title: 'Pronti a elevare l’<em>immagine</em> della vostra attività?',
        subtitle:
          'Inviate un messaggio diretto per verificare la disponibilità per nuovi progetti.',
        button: 'Contatta via WhatsApp',
        phoneLabel: 'WhatsApp: +258 85 549 5166',
      },
      footer: {
        copyright: '© 2026 Barry Agency. Tutti i diritti riservati.',
        whatsapp: 'WhatsApp',
        backToTop: 'Torna su',
      },
      whatsappMessage:
        'Salve Barry Agency, ho visitato il vostro sito web e vorrei saperne di più sulla creazione di una landing page per il mio ristorante.',
    },
  };

  function resolveInitialLanguage() {
    try {
      const saved = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (_) {
      // localStorage unavailable (private browsing / restricted storage)
    }

    const browserLangs = [];
    if (global.navigator) {
      if (Array.isArray(global.navigator.languages)) {
        browserLangs.push(...global.navigator.languages);
      }
      if (global.navigator.language) {
        browserLangs.push(global.navigator.language);
      }
    }

    for (let i = 0; i < browserLangs.length; i++) {
      const raw = String(browserLangs[i] || '').toLowerCase();
      const base = raw.split(/[-_]/)[0];
      if (SUPPORTED_LANGS.includes(base)) {
        return base;
      }
    }

    return DEFAULT_LANG;
  }

  function buildWhatsAppUrl(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(dict.whatsappMessage)}`;
  }

  const api = {
    WHATSAPP_NUMBER,
    STORAGE_KEY,
    DEFAULT_LANG,
    SUPPORTED_LANGS,
    LANG_META,
    TRANSLATIONS,
    resolveInitialLanguage,
    buildWhatsAppUrl,
  };

  global.BarryI18n = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
