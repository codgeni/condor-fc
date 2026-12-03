import { playersDB } from './playersDB';

/**
 * =====================================================================
 * CONDOR ÉCOLE DE FOOTBALL — SOURCE DE DONNÉES STATIQUE (MANUELLE)
 * =====================================================================
 * Toutes les données du site (matchs, actualités, vidéos, équipes,
 * staff, historique, trophées, stages, boutique, textes et images)
 * sont gérées directement dans le code :
 *  - Ce fichier : src/lib/dataService.ts
 *  - Joueurs    : src/lib/playersDB.ts
 *  - Slider     : src/components/HeroSlider.tsx
 */

export interface MatchItem {
  id?: number | string;
  opponent: string;
  home_team?: string;
  match_date: string; // YYYY-MM-DD or formatted string
  match_time: string; // HH:MM or formatted string
  location: string;
  competition: string;
  opponent_logo?: string;
  home_team_logo?: string;
}

export interface MatchConfig extends MatchItem {
  no_matches_now: boolean;
  is_active?: boolean;
  extra_matches?: MatchItem[];
}

export interface TrophyItem {
  id: string;
  title: string;
  edition: string;
  date: string;
  rank: string;
  isGold?: boolean;
  is_gold?: boolean;
  badge: string;
  venue: string;
  stats: string;
  desc: string;
  image?: string;
  order?: number;
  created_at?: string;
}

export interface VideoItem {
  id?: number | string;
  title: string;
  url: string;
  category: 'Résumé des matchs' | 'En coulisse' | 'Interviews & Conférences' | 'Highlights' | string;
  duration?: string;
  thumbnail?: string;
  tag?: string;
  description?: string;
  format?: '16:9' | '9:16' | string;
  platform?: 'youtube' | 'tiktok' | 'other' | string;
  created_at?: string;
}

export interface StageSession {
  id?: number | string;
  title: string;
  dates: string;
  categories: string;
  price: string;
  time_schedule: string;
  description: string;
  is_active: boolean;
  created_at?: string;
}

export interface ShopProduct {
  id: string;
  title: string;
  category: 'match' | 'training' | 'accessories';
  category_label?: string;
  subtitle?: string;
  price?: number;
  formatted_price?: string;
  tag?: string;
  tag_bg?: string;
  img: string;
  badge_text?: string;
  description: string;
  highlights?: string[];
  sizes?: string[];
  is_available?: boolean;
  created_at?: string;
}

export interface ShopOrder {
  id: string | number;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  product_id?: string;
  product_title: string;
  product_img?: string;
  size: string;
  quantity: number;
  flocage_name?: string;
  flocage_number?: string;
  delivery_address?: string;
  notes?: string;
  status: 'En attente' | 'Contacté' | 'Confirmé' | 'Prêt / Livré' | 'Annulé';
  created_at?: string;
}

export interface PlayerData {
  id: string;
  name: string;
  pos: string;
  num: number;
  img: string;
  detail_img?: string;
  detailImg?: string;
  category: string;
  categories?: string[];
  role?: string;
  filter?: string;
  height?: string;
  weight?: string;
  foot?: string;
  nationality?: string;
  pob?: string;
  dob?: string;
  bio?: string;
  matches?: number;
  goals?: number;
  assists?: number;
  stat2lbl?: string;
  stat2val?: number;
  honours1?: number;
  honours2?: number;
  is_spotlight?: boolean;
  spotlight?: boolean;
  displayed_stats?: string[];
  passes?: number | string;
  saves?: number | string;
  cleansheets?: number | string;
  tackles?: number | string;
  minutes?: number | string;
  custom_stat_label?: string;
  custom_stat_val?: number | string;
  created_at?: string;
}

export interface UnitItem {
  id: string | number;
  name: string;
  description?: string;
  order: number;
  is_active?: boolean;
  image?: string;
  created_at?: string;
}

export interface RoleItem {
  id: string | number;
  name: string;
  keywords?: string;
  order: number;
  created_at?: string;
}

export interface StaffMember {
  id: string | number;
  name: string;
  role: string;
  img: string;
  order?: number;
  created_at?: string;
}

export interface TimelineItem {
  id: string | number;
  year: string;
  title: string;
  description: string;
  order?: number;
  created_at?: string;
}

export interface PillarItem {
  title: string;
  subtitle: string;
  desc: string;
}

export interface SiteContent {
  id?: string | number;

  // 1. Accueil & Matchs
  hero_tag?: string;
  hero_title?: string;
  hero_slogan?: string;
  no_match_text?: string;
  social_facebook?: string;
  social_instagram?: string;
  social_tiktok?: string;

  // 2. Club Header
  about_title?: string;
  about_text?: string;

  // 2. Club Philosophie
  club_philo_tag?: string;
  club_philo_title?: string;
  club_philo_intro?: string;
  club_philo_objectives?: string[];

  // 2. Club Valeurs
  club_values_tag?: string;
  club_values_title?: string;
  club_values_intro?: string;
  club_val_god_title?: string;
  club_val_god_desc?: string;
  club_val_patrie_title?: string;
  club_val_patrie_desc?: string;
  club_val_discipline_title?: string;
  club_val_discipline_desc?: string;
  club_pillars?: PillarItem[];

  // 2. Club Staff & Timeline Headings
  club_staff_tag?: string;
  club_staff_title?: string;
  club_staff_desc?: string;
  club_timeline_title?: string;

  // 2. Club Hymne
  club_anthem_title?: string;
  club_anthem_couplet1?: string;
  club_anthem_refrain?: string;
  club_anthem_couplet2?: string;
  club_anthem_pont?: string;

  // 3. Inscription Header
  inscr_hero_tag?: string;
  inscr_hero_title?: string;
  inscr_hero_desc?: string;

  // 3. Inscription Conditions
  inscr_conditions_title?: string;
  inscr_conditions_items?: string[];

  // 3. Inscription Uniform Note
  inscr_uniform_note?: string;

  // 3. Inscription Clauses Financières
  inscr_payment_title?: string;
  inscr_payment_bullet1?: string;
  inscr_payment_bullet2?: string;
  inscr_payment_bullet3?: string;
  inscr_payment_modalities?: string;
  inscr_payment_penalties?: string;
  inscr_payment_refund?: string;
  inscr_payment_image_rights?: string;

  // 3. Inscription Clauses Médicales & Urgence
  inscr_emergency_title?: string;
  inscr_emergency_clause1?: string;
  inscr_emergency_clause2?: string;
  inscr_emergency_clause3?: string;

  // 3. Inscription Consentement Parental
  inscr_consent_intro?: string;
  inscr_consent_terms?: string;
  inscr_consent_fees?: string;
  inscr_consent_medical?: string;
  inscr_consent_pickup_label?: string;
  inscr_consent_alone_label?: string;

  // 3. Boutons & Succès
  inscr_submit_btn?: string;
  inscr_success_title?: string;
  inscr_success_desc?: string;

  // 4. Arrière-plans des bannières de sections
  news_hero_bg?: string;
  club_hero_bg?: string;
  teams_hero_bg?: string;
  stages_hero_bg?: string;
  shop_hero_bg?: string;
  tv_hero_bg?: string;
  inscr_hero_bg?: string;

