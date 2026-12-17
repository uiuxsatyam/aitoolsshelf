import type {
  AgentItem,
  DesignMdItem,
  McpServerItem,
  PromptItem,
  SkillItem,
  TemplateItem,
} from '../types';

const fav = (url: string) => {
  try {
    const host = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${host}&sz=128`;
  } catch {
    return 'https://www.google.com/s2/favicons?domain=github.com&sz=128';
  }
};

const shot = (url: string) => `https://image.thum.io/get/width/1200/crop/675/${url}`;

type DesignMdSeed = [
  name: string,
  category: DesignMdItem['category'],
  tagline: string,
  description: string,
  url: string,
  author: string,
  tags: string[],
  highlights: string[],
  designMdPreview: string,
  flags?: { featured?: boolean; isNew?: boolean }
];

const DESIGN_MD_SEEDS: DesignMdSeed[] = [
  [
    'Design MD',
    'Directories',
    'Official DESIGN.md specification and curated design system files for AI agents.',
    'Reference hub for writing portable DESIGN.md files that give coding agents exact typography, color tokens, spacing, and visual craft rules.',
    'https://designmd.co/',
    'designmd.co',
    ['DESIGN.md', 'Spec', 'Tokens'],
    ['Canonical DESIGN.md format', 'Agent-ready design tokens', 'Copyable examples'],
    `# DESIGN.md\n## Aesthetic Direction\nHigh-contrast obsidian surfaces (#050505 / #0A0A0A) paired with crisp hairline borders (rgba(255,255,255,0.08)) and warm orange accents (#FF6B00).\n## Typography\nDisplay: Outfit 700-900 | Body: Inter 400-600 | Code: JetBrains Mono.`,
    { featured: true, isNew: true },
  ],
  [
    'Get Designs MD',
    'Style Libraries',
    'Download production-ready DESIGN.md style sheets inspired by top SaaS products.',
    'Curated library of ready-to-paste DESIGN.md blueprints so Claude Code, Cursor, and Antigravity match iconic visual aesthetics immediately.',
    'https://getdesign.md/',
    'getdesign.md',
    ['Templates', 'Presets', 'Aesthetics'],
    ['One-click DESIGN.md copy', 'Verified color ramps', 'Component spacing specs'],
    `# DESIGN.md — Minimal Editorial\n- Background: #FAFAFA | Surface: #FFFFFF\n- Primary Ink: #111827 | Muted: #6B7280\n- Radius: 12px cards, 8px controls\n- Motion: 180ms cubic-bezier(0.22, 1, 0.36, 1)`,
    { featured: true, isNew: true },
  ],
  [
    'VoltAgent MD',
    'Design Systems',
    'Open-source agent rules, DESIGN.md templates, and awesome AI engineering docs.',
    'GitHub collection by VoltAgent providing structured markdown design, skill, and agent instruction files for multi-agent coding setups.',
    'https://github.com/voltagent/',
    'VoltAgent',
    ['Open Source', 'GitHub', 'Markdown'],
    ['GitHub-native workflows', 'Agent & UI guidelines', 'Community maintained'],
    `# VoltAgent DESIGN.md\n1. Prefer semantic surface tokens over ad-hoc hex colors.\n2. Keep dashboard card density clean with 24px grid gaps.\n3. Enforce accessible focus states across every interactive element.`,
    { featured: true },
  ],
  [
    'Refero',
    'Style Libraries',
    'Browse real-world UI styles and export design references for AI builders.',
    'Visual style explorer from Refero showcasing curated web aesthetics, color systems, and typography pairings you can feed directly to AI tools.',
    'https://styles.refero.design/',
    'Refero Design',
    ['UI Styles', 'Inspiration', 'Typography'],
    ['Real product references', 'Typography pairings', 'Palette swatches'],
    `# Refero Style Reference\n- Grid: 12-column responsive layout with max-w-7xl container\n- Contrast: Minimum 4.5:1 for body text\n- Elevation: Hairline borders over heavy drop shadows`,
    { isNew: true },
  ],
  [
    'Context MD Generator',
    'Generators',
    'Free browser tools to generate structured DESIGN.md, AGENTS.md, and context files.',
    'Interactive markdown context generator from Context.dev that inspects your stack and produces clean, token-efficient `.md` guidelines.',
    'https://context.dev/free-tools',
    'Context.dev',
    ['Generator', 'AGENTS.md', 'Free Tools'],
    ['Instant markdown export', 'Stack-aware templates', 'Zero-bloat formatting'],
    `# Generated DESIGN.md\n## Stack\nReact + Tailwind CSS v4 + Lucide Icons\n## Rules\n- Use consistent 8px spacing scale\n- Keep animations GPU-only (transform, opacity)`,
  ],
  [
    'Design MD AI',
    'Generators',
    'AI-powered DESIGN.md generator turning brand prompts or URLs into design specs.',
    'Describe your product vibe or paste a reference URL to synthesize a complete DESIGN.md covering tokens, radii, motion, and component anatomy.',
    'https://designmd.ai/',
    'designmd.ai',
    ['AI Generator', 'Brand Tokens', 'CSS'],
    ['Prompt-to-DESIGN.md', 'Tailwind theme export', 'Dark & light mode pairs'],
    `# Design MD AI Spec\n--surface-bg: #07070A;\n--surface-card: #111116;\n--brand-accent: #FF6B00;\n--radius-card: 24px;`,
    { isNew: true },
  ],
  [
    'Design MD Library',
    'Directories',
    'Searchable library of community DESIGN.md systems for modern web apps.',
    'Browse categorized DESIGN.md blueprints spanning fintech dashboards, developer docs, brutalist portfolios, and AI workspaces.',
    'https://designmd.app/library',
    'designmd.app',
    ['Library', 'Blueprints', 'Dark & Light'],
    ['Categorized blueprints', 'Live token previews', 'IDE compatible'],
    `# Developer Console DESIGN.md\n- Monospace badges: JetBrains Mono 11px uppercase\n- Code surfaces: #09090B with 1px rgba(255,255,255,0.08) border`,
  ],
  [
    'Masumi',
    'Design Systems',
    'Agentic tooling and structured markdown specifications for AI builder workflows.',
    'Provides agentic infrastructure tools, protocol specs, and reusable markdown templates for coordinating AI design and engineering tasks.',
    'https://www.masumi.network/',
    'Masumi Network',
    ['Agent Tools', 'Specs', 'Workflows'],
    ['Structured agent specs', 'Tool registry', 'Open ecosystem'],
    `# Masumi Tool & UI Spec\n- Deterministic state feedback (loading, empty, error, success)\n- Clear action hierarchy with primary & ghost button distinction`,
  ],
  // Additional curated DESIGN.md presets for richness
  [
    'Linear Precision DESIGN.md',
    'Design Systems',
    'Crisp 1px borders, monochrome zinc surfaces, and ultra-fast keyboard UX.',
    'Ready-to-use DESIGN.md blueprint capturing precision developer-tool aesthetics with restrained indigo/orange highlights.',
    'https://designmd.co/',
    'AIToolShelf Curated',
    ['DevTools', 'Minimal', 'Keyboard UX'],
    ['1px hairline dividers', 'Compact density', 'Subtle hover states'],
    `# Linear-Inspired DESIGN.md\n- Canvas: #09090B | Elevated: #111114\n- Borders: 1px solid rgba(255,255,255,0.08)\n- Transition: 150ms cubic-bezier(0.22, 1, 0.36, 1)`,
  ],
  [
    'Editorial Serif & Ink DESIGN.md',
    'Style Libraries',
    'Warm paper surfaces, high-contrast editorial serif headings, and generous whitespace.',
    'Crafted for AI newsletters, research readers, and publishing tools seeking calm, magazine-grade readability.',
    'https://getdesign.md/',
    'AIToolShelf Curated',
    ['Editorial', 'Serif', 'Light Mode'],
    ['Warm off-white #FAF8F5', '70ch measure', 'High-contrast ink #141413'],
    `# Editorial DESIGN.md\n- Paper: #FAF8F5 | Ink: #141413\n- Measure: max-width 68ch | Line-height: 1.7`,
  ],
  [
    'Glass & Bento SaaS DESIGN.md',
    'Design Systems',
    'Modular bento showcase grids with soft surface elevation and radial glows.',
    'Balanced dark/light SaaS landing and directory specification built for product showcases and AI marketplaces.',
    'https://designmd.app/library',
    'AIToolShelf Curated',
    ['Bento', 'SaaS', 'Cards'],
    ['Rounded 2rem cards', 'Responsive 1->4 col grids', 'WCAG-safe text contrast'],
    `# Bento SaaS DESIGN.md\n- Grid: 1 col mobile -> 2 col tablet -> 3/4 col desktop\n- Card radius: 24px-32px | Gap: 24px`,
  ],
  [
    'Tailwind v4 @theme DESIGN.md',
    'Generators',
    'Map DESIGN.md color, font, and radius specs straight into Tailwind CSS v4 @theme.',
    'Template bridge connecting DESIGN.md prose specifications with `@theme` CSS custom properties and light/dark mode tokens.',
    'https://context.dev/free-tools',
    'AIToolShelf Curated',
    ['Tailwind v4', '@theme', 'CSS Tokens'],
    ['Zero-config CSS variables', 'Dark + Light parity', 'Accessible focus rings'],
    `# Tailwind v4 Token DESIGN.md\n@theme {\n  --color-background: #050505;\n  --color-primary: #FF6B00;\n  --font-display: "Outfit", sans-serif;\n}`,
  ],
];

export const EXTRA_DESIGN_MD_ITEMS: DesignMdItem[] = DESIGN_MD_SEEDS.map((d, idx) => {
  const [name, category, tagline, description, url, author, tags, highlights, designMdPreview, flags] = d;
  return {
    id: `dmd-${idx + 1}`,
    name,
    tagline,
    description,
    category,
    url,
    logo: fav(url),
    thumbnail: shot(url),
    designMdPreview,
    highlights,
    author,
    rating: Number((4.7 + (idx % 3) * 0.1).toFixed(1)),
    tags,
    isFeatured: flags?.featured,
    isNew: flags?.isNew,
  };
});

// Screenshot 1: AI Skills & Marketplace (20 items)
type ScreenshotSkillSeed = [
  name: string,
  category: SkillItem['category'],
  tagline: string,
  url: string,
  author: string,
  installCommand: string,
  tags: string[],
  compatibilities: string[]
];

const SCREENSHOT_SKILL_SEEDS: ScreenshotSkillSeed[] = [
  ['TasteSkill', 'Design', 'High-taste frontend aesthetic & UI craft rules for AI coding agents.', 'https://tasteskill.dev/', 'TasteSkill', 'npx skills add tasteskill/skill', ['Taste', 'UI Craft', 'Frontend'], ['Claude Code', 'Cursor', 'Codex']],
  ['UIUX Pro Max', 'Design', 'Comprehensive UI/UX design intelligence, palettes, and layout patterns.', 'https://uupm.cc/', 'UIUX Pro Max', 'npx skills add uupm/uiux-pro-max', ['UI/UX', 'Design System', 'Patterns'], ['Claude Code', 'Cursor', 'Windsurf']],
  ['TypeUI Design Skills', 'Frontend', 'Typography-first UI component and design skills for coding agents.', 'https://typeui.sh/design-skills', 'TypeUI', 'npx skills add typeui/design-skills', ['Typography', 'Components', 'Tailwind'], ['Cursor', 'Claude Code', 'v0']],
  ['Emil Kowalski Animation Skill', 'Frontend', 'Tactile micro-interactions, spring physics, and web polish guidelines.', 'https://emilkowal.ski/skill', 'Emil Kowalski', 'npx skills add emilkowalski/skill', ['Animation', 'Motion', 'Polish'], ['Claude Code', 'Cursor', 'Antigravity']],
  ['Layers Design Skill', 'Design', 'Structured visual hierarchy, surface layering, and layout discipline.', 'https://layers.jamiemill.com/', 'Jamie Mill', 'npx skills add jamiemill/layers', ['Layers', 'Layout', 'Craft'], ['Claude Code', 'Cursor']],
  ['VoltAgent Awesome Skills', 'Coding', 'Curated open-source collection of agent skills, rules, and workflows.', 'https://github.com/VoltAgent', 'VoltAgent', 'npx skills add VoltAgent/awesome-agent-skills', ['Open Source', 'Agents', 'Collection'], ['Claude Code', 'Codex', 'Cursor']],
  ['Remotion AI Video Skill', 'Automation', 'Create programmatic React videos, captions, and animations with Remotion.', 'https://remotion.dev/docs/ai/', 'Remotion', 'npx skills add remotion-dev/skills', ['Remotion', 'Video', 'React'], ['Claude Code', 'Cursor', 'Codex']],
  ['Agensi Skills', 'Automation', 'Production agent skill packages for coding, research, and automation.', 'https://agensi.io/skills', 'Agensi', 'npx skills add agensi/skills', ['Workflows', 'Automation', 'Agents'], ['Claude Code', 'Antigravity']],
  ['Skills MP Marketplace', 'Coding', 'Open marketplace indexing thousands of reusable SKILL.md modules.', 'https://skillsmp.com/', 'Skills MP', 'npx skillsmp install <slug>', ['Marketplace', 'Directory', 'SKILL.md'], ['Claude Code', 'Cursor', 'Codex']],
  ['Agent Skills (MCPServers.org)', 'Coding', 'Cross-ecosystem agent skills directory hosted alongside MCP servers.', 'https://mcpservers.org/agent-skills', 'MCPServers.org', 'npx skills add mcpservers/agent-skills', ['MCP', 'Skills', 'Directory'], ['Claude Code', 'Cursor']],
  ['YouMind Skills', 'Research', 'Knowledge synthesis, writing, and research workflows as portable skills.', 'https://youmind.com/~skills', 'YouMind', 'npx skills add youmind/skills', ['Research', 'Writing', 'Knowledge'], ['Claude Code', 'YouMind']],
  ['LobeHub Agent Skills', 'Automation', 'Community-curated LobeHub marketplace of modular agent skills.', 'https://lobehub.com/skills', 'LobeHub', 'npx @lobehub/skills install', ['LobeHub', 'Marketplace', 'Agents'], ['LobeChat', 'Claude Code', 'Cursor']],
  ['AI Skill Market', 'Coding', 'Curated directory of verified coding, marketing, and product agent skills.', 'https://aiskill.market/', 'AI Skill Market', 'npx aiskill install <slug>', ['Marketplace', 'Verified', 'Productivity'], ['Claude Code', 'Cursor', 'Codex']],
  ['Awesome Skills Directory', 'Research', 'Discover top-rated community SKILL.md packs across engineering & design.', 'https://awesomeskill.ai/', 'Awesome Skills', 'npx awesomeskill add <slug>', ['Awesome', 'Directory', 'Community'], ['Claude Code', 'Antigravity', 'Cursor']],
  ['Anthropic Official Skills', 'Coding', 'First-party Anthropic repository of document, frontend, and MCP skills.', 'https://github.com/anthropics/skills', 'Anthropic', 'npx skills add anthropics/skills', ['Official', 'Anthropic', 'SKILL.md'], ['Claude Code', 'Claude.ai', 'Antigravity']],
  ['OpenAI Official Skills', 'Coding', 'Official OpenAI skill definitions and workflows for Codex CLI and agents.', 'https://github.com/openai/skills', 'OpenAI', 'npx skills add openai/skills', ['Official', 'OpenAI', 'Codex'], ['Codex CLI', 'ChatGPT', 'Cursor']],
  ['Claude Marketplaces Skills', 'Automation', 'Browse community Claude Code plugins, skills, and MCP bundles.', 'https://claudemarketplaces.com/', 'Claude Marketplaces', 'npx claudemarket add <slug>', ['Claude Code', 'Plugins', 'Marketplace'], ['Claude Code', 'Claude.ai']],
  ['Impeccable Design Skill', 'Design', 'Comprehensive frontend critique, polish, typography, and UX craft skill.', 'https://impeccable.style/', 'Impeccable', 'npx skills add impeccable-style/skill', ['Frontend', 'UX Critique', 'Design'], ['Claude Code', 'Cursor', 'Antigravity']],
  ['UI Skills Library', 'Frontend', 'Focused UI engineering rules for accessible, high-craft web interfaces.', 'https://ui-skills.com/', 'UI Skills', 'npx skills add ui-skills/core', ['UI', 'React', 'Accessibility'], ['Claude Code', 'Cursor', 'v0']],
];

export const SCREENSHOT_SKILLS: SkillItem[] = SCREENSHOT_SKILL_SEEDS.map((s, idx) => {
  const [name, category, tagline, url, author, installCommand, tags, compatibilities] = s;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return {
    id: `sk-bm-${idx + 1}`,
    name,
    slug,
    tagline,
    description: `${tagline} Available at ${url} with portable SKILL.md instructions for modern coding assistants.`,
    category,
    author,
    source: idx % 3 === 0 ? 'Skills Hub' : idx % 3 === 1 ? 'MCP Market' : 'SkillsLLM',
    securityStatus: 'Verified',
    stars: 3500 + ((idx * 470) % 9000),
    compatibilities,
    installCommand,
    skillPreview: `---\nname: ${slug}\nsource: ${url}\ndescription: ${tagline}\n---\nApply ${name} patterns consistently across layouts, components, and workflows.`,
    tags,
    installs: 8200 + idx * 910,
    rating: Number((4.8 + (idx % 2) * 0.1).toFixed(1)),
    pricing: 'Open Source',
    isFeatured: idx < 4,
    isNew: idx % 2 === 0,
    url,
  };
});

// Screenshot 2: MCP Servers (10 bookmark sites + 5 extra real servers)
type ScreenshotMcpSeed = [
  name: string,
  category: McpServerItem['category'],
  tagline: string,
  url: string,
  packageName: string,
  installCommand: string,
  toolsProvided: string[],
  author: string,
  stars: number,
  isOfficial: boolean,
  tags: string[]
];

const SCREENSHOT_MCP_SEEDS: ScreenshotMcpSeed[] = [
  ['MCPServers.org Directory', 'Developer Tools', 'Comprehensive community catalog of verified Model Context Protocol servers.', 'https://mcpservers.org/', 'mcpservers-org-directory', 'npx -y @modelcontextprotocol/inspector', ['discover_servers', 'inspect_tools'], 'MCPServers.org', 14200, false, ['Directory', 'Official', 'Catalog']],
  ['MCP.so Registry', 'Developer Tools', 'Large searchable MCP server & client index with setup guides.', 'https://mcp.so/', 'mcp-so-registry', 'npx -y @modelcontextprotocol/server-everything', ['search_mcp', 'list_clients'], 'MCP.so', 16500, false, ['Registry', 'Clients', 'Setup']],
  ['PulseMCP Server Hub', 'Developer Tools', 'Daily-updated MCP server directory, newsletters, and protocol news.', 'https://www.pulsemcp.com/servers', 'pulsemcp-servers', 'npx -y @pulsemcp/cli', ['list_servers', 'get_changelog'], 'PulseMCP', 11900, false, ['Directory', 'News', 'Ecosystem']],
  ['MCP Market', 'Productivity', 'Discover top MCP servers, agent skills, and leaderboards.', 'https://mcpmarket.com/', 'mcpmarket-cli', 'npx -y mcpmarket', ['browse_mcp', 'install_skill'], 'MCP Market', 13100, false, ['Marketplace', 'Skills', 'Leaderboard']],
  ['Glama MCP Directory', 'Cloud & Infra', 'Hosted MCP servers with security scores, inspection, and cloud runtime.', 'https://glama.ai/mcp/servers', 'glama-mcp-gateway', 'npx -y @glama/mcp-gateway', ['run_hosted_mcp', 'inspect_schema'], 'Glama AI', 10400, false, ['Hosted MCP', 'Security', 'Gateway']],
  ['MCP Server Finder', 'Search & Web', 'Fast filterable index to find MCP servers by tool and transport.', 'https://mcpserverfinder.com/', 'mcp-server-finder', 'npx -y mcp-server-finder', ['find_server', 'filter_transport'], 'MCP Finder', 6800, false, ['Search', 'Index', 'Tools']],
  ['Composio MCP', 'Productivity', 'Managed MCP integrations for 250+ SaaS apps with instant OAuth.', 'https://composio.dev/', '@composio/mcp', 'npx -y @composio/mcp@latest', ['gmail_send', 'slack_post', 'linear_create', 'notion_search'], 'Composio', 22400, true, ['OAuth', '250+ Apps', 'Managed MCP']],
  ['GitHub Official MCP Server', 'Developer Tools', 'Official Go-based GitHub MCP server for repos, PRs, issues, and code scanning.', 'https://github.com/github/github-mcp-server', 'ghcr.io/github/github-mcp-server', 'docker run -i --rm ghcr.io/github/github-mcp-server', ['create_pull_request', 'get_issue', 'search_code', 'list_commits'], 'GitHub', 24800, true, ['GitHub', 'Official', 'Go']],
  ['shadcn/ui MCP Server', 'Design', 'Official shadcn/ui MCP allowing agents to browse, search, and install registry components.', 'https://ui.shadcn.com/docs/mcp', 'shadcn@latest mcp', 'npx shadcn@latest mcp', ['search_items_in_registries', 'view_items_in_registries', 'get_add_command_for_items'], 'shadcn', 19300, true, ['shadcn/ui', 'Components', 'Official']],
  ['Vercel Official MCP', 'Cloud & Infra', 'Official Vercel MCP server for searching docs, checking deployments, and analyzing logs.', 'https://vercel.com/docs/mcp', 'https://mcp.vercel.com', 'npx mcp-remote https://mcp.vercel.com', ['search_vercel_documentation', 'get_deployment_logs', 'list_projects'], 'Vercel', 15700, true, ['Vercel', 'Official', 'Deployments']],
  ['Stripe Official MCP Server', 'Cloud & Infra', 'Manage customers, payment links, subscriptions, and invoices via Stripe MCP.', 'https://docs.stripe.com/mcp', '@stripe/mcp', 'npx -y @stripe/mcp --tools=all', ['create_payment_link', 'list_invoices', 'retrieve_customer'], 'Stripe', 12900, true, ['Stripe', 'Payments', 'Official']],
  ['Context7 Upstash MCP', 'Developer Tools', 'Inject live version-matched library documentation directly into your prompt context.', 'https://context7.com/', '@upstash/context7-mcp', 'npx -y @upstash/context7-mcp', ['resolve-library-id', 'query-docs'], 'Upstash', 21500, true, ['Docs', 'Context', 'Upstash']],
  ['Tavily Web Research MCP', 'Search & Web', 'AI-native web search and page extraction MCP server for research agents.', 'https://tavily.com/', 'tavily-mcp', 'npx -y tavily-mcp@latest', ['tavily-search', 'tavily-extract', 'tavily-crawl'], 'Tavily', 9700, true, ['Search', 'Crawl', 'RAG']],
  ['Exa Neural Search MCP', 'Search & Web', 'Semantic web search, company research, and code context MCP server.', 'https://exa.ai/', 'exa-mcp-server', 'npx -y exa-mcp-server', ['web_search_exa', 'company_research', 'get_code_context_exa'], 'Exa AI', 8900, true, ['Exa', 'Semantic Search', 'Research']],
  ['Neon Serverless Postgres MCP', 'Databases', 'Create Postgres branches, run SQL, and inspect Neon projects via MCP.', 'https://neon.tech/docs/ai/neon-mcp-server', '@neondatabase/mcp-server-neon', 'npx -y @neondatabase/mcp-server-neon', ['create_branch', 'run_sql', 'describe_table_schema'], 'Neon', 8400, true, ['Neon', 'Postgres', 'Branching']],
];

export const SCREENSHOT_MCP_SERVERS: McpServerItem[] = SCREENSHOT_MCP_SEEDS.map((m, idx) => {
  const [name, category, tagline, url, packageName, installCommand, toolsProvided, author, stars, isOfficial, tags] = m;
  const key = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return {
    id: `mcp-bm-${idx + 1}`,
    name,
    tagline,
    description: `${tagline} Visit ${url} for setup instructions and compatible MCP client configuration.`,
    category,
    transport: url.startsWith('https://mcp.') ? 'Streamable HTTP' : 'stdio',
    packageName,
    installCommand,
    configSnippet: JSON.stringify({
      mcpServers: {
        [key]: {
          command: installCommand.split(' ')[0],
          args: installCommand.split(' ').slice(1),
        },
      },
    }, null, 2),
    toolsProvided,
    author,
    rating: Number((4.8 + (idx % 2) * 0.1).toFixed(1)),
    stars,
    isOfficial,
    isFeatured: idx < 4,
    tags,
    url,
  };
});

// Screenshot 4: AI Agents (12 items + 4 extra)
type ScreenshotAgentSeed = [
  name: string,
  role: string,
  category: AgentItem['category'],
  tagline: string,
  url: string,
  model: string,
  tools: string[],
  capabilities: string[],
  pricing: AgentItem['pricing'],
  deployments: number,
  tags: string[]
];

const SCREENSHOT_AGENT_SEEDS: ScreenshotAgentSeed[] = [
  ['Hermes Agent', 'Autonomous Research & Execution Agent', 'Research', 'Self-improving autonomous agent built for deep multi-step tasks and tool use.', 'https://hermes.com/us/en/', 'Multi-Model', ['Web Browser', 'Terminal', 'Memory'], ['Multi-step planning', 'Persistent memory', 'Tool orchestration'], 'Freemium', 18400, ['Autonomous', 'Memory', 'Research']],
  ['AutoClaw', 'Autonomous Cloud Coding & Ops Agent', 'Engineering', 'Always-on cloud agent by Z.ai executing browser, coding, and workflow tasks.', 'https://autoclaw.z.ai/', 'GLM-4 / Multi-Model', ['Cloud Sandbox', 'Browser', 'Terminal'], ['24/7 execution', 'Web automation', 'Code synthesis'], 'Freemium', 21300, ['Cloud Agent', 'Browser', 'Coding']],
  ['Trae AI', 'Adaptive Agentic IDE', 'Engineering', 'AI-native IDE and coding agent orchestrating multi-file edits and builds.', 'https://trae.ai/', 'Claude 4 / Multi-Model', ['IDE Workspace', 'Terminal', 'MCP'], ['Builder mode', 'Multi-file edits', 'Context indexing'], 'Free', 34500, ['IDE', 'Coding', 'MCP']],
  ['Manus', 'General Autonomous Action Agent', 'Data & Ops', 'Executes complex end-to-end research, coding, spreadsheet, and web tasks asynchronously.', 'https://manus.im/', 'Multi-Model', ['Cloud Browser', 'Python Sandbox', 'File System'], ['End-to-end execution', 'Report synthesis', 'Data analysis'], 'Freemium', 48900, ['General Agent', 'Research', 'Sandbox']],
  ['Cofounder', 'Autonomous Business & Ops Agent', 'Data & Ops', 'Connects to company tools to run marketing, ops, and product workflows automatically.', 'https://cofounder.co/', 'Claude 4 / GPT-5', ['Gmail', 'Slack', 'Linear', 'Notion'], ['Cross-app memory', 'Scheduled runs', 'Draft approvals'], 'Paid', 12400, ['Operations', 'Founder', 'Workflows']],
  ['MindStudio', 'Visual No-Code AI Agent Builder', 'Marketing', 'Build, deploy, and monetize custom multi-step AI agents and automations.', 'https://app.mindstudio.ai/', 'Multi-Model (50+)', ['Webhooks', 'APIs', 'Custom Tools'], ['Visual workflow IDE', '1-click API deploy', 'Chrome extension'], 'Freemium', 29800, ['No-Code', 'Builder', 'APIs']],
  ['On Demand', 'Enterprise AI Agent & Orchestration OS', 'Engineering', 'Build production multi-agent pipelines with 300+ prebuilt plugins and RAG.', 'https://on-demand.io/', 'Multi-Model', ['Plugins', 'Knowledge Base', 'Code Execution'], ['Agent Marketplace', 'Webhook triggers', 'Observability'], 'Freemium', 15200, ['Orchestration', 'Plugins', 'Enterprise']],
  ['Pipedream Agents', 'Event-Driven Developer Agent Platform', 'Data & Ops', 'Connect 2,400+ APIs and MCP servers to trigger autonomous Node/Python agents.', 'https://pipedream.com/', 'Claude / OpenAI / Gemini', ['2400+ APIs', 'MCP', 'Webhooks'], ['Instant OAuth', 'Serverless triggers', 'Code + AI steps'], 'Freemium', 27400, ['APIs', 'Serverless', 'MCP']],
  ['YouMind Agent', 'Research & Content Creation Agent', 'Research', 'Turns saved articles, videos, and PDFs into structured writing and ideas.', 'https://youmind.com/', 'Multi-Model', ['Web Clipper', 'PDF Reader', 'Canvas'], ['Knowledge boards', 'Multi-source synthesis', 'Drafting'], 'Freemium', 19600, ['Knowledge', 'Writing', 'Research']],
  ['Agent.ai', 'Professional AI Agent Marketplace & Network', 'Marketing', 'Discover and run specialized AI agents for sales, research, SEO, and support.', 'https://agent.ai/agents', 'Multi-Model', ['Web Search', 'CRM', 'Analytics'], ['Agent directory', 'No-code builder', 'Shareable runs'], 'Freemium', 31200, ['Marketplace', 'GTM', 'Directory']],
  ['Kore.ai Marketplace', 'Enterprise Conversational & Task Agents', 'Support', 'Prebuilt enterprise AI agents for IT, HR, banking, and customer service.', 'https://marketplace.kore.ai/', 'Enterprise Multi-LLM', ['ServiceNow', 'Salesforce', 'SAP'], ['Enterprise guardrails', 'Omnichannel voice', 'Audit logs'], 'Paid', 22100, ['Enterprise', 'Support', 'HR/IT']],
  ['Qoder Marketplace', 'Agentic Coding & Extension Marketplace', 'Engineering', 'Next-gen agentic coding workspace with extensible agents and task workflows.', 'https://qoder.com/en/marketplace', 'Multi-Model', ['Repo Memory', 'Terminal', 'Extensions'], ['Quest mode', 'Multi-file diffs', 'Agent marketplace'], 'Freemium', 17800, ['Coding IDE', 'Marketplace', 'Repo Wiki']],
];

export const SCREENSHOT_AGENTS: AgentItem[] = SCREENSHOT_AGENT_SEEDS.map((a, idx) => {
  const [name, role, category, tagline, url, model, tools, capabilities, pricing, deployments, tags] = a;
  return {
    id: `ag-bm-${idx + 1}`,
    name,
    role,
    tagline,
    description: `${tagline} Explore ${name} at ${url}.`,
    category,
    model,
    capabilities,
    tools,
    systemPromptPreview: `Role: ${name} — ${role}. Connected tools: ${tools.join(', ')}.`,
    author: name,
    rating: Number((4.8 + (idx % 2) * 0.1).toFixed(1)),
    deployments,
    pricing,
    tags,
    isFeatured: idx < 4,
    isNew: idx % 2 === 0,
    url,
  };
});

// More Templates (14 new -> 32 total)
const MORE_TEMPLATE_SEEDS: Array<[string, TemplateItem['category'], string, string[], string, number, string[], string]> = [
  ['TasteSkill High-Craft Landing Kit', 'Landing Page', 'Opinionated high-contrast SaaS landing template built with TasteSkill & Tailwind.', ['React', 'Tailwind v4', 'Motion'], 'Free', 6940, ['TasteSkill', 'SaaS', 'Dark UI'], 'https://tasteskill.dev/'],
  ['Impeccable Design System Starter', 'SaaS Starter', 'Accessible design system & app shell built with Impeccable UX guidelines.', ['React', 'TypeScript', 'Radix UI'], 'Free', 7420, ['Impeccable', 'Design System', 'A11y'], 'https://impeccable.style/'],
  ['Design.md Token-Driven App Shell', 'Dashboard', 'Full-stack dashboard synced with a canonical DESIGN.md and CSS variables.', ['Next.js', 'Tailwind v4', 'DESIGN.md'], 'Free', 5890, ['DESIGN.md', 'Tokens', 'Dashboard'], 'https://designmd.co/'],
  ['Remotion AI Product Launch Video', 'AI Workflow', 'Programmatic 60fps SaaS demo video template powered by React & Remotion.', ['Remotion', 'React', 'TypeScript'], 'Free', 8310, ['Remotion', 'Video', 'Demo'], 'https://remotion.dev/docs/ai/'],
  ['shadcn/ui MCP Component Studio', 'App Starter', 'Next.js starter preconfigured for shadcn MCP server component scaffolding.', ['Next.js', 'shadcn/ui', 'MCP'], 'Free', 9120, ['shadcn', 'MCP', 'Next.js'], 'https://ui.shadcn.com/docs/mcp'],
  ['Composio 250+ App Agent Starter', 'AI Workflow', 'Connect Gmail, Slack, GitHub, and Notion via Composio MCP in one template.', ['TypeScript', 'Composio', 'MCP'], 'Free', 6450, ['Composio', 'OAuth', 'Agents'], 'https://composio.dev/'],
  ['MindStudio Multi-Agent Workflow Kit', 'Automation', 'Exportable multi-step agent pipeline with webhook triggers and JSON outputs.', ['MindStudio', 'Webhooks', 'JSON'], 'Free', 5210, ['MindStudio', 'Automation', 'APIs'], 'https://app.mindstudio.ai/'],
  ['Pipedream Event-Driven AI Worker', 'Automation', 'Serverless Node/Python workflow template reacting to Stripe & GitHub webhooks.', ['Pipedream', 'Node.js', 'AI SDK'], 'Free', 4880, ['Pipedream', 'Webhooks', 'Serverless'], 'https://pipedream.com/'],
  ['Emil Kowalski Motion Primitives', 'App Starter', 'Tactile drawers, springs, and toast micro-interactions ready for React apps.', ['React', 'Motion', 'CSS'], 'Free', 10240, ['Motion', 'Micro-interactions', 'React'], 'https://emilkowal.ski/skill'],
  ['Refero Editorial UI Showcase', 'Landing Page', 'Clean typography-first portfolio & directory layout inspired by Refero styles.', ['Astro', 'Tailwind', 'Inter'], '$29', 3670, ['Editorial', 'Refero', 'Typography'], 'https://styles.refero.design/'],
  ['Vercel AI SDK Tool-Calling App', 'SaaS Starter', 'Streaming chat UI with tool invocations, generative cards, and Vercel MCP.', ['Next.js', 'AI SDK', 'Vercel'], 'Free', 11400, ['Vercel', 'AI SDK', 'Streaming'], 'https://vercel.com/docs/mcp'],
  ['Glama Hosted MCP Gateway Template', 'Dashboard', 'Monitor MCP tool latency, inspect JSON schemas, and audit agent calls.', ['React', 'TypeScript', 'MCP'], 'Free', 4190, ['Glama', 'MCP', 'Telemetry'], 'https://glama.ai/mcp/servers'],
  ['Qoder Agentic Repo Wiki Kit', 'AI Workflow', 'Auto-document repositories and map architecture diagrams with coding agents.', ['TypeScript', 'Markdown', 'Mermaid'], 'Free', 3920, ['Qoder', 'Docs', 'Architecture'], 'https://qoder.com/en/marketplace'],
  ['Context.dev Repo Rules Bundle', 'Automation', 'Drop-in AGENTS.md, DESIGN.md, and SKILL.md starter pack for any codebase.', ['Markdown', 'AGENTS.md', 'DESIGN.md'], 'Free', 7850, ['Context.dev', 'Markdown', 'Rules'], 'https://context.dev/free-tools'],
];

export const SCREENSHOT_TEMPLATES: TemplateItem[] = MORE_TEMPLATE_SEEDS.map((t, idx) => {
  const [title, category, tagline, stack, price, downloads, tags, previewUrl] = t;
  return {
    id: `tpl-bm-${idx + 1}`,
    title,
    tagline,
    description: `${tagline} Built with ${stack.join(', ')} for rapid production use.`,
    category,
    stack,
    image: shot(previewUrl),
    previewUrl,
    author: {
      name: tags[0] || 'AIToolShelf',
      avatar: fav(previewUrl),
    },
    price,
    rating: Number((4.8 + (idx % 2) * 0.1).toFixed(1)),
    downloads,
    tags,
    isNew: idx % 2 === 0,
    isFeatured: idx < 3,
  };
});

// More Prompts (14 new -> 32 total)
const MORE_PROMPT_SEEDS: Array<[string, PromptItem['category'], string, string[], string, number, string[], string, string]> = [
  ['DESIGN.md System Spec Generator', 'UI/UX Design', 'Generate a complete DESIGN.md file tailored to your product vibe and stack.', ['product_name', 'visual_vibe', 'primary_color'], 'Claude 4 Sonnet', 14800, ['DESIGN.md', 'Tokens', 'UI'], 'Create a complete DESIGN.md specification for {{product_name}}.\n\nVisual Vibe: {{visual_vibe}}\nPrimary Accent: {{primary_color}}\n\nInclude:\n1. Color System (background, surface, border, text primary/secondary, accent)\n2. Typography Scale (Display, Headings, Body, Mono)\n3. Spacing, Border Radius & Elevation rules\n4. Motion & Accessibility guardrails', '# DESIGN.md\n## Palette\n- Canvas: #050505\n- Accent: #FF6B00...'],
  ['TasteSkill Aesthetic Upgrade Prompt', 'UI/UX Design', 'Eliminate generic AI SaaS layouts and elevate visual hierarchy and craft.', ['component_or_page', 'target_audience'], 'Claude 4 Sonnet / Gemini 4 Hydrogen', 11200, ['TasteSkill', 'Visual Craft', 'Polish'], 'Redesign {{component_or_page}} for {{target_audience}} using high-taste frontend craft.\n\nEnforce:\n- Remove repetitive gradient cards and decorative clutter\n- Establish one unmistakable focal hierarchy\n- Improve typographic rhythm, spacing balance, and interactive hover/focus states', 'Replaced 3 competing CTAs with 1 primary action...'],
  ['Emil Kowalski Micro-Interaction Polish', 'UI/UX Design', 'Specify spring curves, GPU transforms, and tactile feedback for UI controls.', ['ui_element', 'trigger_event'], 'Claude 4 Sonnet', 9700, ['Motion', 'Springs', 'UX'], 'Design the animation spec for {{ui_element}} on {{trigger_event}}.\n- Animate transform & opacity only\n- Keep duration <= 240ms with crisp ease-out or spring physics\n- Include prefers-reduced-motion fallback', 'transition: { type: "spring", stiffness: 420, damping: 28 }'],
  ['Impeccable Anti-Slop UI Critique', 'UI/UX Design', 'Audit any interface against 10 common AI UI anti-patterns with exact fixes.', ['screen_description'], 'Gemini 4 Hydrogen', 10500, ['Impeccable', 'Critique', 'Audit'], 'Critique this interface:\n{{screen_description}}\n\nFlag:\n1. Generic hero clichés & excessive glow clutter\n2. Poor contrast or missing empty/error states\n3. Mobile touch-target & overflow risks\nReturn actionable JSX/CSS fixes.', 'P0: Remove fixed w-72 header input on <768px...'],
  ['Remotion Programmatic Video Script', 'Coding', 'Generate a frame-accurate Remotion React composition for a product demo.', ['product_pitch', 'duration_seconds'], 'Claude 4 Sonnet', 8900, ['Remotion', 'Video', 'React'], 'Write a Remotion composition (<Composition>) for a {{duration_seconds}}s launch video for {{product_pitch}}. Use interpolate() and spring() for smooth title reveals and scene transitions at 30fps.', 'const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });'],
  ['shadcn/ui + Tailwind v4 Component Builder', 'Coding', 'Scaffold accessible Radix + shadcn/ui components with zero style drift.', ['component_name', 'props_spec'], 'Claude 4 Sonnet', 12400, ['shadcn/ui', 'Tailwind v4', 'React'], 'Build {{component_name}} following shadcn/ui conventions with props: {{props_spec}}. Include keyboard accessibility, aria attributes, dark/light token classes, and TypeScript types.', 'export function DataToolbar({ ... }: DataToolbarProps) { ... }'],
  ['MCP Server Tool Contract Architect', 'System Prompts', 'Design clean, low-ambiguity MCP tool schemas for LLMs.', ['service_name', 'actions_needed'], 'Claude 4 Sonnet', 9100, ['MCP', 'Schemas', 'API'], 'Design MCP tool definitions for {{service_name}} covering {{actions_needed}}. Write crisp descriptions telling the model exact preconditions, required IDs, and read-only vs mutating safety rules.', 'name: "search_repositories", readOnlyHint: true...'],
  ['Composio Multi-App Agent Workflow', 'System Prompts', 'Orchestrate authenticated actions across Slack, Linear, and GitHub safely.', ['trigger_event', 'connected_apps'], 'Gemini 4 Hydrogen', 7600, ['Composio', 'Agents', 'Automation'], 'Define an agent policy for handling {{trigger_event}} across {{connected_apps}}. Require human confirmation before sending external emails or mutating production records.', 'Step 1: Read Linear ticket -> Step 2: Draft Slack summary...'],
  ['Manus-Style Autonomous Task Plan', 'Productivity', 'Decompose an ambiguous multi-hour task into verifiable sandbox milestones.', ['objective', 'deliverables'], 'Gemini 4 Hydrogen / Claude 4 Sonnet', 11800, ['Manus', 'Planning', 'Agents'], 'Break down the objective "{{objective}}" into sequential execution phases producing {{deliverables}}. For each phase list inputs, verification checks, and rollback criteria.', 'Phase 1: Gather primary sources -> Verify 200 status...'],
  ['AutoClaw Autonomous Refactor Brief', 'Coding', 'Scope safe multi-file refactors with strict test and diff boundaries.', ['target_module', 'goal'], 'Claude 4 Sonnet', 8400, ['AutoClaw', 'Refactor', 'Git'], 'Prepare an autonomous refactor brief for {{target_module}} aiming to {{goal}}. Restrict edits to listed files, require `tsc --noEmit` + tests to pass, and forbid unrelated formatting changes.', 'Scope: src/components/*.tsx | Gate: npm run lint'],
  ['Context.dev AGENTS.md Synthesizer', 'System Prompts', 'Turn repository conventions into a concise <150-line AGENTS.md file.', ['repo_stack', 'commands'], 'Claude 4 Sonnet', 9300, ['AGENTS.md', 'Context.dev', 'Docs'], 'Generate a crisp AGENTS.md for a {{repo_stack}} project using commands {{commands}}. Focus on build/test commands, folder boundaries, and non-obvious gotchas.', '## Commands\n- Lint: npm run lint\n- Build: npm run build'],
  ['Refero Visual Direction Brief', 'Copywriting', 'Translate a visual reference into concrete brand voice and layout rules.', ['reference_brand', 'product_category'], 'GPT-5 / Gemini 4 Hydrogen', 6800, ['Refero', 'Brand', 'Direction'], 'Translate the visual discipline of {{reference_brand}} into a creative brief for a {{product_category}} app. Define tone, microcopy rules, and imagery style.', 'Voice: Crisp, concrete, zero hype adjectives...'],
  ['SKILL.md Authoring Interview', 'System Prompts', 'Author a progressive-disclosure SKILL.md playbook under 500 lines.', ['skill_domain', 'target_runtime'], 'Claude 4 Sonnet', 10100, ['SKILL.md', 'Skills', 'Meta'], 'Write a portable SKILL.md for {{skill_domain}} targeting {{target_runtime}}. Keep YAML frontmatter under 80 tokens and structure numbered verification steps.', '---\nname: design-qa\ndescription: Verify responsive layout...\n---'],
  ['Competitive Tool Benchmark Matrix', 'Data & Research', 'Compare AI platforms across pricing, API access, MCP support, and limits.', ['tool_list', 'evaluation_criteria'], 'Gemini 4 Hydrogen', 7900, ['Research', 'Benchmark', 'Matrix'], 'Compare {{tool_list}} across {{evaluation_criteria}}. Cite only observed facts, mark unverified details as Unknown, and summarize best fit by use case.', '| Tool | Pricing | MCP Support | Best Fit |...'],
];

export const SCREENSHOT_PROMPTS: PromptItem[] = MORE_PROMPT_SEEDS.map((p, idx) => {
  const [title, category, tagline, variables, recommendedModel, copies, tags, promptText, exampleOutput] = p;
  return {
    id: `pr-bm-${idx + 1}`,
    title,
    tagline,
    description: `${tagline} Tuned for ${recommendedModel}.`,
    category,
    promptText,
    variables,
    recommendedModel,
    exampleOutput,
    author: 'AIToolShelf Curated',
    rating: Number((4.8 + (idx % 2) * 0.1).toFixed(1)),
    copies,
    tags,
    isNew: idx % 2 === 0,
    isFeatured: idx < 3,
  };
});
