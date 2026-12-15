// Centralized content, links, and asset configuration for the Mediovate /v2 homepage.
// Edit any copy, metrics, links, images, or form labels here without touching UI components.

export const SITE_METADATA = {
  title: "Custom Software Solutions Built Around Your Business | Mediovate",
  description:
    "We design and build websites, web apps, mobile apps and enterprise software for businesses that want technology shaped around how they work.",
};

// -----------------------------------------------------------------------------
// 01. Header & Hero
// -----------------------------------------------------------------------------

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
  links: { label: string; href: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Services",
    href: "#services",
    active: true,
    links: [
      { label: "Mobile app development", href: "#services" },
      { label: "Web development", href: "#services" },
      { label: "E-commerce and CMS development", href: "#services" },
      { label: "Custom software development", href: "#services" },
      { label: "Emerging technologies", href: "#services" },
    ],
  },
  {
    label: "Solutions",
    href: "#solutions",
    links: [
      { label: "Startup IT solutions", href: "#solutions" },
      { label: "Enterprise IT solutions", href: "#solutions" },
      { label: "Digital transformation", href: "#solutions" },
      { label: "Business process automation", href: "#solutions" },
      { label: "Custom software solutions", href: "#solutions" },
      { label: "SaaS solutions", href: "#solutions" },
    ],
  },
  {
    label: "Portfolio",
    href: "#portfolio",
    links: [
      { label: "All projects", href: "#portfolio" },
      { label: "Web development", href: "#portfolio" },
      { label: "Mobile apps", href: "#portfolio" },
      { label: "Custom software", href: "#portfolio" },
    ],
  },
  {
    label: "Why Mediovate",
    href: "#why-mediovate",
    links: [
      { label: "Why businesses choose us", href: "#why-mediovate" },
      { label: "Our development process", href: "#process" },
      { label: "Technology stack", href: "#tech-stack" },
      { label: "Engagement models", href: "#engagement" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
    ],
  },
];

export const HERO_DATA = {
  logo: {
    src: "/assets/figma/logos/mediovate-logo-header.svg",
    alt: "Mediovate",
  },
  backgroundImage: "/assets/figma/images/hero-bg.png",
  centreShadeMotif: "/assets/figma/motifs/hero-centre-shade.svg",
  headerCta: {
    label: "Get a free consultation",
    href: "#contact",
    icon: "/assets/figma/icons/calendar-check.svg",
  },
  headlineLine1: "Custom software solutions built",
  headlineLine2: "around your business",
  description:
    "We design and build websites, web apps, mobile apps and enterprise software for businesses that want technology shaped around how they work.",
  primaryCta: {
    label: "Let's discuss your project",
    href: "#contact",
    icon: "/assets/figma/icons/arrow-up-right-blue.svg",
  },
  sectionNavMap: [
    { id: "services", label: "Services" },
    { id: "solutions", label: "Solutions" },
    { id: "portfolio", label: "Portfolio" },
    { id: "why-mediovate", label: "Why Mediovate" },
  ],
};

// -----------------------------------------------------------------------------
// 02. Trust Strip & Stats
// -----------------------------------------------------------------------------

export const INDUSTRY_STAT_CHIPS = [
  "Healthcare",
  "Education",
  "Real estate",
  "Retail",
  "Finance",
  "Travel",
  "Manufacturing",
];

export const CLIENT_LOGOS = Array.from({ length: 6 }, (_, index) => ({
  id: `client-${index + 1}`,
  label: "[Client logo]",
  icon: "/assets/figma/motifs/client-logo-star.svg",
}));

export const STATS_DATA = {
  eyebrow: "Track record",
  headingPrefix: "Mediovate in ",
  headingAccent: "numbers",
  featuredStat: {
    value: "50",
    suffix: "+",
    title: "Projects delivered",
    description:
      "Websites, apps and business software shipped for clients across industries.",
    icon: "/assets/figma/icons/rocket-light.svg",
    ellipseMotif: "/assets/figma/motifs/stats-ellipse.svg",
    dotGridMotif: "/assets/figma/motifs/stats-dot-grid.svg",
    starMotif: "/assets/figma/motifs/stats-star-outline.svg",
  },
  topStats: [
    {
      value: "40",
      suffix: "+",
      label: "Years of experience",
      icon: "/assets/figma/icons/calendar-range.svg",
      insetClass: "inset-[8.33%_12.5%_12.5%_12.5%]",
    },
    {
      value: "25",
      suffix: "+",
      label: "Developers, designers and testers",
      icon: "/assets/figma/icons/users-round.svg",
      insetClass: "inset-[12.5%_8.33%]",
    },
  ],
  industriesStat: {
    value: "35",
    suffix: "+",
    label: "Industries served",
    icon: "/assets/figma/icons/layout-grid.svg",
    chips: INDUSTRY_STAT_CHIPS,
  },
  logoWall: {
    heading: "Trusted by startups and established businesses",
    description:
      "Companies across healthcare, retail, real estate and finance rely on Mediovate for their digital products.",
    logos: CLIENT_LOGOS,
  },
};

