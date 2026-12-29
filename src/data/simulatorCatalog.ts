export type SimulatorCategoryId =
  | "tech"
  | "law"
  | "design"
  | "health"
  | "business"
  | "media";

export interface SimulatorCatalogItem {
  id: string;
  code: string;
  category: SimulatorCategoryId;
  categoryLabel: string;
  title: string;
  tagline: string;
  salaryRange: string;
  growthRate: string;
  recommendedStreams: string[];
  keyExams: string[];
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  companyName: string;
  companyRole: string;
  workplaceBrief: string;
  missionsCount: number;
}

export const SIMULATOR_CATEGORIES: { id: "all" | SimulatorCategoryId; label: string }[] = [
  { id: "all", label: "All Tracks" },
  { id: "tech", label: "Tech & AI" },
  { id: "law", label: "Law & Policy" },
  { id: "design", label: "Design & UX" },
  { id: "health", label: "Healthcare" },
  { id: "business", label: "Finance" },
  { id: "media", label: "Media & PR" },
];

export const SIMULATOR_CATALOG: SimulatorCatalogItem[] = [
  {
    id: "ai-robotics",
    code: "LAB 01",
    category: "tech",
    categoryLabel: "Technology & AI",
    title: "AI & Autonomous Robotics",
    tagline: "Build neural algorithms that navigate physical worlds",
    salaryRange: "₹12 – 35 LPA",
    growthRate: "+32% Annual Demand",
    recommendedStreams: ["PCM with Computer Science", "AI & Robotics Electives"],
    keyExams: ["JEE Main / Advanced", "BITS AT", "GATE (AI & DS)"],
    duration: "3 min lab",
    difficulty: "Intermediate",
    companyName: "Garuda Autonomous Systems • Bengaluru Lab",
    companyRole: "Junior Robotics Algorithm Specialist",
    workplaceBrief:
      "A fleet of autonomous logistics robots inside a mega fulfilment center in Pune is encountering critical obstacle-detection stalls during peak sorting hours.",
    missionsCount: 3,
  },
  {
    id: "corporate-law",
    code: "LAB 02",
    category: "law",
    categoryLabel: "Law & Public Policy",
    title: "Corporate Mergers & Contract Law",
    tagline: "Structure high-value deals and protect legal integrity",
    salaryRange: "₹15 – 45 LPA",
    growthRate: "+28% Commercial Practice",
    recommendedStreams: ["Humanities or Commerce", "Open to All Streams"],
    keyExams: ["CLAT (National Law Universities)", "AILET", "SLAT"],
    duration: "3 min lab",
    difficulty: "Intermediate",
    companyName: "Khaitan & Mitra Legal Partners • Mumbai",
    companyRole: "Associate Corporate Counsel",
    workplaceBrief:
      "A fast-growing Indian SaaS startup is being acquired by a multinational tech conglomerate for ₹250 Crores. You must inspect the Share Purchase Agreement (SPA).",
    missionsCount: 3,
  },
  {
    id: "ux-design",
    code: "LAB 03",
    category: "design",
    categoryLabel: "Design & Product Innovation",
    title: "Product & UX Architecture",
    tagline: "Design digital experiences used by millions every single day",
    salaryRange: "₹10 – 30 LPA",
    growthRate: "+35% Consumer Tech",
    recommendedStreams: ["Any Stream (Design, Humanities, Science)", "Art/Design Portfolio"],
    keyExams: ["UCEED (IIT Bombay)", "NID DAT", "NIFT"],
    duration: "3 min lab",
    difficulty: "Beginner",
    companyName: "BharatPay Digital Banking • Gurgaon Studio",
    companyRole: "Senior UI/UX Experience Architect",
    workplaceBrief:
      "A rural micro-finance app tailored for small shopkeepers across Tier 2 and Tier 3 cities is facing a 68% drop-off at the KYC registration stage.",
    missionsCount: 3,
  },
  {
    id: "medicine",
    code: "LAB 04",
    category: "health",
    categoryLabel: "Healthcare & Clinical Medicine",
    title: "Clinical Medicine & Emergency Care",
    tagline: "Diagnose acute pathologies and make life-critical clinical calls",
    salaryRange: "₹12 – 40+ LPA",
    growthRate: "Recession-Proof Noble Profession",
    recommendedStreams: ["PCB (Physics, Chemistry, Biology)"],
    keyExams: ["NEET-UG", "AIIMS / INI-CET", "USMLE / PLAB (for Abroad)"],
    duration: "3 min lab",
    difficulty: "Advanced",
    companyName: "Apollo Super Specialty Trauma Centre • Hyderabad",
    companyRole: "Resident Emergency Care Physician",
    workplaceBrief:
      "A 17-year-old inter-school athlete is brought to trauma triage after collapsing during a state badminton match with acute left-sided chest pain and sudden dyspnea.",
    missionsCount: 3,
  },
  {
    id: "finance",
    code: "LAB 05",
    category: "business",
    categoryLabel: "Finance & Wealth Strategy",
    title: "Investment Banking & Wealth Strategy",
    tagline: "Navigate capital markets, risk hedging, and wealth creation",
    salaryRange: "₹14 – 42 LPA",
    growthRate: "+26% Capital Markets",
    recommendedStreams: ["Commerce with Applied Math", "PCM (Quantitative Finance)"],
    keyExams: ["IPMAT (IIM Indore/Rohtak)", "CUET (SRCC/St. Stephen's)", "CFA Institute"],
    duration: "3 min lab",
    difficulty: "Intermediate",
    companyName: "Kotak Mahindra Private Wealth • Mumbai",
    companyRole: "Senior Portfolio Strategist",
    workplaceBrief:
      "A family business patriarch approaching retirement with a ₹10 Crore corpus seeks a multi-generational asset allocation strategy to fund grandchildren's foreign education.",
    missionsCount: 3,
  },
  {
    id: "media",
    code: "LAB 06",
    category: "media",
    categoryLabel: "Media & Digital Storytelling",
    title: "Media Production & Brand Storytelling",
    tagline: "Direct narratives, viral communication, and multi-channel reach",
    salaryRange: "₹9 – 28 LPA",
    growthRate: "+30% Creator Economy",
    recommendedStreams: ["Humanities or Mass Comm", "Open to All Streams"],
    keyExams: ["IIMC Entrance", "FTII Entrance", "CUET (Mass Communication)"],
    duration: "3 min lab",
    difficulty: "Beginner",
    companyName: "ViralPulse Media Studio • Mumbai & Delhi",
    companyRole: "Lead Creative Content Strategist",
    workplaceBrief:
      "A sustainable Indian fashion brand wants to launch a nationwide campaign to encourage Gen Z consumers to choose cruelty-free khadi and recycled cotton over fast fashion.",
    missionsCount: 3,
  },
];
