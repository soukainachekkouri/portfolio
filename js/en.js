/* ============================================================
   English version of the portfolio (loaded before main.js).

   window.EN.content : texts that replace the French content of js/main.js.
     Same structure as the French variables (DETAILS, ROWS, TIMELINE, EPICS_ALL, NEXT,
     PRINCIPLES), but only the text fields. Arrays are matched BY POSITION: keep the same
     order as in main.js. Anything missing here stays in French (nothing breaks).
     KEYWORDS and SYNONYMES replace the French ones entirely (they drive the board search).
   window.EN.ui      : every French word or sentence of the interface => its English version
                       (the French text is the key, so it must match the French text exactly).
   window.EN.html    : headings that contain markup (<em>), same principle.
   ============================================================ */
   window.EN = {
    content: {
      DETAILS: {
        'SOU-101': {
          desc: 'An obligation is rarely written as a product need. I rewrite it as goals, use cases and acceptance criteria the team can actually deliver.',
          example: 'WeShareBonds: compliant journey delivered in 7 months (sign-up, investment, tracking); UI elements, improvements outside compliance and the investment robot redesign set aside.'
        },
        'SOU-102': {
          desc: 'Three different expectations often become three different products. I lay the expectations side by side, get decision-makers to choose, and keep one goal sentence everyone can repeat.'
        },
        'SOU-103': {
          desc: 'Before designing, I look at how existing players answer the same need, to find what is missing instead of copying them.',
          example: 'jobfit: comparison with Rekrute, Welcome to the Jungle and LinkedIn. Differentiators kept: discreet mode, salary transparency, application tracking.'
        },
        'SOU-201': {
          desc: 'When two audiences follow different rules, I draw their journeys side by side to see exactly where they diverge, and why.',
          example: 'Non-informed investor: knowledge test, simulation of the ability to bear losses, risk warning and a 4-day reflection period; the informed investor skips these steps.'
        },
        'SOU-202': {
          desc: 'A constraint becomes useful when users know what to do, in what order and why. I rewrite the text until it fits in one sentence.'
        },
        'SOU-203': {
          desc: 'I check contrast, text sizes and keyboard navigation early, when fixing them costs almost nothing.'
        },
        'SOU-301': {
          desc: 'When platforms depend on each other, a delay spreads. I track dependencies and keep milestones visible to everyone involved.',
          example: 'Portal, User control, Application: the opening and closing of each platform are the main business milestones.'
        },
        'SOU-302': {
          desc: 'A hundred requests are not handled in the order they arrive. I group them, weigh value against effort, then clearly say no to what can wait.',
          example: 'OGiRYS 360: scope prioritization for V1 with the 3 POs, the developers and QA: about fifty little-used modules set aside, and an MVP of the dashboard and smart search so we could iterate.'
        },
        'SOU-204': {
          desc: 'I set up the Design System, evolve it as needs appear and make sure product and development teams adopt it.',
          example: 'Set up or enriched on four assignments: Excellence.ma, Diramino.ma, WeShareBonds and OGiRYS 360 (about 60 components at OGiRYS 360).'
        },
        'SOU-304': {
          desc: 'I put the product rituals back in place, along with the Definition of Done and the Definition of Ready, shared with the team.',
          example: 'WeShareBonds: Definition of Done and Definition of Ready reworked, sprints with goals, refinement brought down from a day and a half to 2 hours a week: 30% less time in planning meetings.'
        },
        'SOU-303': {
          desc: 'I put both options side by side with their risks and what they cost, then get a decision and freeze the scope.'
        }
      },
  
      ROWS: [
        { label: 'Training', type: 'Training' },
        { label: 'Experience', type: 'Experience' },
        { label: 'Side projects', type: 'Milestone' }
      ],
  
      TIMELINE: [
        /* 0 */ { desc: 'Bachelor’s degree in Business & Marketing at ESG, in Montpellier.' },
        /* 1 */ { desc: 'Master’s degree in UX Management at Sup de Pub, in Paris. Notable projects: “le Closet” (2020), a clothing box rental service, and “Dark Tourist”, a web documentary.' },
        /* 2 */ { title: 'Web Development', desc: 'Bachelor’s degree in Web Development with OpenClassrooms, in Paris.' },
        /* 3 Freelance */ {
          desc: 'Freelance product designer missions since July 2021. Diramino.ma and Excellence.ma have their own milestone on the bar and their own project.',
          bullets: [
            'Landing pages for various clients (B2B and B2C)',
            'Visual redesign of a dashboard for a B2B SaaS platform',
            'Integration and continuous improvement of a Design System for a digital agency',
            'Design and integration of newsletters for a digital agency'
          ],
          skills: ['Design System', 'Lean', 'Product Backlog', 'Roadmap', 'Landing pages', 'Emails / newsletters']
        },
        /* 4 Diramino.ma */ {
          urlOff: 'The live site is no longer my version: it was replaced by the one made by the designer the team brought in-house.',
          duration: '10 months',
          desc: 'A platform helping young Moroccans gain financial independence, rethought from end to end. Over about 10 months I led its redesign: journeys designed in two batches, tested and improved along the way, and a Design System to keep everything consistent.',
          bullets: [
            'Led the complete redesign of the financial independence platform',
            'Designed and delivered the user journeys in two batches, with a Lean approach (research, design, testing and iterations)',
            'Set up and delivered a Design System dedicated to the platform',
            'Built and prioritized the Product Backlog',
            'Followed the development and helped maintain the product roadmap'
          ]
        },
        /* 5 Excellence.ma */ {
          duration: '8 months',
          desc: 'A retail platform to rebuild entirely. Over about 8 months I designed and delivered its new journey in two batches, using lean thinking (research, design, test, iterate), with a Design System and transactional emails to keep the experience consistent end to end.',
          bullets: [
            'Designed and delivered the user journey in 2 batches, using lean thinking: research, design, test, iterate',
            'Designed and delivered the Design System',
            'Product Backlog (building and prioritizing)',
            'Followed the development and maintained the Roadmap',
            'Designed and integrated the transactional emails'
          ],
          skills: ['Design System', 'Lean', 'Product Backlog', 'Roadmap', 'Transactional emails']
        },
        /* 6 WeShareBonds */ {
          contract: 'Permanent contract (CDI)',
          desc: 'A crowdfunding platform licensed as a PSFP by the AMF (French financial regulator), to be brought into compliance or the licence would be lost.',
          highlights: [
            'Challenge: bring the platform into compliance within 10 months, or lose the licence',
            'Method: agile framework reintroduced from the first week (DoD, DoR, sprints with goals)',
            'Delivery: compliant platform in 7 months (V1 to V1.3), then continuous improvement'
          ],
          designer: [
            'Completed the Design System: every missing component, starting from an existing template',
            'Sign-up and investment journeys differentiated: for the non-informed investor, knowledge test, loss simulation, warnings and a 4-day reflection period',
            'Investment portfolio tracking by client profile, with mockups and prototypes'
          ],
          owner: [
            'Wrote the ticket specifications and ran the scoping and refinement workshops',
            'Reworked the Definition of Done and the Definition of Ready for simpler tickets',
            'Reintroduced sprints with goals, retrospectives and action plans',
            'Refinement brought down from a day and a half to 2 hours a week after 2 sprints: 30% less planning meeting time',
            'Roadmap, Product Backlog prioritization and product/tech coordination',
            'Followed development, functional acceptance and visual validation'
          ],
          example: 'A fully compliant platform in 7 months (out of 10 available), and 30% less time in planning meetings.',
          skills: ['AMF compliance', 'Design System', 'Product Backlog', 'Roadmap', 'Agile']
        },
        /* 7 SociaNova */ {
          contract: 'Permanent contract (CDI)',
          desc: 'OGiRYS 360, a health and social care SaaS in a regulated environment. Team: 1 Product Designer & Product Owner, 3 POs including 1 domain expert, 4 fullstack developers, 1 QA.',
          highlights: ['Redesign of a legacy product whose journeys were redundant and information hard to find, with the 3 POs, the developers and QA'],
          designer: [
            'Responsible for the design of the solution: journeys made clearer and more consistent',
            'Design and continuous improvement of complex journeys (dispensing, secure prescriptions, administrative procedures, billing tool)',
            'Custom forms for the new modules, notably secure prescriptions and asylum applications',
            'Access to the user file from smart search and the sidebar, with fewer clicks',
            'Enriched the existing Design System (about 60 components) and supported its adoption by product and development teams',
            'Ensured design consistency and quality with stakeholders'
          ],
          owner: [
            'Supported the 3 POs on their journeys, specifications and mockups',
            'Scoped V1 with the fullstack developers and QA: about fifty little-used modules deliberately set aside',
            'Scoped an MVP of the dashboard and smart search, so we could iterate',
            'Contributed to the product roadmap and to prioritizing commitments',
            'Ran scoping, discovery and design workshops with the product team',
            'Followed development, validated interfaces and prioritized bugs'
          ],
          example: 'Functional V1 delivered in February 2025 on a scope of more than 100 modules, after setting aside about fifty little-used modules.',
          skills: ['UX / UI', 'Design System', 'Roadmap', 'Discovery', 'Prioritization']
        },
        /* 8 Evendear */ {
          title: 'Evendear · MVP launch',
          imageAlt: 'Evendear home page: “Letters to open at the right moment”',
          desc: 'A side project launched with a friend, also a product designer. Evendear lets you write letters, alone or with others, that open on the big day or on the day someone needs them. The MVP has been live since 17 November 2026.'
        }
      ],
  
      /* Same order as EPICS_ALL in main.js (the two hidden projects are not translated). */
      EPICS_ALL: [
        /* 0 OGiRYS 360 */ {
          before: 'A legacy product, redundant journeys and information that was hard to find',
          after: 'A V1 delivered in 3 months, on 100+ modules, then a continuously improved product',
          period: 'May 2024 – June 2026',
          team: '1 Product Designer & Product Owner, 3 POs including 1 domain expert, 4 fullstack developers, 1 QA',
          context: 'OGiRYS 360, published by SociaNova, is a health and social care SaaS in a regulated environment. The existing product relied on old habits and offered several ways to do the same thing.',
          problem: 'Information was hard to find and journeys multiplied steps for a single action. The experience had to become clearer and a functional V1 had to ship in three months, so we had to prioritize: about fifty little-used modules were deliberately set aside.',
          did: 'Product Designer & Product Owner: I owned the design and supported the three POs on their journeys, specifications and mockups. With the fullstack developers and QA, we scoped V1, then an MVP of the dashboard and smart search so we could iterate. I also enriched the existing Design System.',
          result: [
            'Functional V1 delivered in February 2025, in 3 months, on a scope of more than 100 modules, then continuous improvement and product evolution.',
            'Design System enriched, with about 60 components.',
            'Access to the user file from smart search and the sidebar, with fewer clicks.',
            'Custom forms for the new modules, notably secure prescriptions and asylum applications.'
          ],
          decision: 'Deliberately set aside about fifty little-used modules to hold a 3-month V1, and scope an MVP of the dashboard and smart search so we could iterate. The trade-off was made with the 3 POs, the fullstack developers and QA.',
          measure: [
            '“100+ modules”: the scope of the delivered V1, once the fifty or so little-used modules were set aside.',
            '“3 months”: the duration of V1, delivered in February 2025. The product was then improved continuously.',
            '“About 60 components”: the size of the existing Design System, which I enriched.'
          ],
          visual: {
            caption: 'From scoping to evolution',
            items: [{ l: 'Scope it', w: '≈ 50 modules set aside' }, { l: 'Ship V1', w: '3 months · Feb. 2025' }, { l: 'Evolve', w: 'Continuous improvement' }]
          }
        },
        /* 1 WeShareBonds */ {
          before: 'A non-compliant platform and a licence to save',
          after: 'The whole platform compliant, delivered in 7 months out of a 10-month deadline, then iterated on',
          period: 'Dec. 2022 – Feb. 2024',
          team: '4 developers (1 front-end, 3 fullstack) and 1 lead dev / CTO',
          context: 'WeShareBonds is a crowdfunding platform licensed as a PSFP by the AMF (no. FP-2023-6): real-estate crowdfunding, property transactions and fractional real estate. The project started from a template, an existing Design System and isolated screens (investment calculation and display), with no compliant journey.',
          problem: [
            'After a year, 10 months remained to bring the platform into line with the new European regulatory framework. Without it, the PSFP licence was lost and the crowdfunding activity would stop.',
            'We had to understand what “compliance” concretely changed, and tell informed and non-informed investors apart, with the information and warning obligations specific to each profile.',
            'Agile ceremonies were no longer in place and tickets were heavy to handle, for a team of four developers and a lead dev.'
          ],
          did: [
            'Product Designer & Product Owner. From the first week: a first refinement lasting a day and a half, with 6 to 7 tickets reviewed.',
            'Agile framework: reworked the Definition of Done and the Definition of Ready for simpler tickets; sprints with goals, retrospectives and action plans.',
            'Design: completed the Design System; sign-up and investment journeys differentiated (for the non-informed investor: knowledge test, loss-bearing simulation, risk warning, 4-day reflection period and key information sheet); portfolio tracking; prototypes.',
            'Ticket specifications and workshop facilitation.'
          ],
          result: [
            'The whole platform compliant, delivered in 7 of the 10 available months: sign-up, investment and portfolio tracking.',
            'PSFP licence granted by the AMF in July 2023.',
            'V1 to V1.3 in 3 iterations, then continuous improvement until the end of the assignment.',
            'Refinement brought down from a day and a half (first week) to 2 hours a week after 2 sprints: 30% less planning meeting time, with a workload consistent for the developers.'
          ],
          decision: 'Meet the deadline by delivering the compliant journey first (sign-up, investment, investment tracking) and setting aside UI elements, minor improvements outside compliance (user guidance) and the visual redesign of the investment robot. Prerequisite: reintroduce the agile framework from the first week (DoD, DoR, sprints with goals).',
          measure: [
            '“7 months out of 10”: the compliant platform was delivered in 7 months, out of the 10 months available before the licence was lost.',
            '“30%”: the planning meeting time saved after moving from a day-and-a-half refinement to 2 hours a week.',
            '“V1 to V1.3”: three iterations delivered on the compliant platform.',
            '“14 months”: the length of the role, i.e. 7 months to deliver the compliant platform, then continuous improvement until the end of the assignment.'
          ],
          visual: {
            caption: 'From arrival to the compliant platform',
            items: [{ l: 'Arrival', w: '10-month deadline' }, { l: 'Agile framework', w: 'DoD, DoR, sprints' }, { l: 'Compliant platform', w: 'V1 to V1.3 · 7 months' }, { l: 'Continuous improvement', w: 'until the end of the assignment' }]
          }
        },
        /* 2 SI-RP */ {
          context: '3 websites dedicated to employer representativeness.',
          did: [
            'PM: I write the specifications.',
            'Product Designer: I create the mockups that bring to life the solutions that come out of the business needs.'
          ]
        },
        /* 3 BD3C */ {
          summary: 'Taking an existing data system back to basics: understanding how it is built and how it produces the management figures, then documenting it so that teams can find their way around.',
          issues: ['Mapping the scenarios', 'Database schema documented', 'Decision-support layer understood and documented']
        },
        /* 4 SI-Nego */ {
          summary: 'A negotiation tool.'
        },
        /* 5 Diramino.ma */ {
          before: 'A financial independence platform to redesign',
          after: 'Journeys in two batches and a dedicated Design System',
          period: 'Jul. 2021 – Apr. 2022 (about 10 months), freelance',
          urlOff: 'The live site is no longer my version: it was replaced by the one made by the designer the team brought in-house.',
          context: 'A platform helping young Moroccans gain financial independence, rethought from end to end. Over about 10 months I led its redesign: journeys designed in two batches, tested and improved along the way, and a Design System to keep everything consistent.',
          did: [
            'Led the complete redesign of the financial independence platform',
            'Designed and delivered the user journeys in two batches, with a Lean approach (research, design, testing and iterations)',
            'Set up and delivered a Design System dedicated to the platform',
            'Built and prioritized the Product Backlog',
            'Followed the development and helped maintain the product roadmap'
          ]
        },
        /* 6 Excellence.ma */ {
          before: 'A retail platform to redesign',
          after: 'A journey in two batches and a Design System delivered',
          period: 'May – Dec. 2022 (about 8 months), freelance',
          context: 'A retail platform to rebuild entirely. Over about 8 months I designed and delivered its new journey in two batches, using lean thinking (research, design, test, iterate), with a Design System and transactional emails to keep the experience consistent end to end.',
          did: [
            'Designed and delivered the user journey in 2 batches, using lean thinking: research, design, test, iterate',
            'Designed and delivered the Design System',
            'Product Backlog (building and prioritizing)',
            'Followed the development and maintained the Roadmap',
            'Designed and integrated the transactional emails'
          ]
        },
        /* 7 Evendear */ {
          before: 'A product idea, carried with a friend',
          after: 'An MVP live since 17 November 2026',
          role: ['Owner'],
          period: 'MVP launched on 17 November 2026',
          team: '2 product designers',
          imageAlt: 'Evendear home page: “Letters to open at the right moment”',
          context: 'A side project launched with a friend, also a product designer. Evendear lets you write letters, alone or with others, that open on the big day or on the day someone needs them.',
          result: 'The MVP has been live since 17 November 2026.'
        }
      ],
  
      KEYWORDS: {
        'SOU-101': ['Compliance', 'AMF', 'Scope', 'User stories'],
        'SOU-102': ['Discovery', 'Workshops', 'Framing', 'Stakeholders'],
        'SOU-103': ['Discovery', 'Benchmark', 'Research'],
        'SOU-201': ['Journeys', 'UX', 'Compliance'],
        'SOU-202': ['UX writing', 'Journeys', 'Compliance'],
        'SOU-203': ['Accessibility', 'QA'],
        'SOU-204': ['Design System', 'Components', 'Adoption'],
        'SOU-301': ['Roadmap', 'Milestones', 'Delivery', 'QA'],
        'SOU-302': ['Backlog', 'Prioritization', 'Scope', 'MVP', 'Roadmap'],
        'SOU-303': ['MVP', 'Trade-off', 'Roadmap', 'Scope'],
        'SOU-304': ['Sprint', 'Agile', 'Rituals', 'Definition of Done']
      },
  
      SYNONYMES: {
        'ds': ['design system'], 'socianova': ['ogirys 360'], 'si-rp': ['si-rp'], 'sirp': ['si-rp'], 'si rp': ['si-rp'],
        'po': ['product owner', 'backlog'], 'agile': ['sprint', 'rituals'], 'scrum': ['sprint', 'rituals'],
        'dod': ['definition of done'], 'a11y': ['accessibility'], 'wcag': ['accessibility'], 'rule': ['compliance'],
        'regulation': ['compliance'], 'regulatory': ['compliance'], 'psfp': ['compliance'], 'ui': ['design system', 'journeys'],
        'journey': ['journeys'], 'milestone': ['milestones']
      },
  
      PRINCIPLES: [
        { title: 'Understand before designing',
          text: 'I look at what exists and at what people really do before the first mockup.',
          proof: { fact: 'Benchmark of Rekrute, Welcome to the Jungle and LinkedIn before designing (jobfit).' } },
        { title: 'Make the obligation readable',
          text: 'A regulatory constraint becomes useful when you know what to do, in what order, and why.',
          proof: { fact: 'Knowledge test, loss simulation, warnings and a 4-day reflection period for the non-informed investor, on a platform compliant in 7 months.' } },
        { title: 'Decide with data',
          text: 'I look at how data flows to know what it allows us to decide.',
          proof: { fact: 'About fifty little-used modules set aside to deliver V1 in 3 months.' } }
      ],
  
      NEXT: [
        { horizon: 'Next',
          title: 'jobfit: a platform for job seekers', labels: ['Research', 'Product'],
          why: 'Looking for a job often means exposing yourself, with no salary transparency and no clear view of your applications.',
          bring: 'A benchmark already done (Rekrute, Welcome to the Jungle, LinkedIn) and three differentiators kept: a discreet mode, salary transparency and application tracking.' },
        { horizon: 'Next',
          title: 'A complex, regulated product', labels: ['Compliance', 'Product'],
          why: 'I like products where the rule demands a lot and users still need to understand: WeShareBonds (AMF) and OGiRYS 360 (health and social care).',
          bring: 'Scope the product, make journeys readable and deliver fast: a V1 in 3 months on more than 100 modules at OGiRYS 360.' }
      ]
    },
  
    /* ---------- Static headings that contain markup (key = French innerHTML) ---------- */
    html: {
      'en solution <em>simple</em>.': 'into <em>simple</em> solutions.',
      'Je crois que la bonne interface est celle qu\'on <em>oublie</em>.': 'I believe the best interface is the one you <em>forget</em>.',
      'Entre ce que la règle impose et ce que <em>l\'usager</em> comprend.': 'Between what the rule requires and what the <em>user</em> understands.',
      'D\'où je viens, jusqu\'à ce que je <em>construis</em>.': 'Where I come from, to what I <em>build</em>.',
      'Des problèmes complexes, des solutions <em>simples</em>.': 'Complex problems, <em>simple</em> solutions.',
      'Ce que je cherche <em>ensuite</em>.': 'What I’m looking for <em>next</em>.',
      'Un problème complexe à simplifier ? Créons le <em>ticket</em>.': 'A complex problem to simplify? Let’s create the <em>ticket</em>.'
    },
  
    /* ---------- Interface: French text => English text ---------- */
    ui: {
      /* head / accessibility */
      'Souky, product designer et product owner : je transforme la complexité en solution simple.': 'Souky, product designer and product owner: I turn complexity into simple solutions.',
      'Aller au contenu': 'Skip to content',
      'Navigation du portfolio': 'Portfolio navigation',
      'Souky, accueil': 'Souky, home',
      'Fil d\'Ariane': 'Breadcrumb',
      'Fermer': 'Close',
      'Vues du poste': 'Role views',
      'Détails': 'Details',
  
      /* sidebar */
      'Créer un ticket': 'Create a ticket',
      'Projet': 'Project',
      'Accueil': 'Home',
      'Principes': 'Principles',
      'Planification': 'Planning',
      'Chronologie': 'Timeline',
      'Guide': 'Guide',
      'Chrono': 'Timeline',
      'Passer en mode clair': 'Switch to light mode',
      'Passer en mode sombre': 'Switch to dark mode',
      'Mode clair': 'Light mode',
      'Mode sombre': 'Dark mode',
  
      /* home */
      'Je transforme la complexité': 'I turn complexity',
      'Product designer et product owner sur des produits complexes et réglementés : finance, médico-social. Je cherche un CDI ou des missions.': 'Product designer and product owner on complex, regulated products: finance, health and social care. Looking for a permanent role or freelance missions.',
      'Voir mes projets': 'See my projects',
      'Voir comment je range le chaos': 'See how I tidy up the chaos',
      'Me contacter': 'Contact me',
      'ans d\'expérience': 'years of experience',
      'Produit · UX · pilotage': 'Product · UX · delivery',
      'projets': 'projects',
      'Refonte · conformité': 'Redesign · compliance',
      'modules en V1': 'modules in V1',
      'OGiRYS 360 · 3 mois': 'OGiRYS 360 · 3 months',
      'Alerte': 'Alert', 'Une régression repérée en recette': 'A regression caught in QA', 'Critique': 'Critical',
      'Recette': 'QA', 'Un garde-fou testé en amont': 'A safeguard tested upstream', 'Maîtrisé': 'Under control',
      'Contrainte': 'Constraint', 'Une règle réglementaire ambiguë': 'An ambiguous regulatory rule',
      'Conformité': 'Compliance', 'Une règle devenue parcours clair': 'A rule turned into a clear journey',
      'Données': 'Data', 'Trois systèmes qui ne se parlent pas': 'Three systems that don’t talk to each other',
      'Une source de données partagée': 'A shared data source',
      'Décision': 'Decision', 'Arbitrer entre deux MVP': 'Choosing between two MVPs', 'Élevée': 'High',
      'Un MVP choisi, périmètre figé': 'An MVP chosen, scope frozen',
      'Besoin': 'Need', 'Un objectif flou, trois attentes': 'A vague goal, three expectations',
      'Trois attentes, un objectif clair': 'Three expectations, one clear goal',
      'Cent demandes à prioriser': 'A hundred requests to prioritize', 'Moyenne': 'Medium',
      'Plus de demandes à prioriser': 'No more requests left to prioritize', 'Résolu': 'Resolved',
      'Un contraste qui disparaît': 'Contrast that disappears', 'Accessibilité': 'Accessibility',
      'Un contraste lisible, testé': 'Readable, tested contrast',
      'Des dépendances qui glissent': 'Slipping dependencies', 'Dépendances cadrées, sprint tenu': 'Dependencies framed, sprint delivered',
  
      /* principles */
      'Ce qui me guide': 'What guides me',
      'Trois convictions, chacune avec sa preuve sur un projet réel.': 'Three convictions, each backed by proof from a real project.',
      'Mes principes': 'My principles',
      'Sur un vrai projet': 'On a real project',
      'Lire l’étude de cas': 'Read the case study',
      'Voir le ticket': 'See the ticket',
      'Voir l’expérience': 'See the experience',
  
      /* board */
      'Ce que je fais': 'What I do',
      'Mon travail en trois temps : cadrer, concevoir, piloter. Clique sur un ticket pour voir un exemple réel.': 'My work in three steps: frame, design, deliver. Click a ticket to see a real example.',
      'Projets': 'Projects',
      'Filtrer le board': 'Filter the board',
      'Rechercher un métier, un outil ou un sujet dans le board': 'Search a skill, a tool or a topic on the board',
      'Rechercher : backlog, roadmap…': 'Search: backlog, roadmap…',
      'Effacer les filtres': 'Clear filters',
      'Tableau : ce que je fais': 'Board: what I do',
      'Cadrer': 'Frame', 'Concevoir': 'Design', 'Piloter': 'Deliver',
      'Traduire une obligation réglementaire en périmètre': 'Turn a regulatory obligation into a scope',
      'Aligner plusieurs parties prenantes sur un objectif': 'Align several stakeholders on one goal',
      'Alignement': 'Alignment',
      'Benchmarker l\'existant avant de dessiner': 'Benchmark what exists before designing',
      'Recherche': 'Research',
      'Cartographier deux parcours côte à côte': 'Map two journeys side by side',
      'Parcours': 'Journeys',
      'Rendre une règle lisible en une phrase': 'Make a rule readable in one sentence',
      'Vérifier contraste et lisibilité avant la livraison': 'Check contrast and readability before delivery',
      'Mettre en place un Design System et le faire adopter': 'Set up a Design System and get it adopted',
      'Tenir le calendrier de trois plateformes liées': 'Keep the schedule of three linked platforms',
      'Jalons': 'Milestones',
      'Prioriser un backlog qui déborde': 'Prioritize an overflowing backlog',
      'Arbitrer entre deux options de MVP': 'Choose between two MVP options',
      'Structurer les rituels et la Definition of Done': 'Structure rituals and the Definition of Done',
      'Agilité': 'Agile',
      'Aucun ticket dans cette sélection.': 'No tickets in this selection.',
      'Libellé': 'Label',
      'Filtres rapides': 'Quick filters',
      'Priorité haute': 'High priority',
      'Avec un projet concret': 'With a real project',
      'Tâche': 'Task',
  
      /* timeline */
      'Mon parcours': 'My journey',
      'Ma chronologie, version roadmap : ce qui dure en barres, ce qui marque en jalons. Les losanges posés sur une barre sont des missions clients : survole-les pour voir leur nom. Clique sur un élément pour voir le détail.': 'My timeline, roadmap-style: bars for what lasts, diamonds for milestones. Diamonds on a bar are client missions: hover them to see their name. Click an item for details.',
      'Formation': 'Training',
      'Expérience': 'Experience',
      'Jalon': 'Milestone',
      'Chronologie : formation, expérience, projets perso': 'Timeline: training, experience, side projects',
      'Aujourd’hui': 'Today',
      'aujourd’hui': 'present',
  
      /* epics */
      'Chaque projet est un epic : un problème de départ, ce que j\'ai fait, ce qui a changé. Ouvre-en un pour lire l\'étude de cas et retrouver les tickets qui lui sont liés.': 'Each project is an epic: a starting problem, what I did, what changed. Open one to read the case study and find its linked tickets.',
  
      /* backlog */
      'Ce qui m\'attend': 'What awaits me',
      'Les sujets sur lesquels je veux travailler après, classés par horizon. Ouvre-en un pour voir pourquoi il m\'attire.': 'The topics I want to work on next, by horizon. Open one to see why it appeals to me.',
      'Backlog : ce qui m\'attend': 'Backlog: what awaits me',
      'Travailler avec moi': 'Work with me',
      'Pour une mission ou un poste : ce que je prends en charge, comment je travaille et ce que je cherche.': 'For a mission or a role: what I take on, how I work and what I’m looking for.',
      'Ce que je prends en charge': 'What I take on',
      'Refonte de plateforme : parcours et Design System': 'Platform redesign: journeys and Design System',
      'Product backlog et roadmap': 'Product backlog and roadmap',
      'Landing pages, dashboards SaaS et newsletters': 'Landing pages, SaaS dashboards and newsletters',
      'Comment je travaille': 'How I work',
      'Par lots, en lean : rechercher, designer, tester, itérer': 'In batches, lean: research, design, test, iterate',
      'Un Design System livré avec les parcours': 'A Design System delivered with the journeys',
      'Suivi des développements et recette': 'Development follow-up and acceptance testing',
      'Ce que je cherche': 'What I’m looking for',
      'Un CDI ou des missions': 'A permanent role or freelance missions',
      'Des produits complexes et réglementés': 'Complex, regulated products',
      'À faire': 'To do',
      'Prochain': 'Next', 'Ensuite': 'Then', 'Plus tard': 'Later',
  
      /* contact */
      'Une mission, une collaboration, une question : décris-moi le sujet, je reviens vers toi. Tu peux aussi m\'écrire directement.': 'A mission, a collaboration, a question: describe the topic and I’ll get back to you. You can also write to me directly.',
      'Projet : Souky (SOU)': 'Project: Souky (SOU)',
      'Type de demande': 'Request type',
      'Échange / question': 'Chat / question',
      'Autre': 'Other',
      'Résumé (obligatoire)': 'Summary (required)',
      'En une phrase, le sujet': 'The topic in one sentence',
      'Le contexte, le besoin, les délais…': 'Context, need, deadlines…',
      'S\'ouvre dans ta messagerie.': 'Opens in your email app.',
      'Effacer': 'Clear',
      'Créer': 'Create',
      'E-mail': 'Email',
      'Télécharger mon CV': 'Download my CV',
      'Retour à l\'accueil ↑': 'Back to home ↑',
  
      /* modal */
      'Résumé': 'Summary',
      'Contexte': 'Context',
      'Enjeu': 'Challenge',
      'Enjeux': 'Challenges',
      'Mon rôle': 'My role',
      'Décision arbitrée': 'Decision made',
      'Résultat': 'Result',
      'Comment c’est mesuré': 'How it’s measured',
      'Confidentialité': 'Confidentiality',
      'Projet confidentiel : les détails peuvent être partagés en entretien.': 'Confidential project: details can be shared in an interview.',
      'Statut': 'Status',
      'Rôle': 'Role',
      'Période': 'Period',
      'Équipe': 'Team',
      'Liens': 'Links',
      'Tickets liés': 'Linked tickets',
      'Présenté en entretien': 'Shown in interview',
      'Confidentiel': 'Confidential',
      'Livré': 'Delivered',
      'En cours': 'In progress',
      'Pilier': 'Pillar',
      'Libellés': 'Labels',
      'Pourquoi ça m\'attire': 'Why it appeals to me',
      'Ce que j\'y apporterais': 'What I’d bring',
      'Poste': 'Position',
      'Contrat': 'Contract',
      'Durée': 'Duration',
      'Lieu': 'Location',
      'Compétences': 'Skills',
      'Points clés': 'Key points',
      'Côté design': 'Design side',
      'Côté produit': 'Product side',
      'Pourquoi ce jalon': 'Why this milestone',
      'Ce que j\'y ai fait': 'What I did there',
      'Ce que j\'en retiens': 'What I take from it',
      'Étapes en bleu : là où les parcours divergent.': 'Blue steps: where the journeys diverge.',
      '(s’ouvre dans un nouvel onglet)': '(opens in a new tab)',
      'Commentaires': 'Comments',
      'Aucun commentaire pour l’instant.': 'No comments yet.',
      'Ajouter un commentaire…': 'Add a comment…',
      'Ajouter un commentaire sur': 'Add a comment on',
      'Décommissionné': 'Decommissioned',
      'Revenir à l’epic': 'Back to epic',
      "Comment je m'y prends": 'How I go about it',
      'Envoyer': 'Send',
      'Annuler': 'Cancel',
      'S’ouvre dans ta messagerie.': 'Opens in your email app.',
      'Avant : ': 'Before: ',
      'Après : ': 'After: ',
      'Cadrer le périmètre': 'Scope it'
    }
  };
    