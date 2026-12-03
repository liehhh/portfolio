/**
 * Single source of truth for all portfolio content.
 * Derived from ../about-me.md — edit here, every section reads from this file.
 */

export type LinkKind = 'demo' | 'download' | 'source' | 'social';

export interface ExternalLink {
  label: string;
  href: string;
  kind: LinkKind;
  /** Short qualifier shown in mono type, e.g. "Windows · .exe". */
  note?: string;
}

/**
 * Figures for featured projects. Diagrams are drawn in code from project facts;
 * `image` is only for real project assets (no product screenshots were supplied).
 */
export type Figure =
  | { type: 'flow'; caption: string; steps: { label: string; detail?: string }[]; aside?: string }
  | { type: 'image'; caption: string; src: string; alt: string; label?: string }
  | { type: 'stats'; caption: string; items: { value: string; label: string }[]; footnote?: string }
  | { type: 'list'; caption: string; items: { label: string; detail: string }[] };

/** Real project media in /public/projects — shown in the work preview and the project detail gallery. */
export interface Media {
  type: 'image' | 'video';
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  no: string;
  title: string;
  /** Italic qualifier in the work index ("Echo — voice tutor"). */
  sub: string;
  /** One-line product descriptor. */
  kind: string;
  /** One line shown on the work card. */
  blurb: string;
  discipline: string;
  platform: 'Desktop' | 'Web' | 'Mobile' | 'Service';
  /** Compact stack shown in the index. */
  stack: string;
  summary: string;
  contributions: string[];
  /** Short paragraph on the engineering emphasis. */
  focus?: string;
  technologies: string[];
  context?: string;
  /** Employer for professional work — renders a "Built at <org>" label that sets it apart from independent projects. */
  org?: string;
  /** Release status badge, e.g. "On TestFlight". */
  status?: string;
  /** Shown in the detail view when there is no public link to offer. */
  statusNote?: string;
  links: ExternalLink[];
  media?: Media[];
  featured?: {
    code: string;
    blurb: string;
    role: string;
    outcome: string;
    figures: [Figure, Figure];
  };
}

export interface Profile {
  name: string;
  initials: string;
  location: string;
  /** Header clock label + IANA zone. */
  clockLabel: string;
  timeZone: string;
  roles: string;
  headline: string;
  intro: string;
  /** Optional — enables the mailto link and the copy-email orb in the contact section. */
  email?: string;
  linkedin: string;
  /** Optional — set to add a GitHub link to the contact list. */
  github?: string;
  /** Optional — path or URL to a résumé PDF (e.g. "/resume.pdf" in /public). */
  resumeUrl?: string;
  /** Optional — portrait in /public (e.g. "/portrait.jpg"); a generated panel is shown otherwise. */
  portrait?: { src: string; alt: string };
}

export const profile: Profile = {
  name: 'Beka Natchkebia',
  initials: 'BN',
  location: 'Tbilisi, Georgia',
  clockLabel: 'Tbilisi, GE',
  timeZone: 'Asia/Tbilisi',
  roles: 'Full-Stack Developer · AI Engineer · Real-Time Voice Systems',
  headline: 'Full-stack developer & AI engineer',
  intro:
    'Full-stack developer & AI engineer in Tbilisi. I build web, mobile and desktop apps — with a focus on conversational AI and real-time voice interfaces.',
  email: 'bnachkebia27@gmail.com',
  linkedin: 'https://www.linkedin.com/in/beka-natchkebia/',
  github: 'https://github.com/liehhh',
};

export const site = {
  title: `${profile.name} — Full-Stack Developer & AI Engineer`,
  description:
    'Full-stack developer and AI engineer in Tbilisi building web, mobile and desktop apps — conversational AI, real-time voice interfaces and AI tools that work with screens and visual workspaces.',
  volume: 'Vol.01',
  year: '2026',
};