  // 5. Section Palmarès & Chiffres Clés (Page d'accueil)
  palmares_title?: string;
  palmares_subtitle?: string;
  palmares_stat1_val?: string;
  palmares_stat1_lbl?: string;
  palmares_stat2_val?: string;
  palmares_stat2_lbl?: string;
  palmares_stat3_val?: string;
  palmares_stat3_lbl?: string;
  palmares_stat4_val?: string;
  palmares_stat4_lbl?: string;

  // 6. Section Terrain d'Entraînement
  terrain_title?: string;
  terrain_tag?: string;
  terrain_desc?: string;
  terrain_img?: string;
  terrain_location?: string;
  terrain_btn_text?: string;
  terrain_btn_link?: string;

  created_at?: string;
}

// =============================================================
// DONNÉES DU CLUB (MODIFIABLES MANUELLEMENT ICI)
// =============================================================

export const DEFAULT_UNITS: UnitItem[] = [
  { id: 'unit-1793276675662', name: 'U19', description: '', order: 1, is_active: true, image: '/uploads/units-unit-1793276675662-image.webp' },
  { id: 'unit-2', name: 'U17', description: 'Moins de 17 ans (Cadets)', order: 2, is_active: true, image: '/uploads/units-unit-2-image.webp' },
  { id: 'unit-3', name: 'U15', description: 'Moins de 15 ans (Minimes)', order: 3, is_active: true, image: '/uploads/units-unit-3-image.webp' },
  { id: 'unit-1793138014490', name: 'U11', description: '', order: 4, is_active: true, image: '/uploads/units-unit-1793138014490-image.webp' },
  { id: 'unit-4', name: 'U13', description: 'Moins de 13 ans (Benjamins)', order: 4, is_active: true, image: '/uploads/unit-unit-4.webp' },
  { id: 'unit-5', name: 'U9', description: 'Moins de 9 ans (Poussins / École)', order: 5, is_active: true, image: '/uploads/units-unit-5-image.webp' },
  { id: 'unit-7', name: 'U7', description: 'Moins de 7 ans (Débutants / École de Football)', order: 6, is_active: true, image: '/soccer.png' },
];

export const DEFAULT_ROLES: RoleItem[] = [
  { id: 'role-1', name: 'Gardiens de but', keywords: 'Gardien, Goal, GK, Portier', order: 1 },
  { id: 'role-2', name: 'Défenseurs', keywords: 'Défenseur, Arrière, Latéral, Défenseure, Stoppeur, Lateral', order: 2 },
  { id: 'role-3', name: 'Milieux de terrain', keywords: 'Milieu, MDF, Relayeur, Meneur, Central, Milieue', order: 3 },
  { id: 'role-4', name: 'Attaquants', keywords: 'Attaquant, Ailier, Avant, Pointe, Buteur, Attaquante', order: 4 },
  { id: 'role-5', name: 'Effectif & Autres', keywords: 'N/A, Polyvalent, Joueur, Talent', order: 5 },
];

export const DEFAULT_STAFF: StaffMember[] = [
  { id: 'staff-jean-claude-pierrot', name: 'Jean Claude Pierrot', role: 'Conseiller Technique', img: '/staff/jean-claude-pierrot.jpg', order: 1 },
  { id: 'staff-jean-marc-junior-ferdinand', name: 'Jean Marc Junior Ferdinand', role: 'Conseiller Technique', img: '/staff/jean-marc-junior-ferdinand.jpg', order: 2 },
  { id: 'staff-benson-pierre', name: 'Benson Pierre', role: 'Planificateur de Match & Tournoi', img: '/staff/benson-pierre.jpg', order: 3 },
  { id: 'staff-diego-charles', name: 'Diego Charles', role: 'Formateur', img: '/staff/diego-charles.jpg', order: 4 },
  { id: 'staff-handalson-dejean', name: 'Handalson Dejean', role: 'Formateur', img: '/staff/handalson-dejean.jpg', order: 5 },
  { id: 'staff-joy-mickenley-cadet', name: 'Joy Mickenley Cadet', role: 'Formateur', img: '/staff/joy-mickenley-cadet.jpg', order: 6 },
  { id: 'staff-patrick-pierre-louis', name: 'Patrick Pierre Louis', role: 'Formateur', img: '/staff/patrick-pierre-louis.jpg', order: 7 },
  { id: 'staff-ronald-claude', name: 'Ronald Claude', role: 'Formateur', img: '/staff/ronald-claude.jpg', order: 8 },
  { id: 'staff-cindy-vernet', name: 'Cindy Vernet', role: 'Formatrice Adjointe', img: '/staff/cindy-vernet.jpg', order: 9 },
  { id: 'staff-guerline-guerrier', name: 'Guerline Guerrier', role: 'Formatrice Adjointe', img: '/staff/guerline-guerrier.jpg', order: 10 },
  { id: 'staff-jacklin-pierre', name: 'Jacklin Pierre', role: 'Formateur Adjoint', img: '/staff/jacklin-pierre.jpg', order: 11 },
  { id: 'staff-mayico-franck', name: 'Mayico Franck', role: 'Formateur Adjoint', img: '/staff/mayico-franck.jpg', order: 12 },
  { id: 'staff-wesnide-victor', name: 'Wesnide Victor', role: 'Réceptionniste', img: '/staff/wesnide-victor.jpg', order: 14 },
  { id: 'staff-kimberline-chery', name: 'Kimberline Chery', role: 'Massothérapeute', img: '/staff/kimberline-chery.jpg', order: 15 },
  { id: 'staff-jameson-cassamajor', name: 'Jameson Cassamajor', role: 'Assistant Logistique', img: '/staff/jameson-cassamajor.jpg', order: 17 },
  { id: 'staff-erncon-justin', name: 'Erncon Justin', role: 'Outilleur', img: '/staff/erncon-justin.jpg', order: 18 },
  { id: 'staff-jetson-devallon', name: 'Jetson Devallon', role: 'Outilleur', img: '/staff/jetson-devallon.jpg', order: 19 },
];

export const DEFAULT_TIMELINE: TimelineItem[] = [
  { id: 'era-1', year: 'Mai 2023', title: 'La Fondation', description: "Lancement officiel de Condor École de Football à Delmas 77. L'école est créée pour offrir un encadrement sportif et éducatif structuré aux jeunes de la communauté.", order: 1 },
  { id: 'era-2', year: 'Mai 2025', title: 'Vice-Champion U13 - Flag Day 12e édition', description: "Première distinction majeure pour l'école, démontrant la qualité de la formation dès les plus jeunes catégories.", order: 2 },
  { id: 'era-3', year: 'Septembre 2025', title: 'Champion U17 - Tournoi Back To School', description: "Consécration pour nos aînés U17 qui remportent le titre avec un parcours sans faute.", order: 3 },
  { id: 'era-4', year: 'Décembre 2025', title: 'Champion U15 - Tournoi Copa Undecima', description: "Les U15 s'imposent lors de ce prestigieux tournoi de fin d'année, confirmant la montée en puissance de l'académie.", order: 4 },
  { id: 'era-5', year: 'Avril 2026', title: 'Triplé Historique - Tournoi Chale Chale 7e édition', description: "Une performance historique inégalée : Condor est sacré Champion simultanément dans les catégories U11, U15 et U16.", order: 5 },
  { id: 'era-6', year: 'Mai 2026', title: 'Vice-Champion U15 - Flag Day 13e édition', description: "Les U15 continuent de briller au plus haut niveau en atteignant à nouveau la finale de ce tournoi majeur.", order: 6 },
];

