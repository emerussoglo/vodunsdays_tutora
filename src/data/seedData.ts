import {
  Article,
  ArtistShowcase,
  EditionArchive,
  MediaItem,
  PressDocument,
  ProgramItem,
} from '../types/content';

export const OFFICIAL_PROGRAM_PDF =
  '/assets/aistudio/Vodun-Days-2027-_-Programme-officiel_f2626c87.pdf';

export const ASSETS = {
  logo: '/assets/aistudio/vodun-days_71f37d3e.png',
  porteNonRetour: '/assets/aistudio/ouidah-porte-non-retour_c0139e80.jpg',

  // Vodun ceremonies & masquerades (authentic photos)
  vodunProcession: '/assets/aistudio/voduns1_7cf8adea.webp',
  vodunMask: '/assets/aistudio/voduns2_2d0172b7.jpg',
  vodunEgungunSand: '/assets/aistudio/voduns3_19a94233.jpg',
  vodunEgungunBeach: '/assets/aistudio/voduns4_9ba64716.jpg',
  vodunOlobamandja: '/assets/aistudio/voduns6_35b506a8.jpg',
  vodunEgungunCrimson: '/assets/aistudio/voduns7_046310d1.jpg',
  vodunZangbeto: '/assets/aistudio/voduns8_99ecf97f.jpg',

  // Traditional dancers (authentic photos)
  danseuseOcre: '/assets/aistudio/danseuse1_a5b50995.jpg',
  danseuseTurquoise: '/assets/aistudio/danseuse2_a801c3bc.jpg',

  // Artists & concerts (authentic photos)
  angeliqueKidjo: '/assets/aistudio/artiste-angelique-kidjo_15d380dc.jpg',
  angeliqueKidjoStage: '/assets/aistudio/artiste2_8e93db87.jpg',
  davido: '/assets/aistudio/artiste7_e9bde011.jpg',
  artisteFloral: '/assets/aistudio/artiste_d47d77f9.jpg',
  artisteInternationale: '/assets/aistudio/artiste1_3470ab34.jpg',
  artisteIndigo: '/assets/aistudio/artiste3_3b7ac65c.jpg',
  artisteCaurisRouge: '/assets/aistudio/artiste4_863bbbaa.jpg',
  artisteCaurisViolet: '/assets/aistudio/artiste5_49cff3a8.jpg',
  artisteTurbanRouge: '/assets/aistudio/artiste6_04deb8f4.jpg',
} as const;

export const SOCIAL_LINKS = [
  {
    name: 'Site officiel',
    icon: 'fa-solid fa-globe',
    url: 'https://vodundays.bj/',
    usage: 'Portail officiel vodundays.bj',
  },
  {
    name: 'Billetterie VIP',
    icon: 'fa-solid fa-ticket',
    url: 'https://boutique.vodundays.bj',
    usage: 'Places VIP Arène',
  },
  {
    name: 'Instagram',
    icon: 'fa-brands fa-instagram',
    url: 'https://linktr.ee/vodundays',
    usage: 'Photos, reels et récits visuels',
  },
  {
    name: 'Facebook',
    icon: 'fa-brands fa-facebook-f',
    url: 'https://linktr.ee/vodundays',
    usage: 'Annonces et communauté',
  },
  {
    name: 'YouTube',
    icon: 'fa-brands fa-youtube',
    url: 'https://linktr.ee/vodundays',
    usage: 'Aftermovies et spectacles',
  },
  {
    name: 'TikTok',
    icon: 'fa-brands fa-tiktok',
    url: 'https://linktr.ee/vodundays',
    usage: 'Formats courts et coulisses',
  },
];

export const OFFICIAL_TARIFFS = {
  generalAccess: {
    title: 'Gratuit et ouvert pour tous',
    period: 'Du samedi 2 au samedi 9 janvier 2027',
    details:
      "L'accès aux Places, au Village des festivités, aux couvents Mami-Dan et Sakpata ainsi qu'aux spectacles de l'Arène (dans la limite des places disponibles) est entièrement gratuit.",
  },
  templePythons: {
    title: 'Temple des Pythons',
    price: '2 000 FCFA',
    hours: 'Visite et médiation · 8h – 19h',
    details:
      "L'entrée au Temple des Pythons à Ouidah est soumise à un droit de visite officiel de 2 000 FCFA par personne.",
  },
  vipArena: {
    shopUrl: 'https://boutique.vodundays.bj',
    tier20k: {
      price: '20 000 FCFA / spectacle',
      shows: [
        { title: 'Vodun Sunset — Spectacle d’ouverture', date: 'Samedi 2 janvier · dès 17h30' },
        { title: 'Esprits des Ancêtres — Egungun', date: 'Jeudi 7 janvier · 19h – 21h' },
        { title: 'Apothéose — Grand spectacle de clôture', date: 'Samedi 9 janvier · dès 16h' },
      ],
    },
    tier10k: {
      price: '10 000 FCFA / spectacle',
      shows: [
        { title: 'Terre Sacrée — Sakpata, Dawetin et Kanbada', date: 'Dimanche 3 janvier · 17h30 – 18h30' },
        { title: 'Feu du Ciel — Xeviosso', date: 'Lundi 4 janvier · 17h30 – 18h30' },
        { title: 'Gardiens de la Nuit — Koku, Zangbéto', date: 'Mardi 5 janvier · 17h30 – 19h' },
        { title: 'Grande Cérémonie Vodun & Les Voix du Patrimoine', date: 'Vendredi 8 janvier · dès 19h' },
      ],
    },
  },
};

export const OFFICIAL_DAYS = [
  { dayNumber: 1, shortLabel: '02 JANV', fullLabel: 'Samedi 2 janvier 2027', arenaHighlight: 'Vodun Sunset' },
  { dayNumber: 2, shortLabel: '03 JANV', fullLabel: 'Dimanche 3 janvier 2027', arenaHighlight: 'Terre Sacrée' },
  { dayNumber: 3, shortLabel: '04 JANV', fullLabel: 'Lundi 4 janvier 2027', arenaHighlight: 'Feu du Ciel' },
  { dayNumber: 4, shortLabel: '05 JANV', fullLabel: 'Mardi 5 janvier 2027', arenaHighlight: 'Gardiens de la Nuit' },
  { dayNumber: 5, shortLabel: '06 JANV', fullLabel: 'Mercredi 6 janvier 2027', arenaHighlight: 'Places & Couvents' },
  { dayNumber: 6, shortLabel: '07 JANV', fullLabel: 'Jeudi 7 janvier 2027', arenaHighlight: 'Esprits des Ancêtres' },
  { dayNumber: 7, shortLabel: '08 JANV', fullLabel: 'Vendredi 8 janvier 2027', arenaHighlight: 'Grande Cérémonie Vodun' },
  { dayNumber: 8, shortLabel: '09 JANV', fullLabel: 'Samedi 9 janvier 2027', arenaHighlight: 'Apothéose' },
];

