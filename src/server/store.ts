import fs from 'node:fs';
import path from 'node:path';
import type {
  AdminUserRecord,
  CommentStatus,
  CommunitySubmission,
  DevelopmentProject,
  EducationalModule,
  EventTicket,
  MediaAsset,
  NewsItem,
  PlatformEvent,
  PublicComment,
} from '../types/platform.ts';

export interface PlatformStoreData {
  newsItems: NewsItem[];
  developmentProjects: DevelopmentProject[];
  events: PlatformEvent[];
  tickets: EventTicket[];
  comments: PublicComment[];
  submissions: CommunitySubmission[];
  educationalModules: EducationalModule[];
  mediaAssets: MediaAsset[];
  adminUsers: AdminUserRecord[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_FILE = path.join(DATA_DIR, 'platform-store.json');

function buildInitialSeed(): PlatformStoreData {
  return {
    newsItems: [
      {
        id: 'news-umuganda-2026',
        category: 'news',
        title: {
          rw: 'Umuganda w’Igihugu: Abaturage n’Urubyiruko mu Gikorwa cyo Kubungabunga Ibidukikije',
          en: 'Nationwide Umuganda Mobilizes Citizens Around Urban Greening & Infrastructure',
          fr: 'Umuganda National : Les Citoyens Mobilisés pour le Reboisement et les Infrastructures',
          sw: 'Umuganda wa Kitaifa Wahamasisha Wananchi Katika Upandaji Miti na Miundombinu',
        },
        summary: {
          rw: 'Mu turere twose tw’igihugu, abaturage bahuriye mu muganda wo gutera ibiti no gusukura imihanda nk’ikimenyetso cy’ubumwe n’ubufatanye.',
          en: 'Across all 30 districts, communities gathered for monthly Umuganda civic service to plant native trees, clear drainage channels, and strengthen neighborhood solidarity.',
          fr: 'Dans les 30 districts du pays, les citoyens se sont réunis lors de l’Umuganda mensuel pour planter des arbres et entretenir les infrastructures locales.',
          sw: 'Katika wilaya zote 30, wananchi walikusanyika kwa huduma ya jamii ya Umuganda kupanda miti ya asili na kuimarisha mshikamano wa kijamii.',
        },
        body: {
          rw: 'Igikorwa cy’umuganda cyabaye umusingi ukomeye w’imiyoborere ishingiye ku muturage mu Rwanda. Abayobozi b’inzego z’ibanze n’abaturage bakoranye mu gukemura ibibazo by’abaturage hafi yabo no gutoza urubyiruko umuco wo kwigira.',
          en: 'Umuganda remains a cornerstone of citizen-centered civic life in Rwanda. Neighborhood committees, youth volunteers, and local leaders worked side by side to reinforce erosion-control terraces and plant fruit and shade trees along feeder roads. Community dialogue sessions held after the work emphasized collective stewardship, accountability, and shared responsibility for Vision 2050 targets.',
          fr: 'L’Umuganda demeure un pilier de la participation citoyenne au Rwanda. Après les travaux collectifs d’aménagement et de plantation, les assemblées locales ont échangé sur la responsabilité partagée et les objectifs de développement durable.',
          sw: 'Umuganda unaendelea kuwa nguzo muhimu ya ushiriki wa wananchi nchini Rwanda. Baada ya kazi za pamoja za upandaji miti na usafi, vikao vya majadiliano vilisisitiza uwajibikaji wa pamoja na malengo ya maendeleo endelevu.',
        },
        author: 'Editorial Civic Desk',
        publishedAt: '2026-11-28',
        imageUrl: '/src/assets/images/news_unity_community_1796851655408.jpg',
        featured: true,
        status: 'published',
      },
      {
        id: 'news-kigali-innovation-2026',
        category: 'announcement',
        title: {
          rw: 'Gahunda Nshya yo Kongerera Urubyiruko Ubumenyi mu Ikoranabuhanga n’Imirimo',
          en: 'New Youth Digital Skills & Innovation Fellowship Opens Across Provincial Hubs',
          fr: 'Lancement d’un Programme de Compétences Numériques pour la Jeunesse dans les Provinces',
          sw: 'Mpango Mpya wa Ujuzi wa Kidijitali kwa Vijana Wafunguliwa Katika Mikoa Yote',
        },
        summary: {
          rw: 'Ikigo cy’igihugu gishinzwe ikoranabuhanga cyatangaje amahugurwa y’ubuntu ku rubyiruko mu birebana na mudasobwa n’ubuhanga bw’ikoranabuhanga.',
          en: 'Provincial innovation centers are welcoming 4,500 young Rwandans into applied software engineering, civic data, and agri-tech entrepreneurship cohorts.',
          fr: 'Les centres d’innovation provinciaux accueillent 4 500 jeunes Rwandais dans des parcours d’ingénierie logicielle et d’entrepreneuriat technologique.',
          sw: 'Vituo vya ubunifu vya mikoa vinapokea vijana 4,500 wa Rwanda katika mafunzo ya uhandisi wa programu na ujasiriamali wa teknolojia.',
        },
        body: {
          rw: 'Binyuze muri gahunda ya NST2, ubumenyi bw’ikoranabuhanga burahuzwa n’isoko ry’umurimo kugira ngo urubyiruko rubashe guhanga imirimo mishya no guteza imbere ubukungu bushingiye ku bumenyi.',
          en: 'Aligned with Rwanda’s National Strategy for Transformation, the fellowship bridges university training with practical industry mentorship. Participants collaborate in Kigali and regional innovation hubs to build digital public services, precision agriculture sensors, and fintech tools serving rural cooperatives.',
          fr: 'Aligné sur la Stratégie Nationale de Transformation, le programme relie la formation académique au mentorat industriel afin de bâtir une économie fondée sur le savoir.',
          sw: 'Sambamba na Mkakati wa Kitaifa wa Mageuzi, mafunzo haya yanaunganisha elimu ya chuo kikuu na ushauri wa vitendo ili kujenga uchumi unaoendeshwa na maarifa.',
        },
        author: 'National Youth & Innovation Desk',
        publishedAt: '2026-11-22',
        imageUrl: '/src/assets/images/dev_innovation_tech_1796851655168.jpg',
        featured: false,
        status: 'published',
      },
      {
        id: 'news-press-unity-2026',
        category: 'press_release',
        title: {
          rw: 'Itangazo ku Miyoborere Myiza n’Uruhare rw’Abaturage mu Igenamigambi',
          en: 'Public Brief: Citizen Participation in District Imihigo Performance Reviews',
          fr: 'Communiqué : Participation Citoyenne aux Évaluations des Contrats Imihigo',
          sw: 'Taarifa kwa Umma: Ushiriki wa Wananchi Katika Tathmini za Imihigo za Wilaya',
        },
        summary: {
          rw: 'Ibitekerezo by’abaturage byongerewe mu igenamigambi ry’uturere kugira ngo serivisi zitangwa zirushaho kunoga.',
          en: 'Open citizen feedback forums have been integrated into annual district performance evaluations, strengthening transparency across public services.',
          fr: 'Des forums ouverts aux citoyens ont été intégrés dans l’évaluation annuelle des contrats de performance des districts.',
          sw: 'Mijadala ya wazi ya maoni ya wananchi imeunganishwa katika tathmini za utendaji wa kila mwaka za wilaya.',
        },
        body: {
          rw: 'Imihigo itanga umusaruro igihe buri muturage agira uruhare mu gushyiraho intego no kugenzura ishyirwa mu bikorwa ryazo mu mucyo.',
          en: 'Imihigo performance contracts connect traditional Rwandan accountability practices with modern public administration. Citizen assemblies review infrastructure delivery, clinic staffing, and school readiness metrics every quarter.',
          fr: 'Les contrats de performance Imihigo allient responsabilité traditionnelle et administration publique moderne pour suivre la qualité des services publics.',
          sw: 'Mikataba ya utendaji ya Imihigo inaunganisha utamaduni wa uwajibikaji wa Rwanda na utawala wa kisasa wa umma.',
        },
        author: 'Governance & Civic Briefing Unit',
        publishedAt: '2026-11-15',
        imageUrl: '/src/assets/images/events_conference_hall_1796851655984.jpg',
        featured: false,
        status: 'published',
      },
      {
        id: 'news-doc-kigali-2026',
        category: 'documentary',
        title: {
          rw: 'Filime Mbarankuru: Urugendo rw’Iterambere n’Ubumwe bw’Abanyarwanda (1994–2026)',
          en: 'Documentary Feature: Three Decades of Reconstruction, Unity & Shared Dignity',
          fr: 'Documentaire : Trois Décennies de Reconstruction, d’Unité et de Dignité',
          sw: 'Makala Maalumu: Miongo Mitatu ya Ujenzi Mpya, Umoja na Utu wa Pamoja',
        },
        summary: {
          rw: 'Icyegeranyo cy’amashusho kigaragaza uko u Rwanda rwiyubatse binyuze mu bumwe, ubwiyunge no kwigira.',
          en: 'A 28-minute civic archive documentary examining Rwanda’s institutional rebuilding, reconciliation programs, and infrastructure transformation.',
          fr: 'Un documentaire d’archives civiques de 28 minutes retraçant la reconstruction institutionnelle et la réconciliation nationale.',
          sw: 'Makala ya dakika 28 inayoelezea safari ya Rwanda ya ujenzi wa taasisi, maridhiano, na mabadiliko ya miundombinu.',
        },
        body: {
          rw: 'Iyi filime igaruka ku buhamya bw’abaturage, abahinzi, abanyeshuri n’abayobozi bafatanyije kubaka igihugu gitekanye kandi giharanira iterambere.',
          en: 'Drawing on archival testimonies and field interviews across all provinces, the feature highlights home-grown initiatives including Gacaca community justice, Girinka family livestock solidarity, and universal health coverage.',
          fr: 'À travers des témoignages recueillis dans toutes les provinces, le film met en lumière les solutions endogènes telles que Girinka et la couverture santé universelle.',
          sw: 'Kupitia ushuhuda kutoka mikoa yote, makala hii inaangazia mipango ya kizalendo kama Girinka na bima ya afya kwa wote.',
        },
        author: 'Civic Media Archive',
        publishedAt: '2026-11-04',
        imageUrl: '/src/assets/images/history_liberation_memorial_1796851656262.jpg',
        mediaDuration: '28:15',
        featured: false,
        status: 'published',
      },
      {
        id: 'news-gallery-tea-2026',
        category: 'gallery',
        title: {
          rw: 'Amafoto: Ubuhinzi bw’Icyayi n’Ubukungu bw’Icyaro mu Majyepfo n’Uburengerazuba',
          en: 'Photo Essay: Highland Tea Cooperatives & Sustainable Rural Prosperity',
          fr: 'Galerie Photo : Coopératives de Thé et Prospérité Rurale Durable',
          sw: 'Mkusanyiko wa Picha: Ushirika wa Chai na Ustawi Endelevu Vijijini',
        },
        summary: {
          rw: 'Ishusho y’iterambere ry’abahinzi b’icyayi bakoresha ikoranabuhanga n’amakoperative akomeye.',
          en: 'Visual chronicle of smallholder cooperative farmers transforming terraced highlands into high-value specialty export estates.',
          fr: 'Chronique visuelle des coopératives agricoles valorisant les cultures en terrasses sur les hauts plateaux.',
          sw: 'Simulizi ya picha ya wakulima wa ushirika wanaobadilisha milima kuwa mashamba yenye tija ya chai bora.',
        },
        body: {
          rw: 'Amakoperative y’abahinzi mu misozi miremire yongereye umusaruro n’ubwiza bw’icyayi cy’u Rwanda ku isoko mpuzamahanga.',
          en: 'Through cooperative processing plants, feeder road investments, and agronomic extension support, highland tea communities have increased household incomes while preserving watershed ecosystems.',
          fr: 'Grâce aux usines coopératives et aux routes de desserte, les communautés rurales améliorent leurs revenus tout en protégeant les bassins versants.',
          sw: 'Kupitia viwanda vya ushirika na barabara za vijijini, jamii za wakulima zimeongeza kipato huku zikihifadhi mazingira.',
        },
        author: 'Documentary Photography Unit',
        publishedAt: '2026-10-29',
        imageUrl: '/src/assets/images/dev_agriculture_tea_1796851655807.jpg',
        featured: false,
        status: 'published',
      },
    ],
    developmentProjects: [
      {
        id: 'dev-infrastructure',
        sector: 'infrastructure',
        title: {
          rw: 'Ibikorwa Remezo n’Imijyi Igezweho',
          en: 'National Infrastructure & Sustainable Urbanization',
          fr: 'Infrastructures Nationales et Urbanisation Durable',
          sw: 'Miundombinu ya Kitaifa na Miji Endelevu',
        },
        summary: {
          rw: 'Kwagura imihanda ihuza uturere, amashanyarazi akomoka ku ngufu zisubira, n’imijyi yunganira Kigali.',
          en: 'Expanding paved inter-district corridors, clean energy grids, Bugesera regional aviation hub, and secondary green cities.',
          fr: 'Extension des axes routiers, réseaux électriques propres et villes secondaires durables.',
          sw: 'Upanuzi wa barabara za wilaya, nishati safi, na miji ya kisasa yenye mazingira bora.',
        },
        location: 'National / Kigali & 6 Secondary Cities',
        timeframe: '2024–2029 (NST2)',
        progressPercent: 78,
        imageUrl: '/src/assets/images/hero_kigali_skyline_1796851654581.jpg',
        metrics: [
          {
            label: {
              rw: 'Ingo zifite amashanyarazi',
              en: 'Household Electricity Access',
              fr: 'Accès à l’électricité',
              sw: 'Upatikanaji wa Umeme',
            },
            value: '79.4',
            unit: '%',
          },
          {
            label: {
              rw: 'Imihanda ya kaburimbo yubatswe',
              en: 'Paved National Roads',
              fr: 'Routes nationales asphaltées',
              sw: 'Barabara za Lami',
            },
            value: '1,680',
            unit: 'km',
          },
        ],
      },
      {
        id: 'dev-technology',
        sector: 'technology',
        title: {
          rw: 'Ikoranabuhanga, Kigali Innovation City & Serivisi za Leta',
          en: 'Digital Transformation & Kigali Innovation City',
          fr: 'Transformation Numérique et Kigali Innovation City',
          sw: 'Mageuzi ya Kidijitali na Jiji la Ubunifu la Kigali',
        },
        summary: {
          rw: 'Kugeza serivisi za Irembo kuri bose, umuyoboro wa 4G/5G, n’ikigo cy’ubushakashatsi muri Afurika.',
          en: 'Universal digital public services via Irembo, nationwide 4G LTE/fiber backbone, and continental tech research hubs.',
          fr: 'Services publics numériques via Irembo, couverture fibre et centres de recherche technologique.',
          sw: 'Huduma za umma za kidijitali kupitia Irembo, mtandao wa kasi, na vituo vya utafiti wa teknolojia.',
        },
        location: 'Kigali Innovation City & 30 Districts',
        timeframe: '2024–2030',
        progressPercent: 84,
        imageUrl: '/src/assets/images/dev_innovation_tech_1796851655168.jpg',
        metrics: [
          {
            label: {
              rw: 'Serivisi za leta ku ikoranabuhanga',
              en: 'Digitized Public Services',
              fr: 'Services publics numérisés',
              sw: 'Huduma za Umma Mtandaoni',
            },
            value: '100+',
            unit: 'services',
          },
          {
            label: {
              rw: 'Umuyoboro wa 4G mu gihugu',
              en: 'National 4G Population Coverage',
              fr: 'Couverture 4G nationale',
              sw: 'Mtandao wa 4G Kitaifa',
            },
            value: '96.2',
            unit: '%',
          },
        ],
      },
      {
        id: 'dev-agriculture',
        sector: 'agriculture',
        title: {
          rw: 'Ubuhinzi Buvuguruye n’Amakoperative',
          en: 'Climate-Smart Agriculture & Export Cooperatives',
          fr: 'Agriculture Résiliente et Coopératives d’Exportation',
          sw: 'Kilimo Endelevu na Ushirika wa Mauzo ya Nje',
        },
        summary: {
          rw: 'Gutera amaterasi y’indinganire, kuhira imyaka, no gufasha abahinzi b’icyayi n’ikawa kongera umusaruro.',
          en: 'Radical terracing, small-scale irrigation networks, and value-added specialty coffee and tea processing cooperatives.',
          fr: 'Terrasses radicales, irrigation moderne et transformation locale du thé et du café.',
          sw: 'Matuta ya kilimo, umwagiliaji wa kisasa, na usindikaji wa chai na kahawa bora.',
        },
        location: 'Western, Northern & Southern Highlands',
        timeframe: '2024–2029',
        progressPercent: 72,
        imageUrl: '/src/assets/images/dev_agriculture_tea_1796851655807.jpg',
        metrics: [
          {
            label: {
              rw: 'Ubuso buhuje n’amaterasi',
              en: 'Protected Terraced Farmland',
              fr: 'Terres protégées en terrasses',
              sw: 'Mashamba Yenye Matuta',
            },
            value: '142,000',
            unit: 'ha',
          },
          {
            label: {
              rw: 'Inyongera y’umusaruro w’icyayi',
              en: 'Tea Export Value Growth',
              fr: 'Croissance des exportations de thé',
              sw: 'Ukuaji wa Mauzo ya Chai',
            },
            value: '+18.5',
            unit: '% YoY',
          },
        ],
      },
      {
        id: 'dev-healthcare',
        sector: 'healthcare',
        title: {
          rw: 'Ubuzima kuri Bose & Mutuelle de Santé',
          en: 'Universal Healthcare & Community Health Network',
          fr: 'Santé Universelle et Réseau de Santé Communautaire',
          sw: 'Afya kwa Wote na Mtandao wa Wahudumu wa Afya',
        },
        summary: {
          rw: 'Ubwisungane mu kwivuza bugera kuri hafi buri muturage, ibitaro by’icyitegererezo, n’abajyanama b’ubuzima.',
          en: 'Expanding community-based health insurance (Mutuelle de Santé), maternal care clinics, and domestic pharmaceutical manufacturing.',
          fr: 'Extension de la Mutuelle de Santé, cliniques maternelles et production pharmaceutique nationale.',
          sw: 'Upanuzi wa bima ya afya ya jamii, zahanati za uzazi, na uzalishaji wa dawa nchini.',
        },
        location: 'All 416 Sectors',
        timeframe: 'Ongoing Vision 2050',
        progressPercent: 91,
        imageUrl: '/src/assets/images/news_unity_community_1796851655408.jpg',
        metrics: [
          {
            label: {
              rw: 'Abafite ubwisungane mu kwivuza',
              en: 'Health Insurance Enrollment',
              fr: 'Couverture d’assurance santé',
              sw: 'Wanachama wa Bima ya Afya',
            },
            value: '90.6',
            unit: '%',
          },
          {
            label: {
              rw: 'Abajyanama b’ubuzima mu midugudu',
              en: 'Community Health Workers',
              fr: 'Agents de santé communautaire',
              sw: 'Wahudumu wa Afya Vijijini',
            },
            value: '58,000',
            unit: 'CHWs',
          },
        ],
      },
      {
        id: 'dev-education',
        sector: 'education',
        title: {
          rw: 'Uburezi Bufite Ireme n’Amashuri y’Imyuga (TVET)',
          en: 'Foundational Literacy, STEM & TVET Excellence',
          fr: 'Éducation Fondamentale, STEM et Formation Technique',
          sw: 'Elimu Bora, Sayansi (STEM) na Mafunzo ya Ufundi',
        },
        summary: {
          rw: 'Kubaka ibyumba by’amashuri bishya, gushyigikira amashuri y’imyuga n’ubumenyingiro, no kugaburira abana ku ishuri.',
          en: 'Universal school feeding programs, expanded classroom infrastructure, and industry-linked TVET polytechnics.',
          fr: 'Cantines scolaires universelles, nouvelles salles de classe et instituts polytechniques TVET.',
          sw: 'Programu za chakula shuleni kwa wote, madarasa mapya, na vyuo vya ufundi stadi.',
        },
        location: 'Nationwide Schools & Polytechnics',
        timeframe: '2024–2029',
        progressPercent: 81,
        imageUrl: '/src/assets/images/events_conference_hall_1796851655984.jpg',
        metrics: [
          {
            label: {
              rw: 'Abana bafatira ifunguro ku ishuri',
              en: 'School Feeding Coverage',
              fr: 'Couverture des repas scolaires',
              sw: 'Chakula Shuleni',
            },
            value: '3.8M',
            unit: 'students',
          },
          {
            label: {
              rw: 'Abanyeshuri mu myuga (TVET)',
              en: 'TVET Enrollment Share',
              fr: 'Part de la formation TVET',
              sw: 'Ushiriki Katika Mafunzo ya Ufundi',
            },
            value: '43.5',
            unit: '%',
          },
        ],
      },
      {
        id: 'dev-economy',
        sector: 'economy',
        title: {
          rw: 'Ubukungu Bwihuta, Made in Rwanda & Ubukerarugendo',
          en: 'Industrialization, Made in Rwanda & Green Tourism',
          fr: 'Industrialisation, Made in Rwanda et Écotourisme',
          sw: 'Viwanda vya Ndani, Made in Rwanda na Utalii Endelevu',
        },
        summary: {
          rw: 'Guteza imbere inganda z’imbere mu gihugu, amakoperative y’ubucuruzi, n’ubukerarugendo burengera ibidukikije.',
          en: 'Growing special economic zones, domestic manufacturing under Made in Rwanda, and high-value conservation tourism.',
          fr: 'Développement des zones économiques spéciales et promotion du tourisme de conservation.',
          sw: 'Ukuaji wa kanda maalum za kiuchumi, bidhaa za Made in Rwanda, na utalii wa uhifadhi.',
        },
        location: 'Kigali SEZ & Provincial Industrial Parks',
        timeframe: '2024–2030',
        progressPercent: 76,
        imageUrl: '/src/assets/images/hero_kigali_skyline_1796851654581.jpg',
        metrics: [
          {
            label: {
              rw: 'Ukwiyongera kw’ubukungu',
              en: 'Real GDP Growth Pace',
              fr: 'Croissance réelle du PIB',
              sw: 'Kasi ya Ukuaji wa Pato la Taifa',
            },
            value: '8.2',
            unit: '% / yr',
          },
          {
            label: {
              rw: 'Imishinga mishya y’inganda',
              en: 'Active Industrial Parks',
              fr: 'Parcs industriels actifs',
              sw: 'Maeneo ya Viwanda',
            },
            value: '9',
            unit: 'parks',
          },
        ],
      },
      {
        id: 'dev-youth',
        sector: 'youth',
        title: {
          rw: 'Urubyiruko mu Iterambere & Umuganda w’Ikoranabuhanga',
          en: 'Youth Empowerment, Creative Arts & Civic Leadership',
          fr: 'Autonomisation des Jeunes et Leadership Civique',
          sw: 'Uwezeshaji wa Vijana na Uongozi wa Kijamii',
        },
        summary: {
          rw: 'Gushyigikira imishinga y’urubyiruko, siporo, ubugeni, n’uburyo bwo kugera ku mari yo kwihangira imirimo.',
          en: 'YouthConnekt innovation grants, startup incubation, sports complexes, and civic leadership fellowships across districts.',
          fr: 'Subventions YouthConnekt, incubation de startups et programmes de leadership civique.',
          sw: 'Ruzuku za ubunifu za YouthConnekt, ulezi wa biashara changa, na mafunzo ya uongozi.',
        },
        location: 'YouthConnekt Centers Nationwide',
        timeframe: '2024–2029',
        progressPercent: 86,
        imageUrl: '/src/assets/images/dev_innovation_tech_1796851655168.jpg',
        metrics: [
          {
            label: {
              rw: 'Imishinga y’urubyiruko yatewe inkunga',
              en: 'Youth Enterprises Supported',
              fr: 'Entreprises de jeunes soutenues',
              sw: 'Biashara za Vijana Zilizosaidiwa',
            },
            value: '12,400',
            unit: 'ventures',
          },
          {
            label: {
              rw: 'Ibigo by’urubyiruko mu turere',
              en: 'District Youth Centers',
              fr: 'Centres de jeunesse de district',
              sw: 'Vituo vya Vijana vya Wilaya',
            },
            value: '30',
            unit: 'centers',
          },
        ],
      },
    ],
    events: [
      {
        id: 'evt-kigali-civic-summit',
        type: 'conference',
        title: {
          rw: 'Inama Nyunguranabitekerezo ku Bumwe, Patriotism & Icyerekezo 2050',
          en: 'National Civic Dialogue: Unity, Patriotism & Vision 2050 Milestones',
          fr: 'Dialogue Civique National : Unité, Patriotisme et Vision 2050',
          sw: 'Mjadala wa Kitaifa wa Uraia: Umoja, Uzalendo na Dira ya 2050',
        },
        description: {
          rw: 'Ihuriro ry’abaturage, abashakashatsi n’urubyiruko rigamije kungurana ibitekerezo ku ruhare rwa buri wese mu kubaka u Rwanda rwifuza.',
          en: 'A public civic conference bringing together educators, youth leaders, and community organizers to review development milestones and citizen engagement tools.',
          fr: 'Conférence civique réunissant éducateurs, jeunes leaders et acteurs locaux autour de la Vision 2050.',
          sw: 'Mkutano wa kiraia unaowaleta pamoja waelimishaji, viongozi wa vijana, na wanajamii kujadili malengo ya maendeleo.',
        },
        date: '2026-12-19',
        time: '09:00 – 16:00 CAT',
        location: 'Kigali Convention Auditorium, Kimihurura',
        district: 'Gasabo',
        capacity: 600,
        registeredCount: 412,
        imageUrl: '/src/assets/images/events_conference_hall_1796851655984.jpg',
        status: 'upcoming',
      },
      {
        id: 'evt-umuganda-nyarugenge',
        type: 'community',
        title: {
          rw: 'Umuganda Rusange w’Umunsi w’Iterambere ry’Urubyiruko',
          en: 'Community Umuganda & Green Corridor Tree Planting',
          fr: 'Umuganda Communautaire et Plantation du Corridor Vert',
          sw: 'Umuganda wa Jamii na Upandaji Miti ya Kijani',
        },
        description: {
          rw: 'Igikorwa cyo gutera ibiti 2,500 no gusukura inkengero z’imihanda gikurikirwa n’ikiganiro ku burere mboneragihugu.',
          en: 'Morning community service planting 2,500 indigenous saplings followed by a local citizen assembly on neighborhood resilience.',
          fr: 'Service communautaire matinal avec plantation de 2 500 arbres suivi d’une assemblée citoyenne.',
          sw: 'Kazi ya jamii ya asubuhi ya kupanda miche 2,500 ikifuatiwa na mkutano wa mtaa wa kujadili maendeleo.',
        },
        date: '2026-12-26',
        time: '08:00 – 11:30 CAT',
        location: 'Mount Kigali Green Belt, Nyarugenge',
        district: 'Nyarugenge',
        capacity: 350,
        registeredCount: 248,
        imageUrl: '/src/assets/images/news_unity_community_1796851655408.jpg',
        status: 'upcoming',
      },
      {
        id: 'evt-youth-tech-huye',
        type: 'youth_forum',
        title: {
          rw: 'Ihuriro ry’Urubyiruko ku Ikoranabuhanga n’Imiyoborere – Huye',
          en: 'Southern Province Youth Civic Innovation & Leadership Forum',
          fr: 'Forum des Jeunes sur l’Innovation Civique et le Leadership – Huye',
          sw: 'Jukwaa la Vijana la Ubunifu wa Kiraia na Uongozi – Huye',
        },
        description: {
          rw: 'Urubyiruko rwo mu Majyepfo ruzagaragaza imishinga y’ikoranabuhanga ikemura ibibazo by’abaturage mu buhinzi n’uburezi.',
          en: 'Interactive showcase and mentoring workshops for students and young entrepreneurs building public-interest tools in Southern Province.',
          fr: 'Ateliers de mentorat et présentation de solutions numériques d’intérêt public dans la Province du Sud.',
          sw: 'Warsha za ushauri na maonesho ya suluhisho za kidijitali kwa manufaa ya umma katika Mkoa wa Kusini.',
        },
        date: '2027-01-16',
        time: '10:00 – 15:30 CAT',
        location: 'Huye Innovation Pavilion',
        district: 'Huye',
        capacity: 280,
        registeredCount: 164,
        imageUrl: '/src/assets/images/dev_innovation_tech_1796851655168.jpg',
        status: 'upcoming',
      },
      {
        id: 'evt-townhall-musanze',
        type: 'public_meeting',
        title: {
          rw: 'Ikiganiro n’Abaturage ku Iterambere ry’Ubuhinzi n’Ubukerarugendo – Musanze',
          en: 'Northern Citizen Assembly: Agri-Cooperatives & Conservation Growth',
          fr: 'Assemblée Citoyenne du Nord : Coopératives et Écotourisme',
          sw: 'Mkutano wa Wananchi wa Kaskazini: Ushirika na Utalii wa Mazingira',
        },
        description: {
          rw: 'Kungurana ibitekerezo ku mikoranire y’amakoperative n’iterambere rirambye mu Ntara y’Amajyaruguru.',
          en: 'Open town hall connecting highland farming cooperatives, youth entrepreneurs, and local civic representatives.',
          fr: 'Réunion publique reliant coopératives agricoles, jeunes entrepreneurs et représentants civiques.',
          sw: 'Mkutano wa wazi unaounganisha vyama vya ushirika wa wakulima na wajasiriamali vijana.',
        },
        date: '2027-01-24',
        time: '09:30 – 13:30 CAT',
        location: 'Musanze Civic Hall',
        district: 'Musanze',
        capacity: 400,
        registeredCount: 195,
        imageUrl: '/src/assets/images/dev_agriculture_tea_1796851655807.jpg',
        status: 'upcoming',
      },
    ],
    tickets: [
      {
        id: 'tkt-sample-01',
        ticketCode: 'RPF-2026-4810',
        eventId: 'evt-kigali-civic-summit',
        eventTitle: {
          rw: 'Inama Nyunguranabitekerezo ku Bumwe, Patriotism & Icyerekezo 2050',
          en: 'National Civic Dialogue: Unity, Patriotism & Vision 2050 Milestones',
          fr: 'Dialogue Civique National : Unité, Patriotisme et Vision 2050',
          sw: 'Mjadala wa Kitaifa wa Uraia: Umoja, Uzalendo na Dira ya 2050',
        },
        eventDate: '2026-12-19',
        eventTime: '09:00 – 16:00 CAT',
        eventLocation: 'Kigali Convention Auditorium, Kimihurura',
        fullName: 'Aline Uwimana',
        email: 'aline.uwimana@example.rw',
        phone: '+250 788 000 112',
        district: 'Gasabo',
        language: 'rw',
        createdAt: '2026-11-29T10:15:00Z',
        checkedIn: false,
      },
    ],
    comments: [
      {
        id: 'cmt-1',
        targetType: 'news',
        targetId: 'news-umuganda-2026',
        authorName: 'Jean Bosco Habimana',
        district: 'Kicukiro',
        content:
          'Umuganda wo muri uku kwezi watumye urubyiruko rwinshi ruhura rukaganira ku isuku n’iterambere ry’umudugudu wacu.',
        createdAt: '2026-11-29T08:40:00Z',
        moderationStatus: 'approved',
        spamScore: 0,
      },
      {
        id: 'cmt-2',
        targetType: 'news',
        targetId: 'news-kigali-innovation-2026',
        authorName: 'Claire Mukamana',
        district: 'Huye',
        content:
          'Expanding digital skills hubs beyond Kigali helps university students in Southern Province build practical civic software.',
        createdAt: '2026-11-25T14:20:00Z',
        moderationStatus: 'approved',
        spamScore: 0,
      },
      {
        id: 'cmt-3',
        targetType: 'news',
        targetId: 'news-press-unity-2026',
        authorName: 'Patrick Ndayisaba',
        district: 'Rubavu',
        content:
          'Would love to see quarterly Imihigo citizen scorecards published in Kinyarwanda and Swahili as downloadable sector summaries.',
        createdAt: '2026-11-18T11:05:00Z',
        moderationStatus: 'pending',
        spamScore: 0,
      },
    ],
    submissions: [
      {
        id: 'sub-1',
        type: 'initiative',
        fullName: 'Grace Ingabire',
        email: 'grace.ingabire@example.rw',
        district: 'Rwamagana',
        subject: 'Neighborhood Youth Literacy & Civic Reading Circle',
        message:
          'Proposing a Saturday morning community reading circle in Rwamagana to share civic history booklets with secondary students.',
        consentAccepted: true,
        status: 'reviewed',
        createdAt: '2026-11-20T09:12:00Z',
      },
      {
        id: 'sub-2',
        type: 'volunteer',
        fullName: 'Emmanuel Tuyishime',
        email: 'emmanuel.t@example.rw',
        district: 'Musanze',
        subject: 'Umuganda Digital Coordination Volunteer',
        message:
          'I would like to volunteer as a bilingual facilitator (Kinyarwanda/French) for upcoming Northern Province youth workshops.',
        skills: 'Community facilitation, Kinyarwanda & French translation, logistics',
        consentAccepted: true,
        status: 'new',
        createdAt: '2026-12-01T16:45:00Z',
      },
    ],
    educationalModules: [
      {
        id: 'edu-history-liberation',
        topic: 'history',
        title: {
          rw: 'Amateka y’Ubwisanzure, Guhagarika Jenoside no Kubaka Ubumwe',
          en: 'History of Liberation, Stopping the 1994 Genocide & National Reconciliation',
          fr: 'Histoire de la Libération, Arrêt du Génocide de 1994 et Réconciliation',
          sw: 'Historia ya Ukombozi, Kusitisha Mauaji ya Kimbari 1994 na Maridhiano',
        },
        summary: {
          rw: 'Incamake y’amateka kuva ku ishingwa ry’Umuryango RPF-Inkotanyi kugeza ku rugendo rwo kubaka u Rwanda rushya ruharanira ubumwe.',
          en: 'A documented historical overview from the 1987 founding of RPF-Inkotanyi and the 1990–1994 liberation struggle to stopping the 1994 Genocide against the Tutsi and launching national unity.',
          fr: 'Aperçu historique documenté de la fondation du FPR-Inkotanyi en 1987 à l’arrêt du génocide de 1994 et à la reconstruction nationale.',
          sw: 'Muhtasari wa kihistoria kuanzia kuanzishwa kwa RPF-Inkotanyi mwaka 1987 hadi kusitisha mauaji ya kimbari ya 1994 na kujenga umoja wa kitaifa.',
        },
        keyPoints: {
          rw: [
            '1987: Ishingwa ry’Umuryango FPR-Inkotanyi rifite intego y’ubumwe, demokarasi n’uburenganzira bwo gutaha mu gihugu.',
            '1990–1994: Urugamba rwo kubohora igihugu no guhagarika Jenoside yakorewe Abatutsi mu 1994.',
            '1994–2003: Kubaka inzego z’igihugu, Ubumwe n’Ubwiyunge, no gutora Itegeko Nshinga rya 2003.',
          ],
          en: [
            '1987: Founding of the RPF-Inkotanyi around an Eight-Point Program emphasizing national unity, democracy, and ending refugee statelessness.',
            '1990–1994: Liberation struggle and the decisive halt of the 1994 Genocide against the Tutsi in July 1994.',
            '1994–Present: Institutional reconstruction, Gacaca restorative justice, 2003 Constitution, and long-term socio-economic transformation.',
          ],
          fr: [
            '1987 : Fondation du FPR-Inkotanyi autour d’un programme en huit points centré sur l’unité nationale et la démocratie.',
            '1990–1994 : Lutte de libération et arrêt du génocide contre les Tutsi en juillet 1994.',
            '1994–Présent : Reconstruction institutionnelle, justice Gacaca et transformation économique.',
          ],
          sw: [
            '1987: Kuanzishwa kwa RPF-Inkotanyi kwa misingi minane ya umoja wa kitaifa, demokrasia, na haki ya kurejea nyumbani.',
            '1990–1994: Harakati za ukombozi na kusitisha Mauaji ya Kimbari dhidi ya Watutsi mnamo Julai 1994.',
            '1994–Sasa: Ujenzi upya wa taasisi, haki ya jamii ya Gacaca, na mageuzi ya kiuchumi.',
          ],
        },
        readTimeMinutes: 7,
        resourceFileName: 'rpf-historical-timeline-brief.txt',
        resourceContent: {
          rw: 'INCAMAKE Y’AMATEKA YA FPR-INKOTANYI N’ITERAMBERE RY’U RWANDA\n\n1. Ishingwa (1987): FPR-Inkotanyi yashinzwe hagamijwe gushyiraho igihugu cy’ubumwe, amahoro n’imiyoborere myiza.\n2. Guhagarika Jenoside (1994): Nyuma yo guhagarika Jenoside yakorewe Abatutsi, u Rwanda rwashyize imbere ubumwe n’ubwiyunge.\n3. Icyerekezo 2020 & 2050: Kubaka ubukungu bushingiye ku bumenyi, umutekano n’imibereho myiza.\n\n*Iki gitabo cyateguwe ku buryo bwigenga mu rwego rw’uburere mboneragihugu.*',
          en: 'RWANDA & RPF-INKOTANYI HISTORICAL & CIVIC BRIEF\n\n1. Founding Principles (1987): Unity, security, democratic governance, and ending divisionism.\n2. Liberation & Reconstruction (1994): Halting the 1994 Genocide against the Tutsi and establishing a Government of National Unity.\n3. Home-Grown Solutions: Umuganda, Imihigo, Gacaca, Abunzi, Girinka, and Ndi Umunyarwanda.\n\n*Prepared as an independent civic educational resource.*',
          fr: 'DOSSIER HISTORIQUE ET CIVIQUE — RWANDA & FPR-INKOTANYI\n\n1. Principes fondateurs (1987) : Unité nationale, gouvernance démocratique et lutte contre les divisions.\n2. Reconstruction (1994) : Gouvernement d’unité nationale et solutions endogènes.\n\n*Ressource éducative civique indépendante.*',
          sw: 'MUHTASARI WA HISTORIA NA URAIA — RWANDA & RPF-INKOTANYI\n\n1. Misingi ya Kuanzishwa (1987): Umoja wa kitaifa, utawala bora na amani.\n2. Ujenzi Mpya (1994): Serikali ya Umoja wa Kitaifa na mipango ya kizalendo.\n\n*Nyenzo huru ya elimu ya uraia.*',
        },
      },
      {
        id: 'edu-national-values',
        topic: 'national_values',
        title: {
          rw: 'Indangagaciro z’Umuco Nyarwanda: Ndi Umunyarwanda, Agaciro n’Ubupfura',
          en: 'National Values: Ndi Umunyarwanda, Agaciro (Dignity) & Ubupfura',
          fr: 'Valeurs Nationales : Ndi Umunyarwanda, Agaciro et Ubupfura',
          sw: 'Maadili ya Kitaifa: Ndi Umunyarwanda, Agaciro na Ubupfura',
        },
        summary: {
          rw: 'Uko indangagaciro gakondo z’u Rwanda zubaka umuturage ukunda igihugu, ukora cyane kandi wiyubaha.',
          en: 'Understanding how Rwandan cultural values—dignity, integrity, self-reliance, and shared national identity—guide civic life.',
          fr: 'Comprendre comment les valeurs culturelles rwandaises guident la citoyenneté et la solidarité.',
          sw: 'Kuelewa jinsi maadili ya utamaduni wa Rwanda yanavyoongoza uzalendo, uadilifu, na kujitegemea.',
        },
        keyPoints: {
          rw: [
            'Ndi Umunyarwanda: Gushyira imbere ubunyarwanda n’ubumwe mbere y’ibitanya abantu.',
            'Agaciro & Kwigira: Gukora umurimo unoze no gushakira ibisubizo mu gihugu imbere.',
            'Ubupfura & Ubunyangamugayo: Kuvugisha ukuri, kubahana no kurwanya ruswa.',
          ],
          en: [
            'Ndi Umunyarwanda: Affirming shared citizenship and common heritage above divisive identities.',
            'Agaciro (Dignity & Self-Reliance): Fostering pride in workmanship, ethical conduct, and domestic problem-solving.',
            'Ubupfura (Integrity): Upholding honesty, mutual respect, and zero tolerance for corruption.',
          ],
          fr: [
            'Ndi Umunyarwanda : Affirmer la citoyenneté partagée au-delà des divisions.',
            'Agaciro : Dignité, autonomie et excellence dans le travail.',
            'Ubupfura : Intégrité, respect mutuel et lutte contre la corruption.',
          ],
          sw: [
            'Ndi Umunyarwanda: Kuthamini utambulisho wa pamoja wa Kirwanda juu ya migawanyiko.',
            'Agaciro: Utu, kujitegemea na kufanya kazi kwa bidii.',
            'Ubupfura: Uadilifu, kuheshimiana na kupinga rushwa.',
          ],
        },
        readTimeMinutes: 5,
        resourceFileName: 'rwandan-national-values-guide.txt',
        resourceContent: {
          rw: 'INDANGAGACIRO Z’UBURERE MBONERAGIHUGU\n\n- Ubumwe (Unity)\n- Gukunda Igihugu (Patriotism)\n- Ubupfura (Integrity)\n- Kwigira n’Agaciro (Self-Reliance & Dignity)\n- Umurimo Unoze (Diligence)',
          en: 'RWANDAN CIVIC VALUES STUDY GUIDE\n\n1. Unity (Ubumwe)\n2. Patriotism (Gukunda Igihugu)\n3. Integrity (Ubupfura)\n4. Dignity & Self-Reliance (Agaciro & Kwigira)\n5. Citizen Solidarity (Umuganda)',
          fr: 'GUIDE DES VALEURS CIVIQUES RWANDAISES\n\n1. Unité\n2. Patriotisme\n3. Intégrité (Ubupfura)\n4. Dignité et Autonomie (Agaciro)',
          sw: 'MWONGOZO WA MAADILI YA KIRAIA YA RWANDA\n\n1. Umoja\n2. Uzalendo\n3. Uadilifu (Ubupfura)\n4. Utu na Kujitegemea (Agaciro)',
        },
      },
      {
        id: 'edu-civic-governance',
        topic: 'governance',
        title: {
          rw: 'Imiyoborere Myiza, Kwegereza Abaturage Ubuyobozi n’Imihigo',
          en: 'Citizen-Centered Governance, Decentralization & Imihigo Accountability',
          fr: 'Gouvernance Citoyenne, Décentralisation et Redevabilité Imihigo',
          sw: 'Utawala Bora Unaomlenga Mwananchi, Ugatuzi na Uwajibikaji wa Imihigo',
        },
        summary: {
          rw: 'Uburyo inzego z’ibanze zikorana n’abaturage mu gupima umusaruro w’ibikorwa by’iterambere.',
          en: 'How Rwanda’s decentralized administration—from Umudugudu village councils to national ministries—measures public delivery through Imihigo.',
          fr: 'Comment l’administration décentralisée mesure l’action publique à travers les contrats Imihigo.',
          sw: 'Jinsi ugatuzi wa madaraka kuanzia ngazi ya kijiji (Umudugudu) unavyopima utoaji huduma kupitia Imihigo.',
        },
        keyPoints: {
          rw: [
            'Kwegereza ubuyobozi abaturage kuva ku mudugudu kugeza ku karere.',
            'Imihigo nka gahunda yo kwiyemeza ibipimika no kubazwa umusaruro.',
            'Umushyikirano: Urubuga rukuru rw’abaturage n’abayobozi mu gushakira hamwe ibisubizo.',
          ],
          en: [
            'Decentralized Structure: Umudugudu (Village), Akagari (Cell), Umurenge (Sector), and Akarere (District) participatory councils.',
            'Imihigo Contracts: Measurable annual development pledges publicly evaluated each year.',
            'Umushyikirano National Dialogue: Annual forum connecting citizens directly with national leadership.',
          ],
          fr: [
            'Structure décentralisée : Village, Cellule, Secteur et District.',
            'Contrats Imihigo : Engagements annuels mesurables évalués publiquement.',
            'Dialogue National Umushyikirano : Forum annuel entre citoyens et dirigeants.',
          ],
          sw: [
            'Muundo wa Ugatuzi: Kijiji (Umudugudu), Kata (Akagari), Tarafa (Umurenge) na Wilaya (Akarere).',
            'Mikataba ya Imihigo: Ahadi za maendeleo zinazopimwa na kutathminiwa hadharani.',
            'Mkutano wa Kitaifa wa Umushyikirano: Jukwaa la kila mwaka la majadiliano kati ya wananchi na viongozi.',
          ],
        },
        readTimeMinutes: 6,
        resourceFileName: 'governance-imihigo-workbook.txt',
        resourceContent: {
          rw: 'IMIYOBORERE MYIZA N’IMIHIGO\n\nInzego z’ibanze: Umudugudu -> Akagari -> Umurenge -> Akarere.\nUruhare rw’umuturage mu igenamigambi no gukurikirana ibikorwa.',
          en: 'DECENTRALIZATION & IMIHIGO WORKBOOK\n\nAdministrative Tiers: Village (Umudugudu) -> Cell (Akagari) -> Sector (Umurenge) -> District (Akarere).\nCitizen Checklists for Local Accountability and Public Dialogue.',
          fr: 'CAHIER SUR LA DÉCENTRALISATION ET LES IMIHIGO\n\nNiveaux administratifs : Village -> Cellule -> Secteur -> District.',
          sw: 'KITABU CHA UGATUZI NA IMIHIGO\n\nNgazi za Utawala: Kijiji -> Kata -> Tarafa -> Wilaya.',
        },
      },
      {
        id: 'edu-civic-rights',
        topic: 'civic_education',
        title: {
          rw: 'Uruhare rw’Umuturage, Amahoro n’Uburenganzira mu Itegeko Nshinga',
          en: 'Civic Responsibilities, Constitutional Rights & Data Privacy Awareness',
          fr: 'Responsabilités Civiques, Droits Constitutionnels et Protection des Données',
          sw: 'Wajibu wa Kiraia, Haki za Kikatiba na Ulinzi wa Taarifa Binafsi',
        },
        summary: {
          rw: 'Sobanukirwa uburenganzira n’inshingano by’umuturage, harimo no kurinda amakuru bwite mu ikoranabuhanga.',
          en: 'Practical guide to constructive civic participation, peaceful dialogue, and citizen privacy rights under Rwanda’s Data Protection Law No 058/2021.',
          fr: 'Guide pratique de participation civique responsable et droits à la vie privée selon la loi rwandaise n° 058/2021.',
          sw: 'Mwongozo wa ushiriki bora wa kiraia, amani, na haki za faragha chini ya Sheria ya Ulinzi wa Data Na. 058/2021.',
        },
        keyPoints: {
          rw: [
            'Kubahiriza amategeko, kubana mu mahoro no gutanga ibitekerezo mu buryo bwubaka.',
            'Uburenganzira bwo kumenya amakuru y’imikorere y’inzego rusange.',
            'Itegeko N° 058/2021 ririnda amakuru bwite y’abaturage mu ikoranabuhanga.',
          ],
          en: [
            'Constructive Civic Speech: Engaging in fact-based, respectful public dialogue.',
            'Public Service Access: Citizen rights to transparent local administration.',
            'Rwanda Law No 058/2021: Consent-first handling of personal data, right to correction, and deletion.',
          ],
          fr: [
            'Dialogue civique constructif et respectueux.',
            'Accès transparent aux services publics.',
            'Loi rwandaise n° 058/2021 sur la protection des données personnelles.',
          ],
          sw: [
            'Majadiliano ya kiraia yenye heshima na ujenzi wa jamii.',
            'Upatikanaji wa uwazi wa huduma za umma.',
            'Sheria ya Rwanda Na. 058/2021 kuhusu ridhaa na ulinzi wa taarifa binafsi.',
          ],
        },
        readTimeMinutes: 5,
        resourceFileName: 'civic-rights-and-privacy-guide.txt',
        resourceContent: {
          rw: 'UBURERE MBONERAGIHUGU N’UBURENGANZIRA KU MAKURU BWITE\n\nItegeko N° 058/2021 ryo ku wa 13/10/2021 ryerekeye kurinda amakuru bwite y’abantu.',
          en: 'CIVIC RIGHTS & DATA PRIVACY BRIEF\n\n1. Constructive Public Participation\n2. Constitutional Equality & Unity\n3. Personal Data Rights under Rwanda Law No 058/2021 (Consent, Minimization, Security).',
          fr: 'DROITS CIVIQUES ET PROTECTION DES DONNÉES\n\nPrincipes de participation citoyenne et Loi n° 058/2021.',
          sw: 'HAKI ZA KIRAIA NA FARAGHA YA DATA\n\nMisingi ya ushiriki wa wananchi na Sheria Na. 058/2021.',
        },
      },
    ],
    mediaAssets: [
      {
        id: 'med-1',
        title: 'Kigali Convention Centre & Skyline at Golden Hour',
        type: 'photo',
        url: '/src/assets/images/hero_kigali_skyline_1796851654581.jpg',
        caption: 'Urban modernization and sustainable green corridors in Kigali.',
        uploadedBy: 'Platform Media Archive',
        createdAt: '2026-11-01T10:00:00Z',
      },
      {
        id: 'med-2',
        title: 'Umuganda Community Tree Planting',
        type: 'photo',
        url: '/src/assets/images/news_unity_community_1796851655408.jpg',
        caption: 'Citizens collaborating in monthly Umuganda civic service.',
        uploadedBy: 'Platform Media Archive',
        createdAt: '2026-11-12T09:30:00Z',
      },
      {
        id: 'med-3',
        title: 'Kigali Tech & Youth Innovation Cohort',
        type: 'photo',
        url: '/src/assets/images/dev_innovation_tech_1796851655168.jpg',
        caption: 'Young engineers building civic and agricultural software tools.',
        uploadedBy: 'Platform Media Archive',
        createdAt: '2026-11-18T14:00:00Z',
      },
      {
        id: 'med-4',
        title: 'Rwanda Highland Tea Terraces',
        type: 'photo',
        url: '/src/assets/images/dev_agriculture_tea_1796851655807.jpg',
        caption: 'Cooperative tea estates supporting rural agricultural growth.',
        uploadedBy: 'Platform Media Archive',
        createdAt: '2026-11-20T07:45:00Z',
      },
    ],
    adminUsers: [],
  };
}

class PlatformStore {
  private data: PlatformStoreData;

  constructor() {
    this.data = this.load();
  }

  private load(): PlatformStoreData {
    try {
      if (fs.existsSync(STORE_FILE)) {
        const raw = fs.readFileSync(STORE_FILE, 'utf8');
        const parsed = JSON.parse(raw) as Partial<PlatformStoreData>;
        const seed = buildInitialSeed();
        return {
          newsItems: Array.isArray(parsed.newsItems) ? parsed.newsItems : seed.newsItems,
          developmentProjects: Array.isArray(parsed.developmentProjects)
            ? parsed.developmentProjects
            : seed.developmentProjects,
          events: Array.isArray(parsed.events) ? parsed.events : seed.events,
          tickets: Array.isArray(parsed.tickets) ? parsed.tickets : seed.tickets,
          comments: Array.isArray(parsed.comments) ? parsed.comments : seed.comments,
          submissions: Array.isArray(parsed.submissions) ? parsed.submissions : seed.submissions,
          educationalModules: Array.isArray(parsed.educationalModules)
            ? parsed.educationalModules
            : seed.educationalModules,
          mediaAssets: Array.isArray(parsed.mediaAssets) ? parsed.mediaAssets : seed.mediaAssets,
          adminUsers: Array.isArray(parsed.adminUsers) ? parsed.adminUsers : [],
        };
      }
    } catch (error) {
      console.error('Failed to read platform store, initializing fresh seed:', error);
    }
    const fresh = buildInitialSeed();
    this.persist(fresh);
    return fresh;
  }

  private persist(nextData: PlatformStoreData = this.data): void {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      const tmpPath = `${STORE_FILE}.tmp`;
      fs.writeFileSync(tmpPath, JSON.stringify(nextData, null, 2), 'utf8');
      fs.renameSync(tmpPath, STORE_FILE);
    } catch (error) {
      console.error('Failed to persist platform store:', error);
    }
  }

  public getSnapshot(): PlatformStoreData {
    return this.data;
  }

  public save(): void {
    this.persist(this.data);
  }

  public updateCommentStatus(commentId: string, status: CommentStatus): PublicComment | null {
    const comment = this.data.comments.find((c) => c.id === commentId);
    if (!comment) return null;
    comment.moderationStatus = status;
    this.save();
    return comment;
  }
}

export const platformStore = new PlatformStore();
