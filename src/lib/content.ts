export interface GroupCompany {
  name: string;
  summary: string;
  image: string;
  href?: string;
}

export interface FocusPillar {
  title: string;
  excerpt: string;
  image: string;
  href: string;
}

export interface AboutHighlight {
  title: string;
  description: string;
  icon: "compass" | "lightbulb" | "cpu";
}

export interface LeaderProfile {
  name: string;
  bio: string;
}

export interface JobOpening {
  title: string;
  code: string;
  division: "Accounts" | "Software Development";
  description: string;
  skills: string[];
}

export const HOME_INTRO = {
  eyebrow: "Welcome to",
  heading: "Aanjaay Group of Companies",
  image: "/images/top-agency-banner.jpg",
  paragraphs: [
    "Built on decades of multi-sector leadership, Aanjaay Group of " +
      "Companies stands as a resilient Indian conglomerate operating across " +
      "Software & AI/ML, Biotechnology, Specialty Pharmaceuticals, Corporate " +
      "M&A Advisory, Exports, Precision Engineering Manufacturing, and " +
      "Defense Systems. We combine institutional discipline with modern " +
      "execution to build enduring enterprises in India and global markets.",
    "Our legacy is defined by decisive strategy, long-term stewardship, " +
      "and an uncompromising commitment to client and stakeholder value. " +
      "Where others see complexity, we engineer clarity—turning ambition " +
      "into measurable, lasting performance.",
  ],
};

export const GROUP_COMPANIES: GroupCompany[] = [
  {
    name: "Aanjaay Technologies",
    summary:
      "Software consultancy, Software Development Engineering (SDE), " +
      "AI/ML services, cloud portals, and enterprise digital platforms.",
    image: "/images/aanjaay-technologies.jpg",
    href: "http://www.aanjaay.com/",
  },
  {
    name: "Aakkam Corporate Solutions",
    summary:
      "Resource raising, M&A advisory, IPO advisory, venture capital " +
      "funding, due diligence, and corporate restructuring.",
    image: "/images/corporate-solutions.jpg",
    href: "https://aakkamcorp.com",
  },
  {
    name: "Aanjaay Industries Limited",
    summary:
      "Specialty pharmaceutical formulations across Cardiovascular, " +
      "Gastroenterological, Anti-Infectives, Nephrology, Hormonal, and " +
      "Oncology (Lyophilized, Liquid, Dry Powder, Prefilled Syringe " +
      "Injectables, Tablets, and Capsules), expanding into the Defense " +
      "sector with kamikaze drones and tactical payloads.",
    image: "/images/aanjaay-industries.jpg",
    href: "https://www.aanjaayind.com",
  },
];

export const FOCUS_PILLARS: FocusPillar[] = [
  {
    title: "Our Solutions",
    excerpt:
      "End-to-end software consultancy, SDE, AI/ML systems, and strategic " +
      "corporate advisory engineered for complex enterprise growth.",
    image: "/images/solution.jpg",
    href: "/our-solutions",
  },
  {
    title: "Customer Satisfaction",
    excerpt:
      "Long-term enterprise partnerships built on transparent governance, " +
      "accountable delivery, and measurable business outcomes.",
    image: "/images/customer-satisfaction.jpg",
    href: "/customer-satisfaction",
  },
  {
    title: "Research & Development",
    excerpt:
      "Applied AI/ML engineering, scalable software architecture, and " +
      "advanced pharmaceutical & biotechnology R&D.",
    image: "/images/research.jpg",
    href: "/research-development",
  },
];

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    title: "Our Assets",
    description:
      "Qualified and dedicated staff, modern infrastructure, and a " +
      "satisfied client base across India.",
    icon: "compass",
  },
  {
    title: "Our Strengths",
    description:
      "Applied Research & Development, a comprehensive service portfolio, " +
      "value-driven solutions, and a client-centric approach.",
    icon: "lightbulb",
  },
  {
    title: "Our Activities",
    description:
      "Operating through Aanjaay Technologies, Aakkam Corporate Solutions, " +
      "and Aanjaay Industries Limited across technology, finance, and " +
      "manufacturing.",
    icon: "cpu",
  },
];

