import { v4 as uuidv4 } from 'uuid';

export type Role = 'client' | 'expert' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
}

export type TextType = 'theatre_play' | 'short_film' | 'tv_drama' | 'children_theatre' | 'adaptation' | 'advertising' | 'other';
export type Language = 'arabic' | 'french' | 'english';
export type TargetAudience = 'children' | 'youth' | 'adults' | 'general';
export type ProjectStage = 'idea' | 'draft' | 'advanced_draft' | 'ready_for_production';
export type ServiceAction = 'dramaturgical_analysis' | 'script_doctoring' | 'dialogue_improvement' | 'character_development' | 'plot_structure' | 'adaptation' | 'full_script_writing';

export interface Script {
  id: string;
  title: string;
  authorId: string;
  genre: string;
  synopsis: string;
  textType: TextType;
  language: Language;
  targetAudience: TargetAudience;
  projectStage: ProjectStage;
  textContent?: string;
  fileName?: string;
  status: 'draft' | 'submitted' | 'published';
  price: number;
  availableForSale: boolean;
}

export interface ServiceRequest {
  id: string;
  clientId: string;
  scriptId?: string;
  serviceType: ServiceAction;
  status: 'submitted' | 'pending_assignment' | 'ai_analysis' | 'expert_review' | 'client_revision' | 'report_ready' | 'completed' | 'pending' | 'in_progress' | 'needs_revision' | 'rejected';
  title: string;
  description: string;
  deadline?: string;
  additionalNotes?: string;
  createdAt: string;
  expertId?: string;
  reportId?: string;
  lastUpdate?: string;
  nextAction?: string;
}

export interface Workshop {
  id: string;
  title: string;
  description: string;
  duration: string;
  format: 'online' | 'in_person' | 'hybrid';
  level: 'beginner' | 'intermediate' | 'advanced';
  instructor: string;
  price: number;
  capacity: number;
  enrolled: number;
  date: string;
}

export interface WorkshopRegistration {
  id: string;
  userId: string;
  workshopId: string;
  registeredAt: string;
}

export interface Report {
  id: string;
  requestId: string;
  expertId: string;
  content: string;
  summary: string;
  createdAt: string;
}

export interface AiReport {
  scriptId: string;
  generalEvaluation: string;
  dramaticStructure: string;
  conflictClarity: string;
  characterConsistency: string;
  dialogueQuality: string;
  sceneRhythm: string;
  productionFeasibility: string;
  targetAudienceAlignment: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  suggestedNextService: string;
  scores: {
    dramaticPotential: number;
    productionReadiness: number;
    originality: number;
  };
}

export interface Partner {
  id: string;
  name: string;
  type: 'university' | 'theatre' | 'festival' | 'production_company' | 'school' | 'cooperative' | 'institute' | 'association';
  status: 'active' | 'pending';
  contactPerson: string;
  email: string;
  phone: string;
  requestedPartnership: 'training' | 'script_development' | 'text_licensing' | 'student_internship' | 'cultural_production';
  message: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'alert';
  read: boolean;
  createdAt: string;
}

// Default Data Fallbacks
const defaultUsers: User[] = [
  { id: 'u1', name: 'Amine Kassimi (Playwright)', email: 'client@dramaturgui.demo', role: 'client', avatar: 'AK' },
  { id: 'u2', name: 'Dr. Kamel Benbakir (Algiers Univ. II)', email: 'expert@dramaturgui.demo', role: 'expert', avatar: 'KB' },
  { id: 'u3', name: 'Admin Dramaturgui', email: 'admin@dramaturgui.demo', role: 'admin', avatar: 'AD' },
  { id: 'u4', name: 'Association El-Ghoula (Bejaia)', email: 'association@dramaturgui.demo', role: 'client', avatar: 'EG' },
  { id: 'u5', name: 'Lina Benmehdi (Constantine Art Inst.)', email: 'student@dramaturgui.demo', role: 'client', avatar: 'LB' },
  { id: 'u6', name: 'Tarek Oualid (Film Director)', email: 'director@dramaturgui.demo', role: 'client', avatar: 'TO' },
  { id: 'u7', name: 'Ecole Les Glycines (Algiers)', email: 'school@dramaturgui.demo', role: 'client', avatar: 'LG' },
  { id: 'u8', name: 'Coopérative Sindbad (Ghardaia)', email: 'cooperative@dramaturgui.demo', role: 'client', avatar: 'CS' },
  { id: 'u9', name: 'Prof. Nadia Djerrah (Oran Theatre)', email: 'nadia.djerrah@dramaturgui.demo', role: 'expert', avatar: 'ND' },
  { id: 'u10', name: 'Mourad Ait-Ouarab (TNA Veteran)', email: 'mourad.ao@dramaturgui.demo', role: 'expert', avatar: 'MA' }
];

