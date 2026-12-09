import type { LanguageCode } from '../types/platform.ts';

export const LANGUAGE_LABELS: Record<LanguageCode, { name: string; native: string; code: string }> = {
  rw: { name: 'Kinyarwanda', native: 'Ikinyarwanda', code: 'RW' },
  en: { name: 'English', native: 'English', code: 'EN' },
  fr: { name: 'French', native: 'Français', code: 'FR' },
  sw: { name: 'Swahili', native: 'Kiswahili', code: 'SW' },
};

export const UI_COPY: Record<
  LanguageCode,
  {
    brandTitle: string;
    slogan: string;
    independenceNotice: string;
    nav: {
      home: string;
      about: string;
      development: string;
      news: string;
      events: string;
      settings: string;
    };
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      proofPillar1Label: string;
      proofPillar1Value: string;
      proofPillar2Label: string;
      proofPillar2Value: string;
      proofPillar3Label: string;
      proofPillar3Value: string;
      proofPillar4Label: string;
      proofPillar4Value: string;
    };
    sections: {
      latestNews: string;
      latestNewsSub: string;
      featuredDev: string;
      featuredDevSub: string;
      upcomingEvents: string;
      upcomingEventsSub: string;
      viewAll: string;
      readArticle: string;
      backToList: string;
    };
    about: {
      title: string;
      lead: string;
      tabOverview: string;
      tabMilestones: string;
      tabStructure: string;
      tabEducation: string;
      missionTitle: string;
      missionBody: string;
      visionTitle: string;
      visionBody: string;
      valuesTitle: string;
      valuesBody: string;
      leadershipTitle: string;
      leadershipIntro: string;
      structureIntro: string;
    };
    news: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      allCategories: string;
      catNews: string;
      catAnnouncement: string;
      catPress: string;
      catGallery: string;
      catDocumentary: string;
      commentsTitle: string;
      commentPlaceholder: string;
      postComment: string;
      commentHeld: string;
      commentPosted: string;
      noResults: string;
    };
    development: {
      title: string;
      subtitle: string;
      allSectors: string;
      sectorLabels: Record<string, string>;
      progressLabel: string;
    };
    events: {
      title: string;
      subtitle: string;
      communityTitle: string;
      communitySub: string;
      registerBtn: string;
      ticketBtn: string;
      seatsLeft: string;
      modalTitle: string;
      fullName: string;
      email: string;
      phone: string;
      district: string;
      privacyConsent: string;
      confirmRegistration: string;
      ticketReadyTitle: string;
      ticketCodeLabel: string;
      verifyTicketPlaceholder: string;
      verifyTicketBtn: string;
      submitFormTitle: string;
      submitTypeFeedback: string;
      submitTypeInitiative: string;
      submitTypeVolunteer: string;
      submitTypeSupport: string;
      subjectLabel: string;
      messageLabel: string;
      skillsLabel: string;
      sendSubmission: string;
      submissionSuccess: string;
    };
    education: {
      title: string;
      subtitle: string;
      downloadGuide: string;
      readMinutes: string;
      allTopics: string;
      topicLabels: Record<string, string>;
    };
    settings: {
      title: string;
      subtitle: string;
      languageSection: string;
      languageDesc: string;
      savedTicketsSection: string;
      noSavedTickets: string;
      privacySection: string;
      privacyBody: string;
      adminSection: string;
      adminDesc: string;
      openAdminBtn: string;
    };
    footer: {
      disclaimerTitle: string;
      disclaimerBody: string;
      quickLinks: string;
      civicPillars: string;
      copyright: string;
    };
  }
