/**
 * Single source of truth for the IT solutions service catalogue.
 * Drives the mega menu, the homepage service cards, the footer and the
 * inner pages under /it-solutions/services/[category]/[service].
 *
 * Copy is draft and should be reviewed by the site owner before launch.
 */

export type ItSubService = {
  name: string;
  slug: string;
  summary: string;
};

export type ItServiceCategory = {
  slug: string;
  title: string;
  /** One line, used in the mega menu. */
  tagline: string;
  /** Short paragraph, used on cards and the hero. */
  description: string;
  /** Icon file name in /assets/it-solutions/menu (svg). */
  menuIcon: { name: string; w: number; h: number };
  image: string;
  benefits: { title: string; text: string }[];
  deliverables: string[];
  tech: string[];
  faqs: { question: string; answer: string }[];
  services: ItSubService[];
};

export const IT_BASE = "/it-solutions";
export const SERVICES_BASE = `${IT_BASE}/services`;

const SERVICE_IMG = "/assets/it-solutions/services";

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/\(([^)]*)\)/g, "$1")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function subs(items: [string, string][]): ItSubService[] {
  return items.map(([name, summary]) => ({ name, slug: slugify(name), summary }));
}

export const IT_SERVICE_CATEGORIES: ItServiceCategory[] = [
  {
    slug: "mobile-app-development",
    title: "Mobile app development",
    tagline: "Native and cross-platform apps for iOS and Android.",
    description:
      "We build iOS, Android and cross-platform apps that load quickly, feel natural on every device and are ready for app store approval.",
    menuIcon: { name: "smartphone", w: 10.5, h: 16.5 },
    image: `${SERVICE_IMG}/mobile-app-development.png`,
    benefits: [
      { title: "Store-ready from day one", text: "We follow Apple and Google guidelines so your release is not held up in review." },
      { title: "Fast on every device", text: "Smooth animations, quick start-up and careful memory use, tested on real phones." },
      { title: "One team, both platforms", text: "Design, development, QA and launch handled together, with a single point of contact." },
      { title: "Built to grow", text: "Clean architecture and analytics make it easy to add features after launch." },
    ],
    deliverables: ["UX research and wireframes", "UI design system", "App development and APIs", "Automated and device testing", "App Store and Play Store launch", "Post-launch support"],
    tech: ["Swift", "Kotlin", "Flutter", "React Native", "Firebase", "Ionic"],
    faqs: [
      { question: "Should I build native or cross-platform?", answer: "Native suits apps that lean heavily on device hardware or need peak performance. Cross-platform with Flutter or React Native is faster and more cost effective for most business apps. We recommend an approach once we understand your goals." },
      { question: "Do you publish the app to the stores?", answer: "Yes. We prepare store listings, screenshots and builds, and handle submission and any review feedback from Apple or Google." },
      { question: "Can you take over an existing app?", answer: "Yes. We start with a code and architecture review, then agree a plan to stabilise, improve or rebuild it." },
    ],
    services: subs([
      ["iOS App Development", "Native iPhone and iPad apps in Swift that feel at home on Apple devices."],
      ["Android App Development", "Native Kotlin apps that run smoothly across the wide range of Android devices."],
      ["Flutter App Development", "One Flutter codebase for iOS and Android with a polished, consistent UI."],
      ["React Native Development", "Cross-platform apps in React Native that share code with your web team."],
      ["Cross-Platform App Development", "Reach both app stores faster with a single, well-structured codebase."],
      ["Ionic App Development", "Hybrid apps built with Ionic for quick delivery on web and mobile."],
    ]),
  },
  {
    slug: "web-development",
    title: "Web development",
    tagline: "Websites and web applications on modern frameworks.",
    description:
      "From company websites to data-heavy web applications, we write clean, scalable code with React, Angular, Node.js, Python and other proven frameworks.",
    menuIcon: { name: "code-xml", w: 18, h: 18 },
    image: `${SERVICE_IMG}/web-development.png`,
    benefits: [
      { title: "Fast and search friendly", text: "Strong Core Web Vitals and clean markup that search engines can read." },
      { title: "Secure by default", text: "Authentication, input validation and dependency hygiene built in from the start." },
      { title: "Scales with traffic", text: "Cloud-ready architecture that handles growth without a rewrite." },
      { title: "Easy to maintain", text: "Readable, tested code and documentation your team can pick up." },
    ],
    deliverables: ["Discovery and technical planning", "Responsive UI design", "Front-end and back-end development", "API and third-party integrations", "Testing and performance tuning", "Deployment and maintenance"],
    tech: ["React", "Next.js", "Angular", "Vue.js", "Node.js", "Python", "PHP", "Java"],
    faqs: [
      { question: "Which framework is right for my project?", answer: "It depends on your product, team and timeline. We compare options with you and recommend the stack that balances speed, cost and long-term maintenance." },
      { question: "Will my website work on mobile?", answer: "Yes. Every site and web app we build is responsive and tested across phones, tablets and desktops." },
      { question: "Can you redesign my existing website?", answer: "Yes. We can refresh the design, migrate content and rebuild on a modern stack while protecting your search rankings." },
    ],
    services: subs([
      ["Website Development", "Fast, responsive company websites that turn visitors into enquiries."],
      ["Web Application Development", "Feature-rich web apps for dashboards, portals and internal tools."],
      ["Custom Web Development", "Tailored web solutions built around your exact workflow."],
      ["PHP Development", "Reliable PHP and Laravel applications, from new builds to upgrades."],
      ["ReactJS Development", "Interactive, component-based interfaces built with React."],
      ["Angular Development", "Structured, enterprise-grade single page applications in Angular."],
      ["Vue.js Development", "Lightweight, approachable front ends built with Vue.js."],
      ["Node.js Development", "Fast, event-driven back ends and APIs on Node.js."],
      ["Python Development", "Python back ends, data processing and automation scripts."],
      ["Java Development", "Robust Java and Spring applications for demanding workloads."],
      ["Django Development", "Secure, fast-to-build web platforms with the Django framework."],
      ["MERN Stack Development", "Full-stack JavaScript apps with MongoDB, Express, React and Node."],
      ["MEAN Stack Development", "Full-stack JavaScript apps with MongoDB, Express, Angular and Node."],
    ]),
  },
  {
    slug: "ecommerce-cms-development",
    title: "E-commerce and CMS development",
    tagline: "Online stores, marketplaces and content platforms your team can manage.",
    description:
      "We set up online stores, marketplaces and content platforms that your team can update without calling a developer for every change.",
    menuIcon: { name: "shopping-cart", w: 16.4625, h: 16.4837 },
    image: `${SERVICE_IMG}/web-development.png`,
    benefits: [
      { title: "Checkout that converts", text: "Simple, fast checkout flows with the payment options your customers expect." },
      { title: "Easy content updates", text: "Your team edits products, pages and offers without developer help." },
      { title: "Connected operations", text: "Inventory, shipping, ERP and marketing tools wired into one flow." },
      { title: "Ready for peak traffic", text: "Caching and hosting set up to stay fast during sales and launches." },
    ],
    deliverables: ["Store and catalogue setup", "Theme design and customisation", "Payment and shipping integration", "Data migration", "SEO and analytics setup", "Training and support"],
    tech: ["Shopify", "Magento", "WooCommerce", "WordPress", "Headless CMS", "Stripe", "Razorpay"],
    faqs: [
      { question: "Shopify, Magento or WordPress?", answer: "Shopify suits most growing stores, Magento suits large catalogues with complex rules, and WordPress with WooCommerce suits content-led brands. We help you choose based on your catalogue, budget and roadmap." },
      { question: "Can you migrate my existing store?", answer: "Yes. We move products, customers and orders and set up redirects so you keep your search traffic." },
      { question: "Will I be able to manage the site myself?", answer: "Yes. We train your team and hand over simple guides for day-to-day updates." },
    ],
    services: subs([
      ["E-commerce Website Development", "Online stores designed to sell, from product pages to checkout."],
      ["Magento Development", "Scalable Magento stores for large catalogues and B2B selling."],
      ["Shopify Development", "Custom Shopify themes, apps and store setups that grow with you."],
      ["WordPress Development", "Flexible WordPress sites your marketing team can run themselves."],
      ["Marketplace Development", "Multi-vendor marketplaces with seller onboarding and payouts."],
      ["Custom CMS Development", "Content management built around your content model and workflow."],
    ]),
  },
  {
    slug: "custom-software-development",
    title: "Custom software development",
    tagline: "Business software built around the way your team works.",
    description:
      "When ready-made tools stop fitting your process, we build CRM, ERP, SaaS and other business software that matches how your team actually works.",
    menuIcon: { name: "blocks", w: 16.5, h: 16.5 },
    image: `${SERVICE_IMG}/mobile-app-development.png`,
    benefits: [
      { title: "Fits your process", text: "Software shaped around how your team works, not the other way round." },
      { title: "No per-seat surprises", text: "Own the product instead of paying growing licence fees." },
      { title: "Integrates with your tools", text: "Connects to the systems you already use through clean APIs." },
      { title: "Secure and auditable", text: "Role-based access, audit logs and data protection built in." },
    ],
    deliverables: ["Process mapping and requirements", "Solution architecture", "Iterative development sprints", "Integrations and data migration", "QA and user acceptance testing", "Rollout, training and support"],
    tech: [".NET", "Java", "Node.js", "Python", "PostgreSQL", "AWS", "Docker"],
    faqs: [
      { question: "How do you keep custom projects on budget?", answer: "We break the work into short sprints with clear priorities and demos, so you see progress and can adjust scope early." },
      { question: "Can you build an MVP first?", answer: "Yes. We often start with a focused MVP to validate the idea, then expand based on real user feedback." },
      { question: "Who owns the software?", answer: "Ownership of the source code and deliverables is set out in your project agreement, which we walk through before work begins." },
    ],
    services: subs([
      ["Enterprise Software Development", "Large-scale systems that connect departments and data securely."],
      ["Custom Business Applications", "Apps that automate the manual steps slowing your team down."],
      ["CRM Development", "Customer relationship tools tailored to your sales and service flow."],
      ["ERP Development", "Resource planning that brings finance, inventory and operations together."],
      ["SaaS Product Development", "Multi-tenant SaaS products, from MVP to subscription billing."],
      ["Startup Software Solutions", "Lean, fast builds that help startups launch and learn quickly."],
      ["Project Management Software", "Planning, tracking and reporting tools built for your teams."],
      ["Market Research Software", "Platforms for running studies, managing data and reporting insights."],
      ["Survey Panel and Survey Creation", "Survey builders and panel management for research teams."],
      ["Fraud Detection Solutions", "Rules and machine learning that keep response and transaction data clean."],
    ]),
  },
  {
    slug: "emerging-technologies",
    title: "Emerging technologies",
    tagline: "AI, cloud and automation for products that need to scale.",
    description:
      "We bring AI chatbots, voice agents, cloud infrastructure and automated testing into products that need to do more with less manual effort.",
    menuIcon: { name: "cpu", w: 16.5, h: 16.5 },
    image: `${SERVICE_IMG}/web-development.png`,
    benefits: [
      { title: "Practical AI", text: "AI features tied to clear business outcomes, not experiments for their own sake." },
      { title: "Less manual work", text: "Automation that removes repetitive tasks from your team’s day." },
      { title: "Cloud you can trust", text: "Secure, monitored infrastructure that scales and controls cost." },
      { title: "Fewer bugs in release", text: "Automated test suites that catch issues before your users do." },
    ],
    deliverables: ["Use-case discovery and feasibility", "Proof of concept", "Model and integration development", "Cloud architecture and DevOps", "Test automation", "Monitoring and optimisation"],
    tech: ["OpenAI and Claude APIs", "LangChain", "Python", "AWS", "Docker", "Kubernetes", "Selenium"],
    faqs: [
      { question: "Is my data safe when using AI?", answer: "We design AI features with data privacy in mind, choosing providers and hosting options that keep your data under the controls you need." },
      { question: "Can AI connect to our existing systems?", answer: "Yes. We connect chatbots and agents to your CRM, knowledge base and internal tools through secure APIs." },
      { question: "Do you manage cloud infrastructure after launch?", answer: "Yes. We can monitor, patch and optimise your AWS environment on an ongoing basis." },
    ],
    services: subs([
      ["Artificial Intelligence (AI)", "AI features that classify, predict and generate to save your team time."],
      ["AI Chatbot Development", "Chatbots that answer customer questions accurately, around the clock."],
      ["AI Voice Agents", "Voice agents that handle calls, bookings and follow-ups naturally."],
      ["Enterprise Product Engineering", "End-to-end engineering for complex, high-scale enterprise products."],
      ["AWS Cloud Development", "Cloud architecture, migration and DevOps on Amazon Web Services."],
      ["Selenium Automation Testing", "Automated browser test suites that keep every release stable."],
    ]),
  },
  {
    slug: "influencer-marketing",
    title: "Influencer marketing",
    tagline: "Creator campaigns that put your brand in front of the right audience.",
    description:
      "We match your brand with the right creators on Instagram, YouTube and LinkedIn, then run the campaign end to end, from briefs and contracts to content approval and results reporting.",
    menuIcon: { name: "megaphone", w: 16.5, h: 16.5 },
    image: `${SERVICE_IMG}/mobile-app-development.png`,
    benefits: [
      { title: "The right creators", text: "Creators chosen for audience fit and engagement, not follower count alone." },
      { title: "Hands-off for you", text: "Briefs, contracts, approvals and payments managed by our team." },
      { title: "On-brand content", text: "Clear guidelines and review rounds keep every post on message." },
      { title: "Measured results", text: "Reach, engagement and conversions reported in one place." },
    ],
    deliverables: ["Campaign strategy", "Creator discovery and vetting", "Briefs and contracts", "Content review and approval", "Publishing schedule", "Performance reporting"],
    tech: ["Instagram", "YouTube", "LinkedIn", "UGC", "Tracking links", "Analytics dashboards"],
    faqs: [
      { question: "How do you choose creators?", answer: "We look at audience demographics, engagement quality, past brand work and content style to find creators who fit your brand." },
      { question: "What budget do I need?", answer: "Campaigns can be scaled to most budgets, from a handful of micro-creators to larger multi-platform launches." },
      { question: "How do you measure success?", answer: "We agree goals up front and track reach, engagement, clicks and conversions with tracking links and platform data." },
    ],
    services: subs([
      ["Influencer Discovery and Outreach", "Find and recruit creators whose audience matches your customers."],
      ["Instagram Influencer Marketing", "Reels, stories and posts with creators your audience follows."],
      ["YouTube Influencer Marketing", "Integrations and dedicated videos that drive considered purchases."],
      ["LinkedIn Creator Campaigns", "B2B creator content that builds trust with decision makers."],
      ["UGC Content Creation", "Authentic user-generated content for ads, product pages and social."],
      ["Campaign Tracking and Reporting", "Clear reporting on reach, engagement and return on spend."],
    ]),
  },
];

export function categoryHref(category: ItServiceCategory) {
  return `${SERVICES_BASE}/${category.slug}`;
}

export function serviceHref(category: ItServiceCategory, service: ItSubService) {
  return `${SERVICES_BASE}/${category.slug}/${service.slug}`;
}

export function getCategory(slug: string) {
  return IT_SERVICE_CATEGORIES.find((c) => c.slug === slug);
}

export function getService(categorySlug: string, serviceSlug: string) {
  const category = getCategory(categorySlug);
  const service = category?.services.find((s) => s.slug === serviceSlug);
  return category && service ? { category, service } : undefined;
}
