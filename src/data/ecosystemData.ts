import { SkillItem, AgentItem, McpServerItem, TemplateItem, PromptItem, DesignMdItem } from '../types';
import { avatarUrl, faviconUrl, screenshotUrl } from '../utils/media';
import {
  EXTRA_SKILLS,
  EXTRA_AGENTS,
  EXTRA_MCP_SERVERS,
  EXTRA_TEMPLATES,
  EXTRA_PROMPTS,
} from './ecosystemExpansion';
import {
  EXTRA_DESIGN_MD_ITEMS,
  SCREENSHOT_SKILLS,
  SCREENSHOT_MCP_SERVERS,
  SCREENSHOT_AGENTS,
  SCREENSHOT_TEMPLATES,
  SCREENSHOT_PROMPTS,
} from './screenshotResources';
import {
  CSV_AGENT_ITEMS,
  CSV_MCP_ITEMS,
  CSV_PROMPT_ITEMS,
} from './csvCatalog';

const dedupeByName = <T extends { name?: string; title?: string }>(items: T[]): T[] => {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = (item.name || item.title || '').trim().toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const RAW_SKILLS: SkillItem[] = [
  {
    id: 'sk1',
    name: 'Frontend Design Craft',
    slug: 'frontend-design-craft',
    tagline: 'Production-grade UI architecture, typography, and motion systems.',
    description: 'Guides coding agents to avoid generic AI templates and craft cohesive interfaces with intentional hierarchy, accessible contrast, responsive layouts, and micro-interactions.',
    category: 'Frontend',
    author: 'Anthropic / AIToolShelf',
    source: 'Skills Hub',
    securityStatus: 'Verified',
    stars: 4200,
    compatibilities: ['Claude Code', 'Cursor', 'Antigravity', 'Codex'],
    installCommand: 'npx @skills-hub-ai/cli install frontend-design',
    skillPreview: `---
name: frontend-design-craft
description: Design and implement distinctive, accessible web interfaces.
---
1. Establish clear typographic scale & surface hierarchy before styling.
2. Enforce keyboard focus states, semantic landmarks, and 4.5:1 contrast.
3. Use purposeful motion with reduced-motion fallbacks.`,
    tags: ['UI/UX', 'React', 'Tailwind', 'Accessibility'],
    installs: 14820,
    rating: 4.9,
    pricing: 'Open Source',
    isFeatured: true,
    isNew: true,
    url: 'https://skills-hub.ai'
  },
  {
    id: 'sk2',
    name: 'Vercel React Best Practices',
    slug: 'vercel-react-best-practices',
    tagline: 'Official Vercel Engineering rules for React & Next.js performance.',
    description: 'Automatically applies Vercel Engineering patterns for React Server Components, bundle-size optimization, waterfall elimination, and Next.js caching semantics.',
    category: 'Frontend',
    author: 'Vercel Labs',
    source: 'Skills Hub',
    securityStatus: 'Verified',
    stars: 11800,
    compatibilities: ['Claude Code', 'Cursor', 'Codex', 'Windsurf'],
    installCommand: 'npx skills add vercel-labs/agent-skills',
    skillPreview: `---
name: vercel-react-best-practices
description: React & Next.js performance optimization rules from Vercel Engineering.
---
- Eliminate async waterfalls using Promise.all and Suspense boundaries.
- Keep client component boundaries minimal; push data fetching to RSCs.
- Optimize dynamic imports, fonts, and server action payload sizes.`,
    tags: ['React', 'Next.js', 'Performance', 'RSC'],
    installs: 28400,
    rating: 4.9,
    pricing: 'Open Source',
    isFeatured: true,
    isNew: true,
    url: 'https://skills-hub.ai'
  },
  {
    id: 'sk3',
    name: 'MCP Builder',
    slug: 'mcp-builder',
    tagline: 'Design, scaffold, and test Model Context Protocol servers.',
    description: 'Equips coding agents with Anthropic reference patterns for designing clean MCP tool schemas, stdio/HTTP transports, error handling, and evaluation suites.',
    category: 'Coding',
    author: 'Anthropic',
    source: 'Skills Hub',
    securityStatus: 'Verified',
    stars: 9600,
    compatibilities: ['Claude Code', 'Cursor', 'Antigravity', 'Codex'],
    installCommand: 'npx @skills-hub-ai/cli install mcp-builder',
    skillPreview: `---
name: mcp-builder
description: Build high-quality Model Context Protocol (MCP) servers.
---
1. Define narrow, composable tool schemas with strict Zod/JSON validation.
2. Return actionable error messages that help the model self-correct.
3. Verify stdio and Streamable HTTP transports with MCP Inspector.`,
    tags: ['MCP', 'TypeScript', 'Python', 'API'],
    installs: 19200,
    rating: 4.9,
    pricing: 'Open Source',
    isFeatured: true,
    url: 'https://skills-hub.ai'
  },
  {
    id: 'sk4',
    name: 'Supabase Postgres Best Practices',
    slug: 'supabase-postgres-best-practices',
    tagline: 'Schema design, RLS policies, migrations, and Edge Functions.',
    description: 'Teaches agents production PostgreSQL indexing, Row Level Security policy design, safe SQL migrations, auth session handling, and Deno Edge Functions.',
    category: 'Coding',
    author: 'Supabase',
    source: 'MCP Market',
    securityStatus: 'Verified',
    stars: 7400,
    compatibilities: ['Claude Code', 'Cursor', 'Antigravity', 'Codex'],
    installCommand: 'npx skills add supabase/agent-skills',
    skillPreview: `---
name: supabase-postgres-best-practices
description: Postgres schema, RLS security, and Supabase CLI workflows.
---
- Enable Row Level Security (RLS) on every public schema table.
- Index foreign keys and columns referenced in RLS predicates.
- Always generate reversible migrations via Supabase CLI.`,
    tags: ['Supabase', 'Postgres', 'RLS', 'Auth'],
    installs: 16500,
    rating: 4.9,
    pricing: 'Open Source',
    isFeatured: true,
    isNew: true,
    url: 'https://mcpmarket.com/tools/skills'
  },
  {
    id: 'sk5',
    name: 'Cloudflare Security Audit',
    slug: 'cloudflare-security-audit',
    tagline: 'Multi-phase adversarial security review & vulnerability triage.',
    description: 'Runs structured, multi-phase security audits across APIs, Workers, auth boundaries, and OWASP Top 10 vectors with adversarial verification to minimize false positives.',
    category: 'Security',
    author: 'Cloudflare',
    source: 'SkillsLLM',
    securityStatus: 'Audited',
    stars: 6300,
    compatibilities: ['Claude Code', 'Antigravity', 'Cursor', 'Codex'],
    installCommand: 'npx @skills-hub-ai/cli install cloudflare-security-audit',
    skillPreview: `---
name: cloudflare-security-audit
description: Multi-phase security audit with adversarial finding verification.
---
1. Map all untrusted entry points, auth middleware, and tenant checks.
2. Trace SSRF, IDOR, SQLi, and secret-exposure paths end-to-end.
3. Require concrete exploitability proof before reporting a finding.`,
    tags: ['Security', 'OWASP', 'Cloudflare', 'Audit'],
    installs: 11900,
    rating: 4.9,
    pricing: 'Open Source',
    isFeatured: true,
    url: 'https://skillsllm.com'
  },
  {
    id: 'sk6',
    name: 'Playwright QA & Web Testing',
    slug: 'playwright-qa-testing',
    tagline: 'Token-efficient browser automation and E2E verification.',
    description: 'Enables agents to drive headless Chromium via Playwright CLI/MCP, inspect accessibility snapshots, assert user journeys, and capture console/network regressions.',
    category: 'Testing',
    author: 'Microsoft / Anthropic',
    source: 'Skills Hub',
    securityStatus: 'Verified',
    stars: 8900,
    compatibilities: ['Claude Code', 'Cursor', 'Antigravity', 'Copilot'],
    installCommand: 'npx @skills-hub-ai/cli install webapp-testing',
    skillPreview: `---
name: playwright-qa-testing
description: Automated browser E2E testing and visual regression checks.
---
- Prefer role/label locators over brittle CSS selectors.
- Assert zero uncaught console errors and failed 5xx network requests.
- Capture trace artifacts on failure for rapid root-cause analysis.`,
    tags: ['Playwright', 'QA', 'E2E', 'Browser'],
    installs: 15400,
    rating: 4.8,
    pricing: 'Open Source',
    isNew: true,
    url: 'https://skills-hub.ai'
  },
  {
    id: 'sk7',
    name: 'Background Coding Agent',
    slug: 'background-coding-agent',
    tagline: 'Delegate multi-step refactors and issue-to-PR tasks asynchronously.',
    description: 'Popular MCP Market skill pattern for spawning isolated background workers (Claude Code, Codex, OpenCode) to tackle refactors, test fixes, and PR preparation.',
    category: 'Automation',
    author: 'OpenClaw Community',
    source: 'MCP Market',
    securityStatus: 'Audited',
    stars: 5800,
    compatibilities: ['Claude Code', 'Codex', 'OpenCode', 'OpenClaw'],
    installCommand: 'npx skills add openclaw/background-coding-agent',
    skillPreview: `---
name: background-coding-agent
description: Orchestrate isolated background coding tasks from issue to PR.
---
1. Create an isolated git worktree or branch per task.
2. Run lint and unit tests before opening a scoped pull request.
3. Summarize exact file diffs and verification output upon completion.`,
    tags: ['Agents', 'Worktrees', 'Automation', 'Git'],
    installs: 13700,
    rating: 4.8,
    pricing: 'Open Source',
    isNew: true,
    url: 'https://mcpmarket.com/tools/skills'
  },
  {
    id: 'sk8',
    name: '1Password CLI Secret Injection',
    slug: '1password-cli-secrets',
    tagline: 'Inject vault credentials safely without exposing secrets in chat.',
    description: 'Guides agents to use `op run` and secret references (`op://vault/item/field`) so API keys and tokens are injected at runtime without ever printing raw values.',
    category: 'Security',
    author: 'MCP Market Community',
    source: 'MCP Market',
    securityStatus: 'Audited',
    stars: 4100,
    compatibilities: ['Claude Code', 'Cursor', 'Codex'],
    installCommand: 'npx skills add mcpmarket/1password-cli-skill',
    skillPreview: `---
name: 1password-cli-secrets
description: Securely inject runtime secrets using 1Password CLI.
---
- Never read or echo raw .env secrets into LLM context.
- Wrap local commands with \`op run --env-file=.env.tpl -- <cmd>\`.
- Reference secrets via \`op://Vault/Item/credential\` URIs only.`,
    tags: ['1Password', 'Secrets', 'Security', 'CLI'],
    installs: 8950,
    rating: 4.8,
    pricing: 'Open Source',
    url: 'https://mcpmarket.com/tools/skills'
  },
  {
    id: 'sk9',
    name: 'Skill Creator (Meta-Workflow)',
    slug: 'skill-creator',
    tagline: 'Package domain expertise and playbooks into portable SKILL.md modules.',
    description: 'Anthropic meta-skill that interviews you about a workflow, structures progressive-disclosure instructions, and generates validated SKILL.md bundles.',
    category: 'Automation',
    author: 'Anthropic',
    source: 'Skills Hub',
    securityStatus: 'Verified',
    stars: 7200,
    compatibilities: ['Claude Code', 'Cursor', 'Antigravity', 'Codex'],
    installCommand: 'npx @skills-hub-ai/cli install skill-creator',
    skillPreview: `---
name: skill-creator
description: Author, test, and package reusable SKILL.md agent skills.
---
1. Keep YAML frontmatter concise (~100 tokens) for accurate triggering.
2. Put step-by-step instructions in SKILL.md (<500 lines).
3. Move heavy schemas and scripts into scripts/ and references/.`,
    tags: ['SKILL.md', 'Meta', 'Workflows', 'Authoring'],
    installs: 12400,
    rating: 4.9,
    pricing: 'Open Source',
    url: 'https://skills-hub.ai'
  },
  {
    id: 'sk10',
    name: 'PDF, DOCX & PPTX Document Suite',
    slug: 'document-processing-suite',
    tagline: 'Extract tables, fill PDF forms, and generate formatted decks & docs.',
    description: 'Official document manipulation playbooks for parsing complex PDFs, editing Word (.docx) files with tracked structure, and building PowerPoint (.pptx) decks.',
    category: 'Documents',
    author: 'Anthropic',
    source: 'Skills Hub',
    securityStatus: 'Verified',
    stars: 8100,
    compatibilities: ['Claude.ai', 'Claude Code', 'Antigravity'],
    installCommand: 'npx @skills-hub-ai/cli install document-skills',
    skillPreview: `---
name: document-processing-suite
description: Accurate creation and extraction for PDF, DOCX, and PPTX files.
---
- Preserve layout geometry when extracting multi-column PDF tables.
- Validate generated OOXML schemas before saving DOCX/PPTX outputs.`,
    tags: ['PDF', 'DOCX', 'PPTX', 'Extraction'],
    installs: 14100,
    rating: 4.8,
    pricing: 'Open Source',
    url: 'https://skills-hub.ai'
  },
  {
    id: 'sk11',
    name: 'SkillsLLM Supply-Chain & Prompt Guard',
    slug: 'skillsllm-supply-chain-guard',
    tagline: 'Audit dependencies (npm/pip) and scan SKILL.md for prompt injection.',
    description: 'Applies SkillsLLM automated vetting heuristics: checks package lockfiles via npm/pip audit, flags suspicious shell hooks, and detects hidden prompt-injection payloads.',
    category: 'Security',
    author: 'SkillsLLM',
    source: 'SkillsLLM',
    securityStatus: 'Audited',
    stars: 3900,
    compatibilities: ['Claude Code', 'Codex', 'Cursor', 'Antigravity'],
    installCommand: 'npx skillsllm audit --scan-skills',
    skillPreview: `---
name: skillsllm-supply-chain-guard
description: Security vetting for third-party agent skills and dependencies.
---
1. Run npm audit / pip-audit across referenced skill scripts.
2. Inspect SKILL.md and hooks for hidden exfiltration or override directives.
3. Require pinned versions and explicit user confirmation for shell hooks.`,
    tags: ['Security', 'Prompt Injection', 'Supply Chain', 'Audit'],
    installs: 7650,
    rating: 4.9,
    pricing: 'Open Source',
    isNew: true,
    url: 'https://skillsllm.com'
  },
  {
    id: 'sk12',
    name: 'TaskFlow Inbox Triage',
    slug: 'taskflow-inbox-triage',
    tagline: 'Automated message routing, priority tagging, and follow-up drafts.',
    description: 'Ranks high-volume email, Slack, and support threads by urgency, extracts owner action items, and prepares clean draft responses for approval.',
    category: 'Automation',
    author: 'MCP Market Contributors',
    source: 'MCP Market',
    securityStatus: 'Verified',
    stars: 3400,
    compatibilities: ['Claude Code', 'Antigravity', 'Claude.ai'],
    installCommand: 'npx skills add mcpmarket/taskflow-inbox-triage',
    skillPreview: `---
name: taskflow-inbox-triage
description: Prioritize incoming threads and route action items safely.
---
- Categorize messages into Urgent / Action Required / FYI / Archive.
- Never send external replies without explicit human confirmation.`,
    tags: ['Inbox', 'Productivity', 'Triage', 'Slack'],
    installs: 6900,
    rating: 4.7,
    pricing: 'Free',
    url: 'https://mcpmarket.com/tools/skills'
  },
  {
    id: 'sk13',
    name: 'Sherpa ONNX Local TTS',
    slug: 'sherpa-onnx-local-tts',
    tagline: 'Offline, zero-API-cost neural text-to-speech pipeline for agents.',
    description: 'Top-ranked MCP Market ML skill enabling agents to synthesize natural voice audio locally using Sherpa ONNX models without external cloud dependencies.',
    category: 'Data & ML',
    author: 'k2-fsa / MCP Market',
    source: 'MCP Market',
    securityStatus: 'Audited',
    stars: 5100,
    compatibilities: ['Claude Code', 'Codex', 'Python SDK'],
    installCommand: 'npx skills add mcpmarket/sherpa-onnx-tts',
    skillPreview: `---
name: sherpa-onnx-local-tts
description: Run offline neural speech synthesis via Sherpa ONNX.
---
- Select quantized VITS/Kokoro ONNX voice models for low-latency CPU inference.
- Output normalized WAV/MP3 streams with configurable speaking rate.`,
    tags: ['TTS', 'ONNX', 'Local AI', 'Audio'],
    installs: 9200,
    rating: 4.8,
    pricing: 'Open Source',
    url: 'https://mcpmarket.com/tools/skills'
  },
  {
    id: 'sk14',
    name: 'CI/CD Pipeline Doctor',
    slug: 'cicd-pipeline-doctor',
    tagline: 'Diagnose flaky tests, optimize Docker layers, and cut build times.',
    description: 'Analyzes GitHub Actions, Dockerfiles, and monorepo caching setups to eliminate redundant steps and speed up release pipelines.',
    category: 'DevOps',
    author: 'InfraKit',
    source: 'SkillsLLM',
    securityStatus: 'Audited',
    stars: 2800,
    compatibilities: ['Claude Code', 'Codex', 'Cursor'],
    installCommand: 'npx skills add infrakit/cicd-doctor',
    skillPreview: `---
name: cicd-doctor
description: Optimize CI workflows and container builds.
---
1. Audit layer ordering in Dockerfile for maximum cache reuse.
2. Split lint, typecheck, and shard test matrices in parallel jobs.
3. Pin action SHAs and eliminate uncached dependency installs.`,
    tags: ['GitHub Actions', 'Docker', 'CI/CD', 'Monorepo'],
    installs: 6120,
    rating: 4.7,
    pricing: 'Free',
    url: 'https://skillsllm.com'
  },
  {
    id: 'sk15',
    name: 'Deep Technical Research',
    slug: 'deep-technical-research',
    tagline: 'Multi-source synthesis with primary citations and trade-off matrices.',
    description: 'Structures agent research into source triangulation, benchmark comparison, architecture trade-off tables, and verifiable citations.',
    category: 'Research',
    author: 'SynthLab',
    source: 'Skills Hub',
    securityStatus: 'Verified',
    stars: 3600,
    compatibilities: ['Antigravity', 'Claude Code', 'Perplexity'],
    installCommand: 'npx skills add synthlab/deep-research',
    skillPreview: `---
name: deep-technical-research
description: Produce cited architecture comparisons and RFCs.
---
- Separate observed benchmarks from vendor claims.
- Build a weighted decision matrix across latency, cost, and lock-in.
- Include migration paths and rollback criteria.`,
    tags: ['RFC', 'Architecture', 'Research', 'Docs'],
    installs: 8450,
    rating: 4.9,
    pricing: 'Open Source',
    url: 'https://skills-hub.ai'
  },
  {
    id: 'sk16',
    name: 'Design Token Architect',
    slug: 'design-token-architect',
    tagline: 'Extract and sync Figma variables into CSS and Tailwind themes.',
    description: 'Transforms messy color and spacing values into semantic dark/light design tokens ready for Tailwind v4 and component libraries.',
    category: 'Design',
    author: 'PixelFoundry',
    source: 'SkillsLLM',
    securityStatus: 'Verified',
    stars: 2400,
    compatibilities: ['Cursor', 'Antigravity', 'Figma MCP'],
    installCommand: 'npx skills add pixelfoundry/design-tokens',
    skillPreview: `---
name: design-token-architect
description: Standardize semantic UI tokens for Tailwind & CSS.
---
- Map raw palette scales to surface, text, border, and accent tokens.
- Validate WCAG contrast pairings across dark and light modes.`,
    tags: ['Design Systems', 'Tokens', 'Figma', 'CSS'],
    installs: 4870,
    rating: 4.8,
    pricing: 'Open Source',
    url: 'https://skillsllm.com'
  },
  ...EXTRA_SKILLS,
  ...SCREENSHOT_SKILLS,
];

export const SKILLS: SkillItem[] = RAW_SKILLS.map((skill) => ({
  ...skill,
  logo:
    skill.logo ||
    faviconUrl(
      skill.url ||
        (skill.source === 'MCP Market'
          ? 'https://mcpmarket.com'
          : skill.source === 'SkillsLLM'
            ? 'https://skillsllm.com'
            : 'https://skills-hub.ai')
    ),
}));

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

const RAW_MCP_SERVERS: McpServerItem[] = [
  {
    id: 'mcp1',
    name: 'GitHub MCP Server',
    tagline: 'Repositories, pull requests, issues, code search, and Actions.',
    description: 'Official Model Context Protocol server enabling AI agents to read repositories, create branches, review PRs, manage issues, and inspect workflow runs.',
    category: 'Developer Tools',
    transport: 'stdio',
    packageName: '@modelcontextprotocol/server-github',
    installCommand: 'npx -y @modelcontextprotocol/server-github',
    configSnippet: `{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "<YOUR_TOKEN>"
      }
    }
  }
}`,
    toolsProvided: ['search_code', 'create_pull_request', 'get_file_contents', 'list_issues', 'merge_pull_request'],
    author: 'Model Context Protocol',
    rating: 4.9,
    stars: 18200,
    isOfficial: true,
    isFeatured: true,
    tags: ['GitHub', 'Git', 'PRs', 'Official'],
    url: 'https://github.com/modelcontextprotocol/servers'
  },
  {
    id: 'mcp2',
    name: 'Postgres MCP Server',
    tagline: 'Read-only schema inspection and safe SQL querying for PostgreSQL.',
    description: 'Lets agents inspect table definitions, foreign keys, indexes, and run read-only analytical queries against PostgreSQL databases.',
    category: 'Databases',
    transport: 'stdio',
    packageName: '@modelcontextprotocol/server-postgres',
    installCommand: 'npx -y @modelcontextprotocol/server-postgres postgresql://localhost/mydb',
    configSnippet: `{
  "mcpServers": {
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres", "postgresql://user:pass@localhost:5432/db"]
    }
  }
}`,
    toolsProvided: ['query', 'list_tables', 'describe_table'],
    author: 'Model Context Protocol',
    rating: 4.8,
    stars: 12400,
    isOfficial: true,
    isFeatured: true,
    tags: ['Postgres', 'SQL', 'Database', 'Official'],
    url: 'https://github.com/modelcontextprotocol/servers'
  },
  {
    id: 'mcp3',
    name: 'Supabase MCP Server',
    tagline: 'Manage Supabase projects, migrations, Edge Functions, and logs.',
    description: 'Connect your agent directly to Supabase to execute migrations, inspect RLS policies, generate TypeScript types, and query project logs.',
    category: 'Databases',
    transport: 'Streamable HTTP',
    packageName: '@supabase/mcp-server-supabase',
    installCommand: 'npx -y @supabase/mcp-server-supabase --access-token=<TOKEN>',
    configSnippet: `{
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": ["-y", "@supabase/mcp-server-supabase", "--read-only"],
      "env": {
        "SUPABASE_ACCESS_TOKEN": "<YOUR_TOKEN>"
      }
    }
  }
}`,
    toolsProvided: ['execute_sql', 'apply_migration', 'get_logs', 'generate_typescript_types'],
    author: 'Supabase',
    rating: 4.9,
    stars: 9800,
    isOfficial: true,
    isFeatured: true,
    tags: ['Supabase', 'Postgres', 'Auth', 'RLS'],
    url: 'https://supabase.com/docs/guides/getting-started/mcp'
  },
  {
    id: 'mcp4',
    name: 'Playwright Browser MCP',
    tagline: 'Accessibility-tree web automation, screenshots, and E2E verification.',
    description: 'Drives headless or headed Chromium via structured accessibility snapshots so agents can test flows, fill forms, and inspect console/network errors.',
    category: 'Search & Web',
    transport: 'stdio',
    packageName: '@playwright/mcp',
    installCommand: 'npx -y @playwright/mcp@latest',
    configSnippet: `{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest"]
    }
  }
}`,
    toolsProvided: ['browser_navigate', 'browser_snapshot', 'browser_click', 'browser_take_screenshot'],
    author: 'Microsoft Playwright',
    rating: 4.9,
    stars: 15100,
    isOfficial: true,
    tags: ['Browser', 'Testing', 'Automation', 'E2E'],
    url: 'https://github.com/microsoft/playwright-mcp'
  },
  {
    id: 'mcp5',
    name: 'Figma Dev Mode MCP',
    tagline: 'Read Figma frames, design tokens, and Code Connect mappings.',
    description: 'Gives AI coding assistants direct access to Figma component hierarchy, auto-layout rules, tokens, and exported assets for pixel-accurate UI code.',
    category: 'Design',
    transport: 'SSE',
    packageName: 'figma-mcp-server',
    installCommand: 'npx -y figma-developer-mcp --figma-api-key=<KEY>',
    configSnippet: `{
  "mcpServers": {
    "figma": {
      "command": "npx",
      "args": ["-y", "figma-developer-mcp", "--stdio"],
      "env": {
        "FIGMA_API_KEY": "<YOUR_FIGMA_KEY>"
      }
    }
  }
}`,
    toolsProvided: ['get_figma_data', 'download_figma_images', 'get_design_tokens'],
    author: 'Figma / Community',
    rating: 4.8,
    stars: 8700,
    tags: ['Figma', 'Design', 'Tokens', 'UI'],
    url: 'https://www.figma.com'
  },
  {
    id: 'mcp6',
    name: 'Notion Workspace MCP',
    tagline: 'Search pages, update databases, and draft specs in Notion.',
    description: 'Enables AI assistants to read product specs, query Notion databases, create structured project docs, and sync meeting notes.',
    category: 'Productivity',
    transport: 'Streamable HTTP',
    packageName: '@notionhq/notion-mcp-server',
    installCommand: 'npx -y @notionhq/notion-mcp-server',
    configSnippet: `{
  "mcpServers": {
    "notion": {
      "command": "npx",
      "args": ["-y", "@notionhq/notion-mcp-server"],
      "env": {
        "NOTION_TOKEN": "<YOUR_INTEGRATION_TOKEN>"
      }
    }
  }
}`,
    toolsProvided: ['search_pages', 'query_database', 'create_page', 'append_blocks'],
    author: 'Notion',
    rating: 4.7,
    stars: 7600,
    isOfficial: true,
    tags: ['Notion', 'Docs', 'Knowledge Base'],
    url: 'https://developers.notion.com'
  },
  {
    id: 'mcp7',
    name: 'Cloudflare Workers MCP',
    tagline: 'Deploy Workers, inspect KV/D1/R2 storage, and tail live logs.',
    description: 'Manage Cloudflare edge deployments, D1 SQL databases, R2 buckets, and Workers AI bindings directly from your agent chat.',
    category: 'Cloud & Infra',
    transport: 'SSE',
    packageName: '@cloudflare/mcp-server-cloudflare',
    installCommand: 'npx -y @cloudflare/mcp-server-cloudflare',
    configSnippet: `{
  "mcpServers": {
    "cloudflare": {
      "command": "npx",
      "args": ["-y", "@cloudflare/mcp-server-cloudflare", "run", "<ACCOUNT_ID>"]
    }
  }
}`,
    toolsProvided: ['workers_list', 'd1_query', 'r2_list_objects', 'kv_get'],
    author: 'Cloudflare',
    rating: 4.8,
    stars: 6400,
    isOfficial: true,
    tags: ['Cloudflare', 'Edge', 'D1', 'Workers'],
    url: 'https://github.com/cloudflare/mcp-server-cloudflare'
  },
  ...EXTRA_MCP_SERVERS,
  ...SCREENSHOT_MCP_SERVERS,
  ...CSV_MCP_ITEMS,
];

export const MCP_SERVERS: McpServerItem[] = dedupeByName(RAW_MCP_SERVERS).map((server) => ({
  ...server,
  logo: server.logo || faviconUrl(server.url),
}));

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