export const about = {
  statement: {
    lead: 'I build ',
    em: 'web, mobile and desktop',
    rest: ' applications — with a particular interest in conversational AI, real-time voice interfaces, and AI tools that work with screens and visual workspaces.',
  },
  notes: [
    {
      label: 'Currently',
      text: 'NOC Engineer at eToro — investigating production issues across applications, APIs, databases and cloud services, and supporting incident response.',
    },
    {
      label: 'Building',
      text: 'About three years of hands-on development across personal and collaborative work: AI interview simulation, desktop tutoring, a map-based photo app on TestFlight, social apps and event discovery.',
    },
    {
      label: 'Studying',
      text: 'BSc Information Technology at Business and Technology University, expected 2027. Georgian (native), English (C1).',
    },
  ],
  principles: [
    'Build features across the interface, backend, data layer, AI integrations and deployment.',
    'Practical AI engineering: response latency, context quality, validation, interruptions, API failures and usage limits.',
    'Use AI coding tools and agents throughout development — and understand, review and validate what they produce.',
    'Bring production troubleshooting experience into how I debug and maintain applications.',
  ],
};

export const projects: Project[] = [
  {
    slug: 'incident-scope-agent',
    no: '01',
    title: 'Incident Scope Agent',
    sub: 'blast radius',
    kind: 'AI incident investigation agent',
    blurb: "An AI agent that scopes the blast radius of production incidents — evidence-backed, built and owned end to end at eToro.",
    discipline: 'AI · Production ops',
    platform: 'Service',
    stack: 'Node.js / Claude / MCP',
    summary:
      'An AI agent that determines the blast radius of production incidents — affected services, upstream and downstream dependencies, impacted customer segments and regions. Built and solely owned at eToro; used by internal teams, R&D and Incident Management to scope real P2 production incidents.',
    contributions: [
      'Designed, developed and own the agent end to end, running on Node.js.',
      'Used Claude to orchestrate live investigations through MCP tools, primarily querying Splunk and Coralogix with read-only access.',
      'Accepts an incident ticket, alert text, or a service and time window as investigation input.',
      'Correlates service health, dependencies and impact signals to identify affected services, upstream and downstream dependencies, impacted customer segments or aggregate counts, and affected regions.',
      'Distinguishes supporting evidence from assumptions in every assessment.',
      'Separated AI investigation from a deterministic, AI-free validation and reporting engine.',
      'The engine enforces evidence requirements, redacts personal information and identifiers, and prevents duplicate evidence from counting as independent corroboration.',
      "Keeps the incident's declared priority separate from the agent's suggested severity.",
      'Delivers structured, auditable scope reports to Microsoft Teams.',
    ],
    focus:
      'Giving incident responders an evidence-backed assessment of impact to support severity, escalation and prioritization decisions — reducing manual scoping work and accelerating early incident assessment. The model investigates; a deterministic engine decides what counts as evidence.',
    technologies: ['Node.js', 'JavaScript', 'Claude', 'MCP', 'Splunk', 'Coralogix', 'Microsoft Teams'],
    context:
      'Professional project at eToro — designed, developed and solely owned by me. Used by internal teams, R&D and Incident Management to scope two real P2 production incidents.',
    org: 'eToro',
    status: 'Internal tool',
    statusNote: 'Proprietary — no public source code or live demo.',
    links: [],
    media: [{ type: 'image', src: '/projects/incident-scope.png', alt: 'Incident Scope Agent logo: concentric rings radiating from a central point' }],
    featured: {
      code: 'F01',
      blurb: 'Two real P2 incidents scoped — evidence-backed blast radius, built and owned end to end…',
      role: 'Sole owner — design & development',
      outcome: 'Scoped two real P2 production incidents · used by R&D and Incident Management',
      figures: [
        {
          type: 'flow',
          caption: '(Fig. 01a) Investigation pipeline',
          steps: [
            { label: 'Input', detail: 'Ticket · alert · service + window' },
            { label: 'Investigate', detail: 'Claude · MCP · read-only' },
            { label: 'Validate', detail: 'Deterministic · AI-free' },
            { label: 'Report', detail: 'Microsoft Teams · auditable' },
          ],
          aside: 'Evidence ≠ assumption · PII redacted · no double-counting',
        },
        {
          type: 'list',
          caption: '(Fig. 01b) Scope',
          items: [
            { label: 'Services', detail: 'Affected · upstream · downstream' },
            { label: 'Users', detail: 'Customer segments · counts' },
            { label: 'Regions', detail: 'Affected' },
          ],
        },
      ],
    },
  },
  {
    slug: 'interviewerai',
    no: '02',
    title: 'InterviewerAI',
    sub: 'interviews',
    kind: 'AI interview simulator',
    blurb: "Voice-based interview practice: paste a job description, get a tailored live interview and a structured assessment.",
    discipline: 'AI · Full-stack',
    platform: 'Web',
    stack: 'Next.js / AWS Lambda / Gemini',
    summary:
      'Voice-based interview practice: paste a job description and, optionally, a résumé — get a tailored live interview and a structured assessment at the end.',
    contributions: [
      'Built the interview interface and backend.',
      'Implemented the flow from job description and résumé input to a live interview and final assessment.',
      'Added a curated interview question bank with answer guidance, common mistakes and follow-up questions.',
      'Implemented retrieval of relevant question-bank entries for interview turns.',
      'Used structured model outputs with Zod validation and deterministic interview rules.',
      'Built assessments with scores, competency breakdowns, response critiques and STAR-based suggestions.',
      'Worked on stateless backend execution, interview-state management, duplicate-request prevention and voice responsiveness.',
      'Deployed on AWS; implemented page metadata, canonical URLs, social previews, structured data, robots.txt and a sitemap.',
      'Moved interview planning and post-interview evaluation onto background jobs published through the broker, so work finishes after the tab is closed.',
      'Built a DynamoDB outbox that preserves pending work when publishing to the broker fails or the response is lost.',
      'Made processing safe under at-least-once delivery with stable job IDs and conditional writes, so a repeated delivery cannot overwrite a finished result.',
      'Added bounded retries for transient model failures, and pending, ready and failed states in the UI.',
      'Kept the live voice conversation on its existing real-time path; the broker handles only planning and post-interview evaluation.',
    ],
    focus:
      'Now shipped: InterviewerAI prepares interviews and evaluates answers in the background. I integrated it with [my persistent message broker](project:persistent-message-broker) so preparation and evaluation continue after the user closes the tab. When someone selects “Plan my interview,” the API saves their setup in DynamoDB and queues a planning job. At the end of the interview, it saves the transcript and queues an evaluation. A background AWS Lambda worker calls Gemini, saves the plan or report, and acknowledges the job. An anonymous, persistent browser cookie lets the user return in the same browser and retrieve their progress without creating an account.',
    technologies: ['TypeScript', 'Next.js', 'React', 'Node.js', 'Express', 'AWS Amplify', 'Lambda', 'DynamoDB', 'Gemini API', 'Zod', 'Message broker'],
    context: 'A personal project also used by colleagues. A production Lighthouse run recorded 100 Performance · 95 Accessibility · 100 Best Practices · 100 SEO.',
    media: [{ type: 'image', src: '/projects/interviewerai-1.jpg', alt: 'InterviewerAI screenshot' }],
    links: [{ label: 'Live demo', href: 'https://main.d7m3rdqgkutlt.amplifyapp.com/', kind: 'demo', note: 'AWS Amplify' }],
    featured: {
      code: 'F02',
      blurb: 'Job description in, tailored interview and structured feedback out — prepared in the background…',
      role: 'Full-stack & AI engineering',
      outcome: 'Used by colleagues · Lighthouse 100 / 95 / 100 / 100',
      figures: [
        {
          type: 'flow',
          caption: '(Fig. 03a) Interview flow',
          steps: [
            { label: 'Inputs', detail: 'Job description + résumé' },
            { label: 'Retrieve', detail: 'Question-bank entries' },
            { label: 'Interview', detail: 'Live, voice-based' },
            { label: 'Assess', detail: 'Scores · STAR feedback' },
          ],
          aside: 'Structured outputs · Zod-validated · planning and evaluation run as background jobs via the broker',
        },
        {
          type: 'stats',
          caption: '(Fig. 03b) Lighthouse',
          items: [
            { value: '100', label: 'Performance' },
            { value: '95', label: 'Accessibility' },
            { value: '100', label: 'Best practices' },
            { value: '100', label: 'SEO' },
          ],
          footnote: 'Production run',
        },
      ],
    },
  },
  {
    slug: 'persistent-message-broker',
    no: '03',
    title: 'Persistent Message Broker',
    sub: 'durable jobs',
    kind: 'Durable message broker',
    blurb: "A durable broker that hands API work to background workers and recovers unfinished jobs after a crash — it powers interview planning and evaluation in InterviewerAI.",
    discipline: 'Backend · Distributed systems',
    platform: 'Service',
    stack: 'Node.js / TypeScript / TCP',
    summary:
      'When an application hands a job to a worker, two failures matter: the worker can disappear halfway through, or the broker itself can restart with jobs still waiting. I built a single-node message broker to handle both, and it is [used by InterviewerAI](project:interviewerai) in production. Producers publish through a TypeScript SDK over TCP or an authenticated HTTPS job API. In durable mode, the broker confirms a publish only after it has written the message and its destinations to disk. A producer can disconnect, and a worker can claim the job later.',
    focus:
      'The broker tracks completion separately for each destination queue. If a worker disconnects before its acknowledgement becomes durable, that queue’s copy becomes available again, and the next worker receives the same message ID and a fresh delivery ID. On restart, the broker replays its journal, restores outstanding work, and preserves completions that were already durable. This provides at-least-once delivery, so applications use stable job IDs to handle repeat attempts safely.',
    contributions: [
      'Transport and routing — a versioned TCP protocol and TypeScript client SDK with request correlation, binary payload support and exact-match routing. Workers on one queue share jobs; separate queues bound to the same routing key can each process a copy.',
      'Durability and recovery — an append-only journal, group commit, recovery from an incomplete final write, and compaction that reclaims space from completed jobs. Group commit lets concurrent operations share a disk sync while preserving confirm-after-sync semantics.',
      'Load handling — per-worker prefetch, bounded payload and queue-copy budgets, socket backpressure and explicit overload responses. Heartbeats detect silent TCP peers; leased deliveries let external HTTPS workers recover jobs when a worker disappears.',
      'Operations — an Express management API and a React console with live queue depth, in-flight work, redeliveries and per-message timelines streamed over SSE. Prometheus-compatible metrics and an importable Grafana dashboard.',
      'Production integration — [InterviewerAI](project:interviewerai) publishes planning and evaluation jobs through the hosted broker’s authenticated HTTPS API. Messages carry job references only; interview data and Gemini credentials stay inside InterviewerAI.',
    ],
    technologies: ['Node.js', 'TypeScript', 'TCP', 'Express', 'React', 'Server-Sent Events', 'Prometheus', 'Railway'],
    context:
      'Demo: send your own JSON and follow its message ID from producer to queue to worker. Disconnect Worker A while it holds the message, then watch Worker B claim the same message on a new delivery attempt and acknowledge completion.',
    status: 'Live demo',
    media: [{ type: 'image', src: '/projects/message-broker.png', alt: 'Broker console, Operations tab: publish and completion rates, ready and in-flight counts, queues and connections' }],
    links: [{ label: 'Trace a message', href: 'https://brokerdemo-production.up.railway.app/', kind: 'demo', note: 'Railway' }],
    featured: {
      code: 'F03',
      blurb: 'Confirm after sync, recover after a crash — a durable broker with a live demo…',
      role: 'Sole developer — protocol, storage, SDK, console',
      outcome: '8 of 8 outstanding copies recovered after a process kill · 13,291 durable confirms/s locally',
      figures: [
        {
          type: 'stats',
          caption: '(Fig. 03a) Crash recovery',
          items: [
            { value: '8 / 8', label: 'Outstanding copies recovered' },
            { value: '0 / 3', label: 'Completed copies redelivered' },
          ],
          footnote: 'Controlled process-kill test: 3 of 11 confirmed queue copies had completed before the broker was killed. After restart, all 8 outstanding copies were recovered and none of the 3 completed copies were delivered again.',
        },
        {
          type: 'stats',
          caption: '(Fig. 03b) Group commit, 32 publishes in flight',
          items: [
            { value: '13,291/s', label: 'Group commit' },
            { value: '1,776/s', label: 'One sync per record' },
            { value: '5.64 ms', label: 'p99 confirm, group commit' },
            { value: '25.66 ms', label: 'p99 confirm, one sync per record' },
          ],
          footnote: 'Local benchmark on Windows 11, Core Ultra 7 155U laptop, NVMe storage. Counts durable publish confirmations, not jobs completed by workers and not traffic on Railway. Latency is client-observed.',
        },
      ],
    },
  },
  {
    slug: 'echo',
    no: '04',
    title: 'Echo',
    sub: 'voice tutor',
    kind: 'AI desktop tutor',
    blurb: "A desktop AI tutor that explains concepts by talking, reading your screen and drawing on a live whiteboard.",
    discipline: 'AI · Desktop',
    platform: 'Desktop',
    stack: 'Electron / Claude / Deepgram',
    summary:
      'A desktop AI tutor that explains concepts in context — talking you through them, reading your screen, and drawing on an interactive whiteboard as it speaks.',
    contributions: [
      'Built the Electron, React, TypeScript and Node.js application.',
      'Implemented AI orchestration, conversation state, model routing and tool execution in the Electron main process.',
      'Integrated Claude for reasoning and tool use, and Deepgram for streaming speech recognition and speech synthesis.',
      'Implemented streaming audio playback, speech chunking, interruption handling, and cancellation of pending audio and whiteboard actions.',
      'Designed conversation history to track what the user actually heard when speech is interrupted.',
      'Added screen awareness using screenshots as context.',
      'Integrated an Excalidraw whiteboard with drawings coordinated with spoken explanations.',
      'Used a Vercel backend for authentication, API proxying and usage limits.',
    ],
    focus:
      'Streaming pipelines, asynchronous orchestration, latency, cancellation, multimodal interfaces and conversational state. Voice runs as a streaming speech-to-text → language model → text-to-speech pipeline with interruption handling.',
    technologies: ['Electron', 'React', 'TypeScript', 'Node.js', 'Claude API', 'Deepgram', 'Excalidraw', 'Vercel'],
    media: [{ type: 'video', src: '/projects/echo-demo.mp4', alt: 'Echo demo: the AI tutor talking through a concept with a live whiteboard' }],
    links: [
      {
        label: 'Download for Windows',
        href: 'https://github.com/unseenmeli/ECHO/releases/download/InstallersWIN/Echo.Setup.0.1.0.exe',
        kind: 'download',
        note: 'v0.1.0 · .exe',
      },
      {
        label: 'Download for macOS',
        href: 'https://github.com/unseenmeli/ECHO/releases/download/Installers/Echo-0.1.0-arm64.dmg',
        kind: 'download',
        note: 'Apple Silicon · .dmg',
      },
    ],
    featured: {
      code: 'F04',
      blurb: 'Voice, screen awareness and a live whiteboard — explained in context…',
      role: 'Full-stack & AI engineering',
      outcome: 'v0.1.0 installers — Windows & macOS (Apple Silicon)',
      figures: [
        {
          type: 'flow',
          caption: '(Fig. 05a) Voice pipeline',
          steps: [
            { label: 'Speech in', detail: 'Deepgram · streaming STT' },
            { label: 'Reason + tools', detail: 'Claude · screen context' },
            { label: 'Speech out', detail: 'Deepgram · chunked TTS' },
            { label: 'Whiteboard', detail: 'Excalidraw · synced drawing' },
          ],
          aside: 'Interrupt → cancel pending audio + drawing',
        },
        {
          type: 'list',
          caption: '(Fig. 05b) Surfaces',
          items: [
            { label: 'Voice', detail: 'Streaming conversation' },
            { label: 'Screen', detail: 'Screenshots as context' },
            { label: 'Board', detail: 'Drawn explanations' },
          ],
        },
      ],
    },
  },
  {
    slug: 'swipe',
    no: '05',
    title: 'Swipe',
    sub: 'events',
    kind: 'Event discovery app',
    blurb: "Swipe through events in Tbilisi — built in 24 hours, top 15 of ~150 teams.",
    discipline: 'Mobile · Hackathon',
    platform: 'Mobile',
    stack: 'React Native / InstantDB / Anthropic',
    summary: 'A mobile app for discovering events in Tbilisi through a swipe-based interface.',
    contributions: [
      'Built collaboratively during a 24-hour hackathon.',
      'Combined event aggregation, AI recommendations and a real-time feed.',
      'Reached the top 15 out of approximately 150 competing teams.',
    ],
    technologies: ['React Native', 'InstantDB', 'Anthropic API'],
    links: [],
    media: [{ type: 'video', src: '/projects/swipe-demo.mp4', alt: 'Swipe demo: swiping through events in Tbilisi' }],
  },
  {
    slug: 'memoire',
    no: '06',
    title: 'Memoire',
    sub: 'map diary',
    kind: 'Map-based photo app',
    blurb: "A map-based photo diary: drop pins, attach photos, shipped through to TestFlight.",
    discipline: 'Mobile · Full-stack',
    platform: 'Mobile',
    stack: 'React Native / Expo / Supabase',
    summary:
      'A map-based mobile app for dropping pins on places and attaching photos to them — built and shipped through to TestFlight.',
    contributions: [
      'Built the mobile app with React Native, TypeScript and Expo.',
      'Implemented authentication and per-user data isolation with Supabase Auth and PostgreSQL row-level security.',
      'Built map pin creation and deletion.',
      'Implemented signed photo uploads through Cloudinary, with cleanup when an upload fails.',
      'Added real-time data synchronisation with Supabase Realtime.',
      'Wrote a custom query store with caching and cache invalidation.',
      'Implemented coordinated account deletion with cleanup of the associated data.',
      'Set up build and release workflows with EAS and GitHub Actions — TestFlight distribution and App Store submission preparation.',
    ],
    focus:
      'Shipping a real mobile app end to end: authentication and data security, media uploads that clean up after themselves, live sync, and release engineering. The backend runs on Supabase — PostgreSQL, Auth, Realtime and Edge Functions (Deno).',
    technologies: ['React Native', 'TypeScript', 'Expo', 'Supabase', 'Cloudinary', 'PostgreSQL', 'Supabase Auth', 'Realtime', 'Edge Functions', 'EAS', 'GitHub Actions'],
    context: 'A NewEra project.',
    status: 'On TestFlight',
    statusNote: 'Distributed through TestFlight',
    links: [],
    media: [
      { type: 'image', src: '/projects/memoire-1.png', alt: 'Memoire screenshot 1' },
      { type: 'image', src: '/projects/memoire-2.png', alt: 'Memoire screenshot 2' },
      { type: 'image', src: '/projects/memoire-3.png', alt: 'Memoire screenshot 3' },
    ],
    featured: {
      code: 'F06',
      blurb: 'Pins, photos and live sync — shipped through to TestFlight…',
      role: 'Mobile & backend engineering, release',
      outcome: 'On TestFlight · App Store submission in preparation',
      figures: [
        {
          type: 'flow',
          caption: '(Fig. 06a) Pin lifecycle',
          steps: [
            { label: 'Drop a pin', detail: 'Map · location' },
            { label: 'Attach photos', detail: 'Cloudinary · signed upload' },
            { label: 'Persist', detail: 'Postgres · row-level security' },
            { label: 'Sync', detail: 'Supabase Realtime' },
          ],
          aside: 'Failed upload → clean up orphaned media',
        },
        {
          type: 'image',
          caption: '(Fig. 06b) App icon',
          src: '/projects/memoire-icon.png',
          alt: 'Memoire app icon: a white wind turbine on a teal gradient',
          label: 'Memoire — iOS · TestFlight',
        },
      ],
    },
  },
];