export const SEED_PROGRAM_ITEMS: ProgramItem[] = [
  // ================= JOUR 1 — SAMEDI 2 JANVIER 2027 =================
  {
    id: 'j1-arene-sunset',
    title: 'VODUN SUNSET — Spectacle d’ouverture',
    description:
      "Grand spectacle inaugural des Vodun Days 2027 à l'Arène de Ouidah, célébrant l'ouverture des 8 jours de festivités entre créations scéniques, chants et arts vivants.",
    category: 'arene',
    zone: 'arene',
    period: 'soiree',
    dayLabel: '02 JANV',
    dayFullLabel: 'Samedi 2 janvier 2027',
    dayNumber: 1,
    timeSlot: 'Dès 17h30',
    location: "À l'Arène · Ouidah",
    imageUrl: ASSETS.porteNonRetour,
    featured: true,
    vipPrice: 'VIP : 20 000 FCFA',
    accessNote: 'Gratuit dans la limite des places disponibles',
  },
  {
    id: 'j1-places-animations',
    title: 'Places traditionnelles : Egungun, Zangbéto, Danses & Forêt de Kpassè',
    description:
      "Animations d'après-midi et de soirée : Place Maro (Egungun 16h–18h30 & Percussions Gbon et Gangan 21h–23h), Esplanade du Fort Français (Zangbéto, Wuru, Atara 16h–18h30 & animations musicales 21h–23h), Place Ninsouxwé (Danses Akonhoun, Adja, Agbotchébou… 16h–18h30 et 21h–23h) et Forêt sacrée de Kpassè (Xeviosso, Hunvè, Kanbada, Koku, Gù 15h–18h30).",
    category: 'ceremonie',
    zone: 'places',
    period: 'apres-midi',
    dayLabel: '02 JANV',
    dayFullLabel: 'Samedi 2 janvier 2027',
    dayNumber: 1,
    timeSlot: '15h – 23h',
    location: 'Place Maro, Fort Français, Place Ninsouxwé & Forêt sacrée de Kpassè',
    imageUrl: ASSETS.vodunEgungunBeach,
    featured: false,
    accessNote: 'Entrée libre',
  },
  {
    id: 'j1-couvents',
    title: 'Visite, médiation et animations dans les Couvents',
    description:
      'Couvent Mami-Dan de Toligbé (visite & médiation 10h–18h30 ; animations Mami-Dan 10h–12h30 et 16h–18h30), Couvent Sakpata de Zoungbodji (visite 10h–18h30 ; animations Sakpata, Dan 10h–12h30 et 16h–18h30) et Temple des Pythons (visite et médiation 8h–19h, entrée 2 000 FCFA).',
    category: 'couvent',
    zone: 'couvents',
    period: 'matin',
    dayLabel: '02 JANV',
    dayFullLabel: 'Samedi 2 janvier 2027',
    dayNumber: 1,
    timeSlot: '8h – 19h',
    location: 'Couvent Mami-Dan, Couvent Sakpata & Temple des Pythons',
    imageUrl: ASSETS.vodunMask,
    featured: false,
    accessNote: 'Couvents gratuits · Temple des Pythons : 2 000 FCFA',
  },
  {
    id: 'j1-village',
    title: 'Village des festivités & Set DJ d’ouverture',
    description:
      "Ouverture quotidienne du Village des festivités dès 10h (artisanat, gastronomie, rencontres et animations), suivie d'un Set DJ festif en soirée.",
    category: 'village',
    zone: 'village',
    period: 'soiree',
    dayLabel: '02 JANV',
    dayFullLabel: 'Samedi 2 janvier 2027',
    dayNumber: 1,
    timeSlot: 'Dès 10h · Set DJ 19h – 23h',
    location: 'Village des festivités · Ouidah',
    imageUrl: ASSETS.artisteCaurisRouge,
    featured: false,
    accessNote: 'Entrée libre',
  },

  // ================= JOUR 2 — DIMANCHE 3 JANVIER 2027 =================
  {
    id: 'j2-arene-terre',
    title: 'TERRE SACRÉE — Sakpata, Dawetin et Kanbada',
    description:
      "Création scénique et rituelle à l'Arène dédiée aux divinités de la terre — Sakpata, Dawetin et Kanbada — portée par les ensembles traditionnels du Bénin.",
    category: 'arene',
    zone: 'arene',
    period: 'soiree',
    dayLabel: '03 JANV',
    dayFullLabel: 'Dimanche 3 janvier 2027',
    dayNumber: 2,
    timeSlot: '17h30 – 18h30',
    location: "À l'Arène · Ouidah",
    imageUrl: ASSETS.vodunProcession,
    featured: true,
    vipPrice: 'VIP : 10 000 FCFA',
    accessNote: 'Gratuit dans la limite des places disponibles',
  },
  {
    id: 'j2-places',
    title: 'Animations Vodun sur les Places & Soirée au Fort Français',
    description:
      'Place Maro (Egungun 16h–18h30), Esplanade du Fort Français (Zangbéto, Wuru, Atara 16h–18h30 puis animations musicales 21h–23h), Place Ninsouxwé (Danses traditionnelles Akonhoun, Adja, Agbotchébou 16h–18h30) et Forêt sacrée de Kpassè (15h–18h30).',
    category: 'danse',
    zone: 'places',
    period: 'apres-midi',
    dayLabel: '03 JANV',
    dayFullLabel: 'Dimanche 3 janvier 2027',
    dayNumber: 2,
    timeSlot: '15h – 23h',
    location: 'Place Maro, Fort Français, Place Ninsouxwé & Forêt de Kpassè',
    imageUrl: ASSETS.danseuseTurquoise,
    featured: false,
    accessNote: 'Entrée libre',
  },
  {
    id: 'j2-couvents-village',
    title: 'Couvents Mami-Dan, Sakpata, Temple des Pythons & Village',
    description:
      'Visites et médiations dans les couvents (10h–18h30) et au Temple des Pythons (8h–19h). Ouverture du Village des festivités dès 10h et Set DJ de 19h à 23h.',
    category: 'couvent',
    zone: 'couvents',
    period: 'journee',
    dayLabel: '03 JANV',
    dayFullLabel: 'Dimanche 3 janvier 2027',
    dayNumber: 2,
    timeSlot: '8h – 23h',
    location: 'Couvents de Ouidah & Village des festivités',
    imageUrl: ASSETS.vodunEgungunSand,
    featured: false,
    accessNote: 'Couvents & Village gratuits · Temple des Pythons 2 000 FCFA',
  },

  // ================= JOUR 3 — LUNDI 4 JANVIER 2027 =================
  {
    id: 'j3-arene-feu',
    title: 'FEU DU CIEL — Xeviosso',
    description:
      "Spectacle puissant consacré à Xeviosso, divinité du tonnerre et de la justice, alliant percussions rituelles, chants et chorégraphies spectaculaires à l'Arène.",
    category: 'arene',
    zone: 'arene',
    period: 'soiree',
    dayLabel: '04 JANV',
    dayFullLabel: 'Lundi 4 janvier 2027',
    dayNumber: 3,
    timeSlot: '17h30 – 18h30',
    location: "À l'Arène · Ouidah",
    imageUrl: ASSETS.vodunEgungunCrimson,
    featured: true,
    vipPrice: 'VIP : 10 000 FCFA',
    accessNote: 'Gratuit dans la limite des places disponibles',
  },
  {
    id: 'j3-places',
    title: 'Sorties Egungun, Zangbéto, Danses & Forêt sacrée de Kpassè',
    description:
      "Place Maro (Egungun 16h–18h30), Esplanade du Fort Français (Zangbéto, Wuru, Atara 16h–18h30 et animations musicales 21h–23h), Place Ninsouxwé (Danses traditionnelles 16h–18h30) et Forêt sacrée de Kpassè (15h–18h30).",
    category: 'ceremonie',
    zone: 'places',
    period: 'apres-midi',
    dayLabel: '04 JANV',
    dayFullLabel: 'Lundi 4 janvier 2027',
    dayNumber: 3,
    timeSlot: '15h – 23h',
    location: 'Places historiques de Ouidah',
    imageUrl: ASSETS.danseuseOcre,
    featured: false,
    accessNote: 'Entrée libre',
  },
  {
    id: 'j3-village',
    title: 'Couvents, Village des festivités & Set DJ',
    description:
      'Médiation culturelle toute la journée dans les couvents Mami-Dan, Sakpata et au Temple des Pythons. Village des festivités dès 10h et Set DJ de 19h à 23h.',
    category: 'village',
    zone: 'village',
    period: 'soiree',
    dayLabel: '04 JANV',
    dayFullLabel: 'Lundi 4 janvier 2027',
    dayNumber: 3,
    timeSlot: '10h – 23h',
    location: 'Village des festivités & Couvents',
    imageUrl: ASSETS.artisteCaurisViolet,
    featured: false,
    accessNote: 'Entrée libre',
  },

  // ================= JOUR 4 — MARDI 5 JANVIER 2027 =================
  {
    id: 'j4-arene-gardiens',
    title: 'GARDIENS DE LA NUIT — Koku, Zangbéto',
    description:
      "Soirée dédiée aux gardiens traditionnels Koku et Zangbéto à l'Arène : prouesses chorégraphiques, tourbillons de raphia et chants de veille.",
    category: 'arene',
    zone: 'arene',
    period: 'soiree',
    dayLabel: '05 JANV',
    dayFullLabel: 'Mardi 5 janvier 2027',
    dayNumber: 4,
    timeSlot: '17h30 – 19h',
    location: "À l'Arène · Ouidah",
    imageUrl: ASSETS.vodunZangbeto,
    featured: true,
    vipPrice: 'VIP : 10 000 FCFA',
    accessNote: 'Gratuit dans la limite des places disponibles',
  },
  {
    id: 'j4-places',
    title: 'Places traditionnelles & Animations musicales nocturnes',
    description:
      'Place Maro (Egungun 16h–18h30), Esplanade du Fort Français (Zangbéto, Wuru, Atara 16h–18h30 ; animations musicales 21h–23h), Place Ninsouxwé (Danses traditionnelles 16h–18h30) et Forêt sacrée de Kpassè (15h–18h30).',
    category: 'ceremonie',
    zone: 'places',
    period: 'apres-midi',
    dayLabel: '05 JANV',
    dayFullLabel: 'Mardi 5 janvier 2027',
    dayNumber: 4,
    timeSlot: '15h – 23h',
    location: 'Places historiques de Ouidah',
    imageUrl: ASSETS.vodunOlobamandja,
    featured: false,
    accessNote: 'Entrée libre',
  },

  // ================= JOUR 5 — MERCREDI 6 JANVIER 2027 =================
  {
    id: 'j5-places-kpasse',
    title: 'Journée des Places & Nocturne à la Forêt sacrée de Kpassè',
    description:
      "Animations prolongées à la Forêt sacrée de Kpassè (Xeviosso, Hunvè, Kanbada, Koku, Gù de 15h à 23h), Place Maro (Egungun 16h–18h30), Esplanade du Fort Français (Zangbéto 16h–18h30 et animations musicales 21h–23h) et Place Ninsouxwé (16h–18h30).",
    category: 'ceremonie',
    zone: 'places',
    period: 'soiree',
    dayLabel: '06 JANV',
    dayFullLabel: 'Mercredi 6 janvier 2027',
    dayNumber: 5,
    timeSlot: '15h – 23h',
    location: 'Forêt sacrée de Kpassè & Places de Ouidah',
    imageUrl: ASSETS.vodunEgungunBeach,
    featured: false,
    accessNote: 'Entrée libre',
  },
  {
    id: 'j5-couvents-village',
    title: 'Visites des Couvents, Village des festivités & Set DJ',
    description:
      'Médiation culturelle dans les couvents Mami-Dan (Toligbé) et Sakpata (Zoungbodji) de 10h à 18h30, visite du Temple des Pythons (8h–19h), Village des festivités dès 10h et Set DJ 19h–23h.',
    category: 'village',
    zone: 'village',
    period: 'journee',
    dayLabel: '06 JANV',
    dayFullLabel: 'Mercredi 6 janvier 2027',
    dayNumber: 5,
    timeSlot: '10h – 23h',
    location: 'Couvents & Village des festivités',
    imageUrl: ASSETS.artisteIndigo,
    featured: false,
    accessNote: 'Entrée libre (Temple des Pythons : 2 000 FCFA)',
  },

  // ================= JOUR 6 — JEUDI 7 JANVIER 2027 =================
  {
    id: 'j6-arene-egungun',
    title: 'ESPRITS DES ANCÊTRES — Egungun',
    description:
      "Grand rendez-vous nocturne à l'Arène consacré aux Egungun, revenants parés d'étoffes brodées, de perles et de cauris célébrant le lien sacré avec les ancêtres.",
    category: 'arene',
    zone: 'arene',
    period: 'soiree',
    dayLabel: '07 JANV',
    dayFullLabel: 'Jeudi 7 janvier 2027',
    dayNumber: 6,
    timeSlot: '19h – 21h',
    location: "À l'Arène · Ouidah",
    imageUrl: ASSETS.vodunOlobamandja,
    featured: true,
    vipPrice: 'VIP : 20 000 FCFA',
    accessNote: 'Gratuit dans la limite des places disponibles',
  },
  {
    id: 'j6-nuit-bourian',
    title: 'Nocturnes des Places & Animations Bourian au Temple des Pythons',
    description:
      'Grande nuit festive dans tout Ouidah : Percussions Gbon et Gangan à la Place Maro (19h–23h), animations musicales au Fort Français (21h–23h), danses à la Place Ninsouxwé (21h–23h), Forêt sacrée de Kpassè (15h–23h), Animations Bourian au Temple des Pythons (21h–23h) et Set DJ au Village (21h–23h).',
    category: 'danse',
    zone: 'places',
    period: 'soiree',
    dayLabel: '07 JANV',
    dayFullLabel: 'Jeudi 7 janvier 2027',
    dayNumber: 6,
    timeSlot: '19h – 23h',
    location: 'Place Maro, Fort Français, Ninsouxwé, Kpassè & Temple des Pythons',
    imageUrl: ASSETS.danseuseTurquoise,
    featured: false,
    accessNote: 'Entrée libre · Temple des Pythons 2 000 FCFA',
  },

  // ================= JOUR 7 — VENDREDI 8 JANVIER 2027 =================
  {
    id: 'j7-arene-ceremonie',
    title: 'GRANDE CÉRÉMONIE VODUN & Les Voix du Patrimoine',
    description:
      "Moment solennel majeur des Vodun Days à l'Arène : Grande Cérémonie Vodun suivie du spectacle musical « Les Voix du Patrimoine », réunissant dignitaires, chants sacrés et grandes voix.",
    category: 'arene',
    zone: 'arene',
    period: 'soiree',
    dayLabel: '08 JANV',
    dayFullLabel: 'Vendredi 8 janvier 2027',
    dayNumber: 7,
    timeSlot: 'Dès 19h',
    location: "À l'Arène · Ouidah",
    imageUrl: ASSETS.angeliqueKidjo,
    featured: true,
    vipPrice: 'VIP : 10 000 FCFA',
    accessNote: 'Gratuit dans la limite des places disponibles',
  },
  {
    id: 'j7-places-couvents',
    title: 'Places, Couvents & Set DJ tardif au Village',
    description:
      'Place Maro (Egungun 16h–18h30), Esplanade du Fort Français (16h–18h30), Place Ninsouxwé (16h–18h30), Forêt sacrée de Kpassè (15h–18h30), visites des Couvents (10h–18h30), puis Set DJ dès 22h au Village des festivités.',
    category: 'concert',
    zone: 'village',
    period: 'soiree',
    dayLabel: '08 JANV',
    dayFullLabel: 'Vendredi 8 janvier 2027',
    dayNumber: 7,
    timeSlot: '10h – tard (Set DJ dès 22h)',
    location: 'Places, Couvents & Village des festivités',
    imageUrl: ASSETS.davido,
    featured: false,
    accessNote: 'Entrée libre',
  },

  // ================= JOUR 8 — SAMEDI 9 JANVIER 2027 =================
  {
    id: 'j8-arene-apotheose',
    title: 'APOTHÉOSE — Grand spectacle de clôture',
    description:
      "Bouquet final des Vodun Days 2027 à l'Arène : un grand spectacle de clôture réunissant les figures emblématiques du Vodun, les percussions, les danses et la création contemporaine.",
    category: 'arene',
    zone: 'arene',
    period: 'apres-midi',
    dayLabel: '09 JANV',
    dayFullLabel: 'Samedi 9 janvier 2027',
    dayNumber: 8,
    timeSlot: 'Dès 16h',
    location: "À l'Arène · Ouidah",
    imageUrl: ASSETS.angeliqueKidjoStage,
    featured: true,
    vipPrice: 'VIP : 20 000 FCFA',
    accessNote: 'Gratuit dans la limite des places disponibles',
  },
  {
    id: 'j8-cloture-village',
    title: 'Danses à la Place Ninsouxwé & Soirée de clôture au Village',
    description:
      "Dernière journée dans les Places et Couvents, prolongée en soirée par les danses traditionnelles à la Place Ninsouxwé (21h–23h) et la grande Soirée de clôture avec Set DJ au Village des festivités (19h–23h).",
    category: 'concert',
    zone: 'village',
    period: 'soiree',
    dayLabel: '09 JANV',
    dayFullLabel: 'Samedi 9 janvier 2027',
    dayNumber: 8,
    timeSlot: '19h – 23h',
    location: 'Place Ninsouxwé & Village des festivités',
    imageUrl: ASSETS.artisteTurbanRouge,
    featured: false,
    accessNote: 'Entrée libre',
  },
];