// -----------------------------------------------------------------------------
// 03. Services Overview
// -----------------------------------------------------------------------------

export interface FeaturedServiceCard {
  number: string;
  title: string;
  description: string;
  chips: string[];
  linkLabel: string;
  href: string;
  icon: string;
  image: string;
  variant: "dark" | "blue";
}

export const FEATURED_SERVICES: FeaturedServiceCard[] = [
  {
    number: "01",
    title: "Mobile app development",
    description:
      "We build iOS, Android and cross-platform apps that load quickly, feel natural on every device and are ready for app store approval.",
    chips: ["iOS", "Android", "Flutter", "React Native"],
    linkLabel: "Explore mobile app development",
    href: "#contact",
    icon: "/assets/figma/icons/smartphone.svg",
    image: "/assets/figma/images/service-mobile.png",
    variant: "dark",
  },
  {
    number: "02",
    title: "Web development",
    description:
      "From company websites to data-heavy web applications, we write clean, scalable code with React, Angular, Node.js, Python and other proven frameworks.",
    chips: ["Website development", "Web applications", "ReactJS", "Node.js"],
    linkLabel: "Explore web development",
    href: "#contact",
    icon: "/assets/figma/icons/code-xml.svg",
    image: "/assets/figma/images/service-web.png",
    variant: "blue",
  },
];

export interface StandardServiceCard {
  number: string;
  title: string;
  description: string;
  chips: string[];
  linkLabel: string;
  href: string;
  icon: string;
}

export const STANDARD_SERVICES: StandardServiceCard[] = [
  {
    number: "03",
    title: "E-commerce and CMS development",
    description:
      "We set up online stores, marketplaces and content platforms that your team can update without calling a developer for every change.",
    chips: ["Shopify", "Magento", "WordPress", "Marketplaces"],
    linkLabel: "Explore e-commerce development",
    href: "#contact",
    icon: "/assets/figma/icons/shopping-cart.svg",
  },
  {
    number: "04",
    title: "Custom software development",
    description:
      "When ready-made tools stop fitting your process, we build CRM, ERP, SaaS and other business software that matches how your team actually works.",
    chips: ["Enterprise software", "CRM", "ERP", "SaaS products"],
    linkLabel: "Explore custom software",
    href: "#contact",
    icon: "/assets/figma/icons/blocks.svg",
  },
  {
    number: "05",
    title: "Emerging technologies",
    description:
      "We bring AI chatbots, voice agents, cloud infrastructure and automated testing into products that need to do more with less manual effort.",
    chips: ["AI development", "AI chatbots", "AWS cloud", "Selenium testing"],
    linkLabel: "Explore emerging technologies",
    href: "#contact",
    icon: "/assets/figma/icons/cpu.svg",
  },
];

export const SERVICES_DATA = {
  eyebrow: "What we build",
  headingPrefix: "Development services ",
  headingAccent: "built around",
  headingSuffix: " your goals",
  description:
    "Whether you need a fast company website or a complex enterprise platform, our team handles design, development, testing and launch under one roof.",
  headerCta: { label: "View all services", href: "#contact" },
  featured: FEATURED_SERVICES,
  standard: STANDARD_SERVICES,
  specialistCallout: {
    title: "Software for market research teams",
    description:
      "We build survey creation tools, panel management systems and fraud detection that keeps your response data clean and reliable.",
    ctaLabel: "See research software solutions",
    ctaHref: "#contact",
    icon: "/assets/figma/icons/clipboard-list.svg",
    starMotif: "/assets/figma/motifs/callout-star.svg",
  },
};

// -----------------------------------------------------------------------------
// 04. Solutions by Business Need
// -----------------------------------------------------------------------------

export interface SolutionCard {
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  icon: string;
  featured?: boolean;
}

export const SOLUTION_CARDS: SolutionCard[] = [
  {
    title: "Startup IT solutions",
    description:
      "Validate your idea with an MVP, launch quickly and grow the product as real users arrive.",
    linkLabel: "See startup solutions",
    href: "#contact",
    icon: "/assets/figma/icons/rocket-white.svg",
    featured: true,
  },
  {
    title: "Enterprise IT solutions",
    description:
      "Modernize legacy systems, connect scattered tools and give large teams secure software that handles heavy workloads.",
    linkLabel: "See enterprise solutions",
    href: "#contact",
    icon: "/assets/figma/icons/building-2.svg",
  },
  {
    title: "Digital transformation",
    description:
      "Move paper-based and spreadsheet-driven work into connected digital systems that your whole organization can use.",
    linkLabel: "Start your transformation",
    href: "#contact",
    icon: "/assets/figma/icons/refresh-ccw-dot.svg",
  },
  {
    title: "Business process automation",
    description:
      "Cut repetitive manual work with workflows, integrations and AI that take care of routine tasks for your team.",
    linkLabel: "Automate your processes",
    href: "#contact",
    icon: "/assets/figma/icons/workflow.svg",
  },
  {
    title: "Custom software solutions",
    description:
      "Get software designed around your exact process when off-the-shelf products force too many compromises.",
    linkLabel: "Discuss custom software",
    href: "#contact",
    icon: "/assets/figma/icons/puzzle.svg",
  },
  {
    title: "SaaS solutions",
    description:
      "Plan, build and scale a subscription product with multi-tenant architecture, billing and analytics in place from the start.",
    linkLabel: "Build your SaaS product",
    href: "#contact",
    icon: "/assets/figma/icons/layers.svg",
  },
];