export const DEFAULT_PILLARS: PillarItem[] = [
  {
    title: 'Courtoisie',
    subtitle: 'être respectueux et gentil',
    desc: "Le respect est la capacité de voir et d'apprécier notre valeur et celle des autres dans un contexte de diversité sociale.",
  },
  {
    title: 'Fraternité',
    subtitle: 'être solidaire et se faire des amis',
    desc: "Le football favorise l'amitié, aide à créer un esprit d'équipe et à comprendre le pouvoir du travail d'équipe.",
  },
  {
    title: 'Confidence',
    subtitle: 'avoir une confiance tranquille',
    desc: "La confiance est synonyme de puissance et elle fera passer le jeu au niveau supérieur, tandis que l'arrogance fera de soi une cible.",
  },
  {
    title: 'Responsabilité',
    subtitle: "s'engager à son équipe",
    desc: "La responsabilité est importante car elle donne un sens au but en plus de renforcer la résilience face à l'adversité.",
  },
  {
    title: 'Excellence',
    subtitle: 'dépasser les attentes',
    desc: "L'excellence vient d'un travail acharné, de normes élevées et d'un engagement continu dans chaque entraînement.",
  },
  {
    title: 'Plaisir',
    subtitle: "s'amuser avec passion",
    desc: 'Le plaisir est toujours au top des raisons pour lesquelles les enfants pratiquent le football.',
  },
];

export const DEFAULT_SITE_CONTENT: SiteContent = {
  // 1. Accueil & Matchs
  hero_tag: 'CHAQUE ENFANT EST UNIQUE',
  hero_title: 'Condor École de Football',
  hero_slogan: '"Plus fort, plus haut dans le score !"',
  no_match_text: "Nos équipes sont actuellement en période d'entraînement intensif et de préparation technique. Suivez nos actualités pour être tenus informés des prochaines rencontres officielles !",
  social_facebook: 'https://www.facebook.com/share/19gLVfAm7i/?mibextid=wwXIfr',
  social_instagram: 'https://www.instagram.com/condorecolefootball?exln=bjJua2E1dWViYjJo',
  social_tiktok: 'https://www.tiktok.com/@condorhaiti?_r=1&_t=ZS-9ATAOdNenjQ',

  // 2. Club - Présentation
  about_title: "Plus Qu'une École, Une Famille.",
  about_text: "Depuis Mai 2023, la Condor École de Football est un symbole d'excellence, d'éducation et de passion sportive à Delmas, Haïti. Nous formons les leaders et les champions de demain.",

  // 2. Club - Philosophie
  club_philo_tag: 'Notre Philosophie',
  club_philo_title: 'Philosophie de Coaching',
  club_philo_intro: 'Notre philosophie de coaching des joueurs s’articule autour des objectifs fondamentaux suivants :',
  club_philo_objectives: [
    'Contribuer au développement et à la pleine maturité de l’étudiant-athlète.',
    'Former l’athlète au leadership.',
    'Encourager l’athlète à réussir ses études.',
    "Rendre l'athlète concerné et conscient de l'importance de sa discipline et de son engagement dans tous les domaines de sa vie.",
    'Développer, affiner et enseigner des valeurs de l’école.',
    'Enseigner la pratique de l’excellence en compétition.',
    "Encourager l'étudiant-athlète à se préoccuper de son attitude dans le processus éducatif global.",
  ],

  // 2. Club - Valeurs & Piliers
  club_values_tag: 'Fondation Morale',
  club_values_title: 'Nos Valeurs & Engagements',
  club_values_intro: 'Nos valeurs influencent nos choix, nos actions ainsi que notre satisfaction de vie parce que notre vie concorde avec les valeurs qui sont des références déterminantes pour notre vie personnelle et professionnelle. Ces valeurs spirituelles, civiques et morales que nous inculquons à nos élèves les canaliseront à prendre des décisions futures qui reflètent des actions et des croyances orientées vers la satisfaction des besoins individuels et collectifs.',

  club_val_god_title: 'Dieu',
  club_val_god_desc: 'Nous plaçons la foi et la reconnaissance au cœur de notre développement. L’humilité devant le Créateur forge le caractère de nos athlètes.',
  club_val_patrie_title: 'Patrie',
  club_val_patrie_desc: "L'amour de notre pays, Haïti, et la volonté de faire briller notre nation sur l'échiquier sportif international guident notre travail quotidien.",
  club_val_discipline_title: 'Discipline',
  club_val_discipline_desc: "La rigueur et l'auto-discipline sont les clés pour transformer le talent brut en excellence durable, sur le terrain comme à l'école.",

  club_pillars: DEFAULT_PILLARS,

  // 2. Club Staff & Timeline Headings
  club_staff_tag: "L'Équipe d'Encadrement",
  club_staff_title: 'Notre Staff',
  club_staff_desc: 'Découvrez les professionnels dévoués qui encadrent, guident et développent le potentiel de chaque jeune athlète au quotidien.',
  club_timeline_title: 'Notre Parcours & Palmarès',

  // 2. Club - Hymne
  club_anthem_title: "L'Hymne de Condor",
  club_anthem_couplet1: "Pas à pas nous traçons notre chemin, Jusqu'à toucher le ciel, notre destin.\nDéployons nos ailes, voguons sans limite, Élargissons nos horizons, vivons l'infini.",
  club_anthem_refrain: 'Travaillons dur pour être des élites, Pensons constructivement, unissons nos passions.\nÉvoluons harmonieusement, sans peur ni frayeur, Ensemble, atteignons les sommets avec grandeur.',
  club_anthem_couplet2: "N'abandonnons jamais, poursuivons nos rêves, Concrétisons nos aspirations, qu'ils s'élèvent.\nNous sommes le changement, l'avenir de demain, Unis par le cordon, jamais nous ne faisons le vain.",
  club_anthem_pont: "Les plus forts, les plus hauts dans le score, Unis dans l'effort, nous gravirons les échelons,\nDans l'unité, nous trouvons notre puissance, Porteurs d'espoir, symboles de persévérance.",

  // 3. Inscription - En-tête
  inscr_hero_tag: 'Rejoignez Condor',
  inscr_hero_title: "Formulaire d'Inscription Complet",
  inscr_hero_desc: "Veuillez remplir ce formulaire complet pour l'inscription de votre enfant. Toutes les informations sont requises pour valider l'inscription.",

  // 3. Inscription - Conditions d'inscription
  inscr_conditions_title: "CONDITIONS D'INSCRIPTION",
  inscr_conditions_items: [
    "1. L'enfant doit avoir 4 ans ou 16 au 31 août pour être éligible de s'inscrire.",
    '2. Une forme doit être remplie pour chaque enfant individuellement.',
    '3. Chaque information doit être cochée lorsque requis.',
    "4. L'inscription est considérée complète une fois que le formulaire d'inscription a été soumis avec le 1er paiement acquitté intégralement.",
    "5. Toute inscription devra être réglée dans sa totalité avant la première séance de la rentrée. À défaut, l'inscription sera considérée comme annulée.",
    "6. Une fois l'inscription effectuée. Les uniformes seront commandés.",
  ],

  // 3. Inscription - Note uniforme
  inscr_uniform_note: 'N.B.: Attention: Une fois la taille choisie, nous ne pourrons pas vous fournir une autre uniforme.',

  // 3. Inscription - Clauses Financières
  inscr_payment_title: 'CONDITIONS DE PAIEMENT :',
  inscr_payment_bullet1: 'Les frais d’admission incluent l’inscription annuelle, 2 uniformes, 1 ballon et une couverture d’assurance accident/blessure /perte de membre.',
  inscr_payment_bullet2: 'Les frais de voyage et uniformes exclusifs lors des compétitions internationales ne sont pas inclus.',
  inscr_payment_bullet3: "Le tarif comprend les activités sportives, le matériel sportif, l'encadrement ainsi que les équipements standards.",
  inscr_payment_modalities: 'Modalités : Paiements par chèque ou virement bancaire à l\'ordre de "CONDOR ECOLE DE FOOTBALL", ou cash au bureau sise au # 1, Delmas 77.',
  inscr_payment_penalties: 'Pénalité : Tout retard de paiement de la mensualité entrainera une pénalité de 10% par semaine de retard.',
  inscr_payment_refund: 'Absence/Départ : Aucun montant déjà versé ne sera remboursé. Toute période entamée est due dans son intégralité.',
  inscr_payment_image_rights: "DROIT A L'IMAGE : Toute inscription autorise l’école à prendre et à utiliser des images et vidéos de mon enfant à des fins pédagogiques, publicitaires ou informatives.",

  // 3. Inscription - Clauses Médicales & Urgence
  inscr_emergency_title: "En cas d'urgence, d'accident, ou tout autre cas grave :",
  inscr_emergency_clause1: "Prendre toutes mesures pour la prise en charge de mon enfant selon l'avis du médecin traitant.",
  inscr_emergency_clause2: 'Conduire mon enfant dans un véhicule personnel en cas de besoin médical.',
  inscr_emergency_clause3: "Donner en mon lieu et à ma place, toute autorisation pour tout acte opérateur ou d'anesthésie qui serait décidé par le corps médical.",

  // 3. Inscription - Consentement Parental
  inscr_consent_intro: "Je soussigné(e), affirme être le parent / tuteur ou gardien de l'enfant dont le nom figure ci-dessus. En son nom, je consens par la présente à ce qui précède, et adhère mon enfant à participer à toutes les activités organisées par l'école.",
  inscr_consent_terms: "Je reconnais avoir lu et approuvé toutes les conditions stipulées dans ce document (paiement, doit d'image, suivi médical).",
  inscr_consent_fees: "Je déclare avoir pris connaissance des tarifs de l'école et m'engage à verser la somme convenue.",
  inscr_consent_medical: "Je m'engage à fournir un certificat médical datant d'au moins 1 mois le jour de la rentrée.",
  inscr_consent_pickup_label: "À la fin de chaque entraînement, à defaut de venir personnellement chercher mon enfant, j'autorise :",
  inscr_consent_alone_label: 'Mon enfant mineur à rentrer chez lui/elle par ses propres moyens.',

  // 3. Boutons & Succès
  inscr_submit_btn: "Envoyer l'inscription complète",
  inscr_success_title: 'Inscription Préparée !',
  inscr_success_desc: 'Votre dossier est prêt. Transmettez-le directement au secrétariat via WhatsApp ou par courriel ci-dessous.',

  // 4. Arrière-plans des bannières de sections
  news_hero_bg: '/uploads/site-data-news_hero_bg.webp',
  club_hero_bg: '/uploads/site-data-club_hero_bg.webp',
  teams_hero_bg: '/uploads/site-data-teams_hero_bg.webp',
  stages_hero_bg: '/uploads/site-data-stages_hero_bg.webp',
  shop_hero_bg: '/uploads/site-data-shop_hero_bg.webp',
  tv_hero_bg: '/uploads/site-data-tv_hero_bg.webp',
  inscr_hero_bg: '',

  // 5. Section Palmarès & Chiffres Clés (Page d'accueil)
  palmares_title: 'NOTRE PALMARÈS',
  palmares_subtitle: 'Les titres officiels et les distinctions majeures remportés par le Condor FC depuis sa fondation en Mai 2023.',
  palmares_stat1_val: '05',
  palmares_stat1_lbl: 'Titres & Podiums',
  palmares_stat2_val: '03',
  palmares_stat2_lbl: 'Titres de Champion',
  palmares_stat3_val: '02',
  palmares_stat3_lbl: 'Vice-Champions',
  palmares_stat4_val: '01',
  palmares_stat4_lbl: 'Triplé Historique',

  // 6. Section Terrain d'Entraînement
  terrain_title: "Notre Terrain d'Entraînement",
  terrain_tag: 'Infrastructures & Localisation',
  terrain_desc: "Retrouvez-nous aux séances d′entrainement à Quisqueya Christian School (Delmas 75)‚ au Parc Saint-Clair (Delmas 33) et à Quisqueya Chapel (Delmas 75). Nos installations permettent un apprentissage structuré et sécurisé pour toutes les tranches d'âge.",
  terrain_img: '/uploads/site-terrain_img.webp',
  terrain_location: 'Entrée de Delmas 77 (à côté de BIWI), Port-au-Prince',
  terrain_btn_text: 'Nous Contacter & Localiser',
  terrain_btn_link: '/contact',
};