export const ARTIST_SHOWCASE: ArtistShowcase[] = [
  {
    id: 'art-scene-1',
    name: 'Voix & patrimoine du Bénin',
    role: 'Grande scène musicale · Ouidah',
    edition: 'Éditions Vodun Days · Ouidah',
    imageUrl: ASSETS.angeliqueKidjo,
    caption:
      'Des performances vibrantes célébrant le patrimoine musical du Bénin devant des milliers de spectateurs.',
  },
  {
    id: 'art-scene-2',
    name: 'Concert nocturne sur le littoral',
    role: 'Afrobeats & musiques contemporaines',
    edition: 'Vodun Days · Grande scène',
    imageUrl: ASSETS.davido,
    caption:
      'Énergie collective sous les projecteurs de la scène côtière de Ouidah, réunissant la jeunesse africaine et internationale.',
  },
  {
    id: 'art-scene-cauris',
    name: 'Créations contemporaines & Voix du Bénin',
    role: 'Scène fusion traditions & musiques actuelles',
    edition: 'Vodun Days · Ouidah',
    imageUrl: ASSETS.artisteCaurisRouge,
    caption:
      'Costumes ornés de cauris, rythmes ancestraux et productions contemporaines au cœur des soirées musicales.',
  },
  {
    id: 'art-internationale',
    name: 'Invités internationaux & Diaspora',
    role: 'Dialogue artistique entre Ouidah et le monde',
    edition: 'Vodun Days · Grande scène',
    imageUrl: ASSETS.artisteInternationale,
    caption:
      'Les artistes internationaux et de la diaspora afro-descendante rejoignent la scène de Ouidah pour des concerts mémorables.',
  },
  {
    id: 'art-turban',
    name: 'Scène urbaine & Reggae-Afro',
    role: 'Performances live sur le littoral atlantique',
    edition: 'Vodun Days · Ouidah',
    imageUrl: ASSETS.artisteTurbanRouge,
    caption:
      'Énergie scénique et communion avec le public lors des concerts nocturnes face à l’océan.',
  },
  {
    id: 'art-indigo',
    name: 'Voix & rythmes du patrimoine',
    role: 'Concerts live · Traditions revisitées',
    edition: 'Vodun Days · Ouidah',
    imageUrl: ASSETS.artisteIndigo,
    caption:
      'Un pont vivant entre chants patrimoniaux, percussions et esthétiques musicales d’aujourd’hui.',
  },
];