export const SOLUTIONS_DATA = {
  eyebrow: "Solutions",
  headingPrefix: "Solutions for the ",
  headingAccent: "challenges",
  headingSuffix: " your business faces",
  description:
    "Start here if you know what needs to change in your business but haven't picked the technology yet. We'll recommend the right approach.",
  cta: { label: "Explore all solutions", href: "#contact" },
  helpNote: {
    text: "Not sure which service you need? Our experts can help you decide.",
    icon: "/assets/figma/icons/message-circle-question.svg",
  },
  cards: SOLUTION_CARDS,
};

// -----------------------------------------------------------------------------
// 05. AI & Emerging Tech Spotlight
// -----------------------------------------------------------------------------

export const AI_PILLARS = [
  {
    title: "AI chatbot development",
    description:
      "Chatbots trained on your own content answer customer questions on your website, WhatsApp and support channels at any hour of the day.",
    icon: "/assets/figma/icons/message-square-text.svg",
  },
  {
    title: "AI voice agents",
    description:
      "Voice agents answer and place calls, qualify leads and book appointments, then log every conversation in your CRM.",
    icon: "/assets/figma/icons/audio-lines.svg",
  },
  {
    title: "AI integration",
    description:
      "We add features such as recommendations, document reading and demand forecasting to the products and tools you already run.",
    icon: "/assets/figma/icons/brain-circuit.svg",
  },
  {
    title: "Cloud and automation",
    description:
      "AWS cloud setups and Selenium automated testing keep your releases fast, stable and ready to scale.",
    icon: "/assets/figma/icons/cloud-cog.svg",
  },
];

export const AI_SPOTLIGHT_DATA = {
  eyebrow: "AI development",
  headingPrefix: "Put ",
  headingAccent: "AI to work",
  headingSuffix: " inside your business",
  description:
    "Our AI team builds practical tools that answer customers, handle calls and speed up internal work, and we connect them to the systems you already use.",
  primaryCta: { label: "Book an AI consultation", href: "#contact" },
  secondaryCta: { label: "Explore AI services", href: "#services" },
  glowMotif: "/assets/figma/motifs/ai-glow.svg",
  visualImage: "/assets/figma/images/ai-spotlight.png",
  visualImageAlt: "AI and automation software engineering",
  chatWidget: {
    assistantName: "Mediovate assistant",
    statusText: "Online · replies instantly",
    avatarIcon: "/assets/figma/icons/bot.svg",
    onlineDotIcon: "/assets/figma/icons/online-dot.svg",
    userMessage: "Can I reschedule my appointment to Friday?",
    botMessage:
      "Done. You are booked for Friday at 11:30 am, and I have updated your record in the CRM.",
  },
  voiceChip: {
    label: "AI voice agent on a call",
    icon: "/assets/figma/icons/phone-call.svg",
    waveHeights: [8, 14, 20, 12, 18, 10, 16, 6],
  },
  pillars: AI_PILLARS,
};

// -----------------------------------------------------------------------------
// 06. Industries
// -----------------------------------------------------------------------------

export interface IndustryTile {
  title: string;
  description: string;
  capabilities: string;
  icon: string;
  image: string;
  href: string;
  large?: boolean;
  desktopWidthClass?: string;
}

export const INDUSTRIES_ROW_1: IndustryTile[] = [
  {
    title: "Healthcare",
    description:
      "Patient-facing apps and clinic software that keep sensitive health data secure.",
    capabilities:
      "Telemedicine apps · Appointment booking · Patient portals · Clinic management",
    icon: "/assets/figma/icons/heart-pulse.svg",
    image: "/assets/figma/images/industry-healthcare.png",
    href: "#contact",
    large: true,
    desktopWidthClass: "lg:flex-1",
  },
  {
    title: "Education",
    description:
      "Learning platforms that keep students engaged and reduce admin work for teachers.",
    capabilities: "LMS · Online courses · Exam and assessment tools",
    icon: "/assets/figma/icons/graduation-cap.svg",
    image: "/assets/figma/images/industry-education.png",
    href: "#contact",
    desktopWidthClass: "lg:w-[270px] xl:w-[330px] lg:shrink-0",
  },
  {
    title: "Real estate",
    description:
      "Property platforms that turn online browsing into site visits and bookings.",
    capabilities: "Listing portals · Broker CRMs · Property management",
    icon: "/assets/figma/icons/building.svg",
    image: "/assets/figma/images/industry-real-estate.png",
    href: "#contact",
    desktopWidthClass: "lg:w-[255px] xl:w-[310px] lg:shrink-0",
  },
];

