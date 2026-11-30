// ─────────────────────────────────────────────────────────────
// All page content lives here. Components only handle layout.
// Search for "TODO" to find placeholders waiting for real content.
// ─────────────────────────────────────────────────────────────
import type { ImageMetadata } from 'astro';

export const site = {
  name: 'Steelab',
  url: 'https://steelab.tech',
  title: 'Steelab | AI-first Software Engineering Team in Vietnam',
  description:
    'Steelab is an AI-first engineering team: AI speeds up how we scope, build and ship, and our engineers review, test and sign off every release.',
  email: 'contact@steelab.tech',
  phone: '0968 667 361',
  phoneHref: 'tel:0968667361',
  phoneIntl: '+84-968-667-361',
  ogImageSize: ['640', '640'], // update when og-image.png is replaced
  location: 'Hanoi, Vietnam',
  // Profiles used as JSON-LD sameAs. TODO(owner): add the LinkedIn company page when it exists.
  sameAs: [
    'https://www.linkedin.com/in/sktt1black/',
    'https://www.facebook.com/profile.php?id=61579875728005',
  ],
  company: {
    name: 'CÔNG TY TNHH STEELAB',
    legalName: 'STEELAB COMPANY LIMITED',
    taxId: '0111226789',
    founded: '2025-09-23',
    street: 'Đội 3 thôn Sơn Đồng',
    ward: 'Phường Chương Mỹ',
    city: 'Thành phố Hà Nội',
    country: 'Việt Nam',
  },
  talk: { label: 'Let’s talk', href: '/#contact' },
  // Sister brand: hands-on AI agent courses taught in Vietnamese.
  training: {
    name: 'Build With AI',
    url: 'https://steelab.click',
    note: 'AI agent courses, in Vietnamese',
    description: 'Hands-on courses, taught in Vietnamese, on getting Claude and other AI agents to finish real work.',
  },
};

export const nav = [
  { label: 'What we build', href: '/#what-we-build' },
  // { label: 'Clients', href: '#clients' }, // TODO: re-enable with real client data
  { label: 'How we work', href: '/#how-we-work' },
];

export const hero = {
  discipline: 'Forward deployed engineering',
  // Words wrapped in *asterisks* are shown in the accent colour.
  title: 'Engineers who work *inside* your business.',
  intro:
    'We spend time with the people who do the work, then design, build and run the software and AI they need, starting with a first version they can try.',
  primary: { label: 'Start a project', href: '#contact' },
  secondary: { label: 'Explore our work', href: '/#what-we-build' },
};

// ── Clients ──────────────────────────────────────────────────
// TODO: replace "Customer N" with real names, add `logo` (import an image
// from src/assets/clients/) and `url`. Cards without a logo show the name.
export type Client = {
  id: string;
  name: string;
  logo?: ImageMetadata;
  url?: string;
  country: string;
  industry: string;
  project: string; // short title shown on the card
  heading: string; // dialog heading
  body: string; // what we built
  context: string; // one line about the client or the result
};