export const SEED_MEDIA_ITEMS: MediaItem[] = [
  // Ouidah & Patrimoine
  {
    id: 'media-ouidah-porte',
    title: 'La Porte du Non-Retour en fête à Ouidah',
    caption:
      'Vue aérienne de la plage de Ouidah et de la Porte du Non-Retour aux couleurs du Bénin et des Vodun Days, entourée d’une foule venue du monde entier.',
    mediaType: 'photo',
    category: 'ouidah',
    editionYear: '2026',
    url: ASSETS.porteNonRetour,
    thumbnailUrl: ASSETS.porteNonRetour,
    duration: '',
    credit: 'Photothèque Vodun Days · Ouidah',
  },
  // Cérémonies & Vodun
  {
    id: 'media-vodun-beach',
    title: 'Parure cérémonielle Egungun sur le littoral',
    caption:
      "Sortie d'un Egungun vêtu d'étoffes dorées, rouges et bleues rehaussées de cauris sous les cocotiers de Ouidah — visuel emblématique du programme officiel 2027.",
    mediaType: 'photo',
    category: 'ceremonies',
    editionYear: '2026',
    url: ASSETS.vodunEgungunBeach,
    thumbnailUrl: ASSETS.vodunEgungunBeach,
    duration: '',
    credit: 'Photothèque Vodun Days · Ouidah',
  },
  {
    id: 'media-vodun-zangbeto',
    title: 'Zangbéto, gardien traditionnel en raphia tricolore',
    caption:
      'Figure majestueuse du Zangbéto paré de fibres de raphia blanches, rouges et or lors des animations sur l’Esplanade du Fort Français.',
    mediaType: 'photo',
    category: 'ceremonies',
    editionYear: '2026',
    url: ASSETS.vodunZangbeto,
    thumbnailUrl: ASSETS.vodunZangbeto,
    duration: '',
    credit: 'Photothèque Vodun Days · Ouidah',
  },
  {
    id: 'media-vodun-crimson',
    title: 'Danse tourbillonnante d’un Egungun devant le public',
    caption:
      'Envolée de velours et de broderies rouges et pailletées lors d’une sortie d’Egungun sur la Place Maro.',
    mediaType: 'photo',
    category: 'ceremonies',
    editionYear: '2025',
    url: ASSETS.vodunEgungunCrimson,
    thumbnailUrl: ASSETS.vodunEgungunCrimson,
    duration: '',
    credit: 'Photothèque Vodun Days · Ouidah',
  },
  {
    id: 'media-vodun-olobamandja',
    title: 'Egungun Olobamandja face aux tribunes',
    caption:
      'Costume brodé de perles bleues et blanches saluant les spectateurs massés dans les gradins de Ouidah.',
    mediaType: 'photo',
    category: 'ceremonies',
    editionYear: '2025',
    url: ASSETS.vodunOlobamandja,
    thumbnailUrl: ASSETS.vodunOlobamandja,
    duration: '',
    credit: 'Photothèque Vodun Days · Ouidah',
  },
  {
    id: 'media-vodun-procession',
    title: 'Procession sacrée, cauris et percussions rituelles',
    caption:
      'Cortège traditionnel accompagné des maîtres percussionnistes et porteurs de parures de cauris au cœur de la ville historique.',
    mediaType: 'photo',
    category: 'ceremonies',
    editionYear: '2024',
    url: ASSETS.vodunProcession,
    thumbnailUrl: ASSETS.vodunProcession,
    duration: '',
    credit: 'Photothèque Vodun Days · Ouidah',
  },
  {
    id: 'media-vodun-mask',
    title: 'Détail d’un masque cérémoniel brodé de cauris',
    caption:
      'Gros plan sur la virtuosité artisanale des coiffes et franges multicolores mêlant cauris, perles et étoffes rituelles.',
    mediaType: 'photo',
    category: 'ceremonies',
    editionYear: '2024',
    url: ASSETS.vodunMask,
    thumbnailUrl: ASSETS.vodunMask,
    duration: '',
    credit: 'Photothèque Vodun Days · Ouidah',
  },
  {
    id: 'media-vodun-sand',
    title: 'Broderies et étoffes Egungun sur le sable de Ouidah',
    caption:
      'Détail des panneaux textiles brodés et perlés en mouvement lors des cérémonies en plein air.',
    mediaType: 'photo',
    category: 'ceremonies',
    editionYear: '2025',
    url: ASSETS.vodunEgungunSand,
    thumbnailUrl: ASSETS.vodunEgungunSand,
    duration: '',
    credit: 'Photothèque Vodun Days · Ouidah',
  },

  // Danses traditionnelles
  {
    id: 'media-danseuse-turquoise',
    title: 'Chorégraphie traditionnelle en pagne turquoise',
    caption:
      'Grâce gestuelle et expression chorégraphique d’une danseuse béninoise lors des animations de la Place Ninsouxwé.',
    mediaType: 'photo',
    category: 'danses',
    editionYear: '2026',
    url: ASSETS.danseuseTurquoise,
    thumbnailUrl: ASSETS.danseuseTurquoise,
    duration: '',
    credit: 'Photothèque Vodun Days · Ouidah',
  },
  {
    id: 'media-danseuse-ocre',
    title: 'Danse pieds nus sur le sable de Ouidah',
    caption:
      'Rythmes ancestraux et mouvement libre lors d’une représentation de danses traditionnelles en plein air.',
    mediaType: 'photo',
    category: 'danses',
    editionYear: '2025',
    url: ASSETS.danseuseOcre,
    thumbnailUrl: ASSETS.danseuseOcre,
    duration: '',
    credit: 'Photothèque Vodun Days · Ouidah',
  },

  // Concerts & Scènes
  {
    id: 'media-art-scene-1',
    title: 'Grande scène musicale des Vodun Days',
    caption:
      'Prestation vibrante célébrant le patrimoine musical du Bénin sur la grande scène de Ouidah.',
    mediaType: 'photo',
    category: 'artistes',
    editionYear: '2026',
    url: ASSETS.angeliqueKidjo,
    thumbnailUrl: ASSETS.angeliqueKidjo,
    duration: '',
    credit: 'Photothèque Vodun Days · Concerts',
  },
  {
    id: 'media-art-scene-2',
    title: 'Communion scénique avec le public de Ouidah',
    caption:
      'Instantané d’un moment de partage intense face à la foule réunie à Ouidah.',
    mediaType: 'photo',
    category: 'artistes',
    editionYear: '2026',
    url: ASSETS.angeliqueKidjoStage,
    thumbnailUrl: ASSETS.angeliqueKidjoStage,
    duration: '',
    credit: 'Photothèque Vodun Days · Concerts',
  },
  {
    id: 'media-art-scene-3',
    title: 'Concert nocturne sous les lumières rouge et or',
    caption:
      'Ambiance électrique sur la scène côtière de Ouidah lors des soirées musicales des Vodun Days.',
    mediaType: 'photo',
    category: 'artistes',
    editionYear: '2025',
    url: ASSETS.davido,
    thumbnailUrl: ASSETS.davido,
    duration: '',
    credit: 'Photothèque Vodun Days · Concerts',
  },
  {
    id: 'media-art-cauris-rouge',
    title: 'Costume de scène rouge brodé de cauris',
    caption:
      'Alliance saisissante entre esthétique royale béninoise, cape rouge ornée de cauris et mise en scène contemporaine.',
    mediaType: 'photo',
    category: 'artistes',
    editionYear: '2026',
    url: ASSETS.artisteCaurisRouge,
    thumbnailUrl: ASSETS.artisteCaurisRouge,
    duration: '',
    credit: 'Photothèque Vodun Days · Concerts',
  },
  {
    id: 'media-art-turban-rouge',
    title: 'Performance live sous les projecteurs de l’Arène',
    caption:
      'Présence scénique et élégance contemporaine lors des soirées musicales des Vodun Days.',
    mediaType: 'photo',
    category: 'artistes',
    editionYear: '2025',
    url: ASSETS.artisteTurbanRouge,
    thumbnailUrl: ASSETS.artisteTurbanRouge,
    duration: '',
    credit: 'Photothèque Vodun Days · Concerts',
  },
  {
    id: 'media-art-cauris-violet',
    title: 'Création musicale nocturne sur la scène côtière',
    caption:
      'Hommage vocal et gestuel au patrimoine béninois en tenue rouge-brique parée de cauris.',
    mediaType: 'photo',
    category: 'artistes',
    editionYear: '2025',
    url: ASSETS.artisteCaurisViolet,
    thumbnailUrl: ASSETS.artisteCaurisViolet,
    duration: '',
    credit: 'Photothèque Vodun Days · Concerts',
  },
  {
    id: 'media-art-indigo',
    title: 'Échange avec le public en tenue indigo et corail',
    caption:
      'Un moment de partage musical entre tradition vestimentaire et groove contemporain.',
    mediaType: 'photo',
    category: 'artistes',
    editionYear: '2024',
    url: ASSETS.artisteIndigo,
    thumbnailUrl: ASSETS.artisteIndigo,
    duration: '',
    credit: 'Photothèque Vodun Days · Concerts',
  },
  {
    id: 'media-art-internationale',
    title: 'Artiste invitée internationale sur la scène des Vodun Days',
    caption:
      'Le rayonnement international des Vodun Days attire des artistes de renommée mondiale sur la plage de Ouidah.',
    mediaType: 'photo',
    category: 'artistes',
    editionYear: '2025',
    url: ASSETS.artisteInternationale,
    thumbnailUrl: ASSETS.artisteInternationale,
    duration: '',
    credit: 'Photothèque Vodun Days · Concerts',
  },
  {
    id: 'media-art-floral',
    title: 'Chant live sur la grande scène atlantique',
    caption:
      'Soirée musicale en plein air mêlant sonorités ouest-africaines et scénographie lumineuse.',
    mediaType: 'photo',
    category: 'artistes',
    editionYear: '2024',
    url: ASSETS.artisteFloral,
    thumbnailUrl: ASSETS.artisteFloral,
    duration: '',
    credit: 'Photothèque Vodun Days · Concerts',
  },

  // Vidéos officielles
  {
    id: 'media-vid-aftermovie',
    title: 'Aftermovie officiel — Vodun Days à Ouidah',
    caption:
      'Revivez en vidéo l’intensité des cérémonies traditionnelles, la ferveur de la Porte du Non-Retour et les grands concerts.',
    mediaType: 'video',
    category: 'ouidah',
    editionYear: '2026',
    url: 'https://linktr.ee/vodundays',
    thumbnailUrl: ASSETS.porteNonRetour,
    duration: '03:45',
    credit: 'Chaîne officielle Vodun Days',
  },
  {
    id: 'media-vid-egungun',
    title: 'Reportage — Les sorties d’Egungun et de Zangbéto',
    caption:
      'Immersion filmée au cœur de la Place Maro et de l’Esplanade du Fort Français auprès des gardiens du patrimoine.',
    mediaType: 'video',
    category: 'ceremonies',
    editionYear: '2025',
    url: 'https://linktr.ee/vodundays',
    thumbnailUrl: ASSETS.vodunZangbeto,
    duration: '04:18',
    credit: 'Chaîne officielle Vodun Days',
  },
];