export const INDUSTRIES_ROW_2: IndustryTile[] = [
  {
    title: "E-commerce and retail",
    description:
      "Online stores and retail systems that keep inventory, orders and customers in sync.",
    capabilities: "Storefronts · Marketplaces · POS and inventory",
    icon: "/assets/figma/icons/store.svg",
    image: "/assets/figma/images/industry-ecommerce.png",
    href: "#contact",
  },
  {
    title: "Finance and banking",
    description:
      "Financial apps with security, compliance and audit trails built in from the start.",
    capabilities: "Payment apps · Loan management · Fraud detection",
    icon: "/assets/figma/icons/landmark.svg",
    image: "/assets/figma/images/industry-finance.png",
    href: "#contact",
  },
  {
    title: "Travel and hospitality",
    description:
      "Booking and guest experience software that works across devices and time zones.",
    capabilities: "Booking engines · Hotel management · Itinerary apps",
    icon: "/assets/figma/icons/plane.svg",
    image: "/assets/figma/images/industry-travel.png",
    href: "#contact",
  },
  {
    title: "Manufacturing",
    description:
      "Systems that connect the shop floor, inventory and management reporting.",
    capabilities: "ERP · Inventory tracking · Production planning",
    icon: "/assets/figma/icons/factory.svg",
    image: "/assets/figma/images/industry-manufacturing.png",
    href: "#contact",
  },
];

export const INDUSTRIES_DATA = {
  eyebrow: "Industries",
  headingPrefix: "Software built for the way ",
  headingAccent: "your industry",
  headingSuffix: " works",
  description:
    "Every industry has its own rules, users and data. We bring that understanding into the first planning call, so your product fits from day one.",
  headerCta: { label: "View all industries", href: "#contact" },
  cardLinkLabel: "Know more",
  row1: INDUSTRIES_ROW_1,
  row2: INDUSTRIES_ROW_2,
};

// -----------------------------------------------------------------------------
// 07. Portfolio & Case Studies
// -----------------------------------------------------------------------------

export type PortfolioCategory =
  | "All projects"
  | "Web development"
  | "Mobile apps"
  | "Custom software";

export const PORTFOLIO_TABS: PortfolioCategory[] = [
  "All projects",
  "Web development",
  "Mobile apps",
  "Custom software",
];

export interface PortfolioProject {
  id: string;
  tag: string;
  category: Exclude<PortfolioCategory, "All projects">;
  title: string;
  description: string;
  image: string;
  href: string;
  results: { value: string; label: string }[];
  tech: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "project-1",
    tag: "[Industry] · Web app",
    category: "Web development",
    title: "[Project or client name]",
    description:
      "We built a [type of product] for a [industry] company that needed to [business problem].",
    image: "/assets/figma/images/portfolio-1.png",
    href: "#contact",
    results: [
      { value: "[40%]", label: "[faster order processing]" },
      { value: "[50k+]", label: "[app downloads]" },
    ],
    tech: ["[React]", "[Node.js]", "[AWS]"],
  },
  {
    id: "project-2",
    tag: "[Industry] · Mobile app",
    category: "Mobile apps",
    title: "[Project or client name]",
    description:
      "We built a [type of product] for a [industry] company that needed to [business problem].",
    image: "/assets/figma/images/portfolio-2.png",
    href: "#contact",
    results: [
      { value: "[40%]", label: "[faster order processing]" },
      { value: "[50k+]", label: "[app downloads]" },
    ],
    tech: ["[React]", "[Node.js]", "[AWS]"],
  },
  {
    id: "project-3",
    tag: "[Industry] · Custom software",
    category: "Custom software",
    title: "[Project or client name]",
    description:
      "We built a [type of product] for a [industry] company that needed to [business problem].",
    image: "/assets/figma/images/portfolio-3.png",
    href: "#contact",
    results: [
      { value: "[40%]", label: "[faster order processing]" },
      { value: "[50k+]", label: "[app downloads]" },
    ],
    tech: ["[React]", "[Node.js]", "[AWS]"],
  },
];

export const PORTFOLIO_DATA = {
  eyebrow: "Portfolio",
  headingPrefix: "Work ",
  headingAccent: "we're proud",
  headingSuffix: " to show",
  description:
    "A selection of websites, mobile apps and business software we have designed and built for clients across industries.",
  tabs: PORTFOLIO_TABS,
  projects: PORTFOLIO_PROJECTS,
  cardCtaLabel: "View case study",
  sectionCta: { label: "View full portfolio", href: "#contact" },
  midPageBanner: {
    heading: "Have a project in mind?",
    description:
      "Tell us what you want to build, and we'll come back with a suggested approach, a timeline and a cost estimate.",
    ctaLabel: "Get a free project estimate",
    ctaHref: "#contact",
    largeStarMotif: "/assets/figma/motifs/cta-star-large.svg",
    smallStarMotif: "/assets/figma/motifs/cta-star-small.svg",
  },
};

// -----------------------------------------------------------------------------
// 08. Why Mediovate
// -----------------------------------------------------------------------------