export const clients: Client[] = [
  {
    id: 'customer-1', name: 'Customer 1', country: 'Vietnam', industry: 'Retail',
    project: 'Customer operations',
    heading: 'Omnichannel support hub',
    body: 'We built an AI support desk that answers chat, order and delivery questions across web, social and the call centre, and hands hard cases to a person with the full history.',
    context: 'Support workload fell by 62% and the team now covers all channels around the clock.',
  },
  {
    id: 'customer-2', name: 'Customer 2', country: 'Vietnam', industry: 'Legal',
    project: 'Contract review',
    heading: 'Internal legal AI',
    body: 'Lawyers upload a contract and get its obligations, risky clauses and differences from the approved template, each one linked to the exact line in the source.',
    context: 'Review time dropped by 55%.',
  },
  {
    id: 'customer-3', name: 'Customer 3', country: 'Vietnam', industry: 'Logistics',
    project: 'Dispatch and ETA',
    heading: 'Predictive dispatch',
    body: 'We built ETA models and a dispatch planner that reroutes trucks in real time from shipment events, depot limits and driver capacity.',
    context: 'Route cost fell by 31% and on-time delivery rose by 24%.',
  },
  {
    id: 'customer-4', name: 'Customer 4', country: 'Vietnam', industry: 'Finance',
    project: 'Transaction risk',
    heading: 'Real-time fraud scoring',
    body: 'Every transaction is scored on behaviour, channel and history. Risk analysts work from a ranked queue that shows why each alert was raised.',
    context: 'Fewer false positives and a faster investigation queue.',
  },
  {
    id: 'customer-5', name: 'Customer 5', country: 'Vietnam', industry: 'Software',
    project: 'Embedded AI features',
    heading: 'AI inside a B2B product',
    body: 'We added AI features to an existing SaaS product, with per-tenant rules, usage metering and budget limits, so no customer data crosses between accounts.',
    context: 'Launched in six weeks.',
  },
  {
    id: 'customer-6', name: 'Customer 6', country: 'Vietnam', industry: 'Manufacturing',
    project: 'Factory workflows',
    heading: 'Approvals and shift reports',
    body: 'Approval chains, production exceptions and shift reports now run on one workflow, and plant managers see throughput across every site.',
    context: 'Approval cycle time fell by 55%.',
  },
  {
    id: 'customer-7', name: 'Customer 7', country: 'Vietnam', industry: 'Real estate',
    project: 'Sales assistant',
    heading: 'Project advisory assistant',
    body: 'Sales staff ask the assistant which project fits a buyer. It summarises the legal and financial details and drafts the follow-up messages.',
    context: 'Qualified leads rose by 39%.',
  },
  {
    id: 'customer-8', name: 'Customer 8', country: 'Vietnam', industry: 'Trade',
    project: 'Bilingual contracts',
    heading: 'Contract standardisation',
    body: 'A review engine reads Vietnamese and English versions side by side, flags terms that contradict each other and proposes approved wording.',
    context: 'Interpretation errors fell by 70%.',
  },
  {
    id: 'customer-9', name: 'Customer 9', country: 'Vietnam', industry: 'Technology',
    project: 'Multi-model control',
    heading: 'One control plane for every model',
    body: 'Requests are routed between OpenAI, Claude and Gemini by policy, balancing quality, latency and cost, with one audit trail for all of them.',
    context: 'LLM spend fell by 25%.',
  },
];

// Pins on the map, positioned in % of the map box.
// Positions come from `node scripts/build-map.mjs` (equirectangular crop).
// TODO: add a pin when you add a client from a new country.
export const mapPins: Record<string, { left: number; top: number; code: string; side: 'left' | 'right' }> = {
  Vietnam: { left: 76.67, top: 46.12, code: 'VN', side: 'right' },
};
export const mapCities = [
  { name: 'Hanoi', left: 76.63, top: 42.51 },
  { name: 'Ho Chi Minh City', left: 76.86, top: 50.15 },
];

export const marquee = { label: 'Teams we work with' };

export const services = {
  title: 'What we build',
  intro: 'We build the software your teams rely on, the products your customers use and the infrastructure that ties them together.',
  link: 'See how we work',
  linkHref: '#how-we-work', // TODO: 'Meet the teams' → '#clients' when the clients section is on
  // Examples are Steelab projects. TODO: swap in other real projects if you prefer.
  items: [
    {
      id: 'internal-tools',
      schema: 'Shared tools for work that moves between teams.', // JSON-LD Service description
      name: 'Internal tools',
      text: 'We build shared tools for work that moves between teams, so everyone can see what they own and what comes next.',
      examples: [
        ['Manufacturing', 'Plants run approval chains and shift reports in one workflow instead of on paper.'],
        ['Logistics', 'Dispatchers get a new route as soon as a shipment is delayed.'],
      ],
    },
    {
      id: 'digital-products',
      schema: 'Portals and applications that customers can use on their own.', // JSON-LD Service description
      name: 'Digital products',
      text: 'We design and build portals and applications that customers can use on their own, at any hour.',
      examples: [
        ['Retail', 'Shoppers get answers about orders and deliveries on the web, social channels and the hotline.'],
        ['Software', 'A B2B platform added AI features, with separate rules and budgets for each customer account.'],
      ],
    },
    {
      id: 'applied-ai',
      schema: 'Assistants that search documents and agents that carry out tasks, with human review where the team decides.', // JSON-LD Service description
      name: 'Applied AI',
      text: 'We build assistants that search your documents and agents that carry out tasks. Your team decides which steps a person must review.',
      examples: [
        ['Legal', 'In-house lawyers see risky contract clauses, each linked to the line it came from.'],
        ['Real estate', 'Sales staff match buyers to projects and get a draft of the follow-up message.'],
      ],
    },
    {
      id: 'data-infrastructure',
      schema: 'APIs, data connectors, role-based access and monitoring.', // JSON-LD Service description
      name: 'Data infrastructure',
      text: 'We connect systems through APIs and data connectors, set access rules for each role and monitor the data coming in.',
      examples: [
        ['Technology', 'One policy routes every request to OpenAI, Claude or Gemini and keeps a single audit trail.'],
        ['Finance', 'Transactions are scored in real time from behaviour, channel and history.'],
      ],
    },
  ],
};

