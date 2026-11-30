// ─────────────────────────────────────────────────────────────
// Service landing pages: /services/<slug>/
// TODO(owner): this is MOCK copy written from the home page. Replace with
// real scope, stack and FAQ answers. Do not add client names, numbers or
// results unless they are real and approved.
// ─────────────────────────────────────────────────────────────

export type ServicePage = {
  slug: string; // matches services.items[].id on the home page
  name: string;
  title: string; // <title>
  description: string; // meta description, ≤ 160 chars
  lede: string;
  build: [string, string][]; // what we build: [name, one line]
  approach: string[]; // how this service runs, in order
  notFor: string[]; // what we do not take on
  faq: [string, string][];
  aside?: { text: string; link: string; href: string }; // optional note under "What we build"
};

export const servicePages: ServicePage[] = [
  {
    slug: 'internal-tools',
    name: 'Internal tools',
    title: 'Custom Internal Tools for Vietnamese Businesses | Steelab',
    description:
      'Steelab builds internal tools for work that moves between teams: approvals, handovers and reports in one place, designed with the people who use them.',
    lede:
      'We build shared tools for work that moves between teams, so everyone can see what they own and what comes next. We start from how the work runs today, spreadsheets and workarounds included.',
    build: [
      ['Approval flows', 'Requests, sign-offs and exceptions that today move through chat and email.'],
      ['Handovers between teams', 'One record of a job as it passes from sales to operations to finance.'],
      ['Reports and dashboards', 'Shift, daily and weekly reports filled in once and read by everyone who needs them.'],
      ['Admin screens', 'Simple back-office screens on top of the systems you already run.'],
    ],
    approach: [
      'We sit with the people who do the work and follow one real case from start to finish.',
      'We sketch a first version together and put it in front of those people early.',
      'We connect it to your existing systems and set access for each role.',
      'We stay through the first weeks of real use and train your team to run it.',
    ],
    notFor: [
      'Replacing a full ERP in one project.',
      'Tools that nobody on your side will own after launch.',
    ],
    faq: [
      ['Do we need our own engineering team?', 'No. We build and run the first version with the people who use it, and hand it over with training when your team is ready.'],
      ['Can it work with the systems we already use?', 'Yes. We start by tracing how data moves between your current tools and connect to them instead of replacing them.'],
      ['How do we start?', 'Most teams start with a 2-week discovery to map the work that takes the most time and decide what to build first.'],
    ],
  },
  {
    slug: 'digital-products',
    name: 'Digital products',
    title: 'Customer Portals and Digital Products in Vietnam | Steelab',
    description:
      'Steelab designs and builds portals and applications that your customers can use on their own, at any hour, connected to the systems behind them.',
    lede:
      'We design and build portals and applications that customers can use on their own, at any hour. The product is only as good as the systems behind it, so we connect those too.',
    build: [
      ['Customer portals', 'Customers check orders, documents and status without calling your team.'],
      ['Self-service apps', 'Web and mobile apps for tasks customers now do by phone or in person.'],
      ['Partner and supplier portals', 'One place to share orders, files and updates with the companies you work with.'],
      ['AI features in existing products', 'Assistants and automation added to a product you already run.'],
    ],
    approach: [
      'We talk to the staff who answer customer questions today and list what customers ask for most.',
      'We design the first screens with your team and test them with real users.',
      'We connect the product to your back-office systems so the data is live.',
      'We launch, watch real use and keep improving the parts people rely on.',
    ],
    notFor: [
      'Marketing websites with no connection to your operations.',
      'Products with no owner on your side after launch.',
    ],
    faq: [
      ['Web or mobile?', 'We decide with you based on how your customers already reach you. Many teams start with a web portal and add mobile later.'],
      ['Who runs the product after launch?', 'We can keep running it, or train your team and hand it over. We agree on this before we start.'],
      ['How do we start?', 'A 2-week discovery, or a pilot if you already know which product to build first.'],
    ],
  },
  {
    slug: 'applied-ai',
    name: 'Applied AI',
    title: 'Applied AI: Assistants and Agents for Business | Steelab',
    description:
      'Steelab builds AI assistants that search your documents and agents that carry out tasks. Your team decides which steps a person must review.',
    lede:
      'We build assistants that search your documents and agents that carry out tasks. Your team decides which steps a person must review, and every answer points back to its source.',
    build: [
      ['Document assistants', 'Ask questions across contracts, policies and manuals and get answers linked to the source.'],
      ['Task agents', 'Agents that fill forms, draft replies and update records, with human review where you set it.'],
      ['Review and extraction', 'Pull key terms, dates and risks out of documents into structured data.'],
      ['AI inside your tools', 'AI features added to the internal tools and products your teams already use.'],
    ],
    aside: {
      text: 'Want your people to work with AI agents themselves? We also teach hands-on courses in Vietnamese at',
      link: 'Build With AI',
      href: 'https://steelab.click',
    },
    approach: [
      'We pick one task where the team loses time and agree how to judge a good result.',
      'We build a first version on your real documents and test it with the people who do the task.',
      'We set review steps, access rules and logs before it goes live.',
      'We measure the result in production and tune it with your team.',
    ],
    notFor: [
      'Demos that never touch real data or real users.',
      'Removing human review from decisions your team wants to keep.',
    ],
    faq: [
      // TODO(owner): confirm the data policy before publishing this answer.
      ['Is our data sent to outside AI models?', 'We agree on this with you before we start: which data may leave your systems, which model providers are allowed and what is logged.'],
      ['Who checks the AI output?', 'Your team decides which steps need a person to review. We build those review steps into the workflow.'],
      ['How do we start?', 'Usually with a pilot on one task, such as contract review or customer support, measured against how the task runs today.'],
    ],
  },
  {
    slug: 'data-infrastructure',
    name: 'Data infrastructure',
    title: 'Data Infrastructure, APIs and System Integration | Steelab',
    description:
      'Steelab connects your systems through APIs and data connectors, sets access rules for each role and monitors the data coming in.',
    lede:
      'We connect systems through APIs and data connectors, set access rules for each role and monitor the data coming in. Apps and AI then share one foundation instead of copying data by hand.',
    build: [
      ['APIs and connectors', 'Links between ERP, CRM, accounting and the other tools you run.'],
      ['Role-based access', 'Clear rules for who can see and change which data.'],
      ['Data pipelines', 'Data cleaned and moved on a schedule or in real time, with checks along the way.'],
      ['Monitoring', 'Alerts when a sync fails or data looks wrong, before a report goes out.'],
    ],
    approach: [
      'We trace how data moves between your tools today, including the manual steps.',
      'We agree on which connections matter most and who may access what.',
      'We build the connections in two to four weeks, with access rules for each role.',
      'We monitor the data in production and hand over the runbook to your team.',
    ],
    notFor: [
      'Moving data with no agreed owner or access rules.',
      'One-off data dumps with no plan to keep them up to date.',
    ],
    faq: [
      ['Which systems can you connect?', 'Any system with an API, a database or a regular export. We check each one during discovery.'],
      ['How long does an integration take?', 'Typically two to four weeks for the first set of connections, depending on the systems involved.'],
      ['How do we start?', 'With a system integration project, or a 2-week discovery if you are not sure which connections matter most.'],
    ],
  },
];