export const WHY_REASONS = [
  {
    title: "Built around your business",
    description:
      "We start with your goals, users and processes before we suggest any technology.",
    icon: "/assets/figma/icons/target.svg",
  },
  {
    title: "Transparent pricing and timelines",
    description:
      "You get a detailed estimate up front and regular progress updates, with no surprise invoices along the way.",
    icon: "/assets/figma/icons/receipt-text.svg",
  },
  {
    title: "One complete team",
    description:
      "Designers, developers, testers and project managers work on your product together as a single team.",
    icon: "/assets/figma/icons/users-round-sm.svg",
  },
  {
    title: "Agile delivery",
    description:
      "We ship work in short sprints, so you can review progress and adjust priorities every two weeks.",
    icon: "/assets/figma/icons/iteration-cw.svg",
  },
  {
    title: "Quality and security as standard",
    description:
      "Code reviews, automated testing and secure coding practices are part of every project we deliver.",
    icon: "/assets/figma/icons/shield-check.svg",
  },
  {
    title: "Support after launch",
    description:
      "Our team stays with you for maintenance, updates and new features once your product is live.",
    icon: "/assets/figma/icons/life-buoy.svg",
  },
];

export const WHY_MEDIOVATE_DATA = {
  eyebrow: "Why Mediovate",
  headingPrefix: "Why businesses ",
  headingAccent: "choose",
  headingSuffix: " Mediovate",
  description:
    "We pair technical depth with clear communication, so you always know what is being built, when it will be ready and what it will cost.",
  headerCta: { label: "Learn more about us", href: "#contact" },
  teamImage: "/assets/figma/images/why-team.png",
  teamImageAlt: "Mediovate engineering and design team collaborating",
  teamOverlayText:
    "Designers, developers, testers and project managers on one team.",
  teamAvatarColors: ["#1a69fd", "#1a69fd", "#7fb0ff", "#4a5568"],
  reasons: WHY_REASONS,
};

// -----------------------------------------------------------------------------
// 09. Development Process
// -----------------------------------------------------------------------------

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery and consultation",
    description:
      "We learn about your business, your users and your goals, then agree on the project scope and how success will be measured.",
  },
  {
    step: "02",
    title: "Planning and estimation",
    description:
      "You receive a project plan that covers features, technology choices, the timeline and the full cost.",
  },
  {
    step: "03",
    title: "UI/UX design",
    description:
      "Our designers create wireframes and visual designs, and you approve them before any development begins.",
  },
  {
    step: "04",
    title: "Development",
    description:
      "Developers build the product in two-week sprints and share working versions with you for feedback.",
  },
  {
    step: "05",
    title: "Testing and quality assurance",
    description:
      "Manual and automated tests check performance, security and usability across devices and browsers.",
  },
  {
    step: "06",
    title: "Launch and support",
    description:
      "We deploy your product, monitor it closely after release and handle updates as your business grows.",
  },
];

export const PROCESS_DATA = {
  eyebrow: "Our process",
  headingPrefix: "How we take your project from ",
  headingAccent: "idea to launch",
  description:
    "A clear six-step process keeps every project predictable, from the first call to long-term support.",
  headerCta: { label: "See our development process", href: "#contact" },
  glowMotif: "/assets/figma/motifs/process-glow.svg",
  steps: PROCESS_STEPS,
};

// -----------------------------------------------------------------------------
// 10. Technology Stack
// -----------------------------------------------------------------------------

export interface TechTabData {
  id: string;
  label: string;
  count: string;
  subtitle: string;
  items: { name: string; icon: string }[];
}