export const SEED_ARTICLES: Article[] = [
  {
    id: 'art-programme-2027',
    title: 'Vodun Days 2027 : découvrez le programme officiel du 2 au 9 janvier à Ouidah',
    excerpt:
      "Huit jours de célébrations à Ouidah entre Places traditionnelles, Couvents, Village des festivités et sept grands spectacles à l'Arène.",
    body: "L'édition 2027 des Vodun Days s'étend sur huit journées complètes, du samedi 2 au samedi 9 janvier 2027 à Ouidah. Pensée pour offrir une immersion progressive dans les arts, la culture et la spiritualité Vodun, la programmation s'articule autour de quatre grands univers : Les Places (Place Maro, Esplanade du Fort Français, Place Ninsouxwé et Forêt sacrée de Kpassè), Les Couvents (Couvent Mami-Dan de Toligbé, Couvent Sakpata de Zoungbodji et Temple des Pythons), l'Arène et le Village des festivités.\n\nChaque fin d'après-midi ou soirée, l'Arène accueille des créations emblématiques : Vodun Sunset (2 janv.), Terre Sacrée (3 janv.), Feu du Ciel (4 janv.), Gardiens de la Nuit (5 janv.), Esprits des Ancêtres (7 janv.), la Grande Cérémonie Vodun suivie des Voix du Patrimoine (8 janv.) et le grand spectacle de clôture Apothéose (9 janv.).\n\nL'événement reste gratuit et ouvert à tous. Pour les visiteurs souhaitant un placement privilégié à l'Arène, des places VIP (10 000 ou 20 000 FCFA selon le spectacle) sont proposées sur boutique.vodundays.bj, tandis que la visite médiée du Temple des Pythons est fixée à 2 000 FCFA.",
    category: 'annonce',
    publishedDate: 'Décembre 2026',
    imageUrl: ASSETS.porteNonRetour,
    author: 'Rédaction Vodun Days',
    status: 'published',
  },
  {
    id: 'art-arene-spectacles',
    title: "À l'Arène : de Vodun Sunset à l'Apothéose, sept soirées d'exception",
    excerpt:
      'Sakpata, Xeviosso, Koku, Zangbéto, Egungun et Les Voix du Patrimoine : zoom sur la programmation scénique nocturne de Ouidah.',
    body: "Véritable cœur battant des soirées des Vodun Days, l'Arène de Ouidah propose en janvier 2027 une dramaturgie en sept actes rendant hommage aux grandes figures de la cosmogonie et du patrimoine béninois.\n\nDès le samedi 2 janvier à 17h30, Vodun Sunset lance les festivités. Les jours suivants mettent successivement en lumière Terre Sacrée (Sakpata, Dawetin et Kanbada), Feu du Ciel (Xeviosso), Gardiens de la Nuit (Koku et Zangbéto) et Esprits des Ancêtres (Egungun le jeudi 7 janvier de 19h à 21h).\n\nLe vendredi 8 janvier dès 19h marque la Grande Cérémonie Vodun prolongée par le spectacle Les Voix du Patrimoine, avant le point d'orgue Apothéose le samedi 9 janvier dès 16h.",
    category: 'article',
    publishedDate: 'Décembre 2026',
    imageUrl: ASSETS.vodunEgungunBeach,
    author: 'Pôle Culture & Patrimoine',
    status: 'published',
  },
  {
    id: 'art-couvents-mediation',
    title: 'Visites et médiation : ouvrir les couvents et places dans le respect des rites',
    excerpt:
      'Les couvents Mami-Dan de Toligbé, Sakpata de Zoungbodji et le Temple des Pythons accueillent les visiteurs de 8h à 19h avec médiateurs dédiés.',
    body: "Au-delà des grands spectacles, les Vodun Days accordent une place centrale à la compréhension et à la transmission. Du 2 au 9 janvier 2027, des parcours de visite et de médiation culturelle sont organisés au Couvent Mami-Dan de Toligbé (10h–18h30), au Couvent Sakpata de Zoungbodji (10h–18h30) et au Temple des Pythons (8h–19h).\n\nDes animations rituelles y sont présentées chaque matin (10h–12h30) et fin d'après-midi (16h–18h30), complétées par une nocturne Bourian au Temple des Pythons le jeudi 7 janvier de 21h à 23h. Les visiteurs sont invités à respecter les consignes des médiateurs et des dignitaires sur l'ensemble des sites.",
    category: 'article',
    publishedDate: 'Novembre 2026',
    imageUrl: ASSETS.vodunZangbeto,
    author: 'Cellule Médiation Patrimoniale',
    status: 'published',
  },
  {
    id: 'art-communique-acces',
    title: 'Communiqué — Accès libre, visites et billetterie VIP pour les Vodun Days 2027',
    excerpt:
      'Toutes les informations pratiques officielles concernant la gratuité des sites, le tarif du Temple des Pythons et la boutique VIP.',
    body: "Les organisateurs des Vodun Days confirment que l'ensemble des animations sur les Places (Place Maro, Esplanade du Fort Français, Place Ninsouxwé, Forêt sacrée de Kpassè), les visites des couvents Mami-Dan et Sakpata, le Village des festivités ainsi que l'accès général aux spectacles de l'Arène sont gratuits et ouverts à tous du 2 au 9 janvier 2027.\n\nDeux dispositions spécifiques s'appliquent : l'entrée payante au Temple des Pythons au tarif de 2 000 FCFA, et la mise à disposition de places VIP à l'Arène sur boutique.vodundays.bj (20 000 FCFA pour Vodun Sunset, Esprits des Ancêtres et Apothéose ; 10 000 FCFA pour Terre Sacrée, Feu du Ciel, Gardiens de la Nuit et la Grande Cérémonie Vodun).",
    category: 'communique',
    publishedDate: 'Décembre 2026',
    imageUrl: ASSETS.angeliqueKidjo,
    author: 'Service Communication & Presse',
    status: 'published',
  },
];