export const DEFAULT_PRODUCTS: ShopProduct[] = [
  {
    id: 'kit-officiel-polo-condor',
    title: 'Kit Officiel Match Polo 26/27',
    category: 'match',
    category_label: 'Tenue Officielle Domicile',
    subtitle: 'Tenue Complète : Polo, Short #17 & Chaussettes',
    tag: 'DOMICILE',
    tag_bg: 'var(--clr-primary)',
    img: '/shop/kit_officiel_polo_condor.png',
    badge_text: 'Pack Complet 3 Pièces',
    description: "La tenue officielle complète de référence du Condor FC pour la saison 2026/27. Polo bicolore rouge rubis et noir avec col classique boutonné, grand blason Condor Edu-Sport Académie et drapeau national haïtien sur l'ourlet. Inclus le short de match noir numéroté 17 et les chaussettes hautes bicolores assorties.",
    highlights: [
      'Pack complet 3 pièces : Maillot Polo + Short + Chaussettes',
      'Écusson brodé Condor Edu-Sport Académie & drapeau Haïti',
      'Dos floqué "NOM 17" personnalisable avec votre nom',
      'Tissu respirant haute durabilité adapté au climat des Caraïbes',
    ],
    sizes: ['Enfant (8-12 ans)', 'S', 'M', 'L', 'XL', 'XXL'],
    is_available: true,
  },
  {
    id: 'kit-officiel-exterieur-blanc',
    title: 'Kit Officiel Extérieur 26/27 - Blanc',
    category: 'match',
    category_label: 'Tenue Officielle Extérieure',
    subtitle: 'Maillot Blanc Rayé Pinceau, Short #08 & Chaussettes',
    tag: 'EXTÉRIEUR',
    tag_bg: '#0284c7',
    img: '/shop/kit_officiel_exterieur_blanc.png',
    badge_text: 'Pack Complet 3 Pièces',
    description: "La tenue officielle extérieure du Condor FC. Design blanc éclatant avec rayures horizontales artistiques rouges et noires effet coups de pinceau, sponsor officiel DNC, drapeau d'Haïti sur l'ourlet, dos orné de la devise officielle \"Plus fort, plus haut dans le score\" et verset PS60:12, short blanc assorti #08 et chaussettes blanches avec aigle Condor.",
    highlights: [
      'Pack complet 3 pièces : Maillot extérieur + Short #08 + Chaussettes',
      'Design exclusif coups de pinceau dynamique rouge & noir',
      'Devise officielle du club "Plus fort, plus haut dans le score"',
      "Détails haute précision : écussons club et drapeau d'Haïti",
    ],
    sizes: ['Enfant (8-12 ans)', 'S', 'M', 'L', 'XL', 'XXL'],
    is_available: true,
  },
  {
    id: 'kit-third-alveoles-lave',
    title: 'Kit Third 26/27 - Alvéoles & Lave',
    category: 'match',
    category_label: 'Tenue Third Spéciale',
    subtitle: 'Maillot Graphique Grunge, Short à Vagues & Détails',
    tag: 'THIRD PRO',
    tag_bg: '#475569',
    img: '/shop/kit_third_alveoles_lave.png',
    badge_text: 'Édition Graphique',
    description: "L'édition alternative spectaculaire de la saison 2026/27. Maillot noir et blanc à trame nid d'abeille avec estafilade diagonale rouge lave, sponsor DNC, manche asymétrique blanche avec aigle Condor et drapeau national, dos avec devise officielle du club, et short noir à liserés ondulés blancs et numéro 00.",
    highlights: [
      'Motif alvéolaire haute définition et griffure rouge lave',
      'Manche gauche asymétrique blanche avec blason club',
      'Short noir exclusif à liserés ondulés aérodynamiques',
      'Dos floqué avec devise du club et verset PS60:12',
    ],
    sizes: ['Enfant (8-12 ans)', 'S', 'M', 'L', 'XL', 'XXL'],
    is_available: true,
  },
  {
    id: 'maillot-match-pro-marbre',
    title: 'Maillot Match Pro 26/27 - Noir & Rouge Marbré',
    category: 'match',
    category_label: 'Maillot de Match Pro',
    subtitle: 'Motif Fusion Marbré & Sponsor Officiel DNC',
    tag: 'PRO MATCH',
    tag_bg: '#0f172a',
    badge_text: 'Top Vente',
    img: '/shop/maillot_match_pro_marbre.png',
    description: "Le nouveau maillot de match Pro sensationnel du club. Arborant une texture de lave marbrée rouge feu sur fond noir profond, un col en V athlétique rehaussé de rouge, le logo sponsor officiel DNC en blanc contrasté, et le blason de l'académie.",
    highlights: [
      'Sublimation numérique haute définition effet marbré',
      'Col V athlétique renforcé et finitions bords-côtes',
      'Sponsor officiel DNC et écusson Condor thermo-appliqué',
      "Coupe moderne ergonomique favorisant l'agilité",
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    is_available: true,
  },
  {
    id: 'short-chaussettes-pro-marbre',
    title: 'Short & Chaussettes Match Pro - Marbré',
    category: 'match',
    category_label: 'Ensemble Bas Match Pro',
    subtitle: 'Ensemble Bas Officiel Marbré Assorti',
    tag: 'BAS ASSORTI',
    tag_bg: '#334155',
    badge_text: 'Complément Pro',
    img: '/shop/short_chaussettes_pro_marbre.png',
    description: "Le complément parfait du maillot Match Pro marbré. Short noir orné de la texture marbrée rouge et du blason Condor FC, accompagné de la paire de chaussettes hautes de compression coordonnées avec l'écusson du club.",
    highlights: [
      'Design texturé assorti au Maillot Match Pro 26/27',
      'Ceinture élastique ultra-confortable avec cordon de serrage',
      'Chaussettes montantes anatomiques avec maintien voûte plantaire',
      'Renforts amortissants au talon et aux orteils',
    ],
    sizes: ['Taille Unique Adulte', 'Taille Junior'],
    is_available: true,
  },
  {
    id: 'kit-officiel-polo-sleeves',
    title: 'Kit Officiel Polo - Édition Manches',
    category: 'match',
    category_label: 'Tenue Officielle Académie',
    subtitle: 'Torse Épuré & Badges sur Manches',
    tag: 'OFFICIEL',
    tag_bg: 'var(--clr-primary)',
    badge_text: 'Édition Club',
    img: '/shop/kit_officiel_polo_sleeves.png',
    description: 'Une variante raffinée du polo officiel avec blason circulaire sur le cœur et logos Condor Edu-Sport Académie élégamment disposés sur les manches. Coupe droite impeccable, col polo contrasté, short noir n°17 et chaussettes de performance.',
    highlights: [
      'Finition torse épurée avec écusson club sur le cœur',
      'Double marquage aigle Condor sur chaque manche',
      'Short noir compétition et chaussettes techniques inclus',
      'Confort athlétique stretch et résistant',
    ],
    sizes: ['Enfant (8-12 ans)', 'S', 'M', 'L', 'XL', 'XXL'],
    is_available: true,
  },
  {
    id: 'kit-entrainement-pro-rouge-10',
    title: 'Kit Entraînement Pro Rouge #10',
    category: 'training',
    category_label: 'Entraînement Pro',
    subtitle: 'Débardeur Rouge #10, Short Assorti & Devise Club',
    tag: 'PRO TRAINING',
    tag_bg: '#dc2626',
    badge_text: 'Pack Entraînement',
    img: '/shop/kit_entrainement_pro_rouge_10.png',
    description: "L'ensemble d'entraînement sans manches officiel porté par les équipes élite de l'Académie Condor. Débardeur rouge avec empiècements courbes aérodynamiques noir et blanc, sponsor DNC, dos complet avec numéro 10 et devise du club \"Plus fort, plus haut dans le score\", et short rouge n°10 coordonné.",
    highlights: [
      "Ensemble 2 pièces : Débardeur d'entraînement + Short n°10",
      'Dos floqué "NAME 10", PS60:12 et devise officielle',
      'Maille légère anti-humidité et régulation thermique',
      'Short à découpes ergonomiques avec écusson club',
    ],
    sizes: ['Enfant (6-10 ans)', 'Enfant (11-14 ans)', 'S', 'M', 'L', 'XL'],
    is_available: true,
  },
  {
    id: 'kit-entrainement-debardeur-rouge',
    title: 'Kit Entraînement Sans Manches DNC (#08)',
    category: 'training',
    category_label: 'Entraînement Académie',
    subtitle: 'Débardeur Rouge, Short #08 & Chaussettes Rayées',
    tag: 'ENTRAÎNEMENT',
    tag_bg: '#e11d48',
    badge_text: 'Académie Condor',
    img: '/shop/kit_entrainement_debardeur_rouge.png',
    description: "L'ensemble d'entraînement sans manches classique de l'École de Football Condor. Débardeur rouge vif avec sponsor DNC, détails d'épaules noir et blanc, drapeau national haïtien à la taille, short rouge n°08 et chaussettes montantes à rayures blanches.",
    highlights: [
      'Débardeur ultra-aéré en maille alvéolée anti-transpiration',
      'Logos officiels DNC et Condor École de Football',
      'Drapeau haïtien cousu sur la base du maillot',
      'Short technique avec cordon élastique et chaussettes rayées',
    ],
    sizes: ['Enfant (6-10 ans)', 'Enfant (11-14 ans)', 'S', 'M', 'L', 'XL'],
    is_available: true,
  },
  {
    id: 'debardeur-entrainement-noir-fitness',
    title: 'Débardeur Entraînement Noir Fitness',
    category: 'training',
    category_label: 'Entraînement',
    subtitle: 'Coupe Athlétique Sans Manches Noir',
    tag: 'FITNESS',
    tag_bg: '#1e293b',
    badge_text: 'Essentiel',
    img: '/shop/debardeur_entrainement_noir_fitness.png',
    description: 'Débardeur officiel Condor sans manches, coupe athlétique respirante avec finitions bicolores rouge et blanc.',
    highlights: [
      'Coupe athlétique sans manches libérant les mouvements',
      'Écusson officiel Condor École de Football',
      'Flancs contrastés rouge et blanc',
      'Tissu technique stretch et respirant',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    is_available: true,
  },
  {
    id: 'debardeur-entrainement-blanc',
    title: 'Débardeur Entraînement Blanc Académie',
    category: 'training',
    category_label: 'Entraînement',
    subtitle: 'Coupe Athlétique Sans Manches Blanc',
    tag: 'ACADÉMIE',
    tag_bg: '#64748b',
    badge_text: 'Essentiel',
    img: '/shop/debardeur_entrainement_blanc.png',
    description: "Débardeur officiel blanc sans manches de l'Académie Condor avec écusson club et finitions bicolores noir et rouge.",
    highlights: [
      'Coupe athlétique sans manches haute respirabilité',
      'Écusson officiel Condor École de Football',
      'Flancs bicolores latéraux noir et rouge',
      'Tissu léger et aéré adapté aux entraînements',
    ],
    sizes: ['Enfant (8-12 ans)', 'S', 'M', 'L', 'XL', 'XXL'],
    is_available: true,
  },
];

export const DEFAULT_MATCH: MatchConfig = {
  id: 1,
  home_team: 'Condor Ecole de Football',
  opponent: 'Sainte-Union Sportif Club',
  match_date: '2026-10-31',
  match_time: '12h00 ',
  location: 'Quisqueya Christian School, Delmas 75',
  competition: 'Matchs Amicaux',
  opponent_logo: '/uploads/matches-1-opponent_logo.webp',
  no_matches_now: false,
  is_active: true,
};

export const DEFAULT_VIDEOS: VideoItem[] = [
  {
    id: 8,
    title: 'After Match (Condor vs Fc Colonne)',
    url: 'https://www.instagram.com/reel/De60MbFiNY9/?utm_source=ig_web_copy_link&xtok=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==',
    category: 'Condor TV',
    duration: '',
    thumbnail: '/uploads/video-8.jpg',
    tag: '',
    description: '',
    format: '16:9',
    platform: 'other',
    created_at: '2026-10-25T18:39:11.425159+00:00',
  },
  {
    id: 7,
    title: 'Condor Ecole de Football vs Selection Haïtienne',
    url: 'https://www.instagram.com/reel/Dea9QqzuApL/?psln=MTdjYTZxdWpuOHpkOA==',
    category: 'Condor TV',
    duration: '',
    thumbnail: '/uploads/video-7.jpg',
    tag: '',
    description: '',
    format: '16:9',
    platform: 'other',
    created_at: '2026-10-17T20:12:24.301731+00:00',
  },
];

export const DEFAULT_STAGES: StageSession[] = [];

export const DEFAULT_TROPHIES: TrophyItem[] = [
  {
    id: 'chale-chale',
    title: 'Tournoi Chale Chale',
    edition: '7e Édition · Triplé Inédit',
    date: 'Avril 2026',
    rank: 'Champion U11 / U15 / U16',
    isGold: true,
    is_gold: true,
    badge: 'Triplé Historique',
    venue: 'Parc Sportif Delmas',
    stats: '3 Trophées · 1 Édition · Invaincus',
    desc: "Condor FC s'impose au sommet en remportant les trophées de champions dans trois catégories différentes (U11, U15, U16) lors d'une seule et même édition. Une domination tactique absolue saluée par tous les observateurs.",
    image: '',
    order: 1,
  },
  {
    id: 'back-to-school',
    title: 'Tournoi Back To School',
    edition: 'Édition Annuelle Élite',
    date: 'Septembre 2025',
    rank: 'Champion National U17',
    isGold: true,
    is_gold: true,
    badge: 'Champion National',
    venue: 'Stade Municipal',
    stats: 'Meilleure Attaque · Victoire en Finale 3-1',
    desc: "Parcours parfait des U17 qui s'imposent avec panache face aux plus prestigieuses académies du pays. Une cohésion d'équipe exemplaire et une efficacité offensive redoutable jusqu'au sacre.",
    image: '',
    order: 2,
  },
  {
    id: 'copa-undecima',
    title: 'Tournoi Copa Undecima',
    edition: "Coupe d'Hiver 2025",
    date: 'Décembre 2025',
    rank: 'Champion U15',
    isGold: true,
    is_gold: true,
    badge: 'Champion Officiel',
    venue: 'Delmas 77',
    stats: 'Invaincus · Trophée Meilleur Buteur',
    desc: "Une démonstration offensive magistrale menée par la catégorie U15. En finale, les jeunes Condors ont fait preuve d'un sang-froid extraordinaire pour décrocher le titre suprême devant un public conquis.",
    image: '',
    order: 3,
  },
  {
    id: 'flag-day-13',
    title: 'Flag Day (13e édition)',
    edition: 'Tournoi National Fête du Drapeau',
    date: 'Mai 2026',
    rank: 'Vice-Champion U15',
    isGold: false,
    is_gold: false,
    badge: "Médaille d'Argent",
    venue: 'Complexe National',
    stats: 'Finale aux Tirs au But · Meilleure Défense',
    desc: "Une épopée courageuse menant l'équipe U15 jusqu'aux tirs au but de la grande finale nationale du 18 Mai. Une médaille d'argent disputée avec honneur face aux meilleures formations du pays.",
    image: '',
    order: 4,
  },
  {
    id: 'flag-day-12',
    title: 'Flag Day (12e édition)',
    edition: 'Tournoi National Fête du Drapeau',
    date: 'Mai 2025',
    rank: 'Vice-Champion U13',
    isGold: false,
    is_gold: false,
    badge: "Médaille d'Argent",
    venue: 'Complexe National',
    stats: "Premier Podium de l'Histoire du Club",
    desc: "Le tout premier trophée majeur conquis par l'académie seulement deux ans après sa fondation officielle en Mai 2023. Le point de départ d'une série de victoires et d'une ascension constante.",
    image: '',
    order: 5,
  },
];

export const DEFAULT_NEWS: any[] = [
  {
    id: 15,
    cat: 'Match',
    date: '31/10/2026',
    title: 'Condor Ecole de Football vs Saint-Union Sportif Club ',
    desc_text: "Venez supporter notre club aujourd'hui !",
    img: '/uploads/news-15-img.webp',
    created_at: '2026-10-31T15:07:35.22+00:00',
  },
  {
    id: 14,
    cat: 'Stages',
    date: '30/10/2026',
    title: 'Stages de détection de talents ',
    desc_text: 'Nous vous attendons !!',
    img: '/uploads/news-14-img.webp',
    created_at: '2026-10-30T22:42:12.119+00:00',
  },
  {
    id: 13,
    cat: 'Match',
    date: '29/10/2026',
    title: 'Confor Ecole de Football Vs Fc Colonne',
    desc_text:
      "DES GRANDS DÉFIS, UNE SEULE FAMILLE ! \nNos guerriers ont tout donné sur le terrain face à FC Colonne Academy! \n\nU9 : 1–2\nU13 : 0–0\nU15 : 0–0\n\nAu-delà des résultats, chaque rencontre est une occasion de grandir, d’apprendre et de renforcer notre esprit d’équipe. Nos guerriers continuent de progresser, avec la même détermination et la même passion.\n\nLe chemin continue, le travail ne s’arrête pas et notre ambition reste intacte.\n\nPlus qu’un club, une famille. ",
    img: '/uploads/news-13-img.webp',
    created_at: '2026-10-30T00:24:03.922+00:00',
  },
  {
    id: 12,
    cat: 'Match',
    date: '17/10/2026',
    title: "Les U15/U17 de Condor en amicale face aux U15 d'Haïti ",
    desc_text:
      "Du terrain aux nouvelles tenues, notre 4e saison prend forme !\n\nDu 2 au 10 octobre, nos jeunes ont fait match nul face aux vétérans (0–0), avant de livrer une prestation convaincante contre les U15 de la sélection haïtienne, malgré une courte défaite (1–0).\n\nDe nouvelles tenues pour nos joueurs et de nouveaux uniformes pour nos masseuses complètent les nouvelles de la deuxième semaine du mois d’octobre de la famille Condor.🖤❤️",
    img: '/uploads/news-12.jpg',
    created_at: '2026-10-17T22:05:16.721+00:00',
  },
  {
    id: 9,
    cat: 'Stages',
    date: "À l'instant",
    title: 'De Condor à Gremio',
    desc_text:
      "Messi Frederic et Josué Dérat, deux jeunes de la catégorie U17 de Condor École de Football, s'apprêtent à vivre une expérience enrichissante lors d'un stage de 15 jours au Grêmio Foot-Ball Porto Alegrense, au Brésil.\nIls participeront également à un tournoi au cours duquel ils affronteront notamment le club formateur du légendaire Ronaldinho.\nUne belle occasion pour ces jeunes de démontrer leur talent et leur détermination. Nous leur souhaitons beaucoup de réussite dans cette grande aventure !",
    img: '/uploads/news-9.jpg',
    created_at: '2026-10-04T21:13:48.126867+00:00',
  },
];

// =============================================================
// HELPERS (VIDÉOS, DATES, POSTES)
// =============================================================

export interface ParsedVideoInfo {
  watchUrl: string;
  embedUrl: string;
  thumbnail: string;
  platform: 'youtube' | 'tiktok' | 'other';
  format: '16:9' | '9:16';
  videoId?: string;
}

export function parseVideoUrl(rawUrl: string): ParsedVideoInfo {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return { watchUrl: '', embedUrl: '', thumbnail: '', platform: 'other', format: '16:9' };
  }

  const trimmed = rawUrl.trim();

  if (/^(javascript|vbscript|data):/i.test(trimmed)) {
    return { watchUrl: '', embedUrl: '', thumbnail: '', platform: 'other', format: '16:9' };
  }

  const isTikTok = /(?:tiktok\.com|vm\.tiktok\.com|vt\.tiktok\.com)/i.test(trimmed);
  if (isTikTok) {
    const videoIdMatch = trimmed.match(/video\/(\d+)/i) || trimmed.match(/v\/(\d+)/i);
    const videoId = videoIdMatch ? videoIdMatch[1] : '';
    return {
      watchUrl: trimmed,
      embedUrl: videoId ? `https://www.tiktok.com/embed/v2/${videoId}` : trimmed,
      thumbnail: '',
      platform: 'tiktok',
      format: '9:16',
      videoId,
    };
  }

  const shortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/i);
  if (shortsMatch && shortsMatch[1]) {
    const videoId = shortsMatch[1];
    return {
      watchUrl: `https://www.youtube.com/shorts/${videoId}`,
      embedUrl: `https://www.youtube.com/embed/${videoId}`,
      thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
      platform: 'youtube',
      format: '9:16',
      videoId,
    };
  }

  const ytRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i;
  const ytMatch = trimmed.match(ytRegex);
  if (ytMatch && ytMatch[1]) {
    const videoId = ytMatch[1];
    return {
      watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
      embedUrl: `https://www.youtube.com/embed/${videoId}`,
      thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
      platform: 'youtube',
      format: '16:9',
      videoId,
    };
  }

  let platform: 'youtube' | 'tiktok' | 'other' = 'other';
  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname.includes('youtube') || parsed.hostname.includes('youtu.be')) platform = 'youtube';
    if (parsed.hostname.includes('tiktok')) platform = 'tiktok';
  } catch {
    // URL relative ou brute
  }

  return {
    watchUrl: trimmed,
    embedUrl: trimmed,
    thumbnail: '',
    platform,
    format: platform === 'tiktok' ? '9:16' : '16:9',
  };
}