const defaultScripts: Script[] = [
  {
    id: 's1',
    title: 'The Silent Horizon / الأفق الصامت',
    authorId: 'u1',
    genre: 'Existential Drama',
    synopsis: 'A contemporary existential play exploring social alienation, youth hopes, and solitude in post-independent Algiers. Heavily inspired by Yacinian modernism.',
    textType: 'theatre_play',
    language: 'arabic',
    targetAudience: 'adults',
    projectStage: 'advanced_draft',
    status: 'published',
    price: 120000, 
    availableForSale: true,
  },
  {
    id: 's2',
    title: 'Les Vents de l\'Aurès / رياح الأوراس',
    authorId: 'u4',
    genre: 'Historical Tragedy',
    synopsis: 'An epic theatrical adaptation of the revolutionary struggle in the Aurès mountains during the 1950s, detailing the tragic psychological toll on a single peasant family divided by war.',
    textType: 'theatre_play',
    language: 'french',
    targetAudience: 'general',
    projectStage: 'ready_for_production',
    status: 'published',
    price: 280000,
    availableForSale: true,
  },
  {
    id: 's3',
    title: 'Street Echoes / صدى الشوارع',
    authorId: 'u6',
    genre: 'Urban Social Realism',
    synopsis: 'A raw, gritty short film screenplay exploring the fast-paced lives of three university graduates navigating the informal street economy of Algiers over a single 24-hour cycle.',
    textType: 'short_film',
    language: 'arabic',
    targetAudience: 'youth',
    projectStage: 'draft',
    status: 'published',
    price: 50000,
    availableForSale: true,
  },
  {
    id: 's4',
    title: 'Le Pinceau Magique de Yidir / فرشاة إيدير السحرية',
    authorId: 'u7',
    genre: 'Fantasy / Ecology',
    synopsis: 'An educational children\'s play about a young boy who discovers a magical brush that brings Amazigh mythological water creatures (Anzar) to life to save his village\'s drying oasis.',
    textType: 'children_theatre',
    language: 'french',
    targetAudience: 'children',
    projectStage: 'ready_for_production',
    status: 'published',
    price: 90000,
    availableForSale: true,
  },
  {
    id: 's5',
    title: 'Kahina: The Rebel Queen / الكاهنة الملكة',
    authorId: 'u1',
    genre: 'Historical Epic',
    synopsis: 'A high-production historic theatre text capturing the final days and powerful resistance of Queen Dihya (Kahina) in the Aurès mountains, dealing with pride, loyalty, and freedom.',
    textType: 'theatre_play',
    language: 'arabic',
    targetAudience: 'general',
    projectStage: 'advanced_draft',
    status: 'published',
    price: 350000,
    availableForSale: true,
  },
  {
    id: 's6',
    title: 'El-Harraga / الحراقة',
    authorId: 'u5',
    genre: 'Social Drama',
    synopsis: 'A deeply moving and tragic social theatre play centered on two university-educated siblings planning a clandestine Mediterranean crossing from Bouharoun harbor.',
    textType: 'theatre_play',
    language: 'arabic',
    targetAudience: 'youth',
    projectStage: 'draft',
    status: 'draft',
    price: 75000,
    availableForSale: false,
  },
  {
    id: 's7',
    title: 'Casbah Intrigue / مؤامرة القصبة',
    authorId: 'u8',
    genre: 'Historical TV Intrigue',
    synopsis: 'A dense, multi-arc TV drama pilot set in Ottoman-era Algiers during the late 18th century, depicting merchant guild power struggles, privateer codes, and political conspiracies.',
    textType: 'tv_drama',
    language: 'arabic',
    targetAudience: 'adults',
    projectStage: 'advanced_draft',
    status: 'published',
    price: 450000,
    availableForSale: true,
  },
  {
    id: 's8',
    title: 'The Magic Darbouka / الدربوكة السحرية',
    authorId: 'u7',
    genre: 'Musical Education',
    synopsis: 'A joyous musical Children\'s play exploring traditional Algerian drum patterns (Chaâbi, Rai, Kabyle) as educational tools to teach solidarity, honesty, and communal sharing.',
    textType: 'children_theatre',
    language: 'arabic',
    targetAudience: 'children',
    projectStage: 'draft',
    status: 'draft',
    price: 85000,
    availableForSale: false,
  }
];

const defaultRequests: ServiceRequest[] = [
  {
    id: 'r1',
    clientId: 'u1',
    scriptId: 's1',
    serviceType: 'script_doctoring',
    status: 'completed',
    title: 'Dialogue sharpening for Act II of The Silent Horizon',
    description: 'The second act coffee shop dialogue feels slow and repetitive. I need structural doctoring and dialogue tightening.',
    deadline: '2026-06-15',
    createdAt: new Date(Date.now() - 864000000).toISOString(),
    expertId: 'u2',
    reportId: 'rep1',
    lastUpdate: new Date(Date.now() - 432000000).toISOString(),
    nextAction: 'Rapport final archivé et disponible pour le dramaturge.'
  },
  {
    id: 'r2',
    clientId: 'u5',
    scriptId: 's6',
    serviceType: 'dialogue_improvement',
    status: 'expert_review',
    title: 'Sharpening colloquial Algiers harbor slang for El-Harraga',
    description: 'Looking to make the dialect sound highly authentic to the youths of Algiers harbors. Dialogue improvement requested.',
    deadline: '2026-06-20',
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    expertId: 'u9',
    lastUpdate: new Date(Date.now() - 8640000).toISOString(),
    nextAction: 'Prof. Nadia Djerrah révise le réalisme dialectal de l\'acte I.'
  },
  {
    id: 'r3',
    clientId: 'u4',
    scriptId: 's2',
    serviceType: 'adaptation',
    status: 'pending_assignment',
    title: 'Adapting historical Aurès war diaries',
    description: 'We have collected real soldier war diaries and need professional dramaturgical guidance to adapt them into a 3-act stage format.',
    deadline: '2026-07-01',
    createdAt: new Date(Date.now() - 43200000).toISOString(),
    lastUpdate: new Date(Date.now() - 43200000).toISOString(),
    nextAction: 'En attente d\'attribution à un expert agréé par la TNA.'
  },
  {
    id: 'r4',
    clientId: 'u7',
    scriptId: 's4',
    serviceType: 'full_script_writing',
    status: 'completed',
    title: 'Full Script development for Amazigh children eco-play',
    description: 'Developing a structured play focusing on Amazigh water mythologies for primary school children.',
    deadline: '2026-05-15',
    createdAt: new Date(Date.now() - 1296000000).toISOString(),
    expertId: 'u10',
    reportId: 'rep2',
    lastUpdate: new Date(Date.now() - 864000000).toISOString(),
    nextAction: 'Déploiement et répétition en milieu scolaire amorcés.'
  },
  {
    id: 'r5',
    clientId: 'u8',
    scriptId: 's7',
    serviceType: 'plot_structure',
    status: 'ai_analysis',
    title: 'Historical TV Pilot structural audit',
    description: 'Requesting a structural plot audit to ensure the historical pacing and multi-thread guild conflict is coherent.',
    deadline: '2026-06-30',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    lastUpdate: new Date(Date.now() - 86400000).toISOString(),
    nextAction: 'Le pré-diagnostic d\'intelligence artificielle est en cours de calcul structurel.'
  }
];