> = {
  en: {
    brandTitle: 'RPF Inkotanyi Digital',
    slogan: 'Unity – Patriotism – Development – Prosperity',
    independenceNotice:
      'Independently developed civic information & public engagement platform. Not an official RPF-Inkotanyi organ unless formally authorized.',
    nav: {
      home: 'Home',
      about: 'History & Vision',
      development: 'Development',
      news: 'News & Media',
      events: 'Events & Engage',
      settings: 'Settings & Admin',
    },
    hero: {
      eyebrow: 'Independent Civic Information & National Dialogue Platform',
      title: 'Unity, Patriotism & Shared National Progress',
      subtitle:
        'Explore verified civic history of the RPF Inkotanyi, track Rwanda’s transformation across infrastructure, health, and innovation, and participate constructively in community dialogue.',
      primaryCta: 'Explore Development',
      secondaryCta: 'Civic Education Center',
      proofPillar1Label: 'Languages Supported',
      proofPillar1Value: '4 National & Regional',
      proofPillar2Label: 'Districts Connected',
      proofPillar2Value: '30 Districts',
      proofPillar3Label: 'Transformation Horizon',
      proofPillar3Value: 'Vision 2050',
      proofPillar4Label: 'Data Governance',
      proofPillar4Value: 'Law No 058/2021',
    },
    sections: {
      latestNews: 'News, Briefings & Documentary Archive',
      latestNewsSub: 'Verified updates, community dispatches, and archival features.',
      featuredDev: 'National Development Pillars',
      featuredDevSub: 'Measurable transformation across infrastructure, technology, agriculture, and social welfare.',
      upcomingEvents: 'Upcoming Civic Events & Community Gatherings',
      upcomingEventsSub: 'Reserve your seat and receive an instant digital verification ticket.',
      viewAll: 'View all',
      readArticle: 'Read full dispatch',
      backToList: 'Back to overview',
    },
    about: {
      title: 'About RPF Inkotanyi & National Reconstruction',
      lead: 'Historical context, founding principles, grassroots governance structure, and civic education resources drawn from documented public sources.',
      tabOverview: 'Mission & Principles',
      tabMilestones: 'Founding Milestones',
      tabStructure: 'Structure & Leadership',
      tabEducation: 'Educational Center',
      missionTitle: 'Mission',
      missionBody:
        'Promote national unity, security, democratic accountability, and sustainable socio-economic transformation rooted in citizen dignity and self-reliance.',
      visionTitle: 'Vision',
      visionBody:
        'A peaceful, cohesive, knowledge-driven Rwanda where every citizen participates in equitable prosperity and accountable governance.',
      valuesTitle: 'Core Values',
      valuesBody:
        'Ubumwe (Unity), Gukunda Igihugu (Patriotism), Ubupfura (Integrity), Kwigira (Self-Reliance), and Umurimo Unoze (Excellence in Service).',
      leadershipTitle: 'Public Leadership & Institutional Accountability',
      leadershipIntro:
        'RPF-Inkotanyi leadership operates through elected congresses and executive committees accountable to the membership and constitutional framework of the Republic of Rwanda, chaired since 1998 by H.E. Paul Kagame alongside the Vice Chairperson and Secretary General elected by the National Congress.',
      structureIntro:
        'Grassroots participation flows from village cells (Umudugudu) through Sectors and Districts up to the National Executive Committee (NEC) and National Congress.',
    },
    news: {
      title: 'News, Press Releases & Media Archive',
      subtitle: 'Search across dispatches, official briefings, documentary reels, and photo essays.',
      searchPlaceholder: 'Search headlines, topics, or authors...',
      allCategories: 'All Media',
      catNews: 'Articles',
      catAnnouncement: 'Announcements',
      catPress: 'Press Releases',
      catGallery: 'Photo Galleries',
      catDocumentary: 'Documentaries',
      commentsTitle: 'Constructive Public Discussion',
      commentPlaceholder: 'Share a respectful, constructive perspective...',
      postComment: 'Post Comment',
      commentHeld: 'Your comment was held for moderator review under community safety guidelines.',
      commentPosted: 'Your comment has been published to the civic discussion.',
      noResults: 'No matching articles or media items found.',
    },
    development: {
      title: 'Rwanda National Development Tracker',
      subtitle: 'Key transformation programs across infrastructure, technology, healthcare, education, agriculture, and youth empowerment.',
      allSectors: 'All Sectors',
      sectorLabels: {
        infrastructure: 'Infrastructure',
        education: 'Education',
        healthcare: 'Healthcare',
        technology: 'Tech & Innovation',
        agriculture: 'Agriculture',
        economy: 'Economy',
        youth: 'Youth Empowerment',
      },
      progressLabel: 'Milestone Progress',
    },
    events: {
      title: 'Civic Events, Assemblies & Digital Tickets',
      subtitle: 'Register for national dialogues, provincial youth forums, and monthly Umuganda initiatives.',
      communityTitle: 'Community Engagement & Civic Participation',
      communitySub: 'Submit constructive policy feedback, propose local initiatives, volunteer your skills, or contact platform support.',
      registerBtn: 'Register & Get Ticket',
      ticketBtn: 'Digital Ticket Issued',
      seatsLeft: 'seats remaining',
      modalTitle: 'Event Registration & Digital Pass',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number (Optional)',
      district: 'District / Residence',
      privacyConsent:
        'I consent to the processing of my registration details solely for event ticketing in compliance with Rwanda Data Protection Law No 058/2021.',
      confirmRegistration: 'Confirm & Generate Ticket',
      ticketReadyTitle: 'Your Digital Event Ticket',
      ticketCodeLabel: 'Verification Code',
      verifyTicketPlaceholder: 'Enter ticket code (e.g. RPF-2026-4810)',
      verifyTicketBtn: 'Verify Ticket',
      submitFormTitle: 'Civic Engagement Desk',
      submitTypeFeedback: 'Public Feedback',
      submitTypeInitiative: 'Community Initiative',
      submitTypeVolunteer: 'Volunteer Signup',
      submitTypeSupport: 'Contact & Support',
      subjectLabel: 'Subject',
      messageLabel: 'Detailed Message / Proposal',
      skillsLabel: 'Volunteer Skills & Languages',
      sendSubmission: 'Submit to Civic Desk',
      submissionSuccess: 'Thank you. Your submission has been securely recorded for review.',
    },
    education: {
      title: 'Civic & Historical Educational Center',
      subtitle: 'Curated study briefs on Rwanda’s history, national values, governance, and constitutional civic duties.',
      downloadGuide: 'Download Study Guide',
      readMinutes: 'min read',
      allTopics: 'All Topics',
      topicLabels: {
        history: 'Rwanda History',
        civic_education: 'Civic Education',
        national_values: 'National Values',
        governance: 'Leadership & Governance',
      },
    },
    settings: {
      title: 'Platform Settings & Administration Access',
      subtitle: 'Configure your preferred language, manage saved digital event passes, and access authorized administration tools.',
      languageSection: 'Multilingual Interface',
      languageDesc: 'Switch all platform navigation, civic guides, news dispatches, and forms between Kinyarwanda, English, French, and Swahili.',
      savedTicketsSection: 'Your Digital Event Passes',
      noSavedTickets: 'No digital tickets registered in this browser yet. Register for an upcoming event to store your pass here.',
      privacySection: 'Transparency & Data Protection Compliance',
      privacyBody:
        'This application is an independently developed informational and civic engagement platform. Personal details submitted for event tickets or community feedback are minimized, encrypted in transit, and handled in accordance with Rwanda Law No 058/2021 relating to the protection of personal data and privacy.',
      adminSection: 'Administration & Moderation Console',
      adminDesc:
        'Authorized editors, moderators, and administrators can sign in with two-factor authentication (2FA) to publish news, manage events, review community submissions, and moderate comments.',
      openAdminBtn: 'Open Administration Console',
    },
    footer: {
      disclaimerTitle: 'Ownership & Transparency Notice',
      disclaimerBody:
        'RPF INKOTANYI DIGITAL is an independently developed civic information, historical education, and national development showcase platform. It is not an official RPF-Inkotanyi system unless formally authorized by the organization.',
      quickLinks: 'Platform Sections',
      civicPillars: 'Guiding Slogan',
      copyright: '© 2026 RPF Inkotanyi Digital (Independent Civic Platform). Built with respect for Unity, Patriotism & National Development.',
    },
  },
  rw: {
    brandTitle: 'RPF Inkotanyi Digital',
    slogan: 'Ubumwe – Gukunda Igihugu – Iterambere – Uburumbuke',
    independenceNotice:
      'Urubuga rwigenga rutanga amakuru y’uburere mboneragihugu n’iterambere. Ntiruhagarariye ku mugaragaro Umuryango FPR-Inkotanyi keretse bibiherewe uburenganzira.',
    nav: {
      home: 'Ahabanza',
      about: 'Amateka',
      development: 'Iterambere',
      news: 'Amakuru',
      events: 'Ibikorwa',
      settings: 'Igenamiterere',
    },
    hero: {
      eyebrow: 'Urubuga Rwigenga rw’Amakuru ya Politiki n’Uburere Mboneragihugu',
      title: 'Ubumwe, Gukunda Igihugu n’Iterambere Rusange',
      subtitle:
        'Menya amateka y’Umuryango RPF Inkotanyi, ukurikirane imishinga y’iterambere mu Rwanda mu bikorwa remezo, ubuzima n’ikoranabuhanga, kandi utange ibitekerezo byubaka.',
      primaryCta: 'Reba Iterambere',
      secondaryCta: 'Ikigo cy’Ubumenyi',
      proofPillar1Label: 'Indimi Zikoreshwa',
      proofPillar1Value: 'Indimi 4',
      proofPillar2Label: 'Uturere Duhuza',
      proofPillar2Value: 'Uturere 30',
      proofPillar3Label: 'Icyerekezo',
      proofPillar3Value: 'Vision 2050',
      proofPillar4Label: 'Umutekano w’Amakuru',
      proofPillar4Value: 'Itegeko 058/2021',
    },
    sections: {
      latestNews: 'Amakuru, Amatangazo n’Ububiko bw’Amashusho',
      latestNewsSub: 'Amakuru yizewe, ibikorwa by’abaturage n’inyandiko z’ubushakashatsi.',
      featuredDev: 'Inkingi z’Iterambere ry’Igihugu',
      featuredDevSub: 'Umusaruro upimika mu bikorwa remezo, ikoranabuhanga, ubuhinzi n’imibereho myiza.',
      upcomingEvents: 'Ibikorwa n’Inama Ziri Imbere',
      upcomingEventsSub: 'Iyandikishe hakiri kare ubone itike y’ikoranabuhanga.',
      viewAll: 'Reba byose',
      readArticle: 'Soma inkuru yose',
      backToList: 'Subira ku rutonde',
    },
    about: {
      title: 'Amateka ya RPF Inkotanyi n’Urugendo rwo Kwiyubaka',
      lead: 'Inkomoko, amahame shingiro, inzego z’imiyoborere n’uburere mboneragihugu bishingiye ku makuru azwi.',
      tabOverview: 'Intego n’Indangagaciro',
      tabMilestones: 'Ibihe By’Ingenzi',
      tabStructure: 'Inzego n’Ubuyobozi',
      tabEducation: 'Ikigo cy’Ubumenyi',
      missionTitle: 'Inshingano (Mission)',
      missionBody:
        'Kwimakaza ubumwe bw’Abanyarwanda, umutekano, imiyoborere ishingiye ku muturage n’iterambere rirambye rishingiye ku kwigira.',
      visionTitle: 'Icyerekezo (Vision)',
      visionBody:
        'U Rwanda rutekanye, rwunze ubumwe kandi rufite ubukungu bushingiye ku bumenyi aho buri muturage agira uruhare mu iterambere.',
      valuesTitle: 'Indangagaciro Shingiro',
      valuesBody:
        'Ubumwe, Gukunda Igihugu, Ubupfura, Kwigira n’Umurimo Unoze.',
      leadershipTitle: 'Ubuyobozi n’Inzego Zishinzwe Umusaruro',
      leadershipIntro:
        'Ubuyobozi bwa FPR-Inkotanyi bukorera mu nzego zitowe n’Abanyamuryango kuva ku mudugudu kugeza ku rwego rw’igihugu, buyobowe kuva mu 1998 na Nyakubahwa Paul Kagame hamwe na Visi Perezida n’Umunyamabanga Mukuru.',
      structureIntro:
        'Ibitekerezo n’ibyemezo bizamuka kuva mu mudugudu, akagari, umurenge, akarere kugeza kuri Komite Nyobozi ku rwego rw’igihugu.',
    },
    news: {
      title: 'Amakuru, Amatangazo n’Ububiko bw’Ibitangazamakuru',
      subtitle: 'Shakisha mu nkuru, amatangazo agenewe itangazamakuru, amafoto na filime mbarankuru.',
      searchPlaceholder: 'Shakisha umutwe w’inkuru cyangwa umwanditsi...',
      allCategories: 'Byose',
      catNews: 'Inkuru',
      catAnnouncement: 'Amatangazo',
      catPress: 'Itangazamakuru',
      catGallery: 'Amafoto',
      catDocumentary: 'Filime Mbarankuru',
      commentsTitle: 'Ibitekerezo Byubaka by’Abasomyi',
      commentPlaceholder: 'Tanga igitekerezo cyubaka kandi kirimo ikinyabupfura...',
      postComment: 'Ohereza Igitekerezo',
      commentHeld: 'Igitekerezo cyawe cyoherejwe gusuzumwa n’abashinzwe umutekano w’urubuga.',
      commentPosted: 'Igitekerezo cyawe cyashyizwe ahagaragara.',
      noResults: 'Nta nkuru ihuye n’ibyo washakishije.',
    },
    development: {
      title: 'Icyegeranyo cy’Iterambere ry’u Rwanda',
      subtitle: 'Imishinga y’ingenzi mu bikorwa remezo, ikoranabuhanga, ubuzima, uburezi, ubuhinzi n’urubyiruko.',
      allSectors: 'Inzego Zose',
      sectorLabels: {
        infrastructure: 'Ibikorwa Remezo',
        education: 'Uburezi',
        healthcare: 'Ubuzima',
        technology: 'Ikoranabuhanga',
        agriculture: 'Ubuhinzi',
        economy: 'Ubukungu',
        youth: 'Urubyiruko',
      },
      progressLabel: 'Aho Umushinga Ugeze',
    },
    events: {
      title: 'Ibikorwa, Inama n’Amatike y’Ikoranabuhanga',
      subtitle: 'Iyandikishe mu nama nyunguranabitekerezo, ihuriro ry’urubyiruko n’umuganda rusange.',
      communityTitle: 'Uruhare rw’Abaturage n’Ibitekerezo',
      communitySub: 'Tanga ibitekerezo, tanga igitekerezo cy’umushinga w’abaturage, iyandikishe nk’umukorerabushake cyangwa usabe ubufasha.',
      registerBtn: 'Iyandikishe & Itike',
      ticketBtn: 'Itike Yabonetse',
      seatsLeft: 'imyanya isigaye',
      modalTitle: 'Kwiyandikisha no Guhabwa Itike',
      fullName: 'Amazina Yose',
      email: 'Imeri (Email)',
      phone: 'Telefoni (Si itegeko)',
      district: 'Akarere / Aho Uherereye',
      privacyConsent:
        'Nemeye ko amakuru yanjye akoreshwa gusa mu gutegura itike y’iki gikorwa hubahirizwa Itegeko N° 058/2021.',
      confirmRegistration: 'Emeza Ubone Itike',
      ticketReadyTitle: 'Itike Yawe y’Ikoranabuhanga',
      ticketCodeLabel: 'Kode Yemeza Itike',
      verifyTicketPlaceholder: 'Shyiramo kode y’itike (urugero: RPF-2026-4810)',
      verifyTicketBtn: 'Genzura Itike',
      submitFormTitle: 'Ibiro by’Ibitekerezo by’Abaturage',
      submitTypeFeedback: 'Ibitekerezo Rusange',
      submitTypeInitiative: 'Umushinga w’Abaturage',
      submitTypeVolunteer: 'Ubwitange (Volunteer)',
      submitTypeSupport: 'Ubufasha & Itumanaho',
      subjectLabel: 'Impamvu / Umutwe',
      messageLabel: 'Ubutumwa Burambuye',
      skillsLabel: 'Ubumenyi & Indimi Uzi',
      sendSubmission: 'Ohereza Ubutumwa',
      submissionSuccess: 'Urakoze. Ubutumwa bwawe bwakiriwe neza.',
    },
    education: {
      title: 'Ikigo cy’Uburere Mboneragihugu n’Amateka',
      subtitle: 'Imfashanyigisho ku mateka y’u Rwanda, indangagaciro z’igihugu, imiyoborere myiza n’uburenganzira bw’umuturage.',
      downloadGuide: 'Kuramo Imfashanyigisho',
      readMinutes: 'iminota yo gusoma',
      allTopics: 'Ibice Byose',
      topicLabels: {
        history: 'Amateka y’u Rwanda',
        civic_education: 'Uburere Mboneragihugu',
        national_values: 'Indangagaciro',
        governance: 'Imiyoborere Myiza',
      },
    },
    settings: {
      title: 'Igenamiterere n’Ubuyobozi bw’Urubuga',
      subtitle: 'Hitamo ururimi wifuza, reba amatike yawe, cyangwa winjire mu buyobozi bw’urubuga.',
      languageSection: 'Guhindura Ururimi',
      languageDesc: 'Hindura urubuga rwose mu Kinyarwanda, Icyongereza, Igifaransa cyangwa Igiswahili.',
      savedTicketsSection: 'Amatike Yawe Yabitswe',
      noSavedTickets: 'Nta tike irabikwa muri iyi mushakisha. Iyandikishe mu gikorwa kiri imbere.',
      privacySection: 'Umucyo no Kurinda Amakuru Bwite',
      privacyBody:
        'Uru rubuga rwakozwe ku buryo bwigenga mu rwego rwo gutanga amakuru no gukangurira abaturage uburere mboneragihugu. Amakuru y’abaturage arindwa hakurikijwe Itegeko N° 058/2021 mu Rwanda.',
      adminSection: 'Ubuyobozi n’Igenzura ry’Urubuga',
      adminDesc:
        'Abakozi babifitiye uburenganzira bashobora kwinjira bakoresheje uburyo bwo kwemeza inshuro ebyiri (2FA) bakandika amakuru, bagategura ibikorwa kandi bakagenzura ibitekerezo.',
      openAdminBtn: 'Fungura Ibiro by’Ubuyobozi',
    },
    footer: {
      disclaimerTitle: 'Itangazo ry’Uburenganzira n’Umucyo',
      disclaimerBody:
        'RPF INKOTANYI DIGITAL ni urubuga rwigenga rutanga amakuru n’uburezi ku mateka n’iterambere ry’u Rwanda. Ntabwo ari urubuga rwemewe rwa FPR-Inkotanyi keretse rubiherewe uburenganzira.',
      quickLinks: 'Ibice by’Urubuga',
      civicPillars: 'Intego Nyamukuru',
      copyright: '© 2026 RPF Inkotanyi Digital (Urubuga Rwigenga). Ubumwe – Gukunda Igihugu – Iterambere.',
    },
  },
  fr: {
    brandTitle: 'RPF Inkotanyi Digital',
    slogan: 'Unité – Patriotisme – Développement – Prospérité',
    independenceNotice:
      'Plateforme civique d’information et d’engagement développée de manière indépendante. Non officielle sauf autorisation formelle du FPR-Inkotanyi.',
    nav: {
      home: 'Accueil',
      about: 'Histoire & Vision',
      development: 'Développement',
      news: 'Actualités',
      events: 'Événements',
      settings: 'Paramètres',
    },
    hero: {
      eyebrow: 'Plateforme Indépendante d’Information Civique et de Dialogue',
      title: 'Unité, Patriotisme et Progrès Partagé',
      subtitle:
        'Découvrez l’histoire documentée du FPR-Inkotanyi, suivez les chantiers nationaux du Rwanda dans les infrastructures, la santé et l’innovation, et participez au dialogue citoyen.',
      primaryCta: 'Voir le Développement',
      secondaryCta: 'Centre Éducatif',
      proofPillar1Label: 'Langues Supportées',
      proofPillar1Value: '4 Langues',
      proofPillar2Label: 'Districts Reliés',
      proofPillar2Value: '30 Districts',
      proofPillar3Label: 'Horizon Stratégique',
      proofPillar3Value: 'Vision 2050',
      proofPillar4Label: 'Protection des Données',
      proofPillar4Value: 'Loi n° 058/2021',
    },
    sections: {
      latestNews: 'Actualités, Communiqués et Archives',
      latestNewsSub: 'Dépêches vérifiées, initiatives citoyennes et documentaires.',
      featuredDev: 'Piliers du Développement National',
      featuredDevSub: 'Progrès mesurables dans les infrastructures, la technologie, l’agriculture et la santé.',
      upcomingEvents: 'Événements et Rencontres Civiques',
      upcomingEventsSub: 'Inscrivez-vous et obtenez un billet numérique vérifiable.',
      viewAll: 'Tout voir',
      readArticle: 'Lire l’article',
      backToList: 'Retour',
    },
    about: {
      title: 'À propos du FPR-Inkotanyi et de la Reconstruction Nationale',
      lead: 'Contexte historique, principes fondateurs, structure organisationnelle et ressources d’éducation civique.',
      tabOverview: 'Mission & Valeurs',
      tabMilestones: 'Repères Historiques',
      tabStructure: 'Structure & Gouvernance',
      tabEducation: 'Centre Éducatif',
      missionTitle: 'Mission',
      missionBody:
        'Promouvoir l’unité nationale, la sécurité, la gouvernance responsable et le développement socio-économique durable fondé sur la dignité citoyenne.',
      visionTitle: 'Vision',
      visionBody:
        'Un Rwanda pacifique, uni et fondé sur le savoir, où chaque citoyen contribue à une prospérité partagée.',
      valuesTitle: 'Valeurs Fondamentales',
      valuesBody:
        'Ubumwe (Unité), Patriotisme, Ubupfura (Intégrité), Kwigira (Autonomie) et Excellence dans le service.',
      leadershipTitle: 'Direction et Redevabilité Institutionnelle',
      leadershipIntro:
        'Les instances dirigeantes du FPR-Inkotanyi reposent sur des congrès élus et des comités exécutifs responsables devant les membres et la Constitution du Rwanda, sous la présidence de S.E. Paul Kagame depuis 1998.',
      structureIntro:
        'La participation citoyenne s’articule du village (Umudugudu) jusqu’au Congrès National et au Comité Exécutif National.',
    },
    news: {
      title: 'Actualités, Communiqués et Médiathèque',
      subtitle: 'Recherchez parmi les articles, communiqués officiels, galeries photo et documentaires.',
      searchPlaceholder: 'Rechercher un titre, thème ou auteur...',
      allCategories: 'Tous',
      catNews: 'Articles',
      catAnnouncement: 'Annonces',
      catPress: 'Communiqués',
      catGallery: 'Galeries Photo',
      catDocumentary: 'Documentaires',
      commentsTitle: 'Discussion Citoyenne Constructive',
      commentPlaceholder: 'Partagez un avis constructif et respectueux...',
      postComment: 'Publier',
      commentHeld: 'Votre commentaire est en attente de modération selon les règles communautaires.',
      commentPosted: 'Votre commentaire a été publié.',
      noResults: 'Aucun résultat trouvé.',
    },
    development: {
      title: 'Observatoire du Développement du Rwanda',
      subtitle: 'Programmes clés dans les infrastructures, l’éducation, la santé, le numérique, l’agriculture et la jeunesse.',
      allSectors: 'Tous les Secteurs',
      sectorLabels: {
        infrastructure: 'Infrastructures',
        education: 'Éducation',
        healthcare: 'Santé',
        technology: 'Technologie',
        agriculture: 'Agriculture',
        economy: 'Économie',
        youth: 'Jeunesse',
      },
      progressLabel: 'Avancement',
    },
    events: {
      title: 'Événements Civiques et Billetterie Numérique',
      subtitle: 'Participez aux conférences, forums de la jeunesse et journées Umuganda.',
      communityTitle: 'Engagement Communautaire et Soutien',
      communitySub: 'Soumettez vos suggestions, proposez une initiative locale ou rejoignez les bénévoles.',
      registerBtn: 'S’inscrire & Billet',
      ticketBtn: 'Billet Délivré',
      seatsLeft: 'places restantes',
      modalTitle: 'Inscription et Billet Numérique',
      fullName: 'Nom Complet',
      email: 'Adresse Email',
      phone: 'Téléphone (Optionnel)',
      district: 'District / Résidence',
      privacyConsent:
        'J’accepte le traitement de mes données uniquement pour l’émission du billet conformément à la loi rwandaise n° 058/2021.',
      confirmRegistration: 'Confirmer et Générer le Billet',
      ticketReadyTitle: 'Votre Billet Numérique',
      ticketCodeLabel: 'Code de Vérification',
      verifyTicketPlaceholder: 'Entrer le code (ex: RPF-2026-4810)',
      verifyTicketBtn: 'Vérifier',
      submitFormTitle: 'Bureau d’Engagement Citoyen',
      submitTypeFeedback: 'Avis Public',
      submitTypeInitiative: 'Initiative Locale',
      submitTypeVolunteer: 'Bénévolat',
      submitTypeSupport: 'Contact & Support',
      subjectLabel: 'Objet',
      messageLabel: 'Message Détaillé',
      skillsLabel: 'Compétences & Langues',
      sendSubmission: 'Envoyer',
      submissionSuccess: 'Merci. Votre contribution a été enregistrée pour examen.',
    },
    education: {
      title: 'Centre d’Éducation Civique et Historique',
      subtitle: 'Dossiers pédagogiques sur l’histoire du Rwanda, les valeurs nationales et la gouvernance.',
      downloadGuide: 'Télécharger le Guide',
      readMinutes: 'min de lecture',
      allTopics: 'Tous les Thèmes',
      topicLabels: {
        history: 'Histoire du Rwanda',
        civic_education: 'Éducation Civique',
        national_values: 'Valeurs Nationales',
        governance: 'Gouvernance',
      },
    },
    settings: {
      title: 'Paramètres et Console d’Administration',
      subtitle: 'Choisissez votre langue, consultez vos billets numériques et accédez à l’administration sécurisée.',
      languageSection: 'Langue de l’Interface',
      languageDesc: 'Basculez entre le Kinyarwanda, l’Anglais, le Français et le Swahili.',
      savedTicketsSection: 'Vos Billets Numériques Enregistrés',
      noSavedTickets: 'Aucun billet enregistré sur ce navigateur.',
      privacySection: 'Transparence et Protection des Données',
      privacyBody:
        'Application d’information civique développée indépendamment, conforme à la loi rwandaise n° 058/2021 sur la protection des données personnelles.',
      adminSection: 'Tableau de Bord d’Administration',
      adminDesc:
        'Les éditeurs et modérateurs autorisés peuvent se connecter avec authentification à deux facteurs (2FA).',
      openAdminBtn: 'Ouvrir l’Administration',
    },
    footer: {
      disclaimerTitle: 'Avis d’Indépendance et de Transparence',
      disclaimerBody:
        'RPF INKOTANYI DIGITAL est une plateforme indépendante d’information civique et d’éducation. Elle ne constitue pas un organe officiel du FPR-Inkotanyi sans autorisation formelle.',
      quickLinks: 'Sections',
      civicPillars: 'Devise',
      copyright: '© 2026 RPF Inkotanyi Digital (Plateforme Civique Indépendante). Unité – Patriotisme – Développement.',
    },
  },
  sw: {
    brandTitle: 'RPF Inkotanyi Digital',
    slogan: 'Umoja – Uzalendo – Maendeleo – Ustawi',
    independenceNotice:
      'Jukwaa huru la taarifa za kiraia na maendeleo ya taifa. Si chombo rasmi cha RPF-Inkotanyi isipokuwa kwa idhini rasmi.',
    nav: {
      home: 'Nyumbani',
      about: 'Historia & Dira',
      development: 'Maendeleo',
      news: 'Habari',
      events: 'Matukio',
      settings: 'Mipangilio',
    },
    hero: {
      eyebrow: 'Jukwaa Huru la Taarifa za Kiraia na Mazungumzo ya Kitaifa',
      title: 'Umoja, Uzalendo na Maendeleo ya Pamoja',
      subtitle:
        'Soma historia ya RPF Inkotanyi, fuatilia miradi ya maendeleo ya Rwanda katika miundombinu, afya na teknolojia, na shiriki katika mijadala ya kujenga jamii.',
      primaryCta: 'Tazama Maendeleo',
      secondaryCta: 'Kituo cha Elimu',
      proofPillar1Label: 'Lugha Zinazotumika',
      proofPillar1Value: 'Lugha 4',
      proofPillar2Label: 'Wilaya Zilizounganishwa',
      proofPillar2Value: 'Wilaya 30',
      proofPillar3Label: 'Dira ya Maendeleo',
      proofPillar3Value: 'Vision 2050',
      proofPillar4Label: 'Ulinzi wa Data',
      proofPillar4Value: 'Sheria Na. 058/2021',
    },
    sections: {
      latestNews: 'Habari, Taarifa Rasmi na Kumbukumbu',
      latestNewsSub: 'Taarifa za kuaminika, shughuli za jamii na makala za kihistoria.',
      featuredDev: 'Nguzo za Maendeleo ya Taifa',
      featuredDevSub: 'Mafanikio yanayopimika katika miundombinu, teknolojia, kilimo na ustawi wa jamii.',
      upcomingEvents: 'Matukio Yajayo na Mikutano ya Jamii',
      upcomingEventsSub: 'Jisajili mapema na upate tiketi yako ya kidijitali.',
      viewAll: 'Tazama zote',
      readArticle: 'Soma makala kamili',
      backToList: 'Rudi nyuma',
    },
    about: {
      title: 'Kuhusu RPF Inkotanyi na Ujenzi wa Taifa',
      lead: 'Historia ya kuanzishwa, misingi, muundo wa uongozi na nyenzo za elimu ya uraia.',
      tabOverview: 'Dira & Maadili',
      tabMilestones: 'Hatua za Kihistoria',
      tabStructure: 'Muundo & Uongozi',
      tabEducation: 'Kituo cha Elimu',
      missionTitle: 'Dhamira',
      missionBody:
        'Kukuza umoja wa kitaifa, usalama, uwajibikaji wa kidemokrasia na maendeleo endelevu yanayozingatia utu wa mwananchi.',
      visionTitle: 'Dira',
      visionBody:
        'Rwanda yenye amani, mshikamano na uchumi wa maarifa ambapo kila mwananchi ananufaika na ustawi.',
      valuesTitle: 'Maadili Makuu',
      valuesBody:
        'Ubumwe (Umoja), Uzalendo, Ubupfura (Uadilifu), Kwigira (Kujitegemea) na Ubora wa Kazi.',
      leadershipTitle: 'Uongozi na Uwajibikaji wa Taasisi',
      leadershipIntro:
        'Uongozi wa RPF-Inkotanyi unaongozwa na mikutano mikuu iliyochaguliwa na kamati tendaji kwa mujibu wa Katiba ya Jamhuri ya Rwanda, ukiongozwa tangu 1998 na Mhe. Paul Kagame.',
      structureIntro:
        'Ushiriki wa wananchi huanzia ngazi ya kijiji (Umudugudu) hadi Halmashauri Kuu ya Taifa.',
    },
    news: {
      title: 'Habari, Taarifa kwa Umma na Maktaba ya Picha',
      subtitle: 'Tafuta katika makala, matangazo, picha na filamu za makala.',
      searchPlaceholder: 'Tafuta kichwa cha habari au mwandishi...',
      allCategories: 'Zote',
      catNews: 'Makala',
      catAnnouncement: 'Matangazo',
      catPress: 'Taarifa Rasmi',
      catGallery: 'Picha',
      catDocumentary: 'Makala za Video',
      commentsTitle: 'Majadiliano ya Kujenga Jamii',
      commentPlaceholder: 'Toa maoni ya heshima na yenye kujenga...',
      postComment: 'Tuma Maoni',
      commentHeld: 'Maoni yako yamehifadhiwa kwa ukaguzi wa wasimamizi.',
      commentPosted: 'Maoni yako yamechapishwa.',
      noResults: 'Hakuna habari zilizopatikana.',
    },
    development: {
      title: 'Ufuatiliaji wa Maendeleo ya Rwanda',
      subtitle: 'Miradi mikubwa katika miundombinu, elimu, afya, teknolojia, kilimo na uwezeshaji wa vijana.',
      allSectors: 'Sekta Zote',
      sectorLabels: {
        infrastructure: 'Miundombinu',
        education: 'Elimu',
        healthcare: 'Afya',
        technology: 'Teknolojia',
        agriculture: 'Kilimo',
        economy: 'Uchumi',
        youth: 'Vijana',
      },
      progressLabel: 'Maendeleo ya Mradi',
    },
    events: {
      title: 'Matukio ya Kiraia na Tiketi za Kidijitali',
      subtitle: 'Jisajili kwa mikutano ya kitaifa, majukwaa ya vijana na Umuganda.',
      communityTitle: 'Ushiriki wa Jamii na Maoni',
      communitySub: 'Tuma maoni, pendekeza mradi wa jamii au jiunge na kujitolea.',
      registerBtn: 'Jisajili & Tiketi',
      ticketBtn: 'Tiketi Imetolewa',
      seatsLeft: 'nafasi zilizobaki',
      modalTitle: 'Usajili wa Tukio na Tiketi',
      fullName: 'Jina Kamili',
      email: 'Barua Pepe',
      phone: 'Namba ya Simu (Hiari)',
      district: 'Wilaya / Makazi',
      privacyConsent:
        'Nakubali taarifa zangu zitumike kwa tiketi ya tukio hili pekee kwa mujibu wa Sheria Na. 058/2021.',
      confirmRegistration: 'Thibitisha & Pata Tiketi',
      ticketReadyTitle: 'Tiketi Yako ya Kidijitali',
      ticketCodeLabel: 'Namba ya Uthibitisho',
      verifyTicketPlaceholder: 'Weka namba ya tiketi (mfano: RPF-2026-4810)',
      verifyTicketBtn: 'Hakiki Tiketi',
      submitFormTitle: 'Dawati la Ushiriki wa Wananchi',
      submitTypeFeedback: 'Maoni ya Umma',
      submitTypeInitiative: 'Mradi wa Jamii',
      submitTypeVolunteer: 'Kujitolea',
      submitTypeSupport: 'Mawasiliano & Msaada',
      subjectLabel: 'Kichwa cha Habari',
      messageLabel: 'Ujumbe Kamili',
      skillsLabel: 'Ujuzi na Lugha',
      sendSubmission: 'Tuma Maoni',
      submissionSuccess: 'Asante. Ujumbe wako umehifadhiwa kwa ukaguzi.',
    },
    education: {
      title: 'Kituo cha Elimu ya Uraia na Historia',
      subtitle: 'Miongozo ya kujifunza historia ya Rwanda, maadili ya taifa na utawala bora.',
      downloadGuide: 'Pakua Mwongozo',
      readMinutes: 'dakika za kusoma',
      allTopics: 'Mada Zote',
      topicLabels: {
        history: 'Historia ya Rwanda',
        civic_education: 'Elimu ya Uraia',
        national_values: 'Maadili ya Taifa',
        governance: 'Utawala Bora',
      },
    },
    settings: {
      title: 'Mipangilio na Dashibodi ya Utawala',
      subtitle: 'Chagua lugha unayopenda, angalia tiketi zako za kidijitali na ingia kwenye usimamizi.',
      languageSection: 'Lugha ya Jukwaa',
      languageDesc: 'Badilisha lugha kati ya Kinyarwanda, Kiingereza, Kifaransa na Kiswahili.',
      savedTicketsSection: 'Tiketi Zako Zilizohifadhiwa',
      noSavedTickets: 'Hakuna tiketi zilizohifadhiwa kwenye kivinjari hiki bado.',
      privacySection: 'Uwazi na Ulinzi wa Faragha',
      privacyBody:
        'Jukwaa hili limetengenezwa kwa kujitegemea kwa ajili ya taarifa na elimu ya uraia, likizingatia Sheria ya Rwanda Na. 058/2021 ya ulinzi wa taarifa binafsi.',
      adminSection: 'Dashibodi ya Utawala',
      adminDesc:
        'Wasimamizi na wahariri wenye idhini wanaweza kuingia kwa uthibitishaji wa hatua mbili (2FA).',
      openAdminBtn: 'Fungua Utawala',
    },
    footer: {
      disclaimerTitle: 'Taarifa ya Uwazi na Umiliki',
      disclaimerBody:
        'RPF INKOTANYI DIGITAL ni jukwaa huru la taarifa za kiraia, historia na maendeleo. Si jukwaa rasmi la RPF-Inkotanyi bila idhini rasmi.',
      quickLinks: 'Sehemu za Jukwaa',
      civicPillars: 'Kauli Mbiu',
      copyright: '© 2026 RPF Inkotanyi Digital (Jukwaa Huru la Kiraia). Umoja – Uzalendo – Maendeleo.',
    },
  },
};

