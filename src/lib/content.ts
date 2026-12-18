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
    "Aanjaay Group of Companies has got diversified interests in Information " +
      "Technology, Biotechnology, Textile Industries, Corporate Solutions, " +
      "Mergers and Acquisitions, Exports and Animations. Few of our group " +
      "companies are listed in Bombay Stock Exchange. Going forward, Aanjaay " +
      "Group is focusing on new technologies and innovation to drive its " +
      "business in India and abroad. Our companies are building businesses " +
      "that will achieve growth through excellence and innovation, while " +
      "balancing the interests of shareholders, employees and civil society.",
    "Our whole-hearted commitment to serve our clients and investors is the " +
      "booster fuel that propels us forward. We are driven by innovation and " +
      "we live by it. We know that challenges are the steps of the ladder " +
      "that takes us higher and higher.",
  ],
};

export const GROUP_COMPANIES: GroupCompany[] = [
  {
    name: "Aanjaay Technologies",
    summary:
      "Software development, portal development, web hosting & domain " +
      "services, and software training.",
    image: "/images/aanjaay-technologies.jpg",
    href: "http://www.aanjaay.com/",
  },
  {
    name: "Aakkam Corporate Solutions",
    summary:
      "Resource raising, M&A advisory, IPO advisory, venture capital " +
      "funding, due diligence, and restructuring.",
    image: "/images/corporate-solutions.jpg",
    href: "https://aakkamcorp.com",
  },
  {
    name: "Aanjaay Industries Limited",
    summary:
      "Diversified industrial and manufacturing operations under the " +
      "Aanjaay Group.",
    image: "/images/aanjaay-industries.jpg",
    href: "https://www.aanjaayind.com",
  },
];

export const FOCUS_PILLARS: FocusPillar[] = [
  {
    title: "Our Solutions",
    excerpt:
      "Our domain expertise in different segments coupled with business " +
      "intelligence, embedded intelligence, and support systems.",
    image: "/images/solution.jpg",
    href: "/our-solutions",
  },
  {
    title: "Customer Satisfaction",
    excerpt:
      "Work done by Berry (Bart Allen) and Brodeur between 1990 and 1998 " +
      "defined ten 'Quality Values' which influence satisfaction.",
    image: "/images/customer-satisfaction.jpg",
    href: "/customer-satisfaction",
  },
  {
    title: "Research & Development",
    excerpt:
      "Aanjaay group's new product design and development is more than " +
      "often a crucial factor in the survival of our company.",
    image: "/images/research.jpg",
    href: "/research-development",
  },
];

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    title: "Our Assets",
    description:
      "Qualified & Dedicated staff, Excellent Infrastructure, A satisfied " +
      "Customer base all over India.",
    icon: "compass",
  },
  {
    title: "Our Strengths",
    description:
      "Research & Development, Extensive product range, Value for Money " +
      "products and services, Customer-centric approach.",
    icon: "lightbulb",
  },
  {
    title: "Our Activities",
    description:
      "The group companies of Aanjaay include Aanjaay Technologies, " +
      "Aakkam Corporate Solutions, and Aanjaay Industries Limited.",
    icon: "cpu",
  },
];

export const LEADERS: LeaderProfile[] = [
  {
    name: "Mr. N. Aravind",
    bio:
      "Mr. N. Aravind is one of the chief architects and driving force " +
      "behind the overall operations. Mr. Aravind has over 21 years of IT " +
      "and Textile industry experience. He synergizes the right blend of " +
      "technical and management skills to provide requisite direction to the " +
      "various accounts and teams that he manages. He has displayed " +
      "leadership in people management, and has been able to motivate his " +
      "team and carry people along with him in the most challenging of " +
      "circumstances. His role as an enabling service leader includes " +
      "driving process improvement initiatives on our client engagements. " +
      "He holds B.E. (Electrical & Electronics) from Bharathiar University.",
  },
  {
    name: "Mr. R. Palanisamy",
    bio:
      "Mr. R. Palanisamy has built a reputation for his strong work ethic, " +
      "results-oriented consensus building and exceptional ability to forge " +
      "and maintain major client relationships. He brings in with him wide " +
      "array of experience more than 25 years in the marketing arena and " +
      "very often comes out with matured business strategies. His timed " +
      "strategies were well out of the box in moving the Company up the " +
      "ladder. He is responsible for driving marketing strategies and plans " +
      "for selected channels. He is a graduate in Chemistry from Madras " +
      "University.",
  },
  {
    name: "Mrs. A. Anitha",
    bio:
      "Mrs. A. Anitha is firmly committed to the belief that business " +
      "organizations have deep social responsibility and this must be " +
      "discharged by conducting ethical and fair business, by involvement " +
      "with community issues and by building an ecologically sustainable " +
      "business. She personifies the Company's commitment to delivering " +
      "the highest quality services to its clients around the world. She " +
      "has a unique approach of initiatives that deliver a high ROI on " +
      "investment. She has led the company from front since its inception " +
      "developing it to a high profile company with the clear vision to " +
      "unite and empower all. She uses a simple, yet extensive management " +
      "model to create value, which promotes entrepreneurship, a focus on " +
      "the customer, and the constant pursuit of excellence. She is a " +
      "commerce graduate from Madras University.",
  },
  {
    name: "Mr. K.N. Anand",
    bio:
      "Mr. K.N. Anand, a co-founder of Aanjaay Group, conceived Aanjaay as " +
      "an organization which is deeply committed to Values, in the firm " +
      "belief that success in business would be its inevitable, eventual " +
      "outcome. Under his able leadership, the Company has achieved and has " +
      "been able to maintain its growth in sales despite very keen " +
      "competition in the industry. He is responsible for managing the " +
      "company, formulating and executing long-term strategies, and for all " +
      "interactions with clients, employees and investors. He is one of the " +
      "principal policymakers, setting the tone for the company's values, " +
      "ethics and culture. He is a Textile engineer and post graduate in " +
      "production management.",
  },
];