export const SEED_PRESS_DOCS: PressDocument[] = [
  {
    id: 'doc-programme-officiel-2027',
    title: 'Programme officiel — Vodun Days 2027 (02 au 09 janvier)',
    summary:
      'Document officiel complet en 11 pages : calendrier jour par jour des Places, Couvents, Arène, Village des festivités ainsi que les modalités d’accès et tarifs VIP.',
    docType: 'programme',
    fileFormat: 'PDF',
    fileSize: 'Document officiel',
    publishedDate: 'Décembre 2026',
    downloadUrl: OFFICIAL_PROGRAM_PDF,
    official: true,
  },
  {
    id: 'doc-dossier-presse-2027',
    title: 'Dossier de presse de présentation — Vodun Days à Ouidah',
    summary:
      'Présentation institutionnelle de la manifestation, repères sur le patrimoine Vodun, sites clés de Ouidah et temps forts de la programmation.',
    docType: 'dossier',
    fileFormat: 'TXT / Synthèse',
    fileSize: 'Synthèse presse',
    publishedDate: 'Décembre 2026',
    downloadUrl: '',
  },
  {
    id: 'doc-communique-tarifs',
    title: 'Communiqué — Accès libre, Temple des Pythons & Billetterie VIP',
    summary:
      'Fiche récapitulative des modalités d’entrée gratuites, du droit d’accès au Temple des Pythons (2 000 FCFA) et des tarifs VIP à l’Arène.',
    docType: 'communique',
    fileFormat: 'TXT / Communiqué',
    fileSize: 'Note presse',
    publishedDate: 'Décembre 2026',
    downloadUrl: '',
  },
  {
    id: 'doc-note-accreditation',
    title: 'Note d’information — Accréditations médias & captation',
    summary:
      'Procédure de pré-demande d’accréditation pour journalistes, photographes et équipes audiovisuelles souhaitant couvrir les Vodun Days à Ouidah.',
    docType: 'accreditation',
    fileFormat: 'TXT / Note',
    fileSize: 'Guide médias',
    publishedDate: 'Décembre 2026',
    downloadUrl: '',
  },
];