const defaultReports: Report[] = [
  {
    id: 'rep1',
    requestId: 'r1',
    expertId: 'u2',
    summary: 'Excellent existential text; Act II coffee shop dialogue trimmed for higher subtext and structural tension.',
    content: `DRAMATURGICAL ANALYSIS & SCRIPT REPORT
=====================================
Title: The Silent Horizon / الأفق الصامت
Author: Amine Kassimi
Expert: Dr. Kamel Benbakir (Algiers University II / Performing Arts)

1. GENERAL EVALUATION
--------------------
This is an incredibly rich, poetic text dealing with modern urban solitude in Algiers. It echoes Kateb Yacine's modernistic theatrical style, mixing existential philosophy with raw local realities. The linguistic code-switching between formal Arabic and Algiers dialect (Darja) is masterfully handled.

2. STRUCTURE & PACING
--------------------
Act I is flawlessly structured, setting up Salim's isolation. However, Act II midpoint drags. The long dialogue in the coffee shop between Salim and the elder traveler is overly expository. The characters discuss their philosophies directly rather than letting conflict emerge from active dramatic tension. 

3. DIALOGUE SHARPENING
---------------------
I have trimmed the elder traveler's monologues by 35% and introduced high-tension interruptions. This increases the dramatic subtext. Salim should remain more tight-lipped, heightening his internal alienation.

4. ACTIONABLE RECOMMENDATIONS
-----------------------------
- Move the Algiers tramway confrontation to the start of Act II to inject sudden visual movement.
- Shorten Salim's final monologue; the final visual of him looking at the harbor is powerful enough without excessive explanation.
- High-level script ready for submission to the National Theatre of Algiers staging committee.`,
    createdAt: new Date(Date.now() - 432000000).toISOString(),
  },
  {
    id: 'rep2',
    requestId: 'r4',
    expertId: 'u10',
    summary: 'Superb educational Amazigh children play, highly feasible for primary school stage productions.',
    content: `DRAMATURGICAL REPORT & STAGING GUIDANCE
======================================
Title: Le Pinceau Magique de Yidir
Author: Ecole Les Glycines
Expert: Mourad Ait-Ouarab (National Theatre of Algiers)

1. ECO-CRITICAL & THEMATIC SUCCESS
----------------------------------
Using the traditional Amazigh water myth of Anzar to teach water scarcity and ecological preservation to school children is a brilliant dramaturgical strategy. The play has high educational value.

2. STAGING FEASIBILITY & CASTING
--------------------------------
The script is exceptionally well-suited for school troupes. The characters are balanced, allowing 12-15 children to participate actively on stage. The costumes are easily realized using traditional Algerian Berber robes, and set requirements are minimal (a simple canvas representing a dry oasis).

3. RECOMMENDATIONS FOR PRODUCTION
---------------------------------
- Integrate live traditional Berber drum patterns during the rain summoning scene to increase group coordination.
- Use simple stage lighting (red to represent dry earth, blue to represent the magical brush revival) to heighten fantasy elements.
- Highly recommended for general school curricula and national youth festivals.`,
    createdAt: new Date(Date.now() - 864000000).toISOString(),
  }
];