export function getVideoFormat(video: Partial<VideoItem>): '16:9' | '9:16' {
  if (video.format === '9:16' || video.format === '16:9') return video.format;
  const tag = (video.tag || '').toLowerCase();
  if (tag.includes('9:16') || tag.includes('portrait') || tag.includes('tiktok') || tag.includes('shorts') || tag.includes('vertical')) {
    return '9:16';
  }
  const url = (video.url || '').toLowerCase();
  if (url.includes('tiktok.com') || url.includes('/shorts/')) {
    return '9:16';
  }
  return '16:9';
}

export function getVideoPlatform(video: Partial<VideoItem>): 'youtube' | 'tiktok' | 'other' {
  if (video.platform === 'youtube' || video.platform === 'tiktok' || video.platform === 'other') return video.platform;
  const url = (video.url || '').toLowerCase();
  const tag = (video.tag || '').toLowerCase();
  if (url.includes('tiktok.com') || tag.includes('tiktok')) return 'tiktok';
  if (url.includes('youtube.com') || url.includes('youtu.be') || tag.includes('youtube') || tag.includes('shorts')) return 'youtube';
  return 'other';
}

const FRENCH_MONTHS: Record<string, number> = {
  janvier: 1, fevrier: 2, 'février': 2, mars: 3, avril: 4, mai: 5, juin: 6,
  juillet: 7, aout: 8, 'août': 8, septembre: 9, octobre: 10, novembre: 11, decembre: 12, 'décembre': 12,
  jan: 1, fev: 2, mar: 3, avr: 4, jun: 6, jul: 7, aou: 8, sep: 9, oct: 10, nov: 11, dec: 12,
};