export const CAREER_SECTIONS = [
  {
    heading: "Our Philosophy",
    paragraphs: [
      "Bringing together the best people with the best technology to help " +
        "our clients build better, more profitable customer relationships " +
        "continues to fuel growth here at Aanjaay Group. We are always " +
        "looking for motivated candidates to join our winning team.",
      "Our people are passionate about their work, love to innovate and " +
        "thrive in a dynamic environment. At Aanjaay Group, we believe in " +
        "people leadership at every level, nurturing talent, and creativity. " +
        "We hire the best talent and we are proud of our team. At the root of " +
        "our success lies the commitment of our people and their ability to " +
        "excel. Our people power us and make Aanjaay Group a great place to " +
        "work.",
      "As a result, we create an inclusive environment that's rich in " +
        "diversity, acknowledges each individual's uniqueness and promotes " +
        "respect, personal achievement and stewardship.",
      "Aanjaay Group strives to attract and retain the best people and " +
        "provide an environment where they all develop professionally and " +
        "build a rewarding career.",
      "Joining Aanjaay Group translates its employees into continual " +
        "opportunities to expand on what you can do. Challenge yourself " +
        "with interesting work focused on delivering innovation and proven " +
        "solutions. Our employees come together with a wide variety of " +
        "consulting, technology skills and backgrounds to create talented " +
        "teams of problem-solvers. We help clients become high-performance " +
        "businesses.",
      "To face the challenges of the New World order, Aanjaay Group " +
        "attaches great importance to the development of its main resource - " +
        "People. At its core lies the recognition and respect for individual " +
        "dignity and human values. It is the caliber and professionalism of " +
        "its people that has helped Aanjaay Group maintain its leadership in " +
        "competitive environment.",
    ],
  },
  {
    heading: "Our Passion: Energized Action",
    paragraphs: [
      "A missionary zeal arising out of emotional engagement with the " +
        "organisation that makes work joyful and inspires each one to give " +
        "his or her best. The care and attention we exhibit towards our " +
        "employees is also extended to their families. You don't need to " +
        "worry about taking care of important things. We'll gladly do it for " +
        "you. Benefits offered to group employees vary by company and " +
        "location.",
    ],
  },
  {
    heading: "Training and Development",
    paragraphs: [
      "With a view to enhance their skills, Aanjaay group continuously " +
        "trains its people across all functions, levels and disciplines of " +
        "the organization. It has designed elaborate training and " +
        "development programs that encompass the technical, managerial, " +
        "behavioral and spiritual growth for its employees.",
    ],
  },
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    title: "Accounts Assistant",
    code: "AA-AGC",
    division: "Accounts",
    description:
      "Aanjaay Group is looking for Accounts Assistant, for its group " +
      "companies, with hands on experience in managing day to day accounts, " +
      "preparation of Cheques and other financial reports and entry, " +
      "preparation of Trial Balance & Ledger, Taxation, E-filing & " +
      "finalization of Accounts.",
    skills: [
      "Must have knowledge in Tally",
      "Excellent knowledge in A/C concepts",
    ],
  },
  {
    title: "Marketing Executive",
    code: "ME2-CIL",
    division: "Software Development",
    description:
      "Aanjaay Group is looking for Marketing Executives, for its Software " +
      "Development Division, with minimum 2 - 3 years experience in selling " +
      "Software Products or experienced in Selling Portals. Salary is not " +
      "a criteria for the suitable candidate.",
    skills: [
      "Excellent presentation and communication skills mandatory",
      "Freshers can also apply",
    ],
  },
  {
    title: "Tele Marketing Executives",
    code: "TM-CIL",
    division: "Software Development",
    description:
      "Aanjaay Group is looking for Female Tele Marketing Executives, for " +
      "its Software Development Division, with minimum 1 - 2 years " +
      "experience in selling Software Products or experienced in Selling " +
      "Portals. Salary is not a criteria for the suitable candidate.",
    skills: [
      "Excellent communication skills mandatory",
      "Freshers can also apply",
    ],
  },
];

