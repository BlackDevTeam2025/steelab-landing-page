// ─────────────────────────────────────────────────────────────
// All page content lives here. Components only handle layout.
// Search for "TODO" to find placeholders waiting for real content.
// ─────────────────────────────────────────────────────────────
import type { ImageMetadata } from 'astro';

export const site = {
  name: 'Steelab',
  url: 'https://steelab.tech',
  title: 'Steelab | Secure AI Gateway for Enterprise',
  description:
    'Steelab puts a secure AI gateway inside your business: personal data is masked before it reaches ChatGPT, Claude or Gemini, prompt attacks are blocked and every request is logged for Decree 13.',
  email: 'contact@steelab.vn',
  phone: '0968 667 361',
  phoneHref: 'tel:0968667361',
  location: 'Hanoi, Vietnam',
  talk: { label: 'Let’s talk', href: '#contact' },
};

export const nav = [
  { label: 'What we build', href: '#what-we-build' },
  // { label: 'Clients', href: '#clients' }, // TODO: re-enable with real client data
  { label: 'How we work', href: '#how-we-work' },
];

export const hero = {
  discipline: 'Enterprise AI Security',
  // Words wrapped in *asterisks* are shown in the accent colour.
  title: 'Use *AI* without leaking your data.',
  intro:
    'We place a gateway between your people and ChatGPT, Claude and Gemini. Personal data is masked before it leaves, prompt attacks are stopped and every request is logged.',
  primary: { label: 'Tell us your use case', href: '#contact' },
  secondary: { label: 'Explore our work', href: '#what-we-build' },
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
    project: 'Embedded AI gateway',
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
  intro: 'We build the gateway that keeps company data safe, and the AI tools your teams run on top of it.',
  link: 'See how we work',
  linkHref: '#how-we-work', // TODO: back to '#clients' when the clients section is on
  items: [
    {
      id: 'ai-gateway',
      name: 'AI gateway',
      text: 'One entry point for every AI request. We mask personal data, block prompt attacks, set quotas and keep a log of who sent what.',
      examples: [
        ['Software', 'A SaaS company gives each tenant its own AI rules and budget.'],
        ['Technology', 'One policy decides whether a request goes to OpenAI, Claude or Gemini.'],
      ],
    },
    {
      id: 'legal-ai',
      name: 'Legal AI',
      text: 'We build tools that read contracts, compare clauses and score risk. A lawyer still signs off on every change.',
      examples: [
        ['Legal', 'In-house lawyers see risky clauses with a link to the source line.'],
        ['Trade', 'Vietnamese and English contract versions are checked against each other.'],
      ],
    },
    {
      id: 'automation',
      name: 'Workflow automation',
      text: 'We connect the steps that move between teams, so each person knows what they own and what comes next.',
      examples: [
        ['Manufacturing', 'Plants run approvals and shift reports without paper handoffs.'],
        ['Logistics', 'Dispatchers get new routes when a shipment is delayed.'],
      ],
    },
    {
      id: 'copilots',
      name: 'Internal assistants',
      text: 'We build assistants that search your documents and answer with sources. Access follows each person’s role.',
      examples: [
        ['Retail', 'Support agents answer order questions across every channel.'],
        ['Real estate', 'Sales staff match buyers to projects and draft the follow-up.'],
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
  title: 'The people who check your risks',
  titleAccent: 'are the ones who build.',
  intro:
    'We start inside your operation. The engineers who review your AI use are the ones who deploy the gateway, connect your systems and stay through the first weeks.',
  portraitCaption: ['Steelab AI Gateway', 'Steelab'],
  steps: [
    ['Find where data leaves.', 'We look at which AI tools your teams already use and what they paste into them: contracts, customer lists, ID numbers.'],
    ['Agree on the rules.', 'With your legal and IT leads we decide what gets masked, what gets blocked and which models each team may use.'],
    ['Deploy the gateway.', 'In the cloud or on your own servers. Staff keep their usual tools while every request passes through Steelab.'],
    ['Stay through production.', 'We watch the logs in the first weeks, tune the rules as new cases appear and train your team to run it.'],
  ],
};

export const engagement = {
  title: 'Three ways to start.',
  intro: 'We can review your AI risk, put the gateway in front of your teams or build a first AI workflow with you.',
  // TODO: confirm durations and links
  paths: [
    {
      art: 'program',
      brand: 'Steelab Assess',
      roadmap: { title: '14-day review', days: ['5', '10', '14'] },
      name: 'Measure the risk.',
      text: 'In two weeks we map where AI is used, which data leaves the company and what Decree 13 asks of you. You get a ranked list of fixes.',
      cta: 'Book an assessment',
      href: '#contact',
    },
    {
      art: 'flow',
      brand: 'AI Gateway',
      sources: ['APPS', 'STAFF'],
      name: 'Put a gateway in front.',
      text: 'In two to four weeks the gateway is live in the cloud or on premise. Masking, blocking and audit logs are on from the first request.',
      cta: 'Talk to an engineer',
      href: '#contact',
    },
    {
      art: 'pilot',
      brand: 'STEELAB',
      brandSuffix: '.PILOT',
      name: 'Take a pilot into production.',
      text: 'We build one AI workflow with your team, such as contract review or customer support, run it on real cases and measure the result.',
      cta: 'Plan a pilot', // TODO: 'See client work' → '#clients' when clients are on
      href: '#contact',
    },
  ],
};

export const contact = {
  eyebrow: 'Get in touch',
  title: 'Where does AI put',
  titleAccent: 'your data at risk?',
  text: 'Tell us which AI tools your teams use today. In half an hour we will show you what Steelab would block and what it would let through.',
  cta: 'Book a conversation',
};

export const footer = {
  mission: 'Secure AI gateways and AI engineering for businesses that handle personal data.',
  groupTitle: 'What we build',
  group: [
    ['AI gateway', 'PII masking', '#ai-gateway'],
    ['Legal AI', 'Contract review', '#legal-ai'],
    ['Automation', 'Cross-team workflows', '#automation'],
  ],
};