export function parseMatchDateTime(dateStr?: string, timeStr?: string): Date | null {
  if (!dateStr && !timeStr) return null;
  const rawDate = (dateStr || '').trim();
  const rawTime = (timeStr || '').trim();
  const combined = `${rawDate} ${rawTime}`.trim();
  if (!combined) return null;

  let year: number | null = null;
  let month: number | null = null;
  let day: number | null = null;
  let hours = 16;
  let minutes = 0;

  const ampmMatch = combined.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)/i);
  if (ampmMatch) {
    let h = parseInt(ampmMatch[1], 10);
    const m = ampmMatch[2] ? parseInt(ampmMatch[2], 10) : 0;
    const isPm = ampmMatch[3].toLowerCase() === 'pm';
    if (isPm && h < 12) h += 12;
    if (!isPm && h === 12) h = 0;
    hours = h;
    minutes = m;
  } else {
    const explicitTime =
      combined.match(/(?:à\s*|at\s*|\s+)(\d{1,2})[hH:](\d{2})/) ||
      combined.match(/(?:à\s*|at\s*|\s+)(\d{1,2})\s*[hH]/) ||
      (rawTime && rawTime.match(/^(\d{1,2})[hH:](\d{2})/)) ||
      (rawTime && rawTime.match(/^(\d{1,2})\s*[hH]?$/));

    if (explicitTime) {
      hours = parseInt(explicitTime[1], 10);
      minutes = explicitTime[2] ? parseInt(explicitTime[2], 10) : 0;
    }
  }

  const isoMatch = combined.match(/(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
  if (isoMatch) {
    year = parseInt(isoMatch[1], 10);
    month = parseInt(isoMatch[2], 10);
    day = parseInt(isoMatch[3], 10);
  } else {
    const frMatch = combined.match(/(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})/);
    if (frMatch) {
      day = parseInt(frMatch[1], 10);
      month = parseInt(frMatch[2], 10);
      year = parseInt(frMatch[3], 10);
    } else {
      const namedMatch = combined.match(/(\d{1,2})\s+([a-zA-Z\u00C0-\u017F]+)\s+(\d{4})/);
      if (namedMatch) {
        day = parseInt(namedMatch[1], 10);
        const mKey = namedMatch[2].toLowerCase();
        if (FRENCH_MONTHS[mKey]) {
          month = FRENCH_MONTHS[mKey];
          year = parseInt(namedMatch[3], 10);
        }
      }
    }
  }

  if (!year || !month || !day) {
    const cleanStr = combined.replace(/à\s*/i, '').replace(/(\d{1,2})h(\d{2})/i, '$1:$2');
    const fallback = new Date(cleanStr);
    return isNaN(fallback.getTime()) ? null : fallback;
  }

  return new Date(year, month - 1, day, hours, minutes, 0, 0);
}