export const SOLUTIONS_CONTENT = {
  overview:
    "Our Domain Expertise in different segments coupled with business " +
    "intelligence, embedded intelligences, support systems, software, " +
    "hardware platforms, operative systems and combination of process " +
    "excellence, quality frameworks, service delivery capabilities enable " +
    "us to offer a wide range of services which are exclusive, flexible " +
    "and evolving. Our service offerings will help customers to have a " +
    "easy go in the complex business environment through concept to " +
    "development services which covers strategy, architecture, development, " +
    "testing, deployment, integration, validation and support.",
  services: [
    "Software Development",
    "Portal Development",
    "Web Hosting & Domain Services",
    "Animations",
    "Software Training",
    "Bio Technology Services",
    "Bio Process Development",
    "Enzymes and Biotransformation",
    "Recombinant DNA Technologies",
    "Resource Raising Solutions",
    "Sick Industries Revival & Restructuring",
    "Project preparation and Appraisal",
    "Due Diligence",
    "M & A Advisory Solutions",
    "IPO Advisory Services",
    "Venture Capital Funding",
    "Tax Planning",
    "And many more...",
  ],
};

export const CUSTOMER_SATISFACTION_PARAGRAPHS = [
  "Work done by Berry (Bart Allen) and Brodeur between 1990 and 1998 " +
    "defined ten 'Quality Values' which influence satisfaction behavior, " +
    "further expanded by Berry in 2002 and known as the ten domains of " +
    "satisfaction. These ten domains of satisfaction include: Quality, " +
    "Value, Timeliness, Efficiency, Ease of Access, Environment, " +
    "Inter-departmental Teamwork, Front line Service Behaviors, Commitment " +
    "to the Customer and Innovation.",
  "Aanjaay group takes utmost care in achieving all the ten domains of " +
    "satisfaction. Because satisfaction is basically a psychological state " +
    "we take excellent measures and great care to achieve it. We are " +
    "proactive hence we are able to understand their demands completely " +
    "and we are able to cater to their exact needs. Aanjaay group has " +
    "procured more business through customer reference than through " +
    "advertising. Customer satisfaction is a path in building customer " +
    "loyalty in both consumer and B2B business markets. Our customer " +
    "satisfaction researches are focused on building customer loyalty. An " +
    "actionable and action oriented approach, our customer satisfaction " +
    "research engagements help build customer loyalty, market share and " +
    "competitive advantage.",
];

export const RD_PARAGRAPHS = [
  "Aanjaay group's new product design and development is more than often a " +
    "crucial factor in the survival of our company. We understand that " +
    "this industry is fast changing hence we continually revise our design " +
    "and range of products. This is necessary due to continuous technology " +
    "change and development as well as other competitors and the changing " +
    "preference of customers. Our system puts the customer needs first, and " +
    "only produces goods that are known to sell. Market research is carried " +
    "out, which establishes what is needed. Our development in technology is " +
    "a matter of selling what it is possible to make. Our product range is " +
    "developed so that production processes are as efficient as possible " +
    "and the products are technically superior, hence possessing a natural " +
    "advantage in the market place.",
  "Aanjaay's Software Department is involved in the development of new " +
    "Internet based approaches to education. The promise of distance " +
    "learning, where geography is no longer a limitation, is great. We are " +
    "studying ways to seamlessly integrate our software applications with " +
    "the Internet.",
  "Aanjaay's Pharma Division has started the setup of a State-of-art R&D " +
    "facility at Chennai with a wide array of lab & pilot scale equipments " +
    "like process Chromatography system, Lyophiliser, Ultra filtration " +
    "system. We are committed to develop innovative and effective drugs and " +
    "bring them to the market for the benefit of humanity. Our research " +
    "drives the company's plans to emerge as a unique and innovative " +
    "organization. The main focus of the R&D is formulation development, " +
    "API development, process optimization, analytical development.",
];