export const LEADERS: LeaderProfile[] = [
  {
    name: "Mr. N. Aravind",
    bio:
      "Mr. N. Aravind is a chief architect and driving force behind the " +
      "Group's operational execution. With over 21 years of IT and Textile " +
      "industry experience, he blends deep technical judgment with " +
      "disciplined delivery management. He leads high-performing " +
      "cross-functional teams and champions process modernization across " +
      "client engagements. He holds a B.E. (Electrical & Electronics) from " +
      "Bharathiar University.",
  },
  {
    name: "Mr. R. Palanisamy",
    bio:
      "Mr. R. Palanisamy has built a reputation for his strong work ethic, " +
      "decisive consensus building, and enduring client partnerships. With " +
      "more than 25 years in strategic marketing and commercial growth, he " +
      "shapes market-expansion strategies across key verticals and enterprise " +
      "channels. He is a graduate in Chemistry from Madras University.",
  },
  {
    name: "Mrs. A. Anitha",
    bio:
      "Mrs. A. Anitha champions ethical governance, sustainable enterprise " +
      "growth, and long-term stakeholder value. She oversees initiatives " +
      "that align operational excellence with measurable return on " +
      "investment, fostering a culture of accountability and " +
      "entrepreneurship across the Group. She is a Commerce graduate from " +
      "Madras University.",
  },
  {
    name: "Mr. K.N. Anand",
    bio:
      "Mr. K.N. Anand, co-founder of Aanjaay Group, established the " +
      "organization on a foundation of integrity, resilience, and " +
      "long-term value creation. He guides corporate strategy, investor " +
      "relations, and institutional governance, ensuring the Group sustains " +
      "competitive strength across market cycles. He is a Textile engineer " +
      "with a postgraduate qualification in Production Management.",
  },
];

export const CAREER_SECTIONS = [
  {
    heading: "Our People Philosophy",
    paragraphs: [
      "At Aanjaay Group, our legacy is powered by people who take " +
        "ownership, think critically, and build with purpose. Bringing " +
        "together experienced leaders and ambitious builders across software " +
        "engineering, corporate advisory, and industrial operations, we " +
        "create work that has real-world impact.",
      "We believe in a high-trust, high-accountability culture where " +
        "talent is recognized by contribution and impact—not hierarchy. " +
        "Every team member is encouraged to challenge assumptions, solve " +
        "meaningful problems, and grow alongside an organization with " +
        "decades of stability behind it.",
      "We are committed to an inclusive, merit-driven workplace that " +
        "values diverse perspectives, mutual respect, and long-term career " +
        "sustainability.",
    ],
  },
  {
    heading: "Work Culture & Collaboration",
    paragraphs: [
      "Modern work demands clarity, autonomy, and focus. Our teams " +
        "operate with transparent goals, direct communication, and a " +
        "results-first mindset—eliminating unnecessary friction so you can " +
        "do your best work.",
      "We support the wellbeing of our people and their families with " +
        "structured benefits, respectful work rhythms, and a supportive " +
        "environment across every group company.",
    ],
  },
  {
    heading: "Learning, AI Readiness & Career Growth",
    paragraphs: [
      "Industries evolve rapidly, and we invest continuously in keeping " +
        "our teams ahead. From hands-on upskilling in AI/ML and modern " +
        "software architecture to financial advisory mentorship and " +
        "leadership development, we give you the tools and exposure to " +
        "build a lasting, high-trajectory career.",
    ],
  },
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    title: "Accounts Executive / Assistant",
    code: "AA-AGC",
    division: "Accounts",
    description:
      "We are seeking a detail-oriented Accounts Executive to manage " +
      "day-to-day accounting operations across our group companies, " +
      "including financial reporting, ledger & trial balance " +
      "reconciliation, GST/taxation compliance, e-filing, and account " +
      "finalization.",
    skills: [
      "Proficiency in Tally and modern accounting workflows",
      "Strong command of accounting principles, taxation, and compliance",
    ],
  },
  {
    title: "Business Development & Solutions Executive",
    code: "ME2-CIL",
    division: "Software Development",
    description:
      "Join our technology division to drive client acquisition and " +
      "consultative sales for our Software Consultancy, SDE, and AI/ML " +
      "offerings. Ideal for candidates with 2–3 years of B2B software or " +
      "enterprise solutions experience; high-potential early-career " +
      "applicants are also welcome.",
    skills: [
      "Strong consultative selling, presentation, and communication skills",
      "Ability to understand client requirements and position technical solutions",
    ],
  },
  {
    title: "Inside Sales & Client Relations Executive",
    code: "TM-CIL",
    division: "Software Development",
    description:
      "We are looking for a proactive Inside Sales & Client Relations " +
      "Executive to qualify enterprise leads, coordinate discovery calls, " +
      "and build lasting client relationships for our software and " +
      "consultancy division. Candidates with 1–2 years of B2B outreach " +
      "experience or strong freshers may apply.",
    skills: [
      "Clear, persuasive verbal and written communication skills",
      "Structured follow-up, CRM discipline, and client-first attitude",
    ],
  },
];