export function matchPlayerToRole(player: { pos?: string; role?: string }, roles: RoleItem[]): RoleItem {
  const sorted = [...roles].sort((a, b) => (a.order || 0) - (b.order || 0));

  if (player.role) {
    const directMatch = sorted.find(r => r.name.toLowerCase() === player.role!.toLowerCase());
    if (directMatch) return directMatch;
  }

  const pos = (player.pos || '').toLowerCase();
  for (const r of sorted) {
    if (!r.keywords) continue;
    const kwList = r.keywords.split(',').map(k => k.trim().toLowerCase()).filter(Boolean);
    for (const kw of kwList) {
      if (pos.includes(kw)) {
        return r;
      }
    }
  }

  return sorted[sorted.length - 1] || { id: 'fallback', name: 'Effectif', order: 999 };
}

export function isRealNews(item: any): boolean {
  if (!item || !item.title) return false;
  return true;
}

// =============================================================
// ACCESSEURS STATIQUES (LECTURE DIRECTE DU CODE SOURCE)
// =============================================================

export function getInitialSiteContent(): SiteContent {
  return { ...DEFAULT_SITE_CONTENT };
}

export async function fetchSiteContent(): Promise<SiteContent> {
  return getInitialSiteContent();
}

export function getInitialUnits(): UnitItem[] {
  return DEFAULT_UNITS.filter(u => {
    const n = (u.name || '').toLowerCase();
    return !n.includes('premi') && u.id !== 'unit-1';
  });
}