export const clientsSection = {
  kicker: 'Clients',
  title: 'What we built together.',
  lede: 'Pick an industry and open a card to see what we built and what changed for each team.',
  captionHeading: 'Client map',
  caption: 'Our clients are in Vietnam. Choose an industry to filter the cards.',
  limit: 6,
};

export const method = {
  eyebrow: 'How we work',
  title: 'We learn the work',
  titleAccent: 'before we write the code.',
  intro:
    'Our engineers start inside your operation. The people who map the problem build the first version, take it live and stay while it settles in.',
  // TODO: replace with a real team photo (src/assets/) and names
  portraitCaption: ['Steelab engineering team', 'Hanoi'],
  steps: [
    ['Watch the real process.', 'We follow a real order, contract or report from start to finish with the person who handles it, spreadsheets and workarounds included.'],
    ['Design it together.', 'We agree on what should change and sketch a first version. The people who showed us the problem are the first to try it.'],
    ['Build on solid ground.', 'We connect your existing systems, clean up the data and set access for each role, so apps and AI share one foundation.'],
    ['Stay after launch.', 'We watch the first weeks of real use, fix what breaks and train your team to run the system on its own.'],
  ],
};

export const engagement = {
  title: 'Three ways to start.',
  intro: 'We can help you decide what to build first, connect the systems you already have or take one idea into production.',
  // TODO: confirm durations and links
  paths: [
    {
      art: 'program',
      brand: 'Steelab Discovery',
      roadmap: { title: '2-week discovery', days: ['5', '10', '14'] },
      name: 'Find where to start.',
      text: 'In two weeks we sit with your teams, map the work that takes the most time and rank what is worth building first.',
      cta: 'Book a discovery',
      href: '#contact',
    },
    {
      art: 'flow',
      brand: 'Integration',
      sources: ['ERP', 'CRM'],
      name: 'Connect your systems.',
      text: 'In two to four weeks we trace how data moves between your tools and build the connections, with access rules for each role.',
      cta: 'Talk to an engineer',
      href: '#contact',
    },
    {
      art: 'pilot',
      brand: 'STEELAB',
      brandSuffix: '.PILOT',
      name: 'Take a pilot into production.',
      text: 'We build, test and run one system with your team, such as contract review or customer support, and measure the result.',
      cta: 'Plan a pilot', // TODO: 'See client work' → '#clients' when clients are on
      href: '#contact',
    },
  ],
};

export const contact = {
  eyebrow: 'Get in touch',
  title: 'Where does your team',
  titleAccent: 'lose the most time?',
  text: 'Bring a product idea, a process that eats up your team’s week or systems that do not talk to each other. In half an hour we will work out where to begin.',
  cta: 'Book a conversation',
};

export const footer = {
  mission: 'We build software and AI for Vietnamese businesses, side by side with their teams.',
  groupTitle: 'What we build',
  group: [
    ['Internal tools', 'Cross-team workflows', '/services/internal-tools/'],
    ['Digital products', 'Portals and apps', '/services/digital-products/'],
    ['Applied AI', 'Assistants and agents', '/services/applied-ai/'],
    ['Data infrastructure', 'APIs and access control', '/services/data-infrastructure/'],
  ],
};