export const featuredProjects = projects.filter((p): p is Project & { featured: NonNullable<Project['featured']> } => !!p.featured);

export const capabilities = [
  {
    n: '01',
    tag: '(A)',
    dir: 'Interface → Server',
    title: 'Full-stack Engineering',
    items: ['TypeScript · React · Next.js', 'React Native · Expo · Electron', 'Node · Express · Django', 'Supabase · PostgreSQL · DynamoDB'],
  },
  {
    n: '02',
    tag: '(B)',
    dir: 'Model → Product',
    title: 'AI Systems',
    items: ['Claude API · Gemini API', 'Tool calling · structured outputs · Zod', 'RAG · context · model routing', 'Streaming STT/TTS · interruptions'],
  },
  {
    n: '03',
    tag: '(C)',
    dir: 'Commit → Production',
    title: 'Cloud & Operations',
    items: ['AWS Amplify · Lambda · Vercel', 'Azure AKS · Kubernetes · Functions', 'Splunk · Datadog · Grafana', 'Incident response · KQL · SQL'],
  },
];

export interface ExperienceItem {
  when: string;
  org: string;
  role: string;
  tag: string;
  details?: string[];
}

export const experience: ExperienceItem[] = [
  {
    when: 'Feb 2025 — Now',
    org: 'eToro',
    role: 'NOC Engineer',
    tag: 'Production ops',
    details: [
      'Built and solely own the Incident Scope Agent — an AI incident investigation agent used by R&D and Incident Management to scope two real P2 production incidents.',
      'Investigate complex production issues across applications, APIs, databases and cloud services.',
      'Support incident handling, escalation and on-call operations, using logs, metrics and traces.',
      'Splunk, Datadog, Coralogix, Grafana, Mixpanel, Azure Monitor, KQL and SQL Server.',
      'Investigate Kubernetes workloads in Azure AKS (k9s); build automations with Power Automate and Jira Service Management.',
      'Helped onboard and mentor three NOC engineers.',
    ],
  },
  {
    when: '2023 — 2027',
    org: 'Business & Technology Univ.',
    role: 'BSc Information Technology',
    tag: 'Expected 2027',
  },
];