export interface HistoricalMilestone {
  year: string;
  title: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
}

export const HISTORICAL_MILESTONES: HistoricalMilestone[] = [
  {
    year: '1987',
    title: {
      rw: 'Ishingwa ry’Umuryango FPR-Inkotanyi',
      en: 'Founding of the RPF-Inkotanyi & Eight-Point Program',
      fr: 'Fondation du FPR-Inkotanyi et Programme en Huit Points',
      sw: 'Kuanzishwa kwa RPF-Inkotanyi na Mpango wa Mambo Nane',
    },
    description: {
      rw: 'Umuryango wavutse ugamije ubumwe bw’Abanyarwanda, guca ivangura no guharanira uburenganzira bwo gutaha mu gihugu cyabo.',
      en: 'Established around principles of national unity, democratic governance, ending divisionism, and restoring citizenship rights.',
      fr: 'Fondé sur l’unité nationale, la gouvernance démocratique, la lutte contre les divisions et le droit au retour.',
      sw: 'Ilianzishwa juu ya misingi ya umoja wa kitaifa, utawala wa kidemokrasia, na haki ya uraia.',
    },
  },
  {
    year: '1994',
    title: {
      rw: 'Guhagarika Jenoside no Kugarura Amahoro',
      en: 'Halting the 1994 Genocide Against the Tutsi & National Unity',
      fr: 'Arrêt du Génocide de 1994 contre les Tutsi et Unité Nationale',
      sw: 'Kusitisha Mauaji ya Kimbari ya 1994 na Kuleta Umoja',
    },
    description: {
      rw: 'Muri Nyakanga 1994, Ingabo za RPA zahagaritse Jenoside yakorewe Abatutsi, hashyirwaho Guverinoma y’Ubumwe bw’Abanyarwanda.',
      en: 'In July 1994, the liberation forces halted the Genocide against the Tutsi and formed a broad-based Government of National Unity.',
      fr: 'En juillet 1994, les forces de libération ont mis fin au génocide contre les Tutsi et instauré un gouvernement d’unité nationale.',
      sw: 'Mnamo Julai 1994, vikosi vya ukombozi vilikomesha Mauaji ya Kimbari dhidi ya Watutsi na kuunda Serikali ya Umoja wa Kitaifa.',
    },
  },
  {
    year: '2003',
    title: {
      rw: 'Itegeko Nshinga Rishya & Inzego z’Ubutabera Bwunga',
      en: 'Constitutional Renewal, Gacaca Justice & Decentralization',
      fr: 'Constitution de 2003, Justice Gacaca et Décentralisation',
      sw: 'Katiba ya 2003, Haki ya Gacaca na Ugatuzi',
    },
    description: {
      rw: 'Abanyarwanda batoye Itegeko Nshinga rishimangira uburinganire, ubumwe n’ubwiyunge, ndetse n’ubutegetsi bwegerejwe abaturage.',
      en: 'Adoption of the 2003 Constitution embedding gender representation, anti-divisionism safeguards, and participatory local governance.',
      fr: 'Adoption de la Constitution de 2003 garantissant la parité, la réconciliation et la décentralisation.',
      sw: 'Kupitishwa kwa Katiba ya 2003 inayosisitiza usawa, maridhiano na utawala wa karibu na wananchi.',
    },
  },
  {
    year: '2020–2050',
    title: {
      rw: 'Icyerekezo 2050, NST2 & Ubushobozi bw’Ikoranabuhanga',
      en: 'Vision 2020 Achievements & Transition to Vision 2050',
      fr: 'Acquis de la Vision 2020 et Cap sur la Vision 2050',
      sw: 'Mafanikio ya Dira ya 2020 na Mpito kuelekea Dira ya 2050',
    },
    description: {
      rw: 'Kwihutisha ubukungu bushingiye ku bumenyi, ibikorwa remezo bigezweho, ubwisungane mu kwivuza no kubaka Kigali Innovation City.',
      en: 'Advancing high-income aspirations through human capital, green urbanization, regional connectivity, and citizen-centered digital services.',
      fr: 'Accélération vers une économie du savoir, des infrastructures durables et des services publics numériques.',
      sw: 'Kuelekea uchumi wa kipato cha kati na cha juu kupitia elimu, miji ya kijani na huduma za kidijitali.',
    },
  },
];