export async function fetchUnits(): Promise<UnitItem[]> {
  return getInitialUnits();
}

export function getInitialRoles(): RoleItem[] {
  return [...DEFAULT_ROLES];
}

export async function fetchRoles(): Promise<RoleItem[]> {
  return getInitialRoles();
}

export function getInitialStaff(): StaffMember[] {
  return [...DEFAULT_STAFF];
}

export async function fetchStaff(): Promise<StaffMember[]> {
  return getInitialStaff();
}

export function getInitialTimeline(): TimelineItem[] {
  return [...DEFAULT_TIMELINE];
}

export async function fetchTimeline(): Promise<TimelineItem[]> {
  return getInitialTimeline();
}

export function getInitialPlayers(): Record<string, any> {
  return { ...playersDB };
}

export async function fetchMergedPlayers(): Promise<Record<string, any>> {
  return getInitialPlayers();
}

export function getInitialMatch(): MatchConfig {
  return { ...DEFAULT_MATCH };
}

export async function fetchCurrentMatch(): Promise<MatchConfig> {
  return getInitialMatch();
}

export function getInitialNews(): any[] {
  return DEFAULT_NEWS.filter(isRealNews);
}

export async function fetchNews(): Promise<any[]> {
  return getInitialNews();
}

export function getInitialVideos(): VideoItem[] {
  return DEFAULT_VIDEOS.map(v => ({
    ...v,
    format: getVideoFormat(v),
    platform: getVideoPlatform(v),
  }));
}

export async function fetchVideos(): Promise<VideoItem[]> {
  return getInitialVideos();
}

export function getInitialProducts(): ShopProduct[] {
  return [...DEFAULT_PRODUCTS];
}

export async function fetchProducts(): Promise<ShopProduct[]> {
  return getInitialProducts();
}

export function getInitialStages(): StageSession[] {
  return [...DEFAULT_STAGES];
}

export async function fetchStages(): Promise<StageSession[]> {
  return getInitialStages();
}

export function getInitialTrophies(): TrophyItem[] {
  return [...DEFAULT_TROPHIES];
}

export async function fetchTrophies(): Promise<TrophyItem[]> {
  return getInitialTrophies();
}

export async function submitShopOrder(
  order: Partial<ShopOrder>
): Promise<{ success: boolean; data?: ShopOrder; error?: string }> {
  const newOrder: ShopOrder = {
    id: order.id || `cmd-${Date.now()}`,
    customer_name: order.customer_name || 'Client',
    customer_phone: order.customer_phone || '',
    customer_email: order.customer_email || '',
    product_id: order.product_id || '',
    product_title: order.product_title || 'Équipement Officiel',
    product_img: order.product_img || '',
    size: order.size || 'M',
    quantity: Number(order.quantity) || 1,
    flocage_name: order.flocage_name || '',
    flocage_number: order.flocage_number || '',
    delivery_address: order.delivery_address || '',
    notes: order.notes || '',
    status: order.status || 'En attente',
    created_at: order.created_at || new Date().toISOString(),
  };

  return { success: true, data: newOrder };
}