export const marquee = {
  stack: ['TypeScript', 'React', 'Next.js', 'React Native', 'Expo', 'Node.js', 'Electron', 'Python', 'Supabase', 'Claude API', 'Deepgram', 'AWS', 'Kubernetes'],
  themes: ['voice', 'streaming', 'interfaces', 'latency', 'interruptions', 'context', 'validation', 'observability'],
};

export const contact = {
  lede: 'Interested in backend / full-stack and AI application engineering — conversational interfaces, real-time voice systems, developer tools and reliable cloud applications. Reach me by email or on LinkedIn.',
};


/** Contact links shown in the footer grid: socials first, then the public project destinations. */
export function contactLinks(): ExternalLink[] {
  const out: ExternalLink[] = [];
  if (profile.email) out.push({ label: profile.email, href: `mailto:${profile.email}`, kind: 'social', note: 'Email' });
  out.push({ label: 'LinkedIn', href: profile.linkedin, kind: 'social' });
  if (profile.github) out.push({ label: 'GitHub', href: profile.github, kind: 'social' });
  if (profile.resumeUrl) out.push({ label: 'Résumé', href: profile.resumeUrl, kind: 'download' });
  for (const p of projects) for (const l of p.links) out.push({ ...l, label: `${p.title} — ${l.label.replace('Download for ', '')}` });
  return out;
}