export const EDITION_ARCHIVES: EditionArchive[] = [
  {
    year: '2026',
    eraLabel: 'Vodun Days · 3e édition',
    theme: 'Rayonnement international, patrimoine vivant et grandes scènes de Ouidah',
    dates: 'Janvier 2026',
    location: 'Ouidah, République du Bénin',
    summary:
      "L'édition 2026 a consolidé la stature internationale des Vodun Days en rassemblant des dizaines de milliers de festivaliers autour de la Porte du Non-Retour, des couvents de Ouidah, des conférences patrimoniales et de concerts mémorables.",
    highlights: [
      'Affluence record sur la plage de la Porte du Non-Retour et dans les places historiques de Ouidah',
      'Déploiement des sorties majeures d’Egungun, Zangbéto, Sakpata et Mami-Dan avec médiation culturelle',
      'Programmation musicale d’envergure associant icônes béninoises et artistes de la diaspora',
    ],
    conferences: [
      'Table ronde sur la transmission du patrimoine immatériel Vodun et la médiation auprès des jeunes générations',
      'Rencontres autour de l’architecture sacrée des couvents et de la valorisation touristique de Ouidah',
    ],
    artists: [
      'Grandes voix du Bénin & invités internationaux',
      'Scène béninoise contemporaine & Voix du Patrimoine',
      'Ensembles de danses traditionnelles de la Place Ninsouxwé',
    ],
    imageUrl: ASSETS.porteNonRetour,
    galleryImages: [
      ASSETS.porteNonRetour,
      ASSETS.vodunEgungunBeach,
      ASSETS.angeliqueKidjo,
      ASSETS.danseuseTurquoise,
      ASSETS.vodunZangbeto,
      ASSETS.artisteCaurisRouge,
    ],
    note: 'Archives photographiques et synthèse éditoriale de l’édition 2026 — structure extensible pour les prochaines éditions.',
  },
  {
    year: '2025',
    eraLabel: 'Vodun Days · 2e édition',
    theme: 'Dialogue entre spiritualité ancestrale, création artistique et scènes afro-contemporaines',
    dates: '9 – 11 janvier 2025',
    location: 'Ouidah, République du Bénin',
    summary:
      "Deuxième grande édition sous le format Vodun Days, marquée par une montée en puissance de la scénographie, la diversité des sorties rituelles et des concerts géants réunissant scènes africaines et internationales face à l'océan Atlantique.",
    highlights: [
      'Grande cérémonie du 10 janvier rassemblant les dignitaires et couvents de tout le Bénin',
      'Spectacles d’Egungun (Olobamandja) et danses traditionnelles sur les places réaménagées',
      'Concerts nocturnes géants attirant un public international sur la plage de Ouidah',
    ],
    conferences: [
      'Colloque sur les liens culturels entre le Bénin et les diasporas afro-descendantes',
      'Ateliers de découverte des textiles d’appliqué, cauris et arts rituels béninois',
    ],
    artists: [
      'Scène Afrobeats & concerts nocturnes',
      'Invités internationaux & scène Afropop',
      'Troupes traditionnelles Zangbéto & Egungun',
    ],
    imageUrl: ASSETS.davido,
    galleryImages: [
      ASSETS.davido,
      ASSETS.vodunOlobamandja,
      ASSETS.vodunEgungunCrimson,
      ASSETS.danseuseOcre,
      ASSETS.artisteTurbanRouge,
      ASSETS.artisteInternationale,
    ],
    note: 'Rétrospective illustrée de l’édition 2025 des Vodun Days à Ouidah.',
  },
  {
    year: '2024',
    eraLabel: 'Vodun Days · 1re édition',
    theme: 'Naissance du format Vodun Days — Une nouvelle ère culturelle pour Ouidah',
    dates: '9 – 10 janvier 2024',
    location: 'Ouidah, République du Bénin',
    summary:
      "L'édition inaugurale des Vodun Days en janvier 2024 a réinventé la célébration nationale du 10 janvier en un grand festival pluridisciplinaire alliant respect des couvents, valorisation patrimoniale et concerts de dimension internationale.",
    highlights: [
      'Lancement officiel de la marque culturelle « Vodun Days » à Ouidah',
      'Mise en valeur de l’itinéraire patrimonial : Place Maro, Fort Français, Forêt sacrée de Kpassè et Porte du Non-Retour',
      'Première édition du Village des festivités et des scènes musicales côtières',
    ],
    conferences: [
      'Présentation de la vision culturelle et patrimoniale des Vodun Days',
      'Médiations publiques sur les significations des masques, percussions et chants sacrés',
    ],
    artists: [
      'Voix et percussions traditionnelles du Bénin',
      'Scène musicale béninoise & ouest-africaine',
      'Cortèges Egungun & gardiens des couvents',
    ],
    imageUrl: ASSETS.vodunProcession,
    galleryImages: [
      ASSETS.vodunProcession,
      ASSETS.vodunMask,
      ASSETS.artisteIndigo,
      ASSETS.artisteFloral,
    ],
    note: 'Mémoire fondatrice de la première édition des Vodun Days (janvier 2024).',
  },
  {
    year: '2021',
    eraLabel: 'Archives · Fête nationale du Vodun',
    theme: 'Célébrations du 10 janvier — Résilience des traditions et mémoire de Ouidah',
    dates: '10 janvier 2021',
    location: 'Ouidah, République du Bénin',
    summary:
      "Inscrite dans la continuité historique de la Fête nationale du Vodun instaurée au Bénin, l'édition 2021 à Ouidah a perpétué les cérémonies traditionnelles, les prières pour la paix et les sorties rituelles sur le littoral.",
    highlights: [
      'Maintien des cérémonies officielles du 10 janvier avec les dignitaires et gardiens des couvents',
      'Sorties traditionnelles de Zangbéto et d’Egungun dans les quartiers historiques de Ouidah',
      'Temps de recueillement et de valorisation des sites mémoriels',
    ],
    conferences: [
      'Rencontres communautaires autour de la préservation des couvents et de la transmission orale',
    ],
    artists: [
      'Ensembles de percussions Gbon et Gangan',
      'Chœurs et danseurs traditionnels de l’Atlantique',
    ],
    imageUrl: ASSETS.vodunEgungunSand,
    galleryImages: [ASSETS.vodunEgungunSand, ASSETS.vodunZangbeto, ASSETS.danseuseOcre],
    note: 'Notice d’archive dédiée à la mémoire des célébrations antérieures au format Vodun Days (2019–2021).',
  },
  {
    year: '2020',
    eraLabel: 'Archives · Fête nationale du Vodun',
    theme: 'Ouidah, carrefour des cultures Vodun et de la diaspora',
    dates: '10 janvier 2020',
    location: 'Ouidah, République du Bénin',
    summary:
      "L'édition 2020 de la Fête du Vodun a réuni sur la plage de Ouidah dignitaires, couvents, chercheurs et voyageurs venus découvrir les expressions rituelles et musicales du sud-Bénin.",
    highlights: [
      'Rassemblement des couvents et adeptes autour de la Porte du Non-Retour',
      'Animations de danses traditionnelles Akonhoun, Adja et percussions rituelles',
      'Accueil de délégations culturelles et touristiques nationales et internationales',
    ],
    conferences: [
      'Échanges culturels sur l’histoire de Ouidah et les routes du patrimoine',
    ],
    artists: [
      'Troupes chorégraphiques traditionnelles de Ouidah',
      'Maîtres tambours et chants responsoriaux',
    ],
    imageUrl: ASSETS.vodunMask,
    galleryImages: [ASSETS.vodunMask, ASSETS.vodunProcession, ASSETS.danseuseTurquoise],
    note: 'Notice d’archive documentaire — Fête nationale du Vodun à Ouidah (2020).',
  },
  {
    year: '2019',
    eraLabel: 'Archives · Fête nationale du Vodun',
    theme: 'Patrimoine vivant et ferveur populaire du 10 janvier',
    dates: '10 janvier 2019',
    location: 'Ouidah, République du Bénin',
    summary:
      "Point d'ancrage de la mémoire récente, la célébration de janvier 2019 a illustré l'attachement profond des populations et des couvents de Ouidah à la transmission vivante des traditions Vodun.",
    highlights: [
      'Processions solennelles des couvents dans le centre historique et vers le littoral',
      'Sorties emblématiques de Zangbéto et parades d’Egungun saluées par le public',
      'Valorisation des savoir-faire artisanaux, textiles et musiques patrimoniales',
    ],
    conferences: [
      'Causeries culturelles et médiations autour des symboles Vodun',
    ],
    artists: [
      'Percussionnistes traditionnels de Ouidah',
      'Groupes vocaux et danses patrimoniales du Bénin',
    ],
    imageUrl: ASSETS.vodunZangbeto,
    galleryImages: [ASSETS.vodunZangbeto, ASSETS.vodunEgungunCrimson, ASSETS.porteNonRetour],
    note: 'Notice d’archive documentaire — Fête nationale du Vodun à Ouidah (2019).',
  },
];
