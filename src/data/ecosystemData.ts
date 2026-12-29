import { SkillItem, AgentItem, McpServerItem, TemplateItem, PromptItem, DesignMdItem } from '../types';
import { avatarUrl, faviconUrl, screenshotUrl } from '../utils/media';
import {
  EXTRA_AGENTS,
  EXTRA_TEMPLATES,
  EXTRA_PROMPTS,
} from './ecosystemExpansion';
import {
  EXTRA_DESIGN_MD_ITEMS,
  SCREENSHOT_AGENTS,
  SCREENSHOT_TEMPLATES,
  SCREENSHOT_PROMPTS,
} from './screenshotResources';
import {
  CSV_AGENT_ITEMS,
  CSV_PROMPT_ITEMS,
} from './csvCatalog';
import {
  CORE_CSV_SKILLS,
  CSV_CATALOG_MCP_SERVERS,
  loadAllCsvSkills,
  TOTAL_SKILLS_COUNT,
  TOTAL_MCP_COUNT,
  SKILL_CATEGORIES_ORDER,
  SKILL_USE_CASES_ORDER,
  MCP_USE_CASES_ORDER,
} from './skillsMcpCatalog';

const dedupeByName = <T extends { name?: string; title?: string }>(items: T[]): T[] => {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = (item.name || item.title || '').trim().toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

export const SKILLS: SkillItem[] = CORE_CSV_SKILLS;
export {
  loadAllCsvSkills,
  TOTAL_SKILLS_COUNT,
  TOTAL_MCP_COUNT,
  SKILL_CATEGORIES_ORDER,
  SKILL_USE_CASES_ORDER,
  MCP_USE_CASES_ORDER,
};

const RAW_AGENTS: AgentItem[] = [
  {
    id: 'ag1',
    name: 'PR Sentinel',
    role: 'Autonomous Code Reviewer',
    tagline: 'Reviews pull requests for logic bugs, regressions, and missing tests.',
    description: 'Inspects git diffs line-by-line, runs affected test suites in an isolated sandbox, and leaves concise, actionable review comments with patch suggestions.',
    category: 'Engineering',
    model: 'Claude 4 Sonnet',
    capabilities: ['Diff analysis', 'Regression detection', 'Test generation', 'Patch proposals'],
    tools: ['GitHub API', 'Terminal', 'AST Search'],
    systemPromptPreview: 'You are PR Sentinel. Focus exclusively on correctness bugs, race conditions, edge cases, and security regressions. Cite exact file paths and line numbers.',
    author: 'DevOps Labs',
    rating: 4.9,
    deployments: 24500,
    pricing: 'Open Source',
    tags: ['GitHub', 'Code Review', 'QA'],
    isFeatured: true,
    isNew: true,
    url: 'https://github.com'
  },
  {
    id: 'ag2',
    name: 'MarketPulse Scout',
    role: 'Competitive Intelligence Analyst',
    tagline: 'Monitors competitor releases, pricing shifts, and positioning daily.',
    description: 'Crawls changelogs, docs, and G2/Product Hunt launches to compile structured weekly executive briefs with actionable product insights.',
    category: 'Research',
    model: 'Gemini 4 Hydrogen',
    capabilities: ['Web synthesis', 'Changelog diffing', 'Pricing tracking', 'Executive briefs'],
    tools: ['Web Search', 'Browser', 'Notion MCP'],
    systemPromptPreview: 'Compare newly observed product updates against our baseline matrix. Highlight net-new features, pricing tier changes, and positioning shifts.',
    author: 'GrowthOps AI',
    rating: 4.8,
    deployments: 11200,
    pricing: 'Freemium',
    tags: ['Research', 'Strategy', 'Market Intel'],
    isFeatured: true
  },
  {
    id: 'ag3',
    name: 'Support Triage Concierge',
    role: 'Tier-1 & Bug Reproduction Agent',
    tagline: 'Reproduces user bug reports, checks logs, and drafts verified replies.',
    description: 'Connects to your issue tracker and telemetry logs to verify whether a customer report matches a known issue or warrants a new bug ticket.',
    category: 'Support',
    model: 'GPT-5 Mini',
    capabilities: ['Ticket classification', 'Log correlation', 'Repro steps', 'Linear/Jira sync'],
    tools: ['Linear MCP', 'Sentry MCP', 'Slack'],
    systemPromptPreview: 'Read the customer report, search recent Sentry errors from the last 48h, and either link an existing Linear issue or prepare a minimal reproduction.',
    author: 'DeskFlow',
    rating: 4.7,
    deployments: 8900,
    pricing: 'Freemium',
    tags: ['Support', 'Triage', 'Sentry', 'Linear']
  },
  {
    id: 'ag4',
    name: 'SQL & Metric Copilot',
    role: 'Analytics & Warehouse Agent',
    tagline: 'Turns natural language questions into validated Postgres & BigQuery SQL.',
    description: 'Introspects your warehouse schema safely in read-only mode, writes optimized queries, checks anomalies, and summarizes KPI movements.',
    category: 'Data & Ops',
    model: 'Claude 4 Sonnet',
    capabilities: ['Schema introspection', 'Safe read-only SQL', 'Cohort analysis', 'Anomaly alerts'],
    tools: ['Postgres MCP', 'BigQuery', 'Chart Builder'],
    systemPromptPreview: 'Always inspect table schemas before writing SQL. Enforce LIMIT clauses on exploratory queries and explain assumptions clearly.',
    author: 'DataStack',
    rating: 4.9,
    deployments: 16400,
    pricing: 'Open Source',
    tags: ['SQL', 'Analytics', 'Postgres', 'BI'],
    isFeatured: true
  },
  {
    id: 'ag5',
    name: 'Launch Copy Studio',
    role: 'Product Marketing Strategist',
    tagline: 'Generates coordinated launch threads, release notes, and email drips.',
    description: 'Reads your PR changelog and product screenshots to draft consistent launch announcements tailored for X, Product Hunt, LinkedIn, and changelog pages.',
    category: 'Marketing',
    model: 'Gemini 4 Hydrogen',
    capabilities: ['Changelog to copy', 'Multi-channel tone', 'SEO metadata', 'A/B headlines'],
    tools: ['Docs Reader', 'Web Search', 'CMS API'],
    systemPromptPreview: 'Turn technical release notes into benefit-driven messaging. Never invent metrics or unshipped features.',
    author: 'LaunchKit',
    rating: 4.6,
    deployments: 7300,
    pricing: 'Free',
    tags: ['Launch', 'Copywriting', 'Marketing'],
    isNew: true
  },
  {
    id: 'ag6',
    name: 'Dependency Guardian',
    role: 'Supply-Chain Security Agent',
    tagline: 'Audits npm/PyPI upgrades, breaking changes, and CVE advisories.',
    description: 'Evaluates lockfile updates, summarizes release notes for breaking APIs, and opens scoped upgrade PRs with verified build checks.',
    category: 'Security',
    model: 'Claude 4 Sonnet',
    capabilities: ['CVE triage', 'Changelog parsing', 'Migration codemods', 'Build verification'],
    tools: ['Git', 'Package Registry', 'Test Runner'],
    systemPromptPreview: 'Inspect lockfile diffs and advisory severity. Group patch updates separately from major migrations requiring code changes.',
    author: 'SecOps Guild',
    rating: 4.8,
    deployments: 5800,
    pricing: 'Open Source',
    tags: ['Security', 'Dependencies', 'npm', 'CI']
  },
  ...EXTRA_AGENTS,
  ...SCREENSHOT_AGENTS,
  ...CSV_AGENT_ITEMS,
];

export const AGENTS: AgentItem[] = dedupeByName(RAW_AGENTS).map((agent) => ({
  ...agent,
  logo: agent.logo || faviconUrl(agent.url || 'https://github.com'),
}));

export const MCP_SERVERS: McpServerItem[] = CSV_CATALOG_MCP_SERVERS;

const RAW_TEMPLATES: TemplateItem[] = [
  {
    id: 'tpl1',
    title: 'Multi-Agent SaaS Starter',
    tagline: 'Full-stack AI SaaS with streaming chat, Stripe billing, and RBAC.',
    description: 'Production-ready Next.js 15 & Tailwind v4 starter featuring streaming LLM responses, token metering, Stripe subscriptions, and Supabase auth.',
    category: 'SaaS Starter',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Stripe'],
    image: screenshotUrl('https://nextjs.org', 900, 600),
    logo: faviconUrl('https://nextjs.org'),
    previewUrl: 'https://nextjs.org',
    author: { name: 'Marcus Thorne', avatar: avatarUrl('Marcus Thorne') },
    price: 'Free',
    rating: 4.9,
    downloads: 8420,
    tags: ['SaaS', 'Auth', 'Billing', 'Streaming'],
    isNew: true,
    isFeatured: true
  },
  {
    id: 'tpl2',
    title: 'RAG Knowledge Assistant Blueprint',
    tagline: 'Hybrid vector + keyword search pipeline with citation UI.',
    description: 'Drop-in retrieval-augmented generation template with PDF/Markdown chunking, pgvector indexing, reranking, and inline source citation cards.',
    category: 'AI Workflow',
    stack: ['Python', 'FastAPI', 'pgvector', 'React'],
    image: screenshotUrl('https://supabase.com', 900, 600),
    logo: faviconUrl('https://supabase.com'),
    previewUrl: 'https://supabase.com',
    author: { name: 'Sarah Chen', avatar: avatarUrl('Sarah Chen') },
    price: 'Free',
    rating: 4.8,
    downloads: 6150,
    tags: ['RAG', 'Embeddings', 'Citations'],
    isFeatured: true
  },
  {
    id: 'tpl3',
    title: 'Obsidian AI Product Landing',
    tagline: 'Dark-mode conversion landing page with interactive demo bento.',
    description: 'High-converting AI launch template with animated prompt showcase, pricing toggle, changelog modal, and responsive mobile navigation.',
    category: 'Landing Page',
    stack: ['React', 'Motion', 'Tailwind CSS'],
    image: screenshotUrl('https://tailwindcss.com', 900, 600),
    logo: faviconUrl('https://tailwindcss.com'),
    previewUrl: 'https://tailwindcss.com',
    author: { name: 'Elena Rostova', avatar: avatarUrl('Elena Rostova') },
    price: '$24',
    rating: 4.9,
    downloads: 3910,
    tags: ['Landing', 'Dark UI', 'Motion'],
    isNew: true
  },
  {
    id: 'tpl4',
    title: 'LLM Eval & Observability Console',
    tagline: 'Track latency, token spend, prompt versions, and eval scores.',
    description: 'Clean analytics dashboard template for monitoring AI feature reliability, prompt regression tests, and cost per active user.',
    category: 'Dashboard',
    stack: ['React', 'Recharts', 'TypeScript', 'Vite'],
    image: screenshotUrl('https://langfuse.com', 900, 600),
    logo: faviconUrl('https://langfuse.com'),
    previewUrl: 'https://langfuse.com',
    author: { name: 'Alex Rivera', avatar: avatarUrl('Alex Rivera') },
    price: 'Free',
    rating: 4.7,
    downloads: 4780,
    tags: ['Evals', 'Telemetry', 'Dashboard']
  },
  {
    id: 'tpl5',
    title: 'Daily Inbox & Calendar Briefing Flow',
    tagline: 'Automated morning digest combining Gmail, Slack, and Calendar.',
    description: 'Importable workflow template for n8n / Zapier that summarizes unread threads, prioritizes action items, and posts a clean morning brief.',
    category: 'Automation',
    stack: ['n8n', 'JSON Workflow', 'OpenAI / Gemini'],
    image: screenshotUrl('https://n8n.io', 900, 600),
    logo: faviconUrl('https://n8n.io'),
    previewUrl: 'https://n8n.io',
    author: { name: 'FlowCraft', avatar: avatarUrl('FlowCraft') },
    price: 'Free',
    rating: 4.8,
    downloads: 5230,
    tags: ['n8n', 'Digest', 'Productivity']
  },
  {
    id: 'tpl6',
    title: 'Voice-First AI Companion Kit',
    tagline: 'Real-time WebRTC audio streaming UI with waveform visualizer.',
    description: 'Starter kit for low-latency conversational voice apps featuring live audio reactive rings, transcript history, and barge-in handling.',
    category: 'App Starter',
    stack: ['React', 'WebRTC', 'Tailwind', 'Gemini Live'],
    image: screenshotUrl('https://ai.google.dev', 900, 600),
    logo: faviconUrl('https://ai.google.dev'),
    previewUrl: 'https://ai.google.dev',
    author: { name: 'Studio Nova', avatar: avatarUrl('Studio Nova') },
    price: '$39',
    rating: 4.9,
    downloads: 2840,
    tags: ['Voice', 'Realtime', 'WebRTC'],
    isNew: true
  },
  ...EXTRA_TEMPLATES,
  ...SCREENSHOT_TEMPLATES,
];

export const TEMPLATES: TemplateItem[] = RAW_TEMPLATES.map((tpl) => ({
  ...tpl,
  logo: tpl.logo || faviconUrl(tpl.previewUrl || tpl.author.name),
}));

export const PROMPTS: PromptItem[] = dedupeByName([
  {
    id: 'pr1',
    title: 'Senior Staff Architect Review',
    tagline: 'Stress-test a system design doc for bottlenecks & failure modes.',
    description: 'Evaluates your proposed architecture across scalability, data consistency, single points of failure, operational complexity, and cost.',
    category: 'Coding',
    promptText: `Act as a Principal Distributed Systems Architect reviewing the design below.

Context & Goals:
{{architecture_summary}}

Expected Scale:
{{traffic_and_data_volume}}

Critique this design across:
1. Single points of failure & blast radius
2. Data consistency & race conditions under concurrent writes
3. Latency bottlenecks & caching invalidation risks
4. Operational complexity vs simpler alternatives

Provide concrete architectural fixes ranked by impact.`,
    variables: ['architecture_summary', 'traffic_and_data_volume'],
    recommendedModel: 'Claude 4 Sonnet / Gemini 4 Hydrogen',
    exampleOutput: '1. [Critical] Idempotency gap on webhook retries -> Add unique composite key (tenant_id, event_id)...',
    author: 'Marcus Thorne',
    rating: 4.9,
    copies: 19400,
    tags: ['Architecture', 'System Design', 'Backend'],
    isFeatured: true,
    isNew: true
  },
  {
    id: 'pr2',
    title: 'Precision Agent System Prompt Builder',
    tagline: 'Generate structured, low-hallucination system prompts with guardrails.',
    description: 'Converts a rough agent idea into a production-ready system prompt with role boundaries, tool-use rules, refusal criteria, and output schemas.',
    category: 'System Prompts',
    promptText: `Design a production system prompt for an AI agent with the following specification:

- Agent Role: {{agent_role}}
- Available Tools: {{tool_list}}
- Target Audience: {{audience}}
- Strict Constraints: {{constraints}}

Output sections:
1. Role & Scope (what the agent owns and what it must refuse)
2. Decision & Tool-Use Policy (when to call tools vs ask clarifying questions)
3. Verification & Grounding Rules (never fabricate IDs, metrics, or unverified tool output)
4. Output Format Specification`,
    variables: ['agent_role', 'tool_list', 'audience', 'constraints'],
    recommendedModel: 'Claude 4 Sonnet',
    exampleOutput: '## 1. Role & Scope\nYou are a Tier-2 Billing Analyst...',
    author: 'AIToolShelf Core',
    rating: 4.9,
    copies: 15200,
    tags: ['Meta-Prompt', 'Agents', 'Guardrails'],
    isFeatured: true
  },
  {
    id: 'pr3',
    title: 'High-Converting SaaS Hero & Value Prop',
    tagline: 'Craft sharp, jargon-free landing page headlines and subcopy.',
    description: 'Eliminates vague buzzwords and generates 5 distinct positioning angles anchored in concrete user pain and measurable outcomes.',
    category: 'Copywriting',
    promptText: `Write landing page hero copy for {{product_name}}.

Product summary: {{what_it_does}}
Target ICP: {{ideal_customer}}
Top 3 pain points: {{pain_points}}

Rules:
- Ban generic words: "supercharge", "revolutionize", "seamless", "next-gen".
- Generate 5 distinct hero variations (Headline <= 8 words, Subheadline <= 22 words, Primary CTA).
- Include one "contrarian" angle that challenges how the ICP currently works.`,
    variables: ['product_name', 'what_it_does', 'ideal_customer', 'pain_points'],
    recommendedModel: 'GPT-5 / Gemini 4 Hydrogen',
    exampleOutput: 'Angle 1 (Speed): "Ship compliant SOC2 evidence in 15 minutes, not 3 months."',
    author: 'Elena Gilbert',
    rating: 4.8,
    copies: 11800,
    tags: ['Copywriting', 'SaaS', 'Landing Page'],
    isFeatured: true
  },
  {
    id: 'pr4',
    title: 'UI/UX Friction & Accessibility Audit',
    tagline: 'Audit any screen flow for cognitive load, hierarchy, and WCAG gaps.',
    description: 'Pair with a screenshot or component JSX to uncover visual clutter, unclear states, mobile tap-target issues, and contrast failures.',
    category: 'UI/UX Design',
    promptText: `Audit the attached UI screen / component code for usability and polish.

User task on this screen: {{user_goal}}
Target devices: {{devices}}

Evaluate and return a prioritized checklist:
1. Visual Hierarchy & Scanability (can a user identify the primary CTA in <2 seconds?)
2. State Coverage (empty, loading, validation error, partial failure)
3. Accessibility (keyboard nav, focus rings, semantic labels, contrast)
4. Specific Tailwind/CSS fixes to simplify layout clutter.`,
    variables: ['user_goal', 'devices'],
    recommendedModel: 'Gemini 4 Hydrogen / Claude 4 Sonnet',
    exampleOutput: 'P0: Secondary "Cancel" button competes visually with primary CTA; switch to ghost style...',
    author: 'Sarah Chen',
    rating: 4.8,
    copies: 9600,
    tags: ['UX Audit', 'Design', 'Accessibility'],
    isNew: true
  },
  {
    id: 'pr5',
    title: 'Structured Competitor Matrix Extractor',
    tagline: 'Turn raw docs or web notes into an apples-to-apples comparison table.',
    description: 'Forces disciplined synthesis across pricing, deployment model, API limits, and real limitations without marketing fluff.',
    category: 'Data & Research',
    promptText: `Build an objective comparison matrix for the following tools/vendors: {{vendor_list}}.

Evaluation criteria: {{criteria_list}}
Primary use case: {{use_case}}

Output:
1. Markdown comparison table (use "Unknown / Not publicly listed" instead of guessing).
2. Top 3 hidden gotchas or lock-in risks per vendor.
3. Clear recommendation split by team size (Solo, Startup, Enterprise).`,
    variables: ['vendor_list', 'criteria_list', 'use_case'],
    recommendedModel: 'Gemini 4 Hydrogen',
    exampleOutput: '| Vendor | Free Tier | Self-Host | Rate Limit |...',
    author: 'SynthLab',
    rating: 4.7,
    copies: 7400,
    tags: ['Comparison', 'Research', 'Procurement']
  },
  {
    id: 'pr6',
    title: 'Executive Meeting-to-Action Synthesizer',
    tagline: 'Extract decisions, owners, deadlines, and open risks from transcripts.',
    description: 'Distills messy 60-minute call transcripts into a scannable 10-line summary with explicit owner assignments and unresolved blockers.',
    category: 'Productivity',
    promptText: `Convert the meeting transcript below into an actionable brief.

Transcript:
{{transcript}}

Format strictly as:
- **Decisions Made** (bulleted, only explicit agreements)
- **Action Items** (Table: Owner | Task | Due Date | Dependency)
- **Unresolved Questions / Risks**
- **Draft Follow-up Slack Update** (max 5 lines)`,
    variables: ['transcript'],
    recommendedModel: 'Gemini Flash / GPT-5 Mini',
    exampleOutput: '**Decisions Made**: 1. Delay v2 migration to Jan 12 pending load test...',
    author: 'Alex Rivera',
    rating: 4.8,
    copies: 13900,
    tags: ['Meetings', 'Summaries', 'Ops']
  },
  ...EXTRA_PROMPTS,
  ...SCREENSHOT_PROMPTS,
  ...CSV_PROMPT_ITEMS,
]);

export const DESIGN_MD_ITEMS: DesignMdItem[] = EXTRA_DESIGN_MD_ITEMS;