const defaultWorkshops: Workshop[] = [
  {
    id: 'w1',
    title: 'Introduction to Dramaturgy / مدخل إلى الدراماتورجيا',
    description: 'Master the fundamental rules of dramatic building, reading mechanisms, and structural orchestration of performance texts.',
    duration: '4 Weeks (12 Hours)',
    format: 'hybrid',
    level: 'beginner',
    instructor: 'Dr. Kamel Benbakir',
    price: 18000,
    capacity: 25,
    enrolled: 12,
    date: '2026-06-10T17:00:00Z'
  },
  {
    id: 'w2',
    title: 'Writing Theatrical Dialogue / كتابة الحوار المسرحي',
    description: 'Learn how to craft dynamic, subtext-rich dialogue that drives conflict and defines distinct character voices for the stage.',
    duration: '3 Weeks (9 Hours)',
    format: 'online',
    level: 'intermediate',
    instructor: 'Prof. Nadia Djerrah',
    price: 15000,
    capacity: 20,
    enrolled: 8,
    date: '2026-06-15T18:00:00Z'
  },
  {
    id: 'w3',
    title: 'Scriptwriting for Short Films / سيناريو الفيلم القصير',
    description: 'Translate visual ideas into tight, compelling short cinematic scripts focusing on high-concept visual storytelling.',
    duration: '5 Weeks (15 Hours)',
    format: 'in_person',
    level: 'beginner',
    instructor: 'Yacine Belhadi',
    price: 25000,
    capacity: 15,
    enrolled: 6,
    date: '2026-07-02T10:00:00Z'
  },
  {
    id: 'w4',
    title: 'Transforming Novels to Stage / من الرواية إلى المسرح',
    description: 'Practical guide to adapting literary narrative voices into performative theatrical action and scenic movement.',
    duration: '4 Weeks (12 Hours)',
    format: 'hybrid',
    level: 'advanced',
    instructor: 'Dr. Kamel Benbakir',
    price: 22000,
    capacity: 12,
    enrolled: 4,
    date: '2026-07-12T17:00:00Z'
  },
  {
    id: 'w5',
    title: 'Writing for Children Theatre / مسرح الطفل',
    description: 'Explore the psychology, pacing, and imaginative educational elements required when writing dramatic scripts for young audiences.',
    duration: '3 Weeks (9 Hours)',
    format: 'online',
    level: 'beginner',
    instructor: 'Amel Mansouri',
    price: 12000,
    capacity: 30,
    enrolled: 15,
    date: '2026-06-25T16:00:00Z'
  },
  {
    id: 'w6',
    title: 'AI Tools for Script Development / الذكاء الاصطناعي والكتابة',
    description: 'Discover how to ethically and practically utilize modern AI tools for ideation, structure mapping, and formatting.',
    duration: '2 Weeks (6 Hours)',
    format: 'online',
    level: 'intermediate',
    instructor: 'Fares Bouras',
    price: 10000,
    capacity: 40,
    enrolled: 22,
    date: '2026-06-20T19:00:00Z'
  },
  {
    id: 'w7',
    title: 'Preparing a Text for Production / تهيئة النص للإنتاج',
    description: 'Learn how to format, register, package, and pitch your dramatic text to producers, national theatres, and funding agencies.',
    duration: '2 Weeks (6 Hours)',
    format: 'in_person',
    level: 'advanced',
    instructor: 'Mourad Ait-Ouarab',
    price: 15000,
    capacity: 20,
    enrolled: 9,
    date: '2026-07-20T14:00:00Z'
  }
];

const defaultPartners: Partner[] = [
  { 
    id: 'p1', 
    name: 'University of Algiers II (Bouzareah)', 
    type: 'university', 
    status: 'active',
    contactPerson: 'Dr. Kamel Benbakir',
    email: 'k.benbakir@univ-algiers.dz',
    phone: '+213 21 90 22 11',
    requestedPartnership: 'student_internship',
    message: 'Cooperation agreement for student masterclass placement and research valorization.',
    createdAt: '2026-01-10T09:00:00Z'
  },
  { 
    id: 'p2', 
    name: 'National Theatre of Algiers (TNA Mahieddine Bachtarzi)', 
    type: 'theatre', 
    status: 'active',
    contactPerson: 'Mourad Ait-Ouarab',
    email: 'm.aitouarab@tna.dz',
    phone: '+213 21 71 14 25',
    requestedPartnership: 'cultural_production',
    message: 'Stage plays script doctoring, staging committees, and professional text licensing.',
    createdAt: '2026-02-15T14:30:00Z'
  },
  { 
    id: 'p3', 
    name: 'Abdelkader Alloula Regional Theatre (TRO Oran)', 
    type: 'theatre', 
    status: 'active',
    contactPerson: 'Prof. Nadia Djerrah',
    email: 'contact@tro-oran.dz',
    phone: '+213 41 39 44 12',
    requestedPartnership: 'training',
    message: 'Regional masterclasses cohort for young script doctoring specialists in western Algeria.',
    createdAt: '2026-03-05T10:00:00Z'
  },
  { 
    id: 'p4', 
    name: 'Incubateur Universitaire de Constantine', 
    type: 'university', 
    status: 'active',
    contactPerson: 'Dr. Leila Ferhat',
    email: 'incubator@univ-constantine.dz',
    phone: '+213 31 55 12 00',
    requestedPartnership: 'student_internship',
    message: 'Commercialization pathways and label startup.dz tracking for creative student projects.',
    createdAt: '2026-03-12T11:15:00Z'
  },
  { 
    id: 'p5', 
    name: 'Coopérative Théâtrale El-Ghoula (Bejaia)', 
    type: 'cooperative', 
    status: 'active',
    contactPerson: 'Mohamed Yacimi',
    email: 'coop.elghoula@gmail.com',
    phone: '+213 34 21 88 56',
    requestedPartnership: 'cultural_production',
    message: 'Joint touring production for reviewed theatrical scripts in Kabylie regions.',
    createdAt: '2026-03-20T16:00:00Z'
  },
  { 
    id: 'p6', 
    name: 'ENTV National TV Production Directorate', 
    type: 'production_company', 
    status: 'pending',
    contactPerson: 'Karim Ait-Djoudi',
    email: 'k.aitdjoudi@entv.dz',
    phone: '+213 21 60 22 44',
    requestedPartnership: 'text_licensing',
    message: 'Seeking licensing partnerships to adapt original Algerian historical theatre texts into television screenplays.',
    createdAt: '2026-05-17T09:30:00Z'
  },
  { 
    id: 'p7', 
    name: 'Algiers Fine Arts School (ESBA)', 
    type: 'institute', 
    status: 'pending',
    contactPerson: 'Leila Belkaid',
    email: 'l.belkaid@esba.dz',
    phone: '+213 21 23 88 01',
    requestedPartnership: 'student_internship',
    message: 'Seeking student scenic design and stage decoration placements.',
    createdAt: '2026-05-18T08:15:00Z'
  }
];