export const SOLUTIONS_CONTENT = {
  overview:
    "Aanjaay Group combines decades of institutional credibility with " +
    "modern engineering, biotechnology, and financial expertise. From " +
    "Software Consultancy, Software Development Engineering (SDE), and " +
    "applied AI/ML services to Biotechnology, M&A, capital raising, and " +
    "exports, we partner with organizations from strategy and " +
    "architecture through deployment, governance, and scale.",
  services: [
    "Software Consultancy",
    "Software Development Engineering (SDE)",
    "Machine Learning & AI Services",
    "Enterprise Portal & Cloud Development",
    "Web Hosting & Domain Infrastructure",
    "Systems Integration & Modernization",
    "Biotechnology Services",
    "Bioprocess Development",
    "Enzymes and Biotransformation",
    "Recombinant DNA Technologies",
    "Resource Raising Solutions",
    "Corporate Revival & Restructuring",
    "Project Preparation & Appraisal",
    "Financial & Technical Due Diligence",
    "M&A Advisory Solutions",
    "IPO Advisory Services",
    "Venture Capital Funding",
    "Strategic Tax Planning",
    "Specialty Pharmaceutical Formulations",
    "Defense Systems (Kamikaze Drones & Payloads)",
    "Precision Engineering Manufacturing",
    "Exports & Industrial Operations",
  ],
};

export const CUSTOMER_SATISFACTION_PARAGRAPHS = [
  "Trust is earned over decades, not promised overnight. At Aanjaay " +
    "Group, client satisfaction is built into how we scope, govern, and " +
    "deliver every engagement—combining clear milestones, responsive " +
    "communication, and uncompromising quality standards.",
  "Whether architecting mission-critical software and AI systems, " +
    "advising on complex capital and M&A transactions, or delivering " +
    "industrial precision, we take a proactive, ownership-driven " +
    "approach. We listen deeply, anticipate operational risks early, and " +
    "measure our success by the tangible value our clients realize.",
  "A significant share of our growth comes directly from long-standing " +
    "client referrals—a testament to the reliability, integrity, and " +
    "consistent execution that define the Aanjaay Group legacy.",
];

export const RD_PARAGRAPHS = [
  "Standing still is never an option for a legacy enterprise. At Aanjaay " +
    "Group, Research & Development is our engine for long-term " +
    "relevance—ensuring our technology platforms, life-science " +
    "initiatives, and industrial processes continuously lead shifting " +
    "markets.",
  "Within our Software & AI division, R&D centers on Software " +
    "Development Engineering (SDE), applied Machine Learning & AI " +
    "workflows, intelligent automation, and resilient cloud architectures " +
    "that help clients turn data into decisive operational advantage.",
  "Aanjaay's Pharma Division operates a state-of-the-art R&D facility " +
    "in Chennai equipped with lab and pilot-scale systems, including " +
    "process chromatography, lyophilizers, and ultrafiltration systems. " +
    "Supporting specialty formulations across Cardiovascular, " +
    "Gastroenterological, Anti-Infectives, Nephrology, Hormonal, and " +
    "Oncology—spanning Lyophilized, Liquid, Dry Powder, Prefilled Syringe " +
    "Injectables, Tablets, and Capsules—our research also drives " +
    "next-generation Defense engineering in kamikaze drones and " +
    "tactical payloads.",
];