export const ORGANIZATIONAL_TIERS: {
  tier: string;
  title: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
}[] = [
  {
    tier: '01',
    title: {
      rw: 'Umudugudu & Akagari (Cell Committees)',
      en: 'Grassroots Cells (Umudugudu & Akagari)',
      fr: 'Cellules de Base (Umudugudu & Akagari)',
      sw: 'Kamati za Msingi (Umudugudu & Akagari)',
    },
    description: {
      rw: 'Inzego z’ibanze aho abaturage bahurira mu biganiro by’iterambere, umuganda n’ubujyanama.',
      en: 'Community-level assemblies coordinating neighborhood participation, Umuganda, and local feedback.',
      fr: 'Assemblées locales coordonnant la participation citoyenne et les initiatives de proximité.',
      sw: 'Mikutano ya vijiji inayoratibu ushiriki wa wananchi na miradi ya mitaa.',
    },
  },
  {
    tier: '02',
    title: {
      rw: 'Umurenge & Akarere (Sector & District Assemblies)',
      en: 'Sector & District Executive Committees',
      fr: 'Comités Exécutifs de Secteur et District',
      sw: 'Kamati za Tarafa na Wilaya',
    },
    description: {
      rw: 'Guhuza gahunda z’iterambere ry’akarere, imihigo n’amakoperative y’urubyiruko n’abagore.',
      en: 'Coordinating district socio-economic priorities, women’s and youth leagues, and civic outreach.',
      fr: 'Coordination des priorités de district, ligues des jeunes et des femmes.',
      sw: 'Kuratibu vipaumbele vya maendeleo ya wilaya, vijana na wanawake.',
    },
  },
  {
    tier: '03',
    title: {
      rw: 'Inteko Nkuru & Komite Nyobozi ku Rwego rw’Igihugu',
      en: 'National Congress & National Executive Committee (NEC)',
      fr: 'Congrès National et Comité Exécutif National',
      sw: 'Mkutano Mkuu wa Taifa na Kamati Tendaji',
    },
    description: {
      rw: 'Urwego rukuru rufata ibyemezo by’icyerekezo cya politiki, imiyoborere n’iterambere ry’igihugu.',
      en: 'Highest policy-setting and accountability organs guiding national manifestos and leadership elections.',
      fr: 'Organes souverains définissant les orientations stratégiques et élisant la direction nationale.',
      sw: 'Vyombo vya juu vinavyoweka sera za taifa na kuchagua uongozi wa kitaifa.',
    },
  },
];

export const RWANDA_DISTRICTS = [
  'Gasabo',
  'Kicukiro',
  'Nyarugenge',
  'Bugesera',
  'Gatsibo',
  'Kayonza',
  'Kirehe',
  'Ngoma',
  'Nyagatare',
  'Rwamagana',
  'Burera',
  'Gakenke',
  'Gicumbi',
  'Musanze',
  'Rulindo',
  'Gisagara',
  'Huye',
  'Kamonyi',
  'Muhanga',
  'Nyamagabe',
  'Nyanza',
  'Nyaruguru',
  'Ruhango',
  'Karongi',
  'Ngororero',
  'Nyabihu',
  'Nyamasheke',
  'Rubavu',
  'Rusizi',
  'Rutsiro',
  'Diaspora',
];