// LocalStorage helpers
const loadFromStorage = <T>(key: string, fallback: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

const saveToStorage = (key: string, data: any) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error('Error saving to localStorage', err);
  }
};

const defaultNotifications: Notification[] = [
  // Client Notifications (for Amine Kassimi - u1)
  {
    id: 'n1',
    userId: 'u1',
    title: 'Script Soumis avec Succès / تم إرسال النص بنجاح',
    message: 'Votre script "The Silent Horizon" a été enregistré dans notre base de données. L\'AI effectue un premier diagnostic.',
    type: 'success',
    read: false,
    createdAt: new Date(Date.now() - 864000000).toISOString()
  },
  {
    id: 'n2',
    userId: 'u1',
    title: 'Expert Assigné / تم تعيين خبير',
    message: 'Dr. Kamel Benbakir a été désigné comme expert pour l\'analyse de votre scénario.',
    type: 'info',
    read: false,
    createdAt: new Date(Date.now() - 691200000).toISOString()
  },
  {
    id: 'n3',
    userId: 'u1',
    title: 'Rapport Final Prêt / التقرير النهائي جاهز',
    message: 'Le rapport dramaturgique pour "The Silent Horizon" est disponible. Vous pouvez le consulter dès maintenant.',
    type: 'success',
    read: false,
    createdAt: new Date(Date.now() - 432000000).toISOString()
  },
  // Client Notifications (for Lina Benmehdi - u5)
  {
    id: 'n4',
    userId: 'u5',
    title: 'Analyse Expert en Cours / قيد المراجعة',
    message: 'Votre texte "El-Harraga" a été assigné à Prof. Nadia Djerrah pour correction de dialogue.',
    type: 'info',
    read: false,
    createdAt: new Date(Date.now() - 259200000).toISOString()
  },
  // Expert Notifications (for Dr. Kamel Benbakir - u2)
  {
    id: 'n5',
    userId: 'u2',
    title: 'Nouveau Scénario Assigné / عمل جديد',
    message: 'Vous avez été désigné comme expert pour "The Silent Horizon". Rapport attendu pour le 2026-06-15.',
    type: 'info',
    read: false,
    createdAt: new Date(Date.now() - 691200000).toISOString()
  },
  {
    id: 'n6',
    userId: 'u2',
    title: 'Échéance Proche / اقتراب موعد التسليم',
    message: 'Rappel : Le rapport d\'adaptation pour Association El-Ghoula approche de sa deadline.',
    type: 'alert',
    read: false,
    createdAt: new Date(Date.now() - 8640000).toISOString()
  },
  // Admin Notifications (for admin - u3)
  {
    id: 'n7',
    userId: 'u3',
    title: 'Nouvelle Demande de Partenariat / طلب شراكة جديد',
    message: 'ENTV National TV a soumis une demande officielle de partenariat de licence de texte.',
    type: 'warning',
    read: false,
    createdAt: new Date(Date.now() - 8640000).toISOString()
  },
  {
    id: 'n8',
    userId: 'u3',
    title: 'Alerte Retard Expert / تأخر تقرير',
    message: 'Une demande de service a dépassé sa date estimée de révision par expert.',
    type: 'alert',
    read: false,
    createdAt: new Date(Date.now() - 172800000).toISOString()
  }
];

const defaultRegistrations: WorkshopRegistration[] = [
  { id: 'reg1', userId: 'u1', workshopId: 'w1', registeredAt: '2026-05-10T10:00:00Z' },
  { id: 'reg2', userId: 'u1', workshopId: 'w4', registeredAt: '2026-05-12T14:00:00Z' },
  { id: 'reg3', userId: 'u5', workshopId: 'w2', registeredAt: '2026-05-14T09:30:00Z' },
  { id: 'reg4', userId: 'u6', workshopId: 'w3', registeredAt: '2026-05-15T11:00:00Z' }
];

// Data State
if (localStorage.getItem('dramaturgui_db_version') !== '3.0') {
  localStorage.removeItem('dramaturgui_users');
  localStorage.removeItem('dramaturgui_scripts');
  localStorage.removeItem('dramaturgui_requests');
  localStorage.removeItem('dramaturgui_reports');
  localStorage.removeItem('dramaturgui_workshops');
  localStorage.removeItem('dramaturgui_partners');
  localStorage.removeItem('dramaturgui_registrations');
  localStorage.removeItem('dramaturgui_notifications');
  localStorage.setItem('dramaturgui_db_version', '3.0');
}