export const TECH_STACK_TABS: TechTabData[] = [
  {
    id: "mobile",
    label: "Mobile",
    count: "5",
    subtitle: "Native and cross-platform apps for iOS and Android",
    items: [
      { name: "Swift (iOS)", icon: "/assets/figma/logos/tech-swift.svg" },
      { name: "Kotlin (Android)", icon: "/assets/figma/logos/tech-kotlin.svg" },
      { name: "Flutter", icon: "/assets/figma/logos/tech-flutter.svg" },
      { name: "React Native", icon: "/assets/figma/logos/tech-react.svg" },
      { name: "Ionic", icon: "/assets/figma/logos/tech-ionic.svg" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    count: "3",
    subtitle: "Fast, accessible web interfaces built with modern frameworks",
    items: [
      { name: "ReactJS", icon: "/assets/figma/logos/tech-react.svg" },
      { name: "Angular", icon: "/assets/figma/logos/tech-angular.svg" },
      { name: "Vue.js", icon: "/assets/figma/logos/tech-vue.svg" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    count: "5",
    subtitle: "Scalable APIs, services and enterprise integrations",
    items: [
      { name: "Node.js", icon: "/assets/figma/logos/tech-nodejs.svg" },
      { name: "Python", icon: "/assets/figma/logos/tech-python.svg" },
      { name: "PHP", icon: "/assets/figma/logos/tech-php.svg" },
      { name: "Django", icon: "/assets/figma/logos/tech-django.svg" },
      { name: "Java", icon: "/assets/figma/logos/tech-java.svg" },
    ],
  },
  {
    id: "fullstack",
    label: "Full stack",
    count: "2",
    subtitle: "Unified JavaScript and Python stacks from UI to database",
    items: [
      { name: "ReactJS", icon: "/assets/figma/logos/tech-react.svg" },
      { name: "Node.js", icon: "/assets/figma/logos/tech-nodejs.svg" },
    ],
  },
  {
    id: "ecommerce",
    label: "E-commerce and CMS",
    count: "3",
    subtitle: "Online stores, marketplaces and easy-to-manage content platforms",
    items: [
      { name: "Shopify", icon: "/assets/figma/logos/tech-shopify.svg" },
      { name: "Magento", icon: "/assets/figma/logos/tech-magento.svg" },
      { name: "WordPress", icon: "/assets/figma/logos/tech-wordpress.svg" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    count: "3",
    subtitle: "Reliable relational and document databases tuned for scale",
    items: [
      { name: "MongoDB", icon: "/assets/figma/logos/tech-mongodb.svg" },
      { name: "MySQL", icon: "/assets/figma/logos/tech-mysql.svg" },
      { name: "AWS", icon: "/assets/figma/logos/tech-aws.svg" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud and testing",
    count: "2",
    subtitle: "Cloud infrastructure and automated release verification",
    items: [
      { name: "AWS", icon: "/assets/figma/logos/tech-aws.svg" },
      { name: "Selenium", icon: "/assets/figma/logos/tech-selenium.svg" },
    ],
  },
  {
    id: "ai",
    label: "AI",
    count: "[X]",
    subtitle: "Practical chatbots, voice agents and intelligent automation",
    items: [
      { name: "Python", icon: "/assets/figma/logos/tech-python.svg" },
      { name: "Node.js", icon: "/assets/figma/logos/tech-nodejs.svg" },
      { name: "AWS", icon: "/assets/figma/logos/tech-aws.svg" },
    ],
  },
];

export const ALSO_IN_STACK = [
  { name: "ReactJS", icon: "/assets/figma/logos/tech-react-sm.svg" },
  { name: "Angular", icon: "/assets/figma/logos/tech-angular.svg" },
  { name: "Vue.js", icon: "/assets/figma/logos/tech-vue.svg" },
  { name: "Node.js", icon: "/assets/figma/logos/tech-nodejs.svg" },
  { name: "Python", icon: "/assets/figma/logos/tech-python.svg" },
  { name: "PHP", icon: "/assets/figma/logos/tech-php.svg" },
  { name: "Django", icon: "/assets/figma/logos/tech-django.svg" },
  { name: "Java", icon: "/assets/figma/logos/tech-java.svg" },
  { name: "Shopify", icon: "/assets/figma/logos/tech-shopify.svg" },
  { name: "Magento", icon: "/assets/figma/logos/tech-magento.svg" },
  { name: "WordPress", icon: "/assets/figma/logos/tech-wordpress.svg" },
  { name: "MongoDB", icon: "/assets/figma/logos/tech-mongodb.svg" },
  { name: "MySQL", icon: "/assets/figma/logos/tech-mysql.svg" },
  { name: "AWS", icon: "/assets/figma/logos/tech-aws.svg" },
  { name: "Selenium", icon: "/assets/figma/logos/tech-selenium.svg" },
];

export const TECH_STACK_DATA = {
  eyebrow: "Technology stack",
  headingPrefix: "Technologies ",
  headingAccent: "we work with",
  description:
    "We choose the stack that suits your product, budget and long-term plans instead of forcing one tool onto every project.",
  headerCta: { label: "View our full technology stack", href: "#contact" },
  alsoInStackLabel: "Also in our stack:",
  tabs: TECH_STACK_TABS,
  alsoInStack: ALSO_IN_STACK,
};

// -----------------------------------------------------------------------------
// 11. Engagement Models
// -----------------------------------------------------------------------------

export const ENGAGEMENT_MODELS = [
  {
    title: "Fixed-price project",
    description:
      "We agree on the features, cost and delivery date before work begins, and you pay the price we quoted.",
    bestFor: "Projects with a clear, stable scope",
    icon: "/assets/figma/icons/file-check-2.svg",
    featured: false,
  },
  {
    title: "Dedicated development team",
    description:
      "A full team works only on your product and reports directly to you, month after month.",
    bestFor: "Long-term products and evolving requirements",
    icon: "/assets/figma/icons/users-white.svg",
    featured: true,
  },
  {
    title: "Hire developers",
    description:
      "Add individual developers to your in-house team by the hour or month when you need a specific skill.",
    bestFor: "Extra capacity or niche expertise",
    icon: "/assets/figma/icons/user-plus.svg",
    featured: false,
  },
];

export const ENGAGEMENT_DATA = {
  eyebrow: "Engagement models",
  headingPrefix: "Flexible ways to ",
  headingAccent: "work with us",
  description:
    "Choose the model that fits your budget, your timeline and how involved you want to be.",
  bestForLabel: "Best for",
  starMotif: "/assets/figma/motifs/engagement-star.svg",
  bottomCta: { label: "Discuss your requirements", href: "#contact" },
  models: ENGAGEMENT_MODELS,
};

// -----------------------------------------------------------------------------
// 12. Testimonials
// -----------------------------------------------------------------------------

export const TESTIMONIAL_SLIDES = [
  {
    featured: {
      quote:
        "[Real client quote, 40 to 60 words, ideally mentioning a specific result. Publish only genuine quotes with the client’s written permission.]",
      name: "[Full name]",
      meta: "[Role, company name] · [Project type]",
    },
    side: [
      {
        quote:
          "[Genuine client quote with written approval, ideally mentioning a specific result.]",
        name: "[Full name]",
        meta: "[Role, company] · [Project type]",
      },
      {
        quote:
          "[Genuine client quote with written approval, ideally mentioning a specific result.]",
        name: "[Full name]",
        meta: "[Role, company] · [Project type]",
      },
    ],
  },
];

export const TESTIMONIALS_DATA = {
  eyebrow: "Testimonials",
  headingPrefix: "What our ",
  headingAccent: "clients",
  headingSuffix: " say",
  description:
    "Feedback from founders and business leaders who trusted us with their products.",
  ratingBadge: {
    rating: "[Rating]",
    source: "[Clutch or GoodFirms rating]",
    starsIcon: "/assets/figma/motifs/stars-5-lg.svg",
  },
  totalDots: 5,
  featuredStarMotif: "/assets/figma/motifs/testimonial-star.svg",
  userIcon: "/assets/figma/icons/user.svg",
  playIcon: "/assets/figma/icons/play.svg",
  sideStarsIcon: "/assets/figma/motifs/stars-5-sm.svg",
  watchVideoLabel: "Watch video review",
  watchVideoHref: "#contact",
  readMoreLabel: "Read more client stories",
  readMoreHref: "#contact",
  prevIcon: "/assets/figma/icons/arrow-left.svg",
  nextIcon: "/assets/figma/icons/arrow-right.svg",
  slides: TESTIMONIAL_SLIDES,
};

// -----------------------------------------------------------------------------
// 13. FAQ
// -----------------------------------------------------------------------------

export const FAQ_ITEMS = [
  {
    question: "What services does Mediovate offer?",
    answer:
      "We build websites, web applications, iOS and Android apps, e-commerce stores and custom enterprise software such as CRM, ERP and SaaS products. We also develop AI chatbots, AI voice agents and cloud solutions on AWS.",
  },
  {
    question: "How much does custom software development cost?",
    answer:
      "The cost depends on the features, platforms, integrations and timeline your project needs. After a free consultation, we share a detailed estimate so you know the budget before any work starts.",
  },
  {
    question: "How long does it take to build a website or an app?",
    answer:
      "A business website usually takes [X] to [Y] weeks, while a mobile app or web application typically takes [X] to [Y] months. We confirm the exact timeline in your project plan.",
  },
  {
    question: "Do you work with startups or only large companies?",
    answer:
      "We work with both. Startups come to us for MVPs on lean budgets, and established companies rely on us for enterprise systems, integrations and legacy modernization.",
  },
  {
    question: "Will I own the source code?",
    answer:
      "Once the project is paid for, the full source code and intellectual property belong to you.",
  },
  {
    question: "Do you sign an NDA?",
    answer:
      "We are happy to sign a non-disclosure agreement before you share detailed requirements, so your idea stays protected.",
  },
  {
    question: "Can I hire dedicated developers?",
    answer:
      "You can hire individual developers or a complete dedicated team on a monthly basis, and they work on your project under your direction.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Our maintenance plans cover bug fixes, security updates, performance monitoring and new feature development after your product goes live.",
  },
  {
    question: "Which technologies do you use?",
    answer:
      "Our team works with React, Angular, Vue.js, Node.js, Python, PHP, Java, Flutter, React Native, Shopify, Magento, WordPress and AWS, and we pick the stack that suits each project.",
  },
];

export const FAQ_DATA = {
  eyebrow: "FAQ",
  headingPrefix: "Frequently asked ",
  headingAccent: "questions",
  description: "Can't find the answer you need? Our team is happy to help.",
  cta: { label: "Ask us a question", href: "#contact" },
  minusIcon: "/assets/figma/icons/minus.svg",
  plusIcon: "/assets/figma/icons/plus.svg",
  items: FAQ_ITEMS,
};

// -----------------------------------------------------------------------------
// 14. Final CTA & Contact Form
// -----------------------------------------------------------------------------

export const CONTACT_HELP_OPTIONS = [
  "Mobile app development",
  "Web development",
  "E-commerce and CMS",
  "Custom software",
  "AI and emerging tech",
  "I'm not sure yet",
];

export const BUDGET_OPTIONS = [
  "[Budget ranges in the currency Mediovate quotes in]",
  "Under $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000+",
];

export const CONTACT_DATA = {
  eyebrow: "Start your project",
  headingPrefix: "Let's turn your idea into ",
  headingAccent: "working software",
  description:
    "Share a few details about your project, and our team will reply within [24 hours] with next steps and an initial estimate.",
  glowMotif: "/assets/figma/motifs/contact-glow.svg",
  starMotif: "/assets/figma/motifs/contact-star.svg",
  checkIcon: "/assets/figma/icons/check.svg",
  points: [
    "Free consultation with a senior developer",
    "NDA available before you share details",
    "Clear estimate with no obligation to proceed",
  ],
  directContact: [
    {
      label: "Email",
      value: "[hello@mediovate domain]",
      icon: "/assets/figma/icons/mail.svg",
      inset: "inset-[16.67%_8.33%]",
    },
    {
      label: "Phone",
      value: "[number]",
      icon: "/assets/figma/icons/phone.svg",
      inset: undefined,
    },
    {
      label: "Office",
      value: "[address]",
      icon: "/assets/figma/icons/map-pin.svg",
      inset: "inset-[8.33%_16.67%]",
    },
  ],
  callOption: {
    title: "Prefer to talk?",
    subtitle: "Book a free 30-minute consultation call.",
    ctaLabel: "Schedule a call",
    ctaHref: "#enquiry-name",
    icon: "/assets/figma/icons/calendar-clock.svg",
  },
  form: {
    heading: "Tell us about your project",
    fullNameLabel: "Full name",
    fullNamePlaceholder: "Your name",
    workEmailLabel: "Work email",
    workEmailPlaceholder: "you@company.com",
    phoneLabel: "Phone number",
    phonePlaceholder: "Include your country code",
    companyLabel: "Company name",
    companyPlaceholder: "Your company",
    helpWithLabel: "What do you need help with?",
    defaultSelectedServices: ["Mobile app development"],
    helpOptions: CONTACT_HELP_OPTIONS,
    budgetLabel: "Estimated budget",
    budgetOptions: BUDGET_OPTIONS,
    detailsLabel: "Project details",
    detailsPlaceholder:
      "Tell us about your idea, your goals and when you'd like to launch.",
    ndaLabel: "I'd like to sign an NDA before sharing detailed requirements",
    submitLabel: "Send my project details",
    validationErrorMessage: "Please enter your full name and work email.",
    successMessage:
      "Thank you! Your project details have been received and our team will respond with next steps.",
    privacyPrefix: "We use your details only to respond to your enquiry. Read our ",
    privacyLinkLabel: "privacy policy",
    privacyLinkHref: "#footer",
  },
};

// -----------------------------------------------------------------------------
// 15. Footer
// -----------------------------------------------------------------------------

export const FOOTER_COLUMNS = [
  {
    heading: "Services",
    links: [
      { label: "Mobile App Development", href: "#services" },
      { label: "Web Development", href: "#services" },
      { label: "E-commerce and CMS Development", href: "#services" },
      { label: "Custom Software Development", href: "#services" },
      { label: "Emerging Technologies", href: "#services" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Startup IT Solutions", href: "#solutions" },
      { label: "Enterprise IT Solutions", href: "#solutions" },
      { label: "Digital Transformation", href: "#solutions" },
      { label: "Business Process Automation", href: "#solutions" },
      { label: "Custom Software Solutions", href: "#solutions" },
      { label: "SaaS Solutions", href: "#solutions" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { label: "Healthcare", href: "#industries" },
      { label: "Education", href: "#industries" },
      { label: "Real Estate", href: "#industries" },
      { label: "E-commerce and Retail", href: "#industries" },
      { label: "Finance and Banking", href: "#industries" },
      { label: "Travel and Hospitality", href: "#industries" },
      { label: "Manufacturing", href: "#industries" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "#why-mediovate" },
      { label: "Our Development Process", href: "#process" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Case Studies", href: "#portfolio" },
      { label: "Technology Stack", href: "#tech-stack" },
      { label: "[Careers]", href: "#contact" },
      { label: "[Blog]", href: "#contact" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "[Email]", href: "#contact" },
      { label: "[Phone]", href: "#contact" },
      { label: "[Office address]", href: "#contact" },
    ],
  },
];

export const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    icon: "/assets/figma/icons/social-linkedin.svg",
    href: "#contact",
  },
  {
    name: "Instagram",
    icon: "/assets/figma/icons/social-instagram.svg",
    href: "#contact",
  },
  {
    name: "Facebook",
    icon: "/assets/figma/icons/social-facebook.svg",
    href: "#contact",
  },
  {
    name: "X",
    icon: "/assets/figma/icons/social-x.svg",
    href: "#contact",
  },
  {
    name: "Reviews",
    icon: "/assets/figma/icons/social-star.svg",
    href: "#testimonials",
  },
];

export const FOOTER_DATA = {
  logo: {
    src: "/assets/figma/logos/mediovate-logo-footer.svg",
    alt: "Mediovate",
  },
  description:
    "Mediovate is a custom software development company that builds websites, web applications, mobile apps and enterprise software for businesses of every size.",
  socialLinks: SOCIAL_LINKS,
  newsletter: {
    heading: "Get practical tech insights in your inbox once a month.",
    placeholder: "you@company.com",
    submitLabel: "Subscribe",
    submittedLabel: "Subscribed",
  },
  columns: FOOTER_COLUMNS,
  copyright: "© 2026 Mediovate. All rights reserved.",
  legalLinks: [
    { label: "Privacy Policy", href: "#contact" },
    { label: "Terms of Service", href: "#contact" },
    { label: "Sitemap", href: "#hero" },
  ],
};