let users = loadFromStorage<User[]>('dramaturgui_users', defaultUsers);
let scripts = loadFromStorage<Script[]>('dramaturgui_scripts', defaultScripts);
let requests = loadFromStorage<ServiceRequest[]>('dramaturgui_requests', defaultRequests);
let reports = loadFromStorage<Report[]>('dramaturgui_reports', defaultReports);
let workshops = loadFromStorage<Workshop[]>('dramaturgui_workshops', defaultWorkshops);
let partners = loadFromStorage<Partner[]>('dramaturgui_partners', defaultPartners);
let registrations = loadFromStorage<WorkshopRegistration[]>('dramaturgui_registrations', defaultRegistrations);
let notifications = loadFromStorage<Notification[]>('dramaturgui_notifications', defaultNotifications);

// Mock API Methods
export const mockDb = {
  // Common
  login: async (email: string, password?: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (password && password !== 'demo123') return reject(new Error('Invalid password'));
        const user = users.find(u => u.email === email);
        if (user) resolve(user);
        else reject(new Error('User not found'));
      }, 500);
    });
  },

  getUser: async (userId: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      const u = users.find(u => u.id === userId);
      if (u) resolve(u);
      else reject(new Error('User not found'));
    });
  },

  getScript: async (scriptId: string): Promise<Script> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const s = scripts.find(s => s.id === scriptId);
        if (s) resolve(s);
        else reject(new Error('Script not found'));
      }, 200);
    });
  },

  getRequest: async (requestId: string): Promise<ServiceRequest> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const r = requests.find(r => r.id === requestId);
        if (r) resolve(r);
        else reject(new Error('Request not found'));
      }, 200);
    });
  },

  // Client Methods
  getClientRequests: async (clientId: string): Promise<ServiceRequest[]> => {
    return new Promise(resolve => setTimeout(() => resolve(requests.filter(r => r.clientId === clientId)), 400));
  },
  
  getClientScripts: async (clientId: string): Promise<Script[]> => {
    return new Promise(resolve => setTimeout(() => resolve(scripts.filter(s => s.authorId === clientId)), 300));
  },

  submitDetailedRequest: async (
    clientId: string,
    scriptPayload: Partial<Script>,
    requestPayload: Partial<ServiceRequest>
  ): Promise<{script: Script, request: ServiceRequest}> => {
    return new Promise(resolve => {
      setTimeout(() => {
        const newScriptId = `s${Date.now()}`;
        
        const newScript: Script = {
          id: newScriptId,
          authorId: clientId,
          title: scriptPayload.title || 'Untitled',
          genre: scriptPayload.genre || 'Other',
          synopsis: scriptPayload.synopsis || '',
          textType: scriptPayload.textType || 'other',
          language: scriptPayload.language || 'arabic',
          targetAudience: scriptPayload.targetAudience || 'general',
          projectStage: scriptPayload.projectStage || 'idea',
          textContent: scriptPayload.textContent,
          fileName: scriptPayload.fileName,
          status: 'submitted',
          price: 0,
          availableForSale: false,
        };
        scripts = [...scripts, newScript];
        saveToStorage('dramaturgui_scripts', scripts);

        const newReq: ServiceRequest = {
          id: `req-${Date.now()}`,
          clientId,
          scriptId: newScriptId,
          serviceType: requestPayload.serviceType || 'dramaturgical_analysis',
          status: 'submitted',
          title: requestPayload.title || `Request for ${newScript.title}`,
          description: requestPayload.description || '',
          deadline: requestPayload.deadline,
          additionalNotes: requestPayload.additionalNotes,
          createdAt: new Date().toISOString(),
          lastUpdate: new Date().toISOString(),
          nextAction: 'Initialisation du diagnostic automatique par IA.'
        };
        requests = [...requests, newReq];
        saveToStorage('dramaturgui_requests', requests);

        // Notify client
        const clientNotif: Notification = {
          id: `n-${Date.now()}`,
          userId: clientId,
          title: 'Script Soumis avec Succès / تم إرسال النص بنجاح',
          message: `Votre script "${newScript.title}" a été enregistré. L'IA effectue un premier diagnostic.`,
          type: 'success',
          read: false,
          createdAt: new Date().toISOString()
        };
        notifications = [clientNotif, ...notifications];
        saveToStorage('dramaturgui_notifications', notifications);

        resolve({ script: newScript, request: newReq });
      }, 800);
    });
  },

  requestService: async (clientId: string, serviceType: ServiceAction, title: string, description: string, scriptId?: string): Promise<ServiceRequest> => {
    return new Promise(resolve => {
      setTimeout(() => {
        const newReq: ServiceRequest = {
          id: `r${Date.now()}`,
          clientId,
          scriptId,
          serviceType,
          status: 'submitted',
          title,
          description,
          createdAt: new Date().toISOString(),
          lastUpdate: new Date().toISOString(),
          nextAction: 'Attribution en attente d\'un expert agréé.'
        };
        requests = [...requests, newReq];
        saveToStorage('dramaturgui_requests', requests);

        // Notify client
        const clientNotif: Notification = {
          id: `n-${Date.now()}`,
          userId: clientId,
          title: 'Demande de Service Enregistrée / تم طلب الخدمة',
          message: `Votre demande pour "${title}" a été prise en compte par le système.`,
          type: 'success',
          read: false,
          createdAt: new Date().toISOString()
        };
        notifications = [clientNotif, ...notifications];
        saveToStorage('dramaturgui_notifications', notifications);

        resolve(newReq);
      }, 600);
    });
  },

  // Expert Methods
  getAllRequests: async (): Promise<ServiceRequest[]> => {
    return new Promise(resolve => setTimeout(() => resolve(requests), 400));
  },

  updateRequestStatus: async (requestId: string, status: ServiceRequest['status'], expertId?: string): Promise<ServiceRequest> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const idx = requests.findIndex(r => r.id === requestId);
        if (idx === -1) return reject(new Error('Not found'));
        
        const oldReq = requests[idx];
        const nextAct = status === 'pending_assignment' ? 'En attente d\'attribution à un expert.' :
                        status === 'ai_analysis' ? 'Pré-diagnostic AI en cours de traitement.' :
                        status === 'expert_review' ? 'L\'expert révise le manuscrit et prépare ses corrections.' :
                        status === 'client_revision' ? 'Le client doit intégrer les suggestions demandées.' :
                        status === 'report_ready' ? 'Rapport final disponible.' :
                        status === 'completed' ? 'Rapport final validé et archivé.' : 'Statut en cours de révision.';

        requests[idx] = { 
          ...oldReq, 
          status,
          lastUpdate: new Date().toISOString(),
          nextAction: nextAct
        };
        if (expertId) requests[idx].expertId = expertId;
        
        saveToStorage('dramaturgui_requests', requests);

        // Notify client
        const clientNotif: Notification = {
          id: `n-${Date.now()}`,
          userId: oldReq.clientId,
          title: 'Mise à Jour de Statut / تحديث حالة الطلب',
          message: `Le statut de votre demande "${oldReq.title}" a été mis à jour à : ${status.replace('_', ' ').toUpperCase()}.`,
          type: status === 'completed' || status === 'report_ready' ? 'success' : 'info',
          read: false,
          createdAt: new Date().toISOString()
        };
        notifications = [clientNotif, ...notifications];

        if (expertId && expertId !== oldReq.expertId) {
          // Notify expert
          const expertNotif: Notification = {
            id: `n-${Date.now() + 1}`,
            userId: expertId,
            title: 'Nouveau Scénario Assigné / عمل جديد',
            message: `Vous avez été désigné comme expert pour l'analyse de "${oldReq.title}".`,
            type: 'info',
            read: false,
            createdAt: new Date().toISOString()
          };
          notifications = [expertNotif, ...notifications];
        }
        saveToStorage('dramaturgui_notifications', notifications);

        resolve(requests[idx]);
      }, 400);
    });
  },

  submitExpertReport: async (requestId: string, expertId: string, content: string, summary: string): Promise<Report> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const reqIdx = requests.findIndex(r => r.id === requestId);
        if (reqIdx === -1) return reject(new Error('Request not found'));

        const newReport: Report = {
          id: `rep${Date.now()}`,
          requestId,
          expertId,
          content,
          summary,
          createdAt: new Date().toISOString(),
        };
        reports = [...reports, newReport];
        saveToStorage('dramaturgui_reports', reports);

        // Update request status
        requests[reqIdx] = { 
          ...requests[reqIdx], 
          status: 'completed', 
          reportId: newReport.id, 
          expertId,
          lastUpdate: new Date().toISOString(),
          nextAction: 'Rapport final disponible et archivé pour le dramaturge.'
        };
        saveToStorage('dramaturgui_requests', requests);

        // Notify client
        const clientNotif: Notification = {
          id: `n-${Date.now()}`,
          userId: requests[reqIdx].clientId,
          title: 'Rapport Dramaturgique Prêt / التقرير جاهز',
          message: `Le rapport final de l'expert pour "${requests[reqIdx].title}" est disponible dans votre tableau de bord.`,
          type: 'success',
          read: false,
          createdAt: new Date().toISOString()
        };
        notifications = [clientNotif, ...notifications];
        saveToStorage('dramaturgui_notifications', notifications);

        resolve(newReport);
      }, 800);
    });
  },

  // Other Getters
  getReport: async (reportId: string): Promise<Report> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const report = reports.find(r => r.id === reportId);
        if (report) resolve(report);
        else reject(new Error('Report not found'));
      }, 300);
    });
  },

  generateMockAiReport: async (scriptId: string): Promise<AiReport> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const script = scripts.find(s => s.id === scriptId);
        if (!script) return reject(new Error('Script not found'));

        const aiReport: AiReport = {
          scriptId,
          generalEvaluation: `The text "${script.title}" presents an intriguing premise for ${script.targetAudience}. It shows strong potential but requires significant structural refinement.`,
          dramaticStructure: 'The three-act structure is present but Act 2 lacks escalating tension. The inciting incident happens slightly too late.',
          conflictClarity: 'The central conflict is introduced well, but the protagonist\'s internal struggle often gets overshadowed by external events.',
          characterConsistency: 'Main characters have distinct voices, but secondary characters feel interchangeable and lack clear motivations.',
          dialogueQuality: 'Dialogue is natural and fits the genre. Some exposition is overly on-the-nose and could be conveyed through subtext.',
          sceneRhythm: 'Pacing is brisk in the first half but drags significantly toward the climax. Scene transitions need tightening.',
          productionFeasibility: 'Relatively contained locations make this highly feasible for production, though two scenes require complex VFX/staging.',
          targetAudienceAlignment: `The tone and themes align well with a ${script.targetAudience} audience, though the vocabulary might be slightly advanced.`,
          strengths: [
            'Unique central premise',
            'Authentic dialogue',
            'Strong visual storytelling elements'
          ],
          weaknesses: [
            'Pacing issues in the second act',
            'Underdeveloped antagonist',
            'Rushed resolution'
          ],
          recommendations: [
            'Rework the midpoint sequence to raise the stakes higher.',
            'Give the antagonist a clearer, sympathetic motivation.',
            'Trim exposition in the opening pages.'
          ],
          suggestedNextService: 'script_doctoring',
          scores: {
            dramaticPotential: 82,
            productionReadiness: 65,
            originality: 88
          }
        };
        resolve(aiReport);
      }, 2000); 
    });
  },

  getWorkshops: async (): Promise<Workshop[]> => {
    return new Promise(resolve => setTimeout(() => resolve(workshops), 300));
  },

  registerForWorkshop: async (userId: string, workshopId: string): Promise<WorkshopRegistration> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Check if already registered
        const exists = registrations.find(r => r.userId === userId && r.workshopId === workshopId);
        if (exists) return reject(new Error('Already registered for this workshop'));

        // Update workshop enrolled count
        const idx = workshops.findIndex(w => w.id === workshopId);
        if (idx === -1) return reject(new Error('Workshop not found'));
        if (workshops[idx].enrolled >= workshops[idx].capacity) return reject(new Error('Workshop is full'));

        workshops[idx] = { ...workshops[idx], enrolled: workshops[idx].enrolled + 1 };
        saveToStorage('dramaturgui_workshops', workshops);

        const newReg: WorkshopRegistration = {
          id: `reg-${Date.now()}`,
          userId,
          workshopId,
          registeredAt: new Date().toISOString()
        };
        registrations = [...registrations, newReg];
        saveToStorage('dramaturgui_registrations', registrations);

        resolve(newReg);
      }, 400);
    });
  },

  getUserRegistrations: async (userId: string): Promise<WorkshopRegistration[]> => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(registrations.filter(r => r.userId === userId));
      }, 300);
    });
  },

  // Admin Methods
  getAllUsers: async (): Promise<User[]> => {
    return new Promise(resolve => setTimeout(() => resolve(users), 300));
  },
  
  promoteToExpert: async (userId: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const idx = users.findIndex(u => u.id === userId);
        if (idx === -1) return reject(new Error('User not found'));
        users[idx] = { ...users[idx], role: 'expert' };
        saveToStorage('dramaturgui_users', users);
        resolve(users[idx]);
      }, 400);
    });
  },
  
  getAllScripts: async (): Promise<Script[]> => {
    return new Promise(resolve => setTimeout(() => resolve(scripts), 300));
  },

  getAllPartners: async (): Promise<Partner[]> => {
    return new Promise(resolve => setTimeout(() => resolve(partners), 300));
  },

  createWorkshop: async (workshop: Omit<Workshop, 'id' | 'enrolled'>): Promise<Workshop> => {
    return new Promise(resolve => {
      setTimeout(() => {
        const newW: Workshop = { ...workshop, id: `w${Date.now()}`, enrolled: 0 };
        workshops = [...workshops, newW];
        saveToStorage('dramaturgui_workshops', workshops);
        resolve(newW);
      }, 500);
    });
  },

  publishScriptToMarketplace: async (scriptId: string, price: number): Promise<Script> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const idx = scripts.findIndex(s => s.id === scriptId);
        if (idx === -1) return reject(new Error('Script not found'));
        scripts[idx] = { ...scripts[idx], availableForSale: true, price };
        saveToStorage('dramaturgui_scripts', scripts);
        resolve(scripts[idx]);
      }, 400);
    });
  },

  submitPartnershipRequest: async (partnerPayload: Omit<Partner, 'id' | 'status' | 'createdAt'>): Promise<Partner> => {
    return new Promise(resolve => {
      setTimeout(() => {
        const newPartner: Partner = {
          ...partnerPayload,
          id: `p-${Date.now()}`,
          status: 'pending',
          createdAt: new Date().toISOString()
        };
        partners = [...partners, newPartner];
        saveToStorage('dramaturgui_partners', partners);
        resolve(newPartner);
      }, 600);
    });
  },

  approvePartner: async (partnerId: string): Promise<Partner> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const idx = partners.findIndex(p => p.id === partnerId);
        if (idx === -1) return reject(new Error('Partner not found'));
        partners[idx] = { ...partners[idx], status: 'active' };
        saveToStorage('dramaturgui_partners', partners);
        resolve(partners[idx]);
      }, 500);
    });
  },

  getNotifications: async (userId: string): Promise<Notification[]> => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(notifications.filter(n => n.userId === userId));
      }, 200);
    });
  },

  markNotificationAsRead: async (notificationId: string): Promise<void> => {
    return new Promise(resolve => {
      setTimeout(() => {
        const idx = notifications.findIndex(n => n.id === notificationId);
        if (idx !== -1) {
          notifications[idx] = { ...notifications[idx], read: true };
          saveToStorage('dramaturgui_notifications', notifications);
        }
        resolve();
      }, 100);
    });
  },

  addNotification: async (userId: string, title: string, message: string, type: 'info' | 'success' | 'warning' | 'alert'): Promise<Notification> => {
    return new Promise(resolve => {
      setTimeout(() => {
        const newNotif: Notification = {
          id: `n-${Date.now()}`,
          userId,
          title,
          message,
          type,
          read: false,
          createdAt: new Date().toISOString()
        };
        notifications = [newNotif, ...notifications];
        saveToStorage('dramaturgui_notifications', notifications);
        resolve(newNotif);
      }, 200);
    });
  }
};
