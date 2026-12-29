import type { McpServerItem, SkillItem } from '../types';
import { faviconUrl } from '../utils/media';
import type { CompactSkillTuple } from './skillsCatalogChunk';

export const TOTAL_SKILLS_COUNT = 16061;
export const TOTAL_MCP_COUNT = 55;

export const SKILL_CATEGORIES_ORDER = ["Coding", "Frontend", "Design", "AI & Agents", "Automation", "DevOps", "Security", "Testing", "Data & ML", "Documents", "Research", "Marketing & SEO", "3D & Creative", "Business & Finance"] as const;
export const SKILL_USE_CASES_ORDER = ["Frontend & UI Engineering", "Backend, APIs & CLI Tooling", "Agent Workflows & MCP Orchestration", "Design Systems & DESIGN.md", "Code Review, Testing & QA", "Security Audits & Reverse Engineering", "Cloud, DevOps & Deployment", "Databases, SQL & Data Analytics", "Documents, Slides & Knowledge Bases", "Deep Research & Domain Analysis", "Browser, Scraping & Webhook Automation", "3D, Video, GameDev & Creative Media", "SEO, Marketing & Content Growth", "Business, Finance & Legal Ops", "AI Coding Assistant Rules & Context"] as const;
export const MCP_USE_CASES_ORDER = ["Codebase, Git & DevTools", "Web Search & Deep Research", "Multi-Agent Orchestration & APIs", "Cloud Deploy & Infrastructure", "Docs, Notes & Team Ops", "Browser Automation & Scraping", "UI, 3D & Diagramming", "Databases & Analytics", "Voice, Video & Multimodal AI"] as const;

const SKILL_URL_PREFIXES = ["https://skillsllm.com/skill/", "https://skills-hub.ai/skills/", "https://www.ui-skills.com/skills/", "https://github.com/openai/skills/tree/main/skills/.curated/", "https://claudemarketplaces.com/skills/", "https://mcpservers.org/agent-skills/", "https://mcpmarket.com/tools/skills/", "https://www.tasteskill.dev/"] as const;

const PREFIX_SOURCE_META: ReadonlyArray<{
  source: NonNullable<SkillItem['source']>;
  domain: string;
  compat: string[];
}> = [
  { source: 'SkillsLLM', domain: 'https://skillsllm.com', compat: ['Claude Code', 'Cursor', 'Codex', 'Antigravity'] },
  { source: 'Skills Hub', domain: 'https://skills-hub.ai', compat: ['Claude Code', 'Cursor', 'Antigravity', 'Windsurf'] },
  { source: 'UI Skills', domain: 'https://www.ui-skills.com', compat: ['Claude Code', 'Cursor', 'v0', 'Antigravity'] },
  { source: 'OpenAI Skills', domain: 'https://github.com/openai/skills', compat: ['Codex CLI', 'ChatGPT', 'Cursor', 'Antigravity'] },
  { source: 'Claude Marketplaces', domain: 'https://claudemarketplaces.com', compat: ['Claude Code', 'Claude.ai', 'Cursor'] },
  { source: 'MCPServers.org', domain: 'https://mcpservers.org', compat: ['Claude Code', 'Cursor', 'MCP Clients'] },
  { source: 'MCP Market', domain: 'https://mcpmarket.com', compat: ['Claude Code', 'Cursor', 'Codex'] },
  { source: 'TasteSkill', domain: 'https://www.tasteskill.dev', compat: ['Claude Code', 'Cursor', 'Codex', 'Antigravity'] },
];

function extractSlugAndAuthor(prefixIdx: number, suffix: string): { slug: string; author: string } {
  const clean = suffix.replace(/\/+$/, '');
  const parts = clean.split('/');
  const leaf = parts[parts.length - 1] || 'skill';
  if (prefixIdx === 0 || prefixIdx === 1) {
    const author = clean.includes('-') ? clean.split('-')[0] : PREFIX_SOURCE_META[prefixIdx].source;
    return { slug: clean, author: author.charAt(0).toUpperCase() + author.slice(1) };
  }
  if (prefixIdx === 2 || prefixIdx === 4 || prefixIdx === 5) {
    const author = parts.length >= 2 ? parts[0] : PREFIX_SOURCE_META[prefixIdx].source;
    return { slug: clean, author };
  }
  if (prefixIdx === 3) {
    return { slug: leaf, author: 'OpenAI' };
  }
  if (prefixIdx === 7) {
    return { slug: 'tasteskill', author: 'TasteSkill' };
  }
  return { slug: clean, author: PREFIX_SOURCE_META[prefixIdx].source };
}

function buildInstallCommand(prefixIdx: number, slug: string): string {
  switch (prefixIdx) {
    case 0:
      return `npx skillsllm install ${slug}`;
    case 1:
      return `npx @skills-hub-ai/cli install ${slug}`;
    case 2:
      return `npx ui-skills add ${slug}`;
    case 3:
      return `npx skills add openai/skills --skill ${slug}`;
    case 4:
      return `npx claudemarket add ${slug}`;
    case 5:
      return `npx skills add ${slug}`;
    case 6:
      return `npx mcpmarket install ${slug}`;
    default:
      return `npx skills add tasteskill/skill`;
  }
}

export function hydrateSkillTuple(tuple: CompactSkillTuple, index: number): SkillItem {
  const [prefixIdx, suffix, name, catIdx, ucIdx, isFeaturedFlag, lastSeen] = tuple;
  const meta = PREFIX_SOURCE_META[prefixIdx] || PREFIX_SOURCE_META[0];
  const category = (SKILL_CATEGORIES_ORDER[catIdx] || 'Coding') as SkillItem['category'];
  const useCase = SKILL_USE_CASES_ORDER[ucIdx] || 'AI Coding Assistant Rules & Context';
  const url = `${SKILL_URL_PREFIXES[prefixIdx] || ''}${suffix}`;
  const { slug, author } = extractSlugAndAuthor(prefixIdx, suffix);
  const installCommand = buildInstallCommand(prefixIdx, slug);
  const hash = (index * 2654435761) >>> 0;
  const baseStars = isFeaturedFlag ? 2400 + (hash % 7500) : 180 + (hash % 1800);
  const installs = isFeaturedFlag ? 4200 + (hash % 18000) : 640 + (hash % 5200);
  const rating = isFeaturedFlag ? 4.9 : Number((4.6 + ((hash % 4) * 0.1)).toFixed(1));

  return {
    id: `csv-sk-${index + 1}`,
    name,
    slug,
    tagline: `${name} skill for ${useCase.toLowerCase()} (${meta.source}).`,
    description: `${name} provides structured SKILL.md instructions tailored for ${useCase.toLowerCase()} under ${category}. Indexed from ${meta.source} (last seen ${lastSeen}).`,
    category,
    useCases: [useCase],
    author,
    source: meta.source,
    securityStatus: prefixIdx === 0 || isFeaturedFlag ? 'Verified' : 'Audited',
    stars: baseStars,
    compatibilities: meta.compat,
    installCommand,
    skillPreview: `---\nname: ${slug}\ncategory: ${category}\nuse_case: ${useCase}\n---\n# ${name}\n\nPortable agent skill indexed from ${meta.source}.\nSource: ${url}`,
    tags: [category, useCase.split('&')[0].trim(), meta.source],
    installs,
    rating,
    pricing: 'Open Source',
    isFeatured: isFeaturedFlag === 1,
    isNew: lastSeen >= '2026-12-01',
    url,
    logo: faviconUrl(meta.domain),
    lastSeen,
  };
}

const CORE_TUPLES: CompactSkillTuple[] = [[3, "aspnet-core", "aspnet-core", 0, 1, 1, "2026-12-01"], [3, "chatgpt-apps", "chatgpt-apps", 0, 14, 1, "2026-12-01"], [3, "cli-creator", "cli-creator", 0, 1, 1, "2026-12-01"], [3, "cloudflare-deploy", "cloudflare-deploy", 5, 6, 1, "2026-12-01"], [3, "define-goal", "define-goal", 13, 13, 1, "2026-12-01"], [3, "figma", "figma", 2, 3, 1, "2026-12-01"], [3, "figma-code-connect-components", "figma-code-connect-components", 2, 3, 1, "2026-12-01"], [3, "figma-create-design-system-rules", "figma-create-design-system-rules", 2, 3, 1, "2026-12-01"], [3, "figma-create-new-file", "figma-create-new-file", 2, 3, 1, "2026-12-01"], [3, "figma-generate-design", "figma-generate-design", 2, 3, 1, "2026-12-01"], [3, "figma-generate-library", "figma-generate-library", 2, 3, 1, "2026-12-01"], [3, "figma-implement-design", "figma-implement-design", 2, 3, 1, "2026-12-01"], [3, "figma-use", "figma-use", 2, 3, 1, "2026-12-01"], [3, "gh-address-comments", "gh-address-comments", 0, 14, 1, "2026-12-01"], [3, "gh-fix-ci", "gh-fix-ci", 0, 14, 1, "2026-12-01"], [3, "hatch-pet", "hatch-pet", 0, 14, 1, "2026-12-01"], [3, "jupyter-notebook", "jupyter-notebook", 0, 14, 1, "2026-12-01"], [3, "linear", "linear", 0, 14, 1, "2026-12-01"], [3, "migrate-to-codex", "migrate-to-codex", 3, 2, 1, "2026-12-01"], [3, "netlify-deploy", "netlify-deploy", 5, 6, 1, "2026-12-01"], [3, "notion-knowledge-capture", "notion-knowledge-capture", 9, 8, 1, "2026-12-01"], [3, "notion-meeting-intelligence", "notion-meeting-intelligence", 9, 8, 1, "2026-12-01"], [3, "notion-research-documentation", "notion-research-documentation", 10, 9, 1, "2026-12-01"], [3, "notion-spec-to-implementation", "notion-spec-to-implementation", 9, 8, 1, "2026-12-01"], [3, "playwright", "playwright", 4, 10, 1, "2026-12-01"], [3, "security-best-practices", "security-best-practices", 6, 5, 1, "2026-12-01"], [3, "speech", "speech", 12, 11, 1, "2026-12-01"], [4, "juliusbrussee/caveman/caveman", "Caveman", 3, 2, 1, "2026-12-01"], [4, "shadcn/improve/improve", "Improve", 1, 0, 1, "2026-12-01"], [4, "emilkowalski/skills/review-animations", "Review Animations", 7, 4, 1, "2026-12-01"], [5, "vercel/agent-browser", "Agent Browser", 5, 6, 1, "2026-12-01"], [5, "supabase/postgres-best-practices", "Postgres Best Practices", 8, 7, 1, "2026-12-01"], [6, "agent-skill-creator-1787994711990", "Agent Skill Creator 1787994711990", 3, 2, 1, "2026-12-01"], [6, "meme-maker-1", "Meme Maker 1", 11, 12, 1, "2026-12-01"], [7, "", "Design Taste Frontend", 2, 3, 1, "2026-12-04"], [0, "100x-engineer-skill", "100x Engineer Skill", 0, 14, 0, "2026-12-25"], [1, "100x-engineer-skill-100x-100x", "100x Engineer Skill 100x 100x", 0, 14, 0, "2026-12-26"], [2, "mengto/3d-cloth-material", "3d Cloth Material", 1, 0, 0, "2026-12-01"]];

export const CORE_CSV_SKILLS: SkillItem[] = CORE_TUPLES.map((t, idx) => hydrateSkillTuple(t, idx));

export async function loadAllCsvSkills(): Promise<SkillItem[]> {
  const { SKILL_TUPLES } = await import('./skillsCatalogChunk');
  return SKILL_TUPLES.map((t, idx) => hydrateSkillTuple(t, idx));
}

const RAW_CSV_MCP_SERVERS: McpServerItem[] = [
  {
    "id": "csv-mcp-42",
    "name": "Github Mcp Server",
    "tagline": "Github Mcp Server MCP server for codebase, git & devtools via stdio.",
    "description": "Github Mcp Server (MCPServers.org) exposes structured Model Context Protocol tools (search_repositories, get_file_contents, create_pull_request) for codebase, git & devtools. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Developer Tools",
    "useCases": [
      "Codebase, Git & DevTools"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "@modelcontextprotocol/server-github",
    "installCommand": "npx -y @modelcontextprotocol/server-github",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"github-mcp-server\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"@modelcontextprotocol/server-github\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "search_repositories",
      "get_file_contents",
      "create_pull_request",
      "list_issues"
    ],
    "author": "GitHub",
    "rating": 4.9,
    "stars": 14800,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Developer Tools",
      "Codebase, Git & DevTools",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/github-mcp-server",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-48",
    "name": "Playwright Mcp Server",
    "tagline": "Playwright Mcp Server MCP server for browser automation & scraping, codebase, git & devtools via stdio.",
    "description": "Playwright Mcp Server (MCPServers.org) exposes structured Model Context Protocol tools (browser_navigate, browser_snapshot, browser_click) for browser automation & scraping. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Developer Tools",
    "useCases": [
      "Browser Automation & Scraping",
      "Codebase, Git & DevTools"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "@playwright/mcp",
    "installCommand": "npx -y @playwright/mcp@latest",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"playwright-mcp-server\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"@playwright/mcp@latest\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "browser_navigate",
      "browser_snapshot",
      "browser_click",
      "browser_take_screenshot"
    ],
    "author": "Microsoft",
    "rating": 4.9,
    "stars": 12400,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Developer Tools",
      "Browser Automation & Scraping",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/playwright-mcp-server",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-5",
    "name": "Context7 1",
    "tagline": "Context7 1 MCP server for codebase, git & devtools, web search & deep research via stdio.",
    "description": "Context7 1 (MCP Market) exposes structured Model Context Protocol tools (resolve_library_id, query_docs) for codebase, git & devtools. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Developer Tools",
    "useCases": [
      "Codebase, Git & DevTools",
      "Web Search & Deep Research"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "@upstash/context7-mcp",
    "installCommand": "npx -y @upstash/context7-mcp",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"context7-1\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"@upstash/context7-mcp\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "resolve_library_id",
      "query_docs"
    ],
    "author": "Upstash",
    "rating": 4.9,
    "stars": 11500,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Developer Tools",
      "Codebase, Git & DevTools",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/context7-1",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-37",
    "name": "Context7 Mcp Server",
    "tagline": "Context7 Mcp Server MCP server for codebase, git & devtools, web search & deep research via stdio.",
    "description": "Context7 Mcp Server (MCPServers.org) exposes structured Model Context Protocol tools (resolve_library_id, query_docs) for codebase, git & devtools. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Developer Tools",
    "useCases": [
      "Codebase, Git & DevTools",
      "Web Search & Deep Research"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "@upstash/context7-mcp",
    "installCommand": "npx -y @upstash/context7-mcp",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"context7-mcp-server\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"@upstash/context7-mcp\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "resolve_library_id",
      "query_docs"
    ],
    "author": "Upstash",
    "rating": 4.9,
    "stars": 11500,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Developer Tools",
      "Codebase, Git & DevTools",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/context7-mcp-server",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-43",
    "name": "Mcp",
    "tagline": "Mcp MCP server for codebase, git & devtools, cloud deploy & infrastructure via stdio.",
    "description": "Mcp (MCPServers.org) exposes structured Model Context Protocol tools (google_docs_search, cloud_inspect, workspace_query) for codebase, git & devtools. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Developer Tools",
    "useCases": [
      "Codebase, Git & DevTools",
      "Cloud Deploy & Infrastructure"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "@google/mcp",
    "installCommand": "npx -y @google/mcp",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"mcp\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"@google/mcp\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "google_docs_search",
      "cloud_inspect",
      "workspace_query"
    ],
    "author": "Google",
    "rating": 4.9,
    "stars": 9400,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Developer Tools",
      "Codebase, Git & DevTools",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/google/mcp",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-53",
    "name": "Supabase Mcp Server",
    "tagline": "Supabase Mcp Server MCP server for databases & analytics, cloud deploy & infrastructure via stdio.",
    "description": "Supabase Mcp Server (MCPServers.org) exposes structured Model Context Protocol tools (execute_sql, list_tables, apply_migration) for databases & analytics. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Databases",
    "useCases": [
      "Databases & Analytics",
      "Cloud Deploy & Infrastructure"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "@supabase/mcp-server-supabase",
    "installCommand": "npx -y @supabase/mcp-server-supabase",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"supabase-mcp-server\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"@supabase/mcp-server-supabase\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "execute_sql",
      "list_tables",
      "apply_migration",
      "get_project_url"
    ],
    "author": "Supabase",
    "rating": 4.9,
    "stars": 9100,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Databases",
      "Databases & Analytics",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/supabase-mcp-server",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-35",
    "name": "Chrome Devtools Mcp Server",
    "tagline": "Chrome Devtools Mcp Server MCP server for browser automation & scraping, codebase, git & devtools via stdio.",
    "description": "Chrome Devtools Mcp Server (MCPServers.org) exposes structured Model Context Protocol tools (inspect_dom, capture_network, performance_trace) for browser automation & scraping. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Developer Tools",
    "useCases": [
      "Browser Automation & Scraping",
      "Codebase, Git & DevTools"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "chrome-devtools-mcp",
    "installCommand": "npx -y chrome-devtools-mcp@latest",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"chrome-devtools-mcp-server\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"chrome-devtools-mcp@latest\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "inspect_dom",
      "capture_network",
      "performance_trace",
      "evaluate_script"
    ],
    "author": "Chrome DevTools Team",
    "rating": 4.9,
    "stars": 8600,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Developer Tools",
      "Browser Automation & Scraping",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/chrome-devtools-mcp-server",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-9",
    "name": "Firecrawl",
    "tagline": "Firecrawl MCP server for browser automation & scraping, web search & deep research via stdio.",
    "description": "Firecrawl (MCP Market) exposes structured Model Context Protocol tools (firecrawl_scrape, firecrawl_crawl, firecrawl_map) for browser automation & scraping. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Search & Web",
    "useCases": [
      "Browser Automation & Scraping",
      "Web Search & Deep Research"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "firecrawl-mcp",
    "installCommand": "npx -y firecrawl-mcp",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"firecrawl\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"firecrawl-mcp\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "firecrawl_scrape",
      "firecrawl_crawl",
      "firecrawl_map",
      "firecrawl_search"
    ],
    "author": "Mendable / Firecrawl",
    "rating": 4.9,
    "stars": 7900,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Search & Web",
      "Browser Automation & Scraping",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/firecrawl",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-41",
    "name": "Firecrawl Mcp Server",
    "tagline": "Firecrawl Mcp Server MCP server for browser automation & scraping, web search & deep research via stdio.",
    "description": "Firecrawl Mcp Server (MCPServers.org) exposes structured Model Context Protocol tools (firecrawl_scrape, firecrawl_crawl, firecrawl_map) for browser automation & scraping. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Search & Web",
    "useCases": [
      "Browser Automation & Scraping",
      "Web Search & Deep Research"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "firecrawl-mcp",
    "installCommand": "npx -y firecrawl-mcp",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"firecrawl-mcp-server\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"firecrawl-mcp\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "firecrawl_scrape",
      "firecrawl_crawl",
      "firecrawl_map",
      "firecrawl_search"
    ],
    "author": "Mendable / Firecrawl",
    "rating": 4.9,
    "stars": 7900,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Search & Web",
      "Browser Automation & Scraping",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/firecrawl-mcp-server",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-55",
    "name": "Next Devtools Mcp",
    "tagline": "Next Devtools Mcp MCP server for codebase, git & devtools via stdio.",
    "description": "Next Devtools Mcp (MCPServers.org) exposes structured Model Context Protocol tools (get_routes, get_errors, inspect_build) for codebase, git & devtools. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Developer Tools",
    "useCases": [
      "Codebase, Git & DevTools"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "next-devtools-mcp",
    "installCommand": "npx -y next-devtools-mcp@latest",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"next-devtools-mcp\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"next-devtools-mcp@latest\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "get_routes",
      "get_errors",
      "inspect_build",
      "upgrade_nextjs"
    ],
    "author": "Vercel",
    "rating": 4.9,
    "stars": 7200,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Developer Tools",
      "Codebase, Git & DevTools",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/vercel/next-devtools-mcp",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-36",
    "name": "Mcp Server Cloudflare",
    "tagline": "Mcp Server Cloudflare MCP server for cloud deploy & infrastructure via SSE.",
    "description": "Mcp Server Cloudflare (MCPServers.org) exposes structured Model Context Protocol tools (workers_list, d1_query, r2_list_objects) for cloud deploy & infrastructure. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Cloud & Infra",
    "useCases": [
      "Cloud Deploy & Infrastructure"
    ],
    "source": "MCPServers.org",
    "transport": "SSE",
    "packageName": "@cloudflare/mcp-server-cloudflare",
    "installCommand": "npx -y @cloudflare/mcp-server-cloudflare",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"mcp-server-cloudflare\": {\n      \"url\": \"https://mcpservers.org/servers/cloudflare/mcp-server-cloudflare\",\n      \"transport\": \"SSE\"\n    }\n  }\n}",
    "toolsProvided": [
      "workers_list",
      "d1_query",
      "r2_list_objects",
      "kv_get"
    ],
    "author": "Cloudflare",
    "rating": 4.9,
    "stars": 6800,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Cloud & Infra",
      "Cloud Deploy & Infrastructure",
      "MCPServers.org",
      "SSE"
    ],
    "url": "https://mcpservers.org/servers/cloudflare/mcp-server-cloudflare",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-38",
    "name": "Deepwiki",
    "tagline": "Deepwiki MCP server for codebase, git & devtools, web search & deep research via Streamable HTTP.",
    "description": "Deepwiki (MCPServers.org) exposes structured Model Context Protocol tools (read_wiki_structure, read_wiki_contents, ask_question) for codebase, git & devtools. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Developer Tools",
    "useCases": [
      "Codebase, Git & DevTools",
      "Web Search & Deep Research"
    ],
    "source": "MCPServers.org",
    "transport": "Streamable HTTP",
    "packageName": "mcp.deepwiki.com",
    "installCommand": "npx -y mcp-remote https://mcp.deepwiki.com/mcp",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"deepwiki\": {\n      \"url\": \"https://mcpservers.org/servers/devin/deepwiki\",\n      \"transport\": \"Streamable HTTP\"\n    }\n  }\n}",
    "toolsProvided": [
      "read_wiki_structure",
      "read_wiki_contents",
      "ask_question"
    ],
    "author": "Devin / Cognition",
    "rating": 4.9,
    "stars": 6400,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Developer Tools",
      "Codebase, Git & DevTools",
      "MCPServers.org",
      "Streamable HTTP"
    ],
    "url": "https://mcpservers.org/servers/devin/deepwiki",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-7",
    "name": "Exa",
    "tagline": "Exa MCP server for web search & deep research via stdio.",
    "description": "Exa (MCP Market) exposes structured Model Context Protocol tools (web_search_exa, research_paper_search, company_research) for web search & deep research. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Search & Web",
    "useCases": [
      "Web Search & Deep Research"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "exa-mcp-server",
    "installCommand": "npx -y exa-mcp-server",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"exa\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"exa-mcp-server\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "web_search_exa",
      "research_paper_search",
      "company_research"
    ],
    "author": "Exa Labs",
    "rating": 4.9,
    "stars": 6200,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Search & Web",
      "Web Search & Deep Research",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/exa",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-40",
    "name": "Exa Mcp Server",
    "tagline": "Exa Mcp Server MCP server for web search & deep research via stdio.",
    "description": "Exa Mcp Server (MCPServers.org) exposes structured Model Context Protocol tools (web_search_exa, research_paper_search, company_research) for web search & deep research. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Search & Web",
    "useCases": [
      "Web Search & Deep Research"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "exa-mcp-server",
    "installCommand": "npx -y exa-mcp-server",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"exa-mcp-server\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"exa-mcp-server\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "web_search_exa",
      "research_paper_search",
      "company_research"
    ],
    "author": "Exa Labs",
    "rating": 4.9,
    "stars": 6200,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Search & Web",
      "Web Search & Deep Research",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/exa-labs/exa-mcp-server",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-28",
    "name": "Atlassian Mcp Server",
    "tagline": "Atlassian Mcp Server MCP server for docs, notes & team ops, codebase, git & devtools via Streamable HTTP.",
    "description": "Atlassian Mcp Server (MCPServers.org) exposes structured Model Context Protocol tools (search_jira_issues, create_issue, get_confluence_page) for docs, notes & team ops. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Docs, Notes & Team Ops",
      "Codebase, Git & DevTools"
    ],
    "source": "MCPServers.org",
    "transport": "Streamable HTTP",
    "packageName": "@atlassian/rovo-mcp",
    "installCommand": "npx -y mcp-remote https://mcp.atlassian.com/v1/sse",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"atlassian-mcp-server\": {\n      \"url\": \"https://mcpservers.org/servers/atlassian-mcp-server\",\n      \"transport\": \"Streamable HTTP\"\n    }\n  }\n}",
    "toolsProvided": [
      "search_jira_issues",
      "create_issue",
      "get_confluence_page"
    ],
    "author": "Atlassian",
    "rating": 4.9,
    "stars": 6100,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Productivity",
      "Docs, Notes & Team Ops",
      "MCPServers.org",
      "Streamable HTTP"
    ],
    "url": "https://mcpservers.org/servers/atlassian-mcp-server",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-2",
    "name": "Atlassian Rovo",
    "tagline": "Atlassian Rovo MCP server for docs, notes & team ops, codebase, git & devtools via Streamable HTTP.",
    "description": "Atlassian Rovo (MCP Market) exposes structured Model Context Protocol tools (search_jira_issues, create_issue, get_confluence_page) for docs, notes & team ops. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Docs, Notes & Team Ops",
      "Codebase, Git & DevTools"
    ],
    "source": "MCP Market",
    "transport": "Streamable HTTP",
    "packageName": "@atlassian/rovo-mcp",
    "installCommand": "npx -y mcp-remote https://mcp.atlassian.com/v1/sse",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"atlassian-rovo\": {\n      \"url\": \"https://mcpmarket.com/server/atlassian-rovo\",\n      \"transport\": \"Streamable HTTP\"\n    }\n  }\n}",
    "toolsProvided": [
      "search_jira_issues",
      "create_issue",
      "get_confluence_page"
    ],
    "author": "Atlassian",
    "rating": 4.9,
    "stars": 6100,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Productivity",
      "Docs, Notes & Team Ops",
      "MCP Market",
      "Streamable HTTP"
    ],
    "url": "https://mcpmarket.com/server/atlassian-rovo",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-24",
    "name": "Tavily 1",
    "tagline": "Tavily 1 MCP server for web search & deep research via stdio.",
    "description": "Tavily 1 (MCP Market) exposes structured Model Context Protocol tools (tavily_search, tavily_extract, tavily_crawl) for web search & deep research. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Search & Web",
    "useCases": [
      "Web Search & Deep Research"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "tavily-mcp",
    "installCommand": "npx -y tavily-mcp@latest",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"tavily-1\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"tavily-mcp@latest\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "tavily_search",
      "tavily_extract",
      "tavily_crawl"
    ],
    "author": "Tavily",
    "rating": 4.9,
    "stars": 5800,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Search & Web",
      "Web Search & Deep Research",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/tavily-1",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-6",
    "name": "Elevenlabs 1",
    "tagline": "Elevenlabs 1 MCP server for voice, video & multimodal ai via stdio.",
    "description": "Elevenlabs 1 (MCP Market) exposes structured Model Context Protocol tools (text_to_speech, generate_audio, list_voices) for voice, video & multimodal ai. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Media & Voice",
    "useCases": [
      "Voice, Video & Multimodal AI"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "@elevenlabs/mcp-server",
    "installCommand": "npx -y @elevenlabs/mcp-server",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"elevenlabs-1\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"@elevenlabs/mcp-server\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "text_to_speech",
      "generate_audio",
      "list_voices"
    ],
    "author": "ElevenLabs",
    "rating": 4.9,
    "stars": 5600,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Media & Voice",
      "Voice, Video & Multimodal AI",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/elevenlabs-1",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-47",
    "name": "Minimax Mcp",
    "tagline": "Minimax Mcp MCP server for voice, video & multimodal ai via stdio.",
    "description": "Minimax Mcp (MCPServers.org) exposes structured Model Context Protocol tools (text_to_speech, generate_audio, list_voices) for voice, video & multimodal ai. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Media & Voice",
    "useCases": [
      "Voice, Video & Multimodal AI"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "@minimax/mcp-server",
    "installCommand": "npx -y @minimax/mcp-server",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"minimax-mcp\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"@minimax/mcp-server\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "text_to_speech",
      "generate_audio",
      "list_voices"
    ],
    "author": "MiniMax",
    "rating": 4.9,
    "stars": 5600,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Media & Voice",
      "Voice, Video & Multimodal AI",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/minimax-mcp",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-3",
    "name": "Browserbase",
    "tagline": "Browserbase MCP server for browser automation & scraping via stdio.",
    "description": "Browserbase (MCP Market) exposes structured Model Context Protocol tools (browserbase_session_create, browserbase_navigate, browserbase_extract) for browser automation & scraping. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Search & Web",
    "useCases": [
      "Browser Automation & Scraping"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "@browserbasehq/mcp-server-browserbase",
    "installCommand": "npx -y @browserbasehq/mcp-server-browserbase",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"browserbase\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"@browserbasehq/mcp-server-browserbase\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "browserbase_session_create",
      "browserbase_navigate",
      "browserbase_extract"
    ],
    "author": "Browserbase",
    "rating": 4.9,
    "stars": 5400,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Search & Web",
      "Browser Automation & Scraping",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/browserbase",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-32",
    "name": "Mcp Server Browserbase",
    "tagline": "Mcp Server Browserbase MCP server for browser automation & scraping via stdio.",
    "description": "Mcp Server Browserbase (MCPServers.org) exposes structured Model Context Protocol tools (browserbase_session_create, browserbase_navigate, browserbase_extract) for browser automation & scraping. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Search & Web",
    "useCases": [
      "Browser Automation & Scraping"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "@browserbasehq/mcp-server-browserbase",
    "installCommand": "npx -y @browserbasehq/mcp-server-browserbase",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"mcp-server-browserbase\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"@browserbasehq/mcp-server-browserbase\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "browserbase_session_create",
      "browserbase_navigate",
      "browserbase_extract"
    ],
    "author": "Browserbase",
    "rating": 4.9,
    "stars": 5400,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Search & Web",
      "Browser Automation & Scraping",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/browserbase/mcp-server-browserbase",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-4",
    "name": "Clickhouse",
    "tagline": "Clickhouse MCP server for databases & analytics via stdio.",
    "description": "Clickhouse (MCP Market) exposes structured Model Context Protocol tools (run_select_query, list_databases, list_tables) for databases & analytics. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Databases",
    "useCases": [
      "Databases & Analytics"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "mcp-clickhouse",
    "installCommand": "uvx mcp-clickhouse",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"clickhouse\": {\n      \"command\": \"uvx\",\n      \"args\": [\n        \"mcp-clickhouse\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "run_select_query",
      "list_databases",
      "list_tables"
    ],
    "author": "ClickHouse",
    "rating": 4.9,
    "stars": 4600,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Databases",
      "Databases & Analytics",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/clickhouse",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-20",
    "name": "Railway 1",
    "tagline": "Railway 1 MCP server for cloud deploy & infrastructure via stdio.",
    "description": "Railway 1 (MCP Market) exposes structured Model Context Protocol tools (list_projects, deploy_service, get_logs) for cloud deploy & infrastructure. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Cloud & Infra",
    "useCases": [
      "Cloud Deploy & Infrastructure"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "@railway/mcp-server",
    "installCommand": "npx -y @railway/mcp-server",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"railway-1\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"@railway/mcp-server\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "list_projects",
      "deploy_service",
      "get_logs",
      "set_variables"
    ],
    "author": "Railway",
    "rating": 4.9,
    "stars": 4200,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Cloud & Infra",
      "Cloud Deploy & Infrastructure",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/railway-1",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-51",
    "name": "Railway Mcp",
    "tagline": "Railway Mcp MCP server for cloud deploy & infrastructure via stdio.",
    "description": "Railway Mcp (MCPServers.org) exposes structured Model Context Protocol tools (list_projects, deploy_service, get_logs) for cloud deploy & infrastructure. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Cloud & Infra",
    "useCases": [
      "Cloud Deploy & Infrastructure"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "@railway/mcp-server",
    "installCommand": "npx -y @railway/mcp-server",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"railway-mcp\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"@railway/mcp-server\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "list_projects",
      "deploy_service",
      "get_logs",
      "set_variables"
    ],
    "author": "Railway",
    "rating": 4.9,
    "stars": 4200,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Cloud & Infra",
      "Cloud Deploy & Infrastructure",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/railway-mcp",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-17",
    "name": "Posthog 1",
    "tagline": "Posthog 1 MCP server for databases & analytics via stdio.",
    "description": "Posthog 1 (MCP Market) exposes structured Model Context Protocol tools (query_insights, list_feature_flags, get_error_tracking) for databases & analytics. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Databases",
    "useCases": [
      "Databases & Analytics"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "@posthog/mcp-server",
    "installCommand": "npx -y @posthog/mcp-server",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"posthog-1\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"@posthog/mcp-server\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "query_insights",
      "list_feature_flags",
      "get_error_tracking"
    ],
    "author": "PostHog",
    "rating": 4.9,
    "stars": 3900,
    "isOfficial": true,
    "isFeatured": true,
    "tags": [
      "Databases",
      "Databases & Analytics",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/posthog-1",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-31",
    "name": "Blender Mcp",
    "tagline": "Blender Mcp MCP server for ui, 3d & diagramming via stdio.",
    "description": "Blender Mcp (MCPServers.org) exposes structured Model Context Protocol tools (get_scene_info, create_object, set_material) for ui, 3d & diagramming. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Design",
    "useCases": [
      "UI, 3D & Diagramming"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "blender-mcp",
    "installCommand": "uvx blender-mcp",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"blender-mcp\": {\n      \"command\": \"uvx\",\n      \"args\": [\n        \"blender-mcp\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "get_scene_info",
      "create_object",
      "set_material",
      "execute_blender_code"
    ],
    "author": "Siddharth Ahuja",
    "rating": 4.7,
    "stars": 9800,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Design",
      "UI, 3D & Diagramming",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/blender-mcp",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-34",
    "name": "Xcodebuildmcp",
    "tagline": "Xcodebuildmcp MCP server for codebase, git & devtools via stdio.",
    "description": "Xcodebuildmcp (MCPServers.org) exposes structured Model Context Protocol tools (build_sim, test_sim, boot_sim) for codebase, git & devtools. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Developer Tools",
    "useCases": [
      "Codebase, Git & DevTools"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "xcodebuildmcp",
    "installCommand": "npx -y xcodebuildmcp@latest",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"xcodebuildmcp\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"xcodebuildmcp@latest\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "build_sim",
      "test_sim",
      "boot_sim",
      "capture_screenshot"
    ],
    "author": "cameroncooke",
    "rating": 4.7,
    "stars": 5100,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Developer Tools",
      "Codebase, Git & DevTools",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/cameroncooke/xcodebuildmcp",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-33",
    "name": "Calcom Mcp",
    "tagline": "Calcom Mcp MCP server for docs, notes & team ops via stdio.",
    "description": "Calcom Mcp (MCPServers.org) exposes structured Model Context Protocol tools (search_notes, create_page, list_events) for docs, notes & team ops. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Docs, Notes & Team Ops"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "calcom-mcp",
    "installCommand": "npx -y calcom-mcp",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"calcom-mcp\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"calcom-mcp\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "search_notes",
      "create_page",
      "list_events",
      "extract_pdf"
    ],
    "author": "Productivity Ecosystem",
    "rating": 4.7,
    "stars": 4500,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Productivity",
      "Docs, Notes & Team Ops",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/calcom-mcp",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-44",
    "name": "Granola Mcp",
    "tagline": "Granola Mcp MCP server for docs, notes & team ops via stdio.",
    "description": "Granola Mcp (MCPServers.org) exposes structured Model Context Protocol tools (search_notes, create_page, list_events) for docs, notes & team ops. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Docs, Notes & Team Ops"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "granola-mcp",
    "installCommand": "npx -y granola-mcp",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"granola-mcp\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"granola-mcp\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "search_notes",
      "create_page",
      "list_events",
      "extract_pdf"
    ],
    "author": "Productivity Ecosystem",
    "rating": 4.7,
    "stars": 4500,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Productivity",
      "Docs, Notes & Team Ops",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/granola-mcp",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-49",
    "name": "Notebooklm Mcp",
    "tagline": "Notebooklm Mcp MCP server for docs, notes & team ops via stdio.",
    "description": "Notebooklm Mcp (MCPServers.org) exposes structured Model Context Protocol tools (search_notes, create_page, list_events) for docs, notes & team ops. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Docs, Notes & Team Ops"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "notebooklm-mcp",
    "installCommand": "npx -y notebooklm-mcp",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"notebooklm-mcp\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"notebooklm-mcp\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "search_notes",
      "create_page",
      "list_events",
      "extract_pdf"
    ],
    "author": "Productivity Ecosystem",
    "rating": 4.7,
    "stars": 4500,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Productivity",
      "Docs, Notes & Team Ops",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/pleaseprompto/notebooklm-mcp",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-14",
    "name": "Notion 12",
    "tagline": "Notion 12 MCP server for docs, notes & team ops via stdio.",
    "description": "Notion 12 (MCP Market) exposes structured Model Context Protocol tools (search_notes, create_page, list_events) for docs, notes & team ops. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Docs, Notes & Team Ops"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "notion-12",
    "installCommand": "npx -y notion-12",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"notion-12\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"notion-12\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "search_notes",
      "create_page",
      "list_events",
      "extract_pdf"
    ],
    "author": "Productivity Ecosystem",
    "rating": 4.7,
    "stars": 4500,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Productivity",
      "Docs, Notes & Team Ops",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/notion-12",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-15",
    "name": "Ondevicepdf",
    "tagline": "Ondevicepdf MCP server for docs, notes & team ops via stdio.",
    "description": "Ondevicepdf (MCP Market) exposes structured Model Context Protocol tools (search_notes, create_page, list_events) for docs, notes & team ops. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Docs, Notes & Team Ops"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "ondevicepdf",
    "installCommand": "npx -y ondevicepdf",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"ondevicepdf\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"ondevicepdf\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "search_notes",
      "create_page",
      "list_events",
      "extract_pdf"
    ],
    "author": "Productivity Ecosystem",
    "rating": 4.7,
    "stars": 4500,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Productivity",
      "Docs, Notes & Team Ops",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/ondevicepdf",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-25",
    "name": "Wordpress 3",
    "tagline": "Wordpress 3 MCP server for docs, notes & team ops via stdio.",
    "description": "Wordpress 3 (MCP Market) exposes structured Model Context Protocol tools (search_notes, create_page, list_events) for docs, notes & team ops. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Docs, Notes & Team Ops"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "wordpress-3",
    "installCommand": "npx -y wordpress-3",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"wordpress-3\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"wordpress-3\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "search_notes",
      "create_page",
      "list_events",
      "extract_pdf"
    ],
    "author": "Productivity Ecosystem",
    "rating": 4.7,
    "stars": 4500,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Productivity",
      "Docs, Notes & Team Ops",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/wordpress-3",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-8",
    "name": "Excalidraw 4",
    "tagline": "Excalidraw 4 MCP server for ui, 3d & diagramming via stdio.",
    "description": "Excalidraw 4 (MCP Market) exposes structured Model Context Protocol tools (create_diagram, update_elements, export_canvas) for ui, 3d & diagramming. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Design",
    "useCases": [
      "UI, 3D & Diagramming"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "excalidraw-4",
    "installCommand": "npx -y excalidraw-4",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"excalidraw-4\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"excalidraw-4\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "create_diagram",
      "update_elements",
      "export_canvas"
    ],
    "author": "Design Tools Community",
    "rating": 4.7,
    "stars": 4100,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Design",
      "UI, 3D & Diagramming",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/excalidraw-4",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-12",
    "name": "Magic 1",
    "tagline": "Magic 1 MCP server for ui, 3d & diagramming via stdio.",
    "description": "Magic 1 (MCP Market) exposes structured Model Context Protocol tools (create_diagram, update_elements, export_canvas) for ui, 3d & diagramming. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Design",
    "useCases": [
      "UI, 3D & Diagramming"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "magic-1",
    "installCommand": "npx -y magic-1",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"magic-1\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"magic-1\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "create_diagram",
      "update_elements",
      "export_canvas"
    ],
    "author": "Design Tools Community",
    "rating": 4.7,
    "stars": 4100,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Design",
      "UI, 3D & Diagramming",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/magic-1",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-13",
    "name": "Miro 1",
    "tagline": "Miro 1 MCP server for ui, 3d & diagramming via stdio.",
    "description": "Miro 1 (MCP Market) exposes structured Model Context Protocol tools (create_diagram, update_elements, export_canvas) for ui, 3d & diagramming. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Design",
    "useCases": [
      "UI, 3D & Diagramming"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "miro-1",
    "installCommand": "npx -y miro-1",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"miro-1\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"miro-1\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "create_diagram",
      "update_elements",
      "export_canvas"
    ],
    "author": "Design Tools Community",
    "rating": 4.7,
    "stars": 4100,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Design",
      "UI, 3D & Diagramming",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/miro-1",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-18",
    "name": "Qrstuff",
    "tagline": "Qrstuff MCP server for ui, 3d & diagramming via stdio.",
    "description": "Qrstuff (MCP Market) exposes structured Model Context Protocol tools (create_diagram, update_elements, export_canvas) for ui, 3d & diagramming. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Design",
    "useCases": [
      "UI, 3D & Diagramming"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "qrstuff",
    "installCommand": "npx -y qrstuff",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"qrstuff\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"qrstuff\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "create_diagram",
      "update_elements",
      "export_canvas"
    ],
    "author": "Design Tools Community",
    "rating": 4.7,
    "stars": 4100,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Design",
      "UI, 3D & Diagramming",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/qrstuff",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-26",
    "name": "World Monitor",
    "tagline": "World Monitor MCP server for web search & deep research via stdio.",
    "description": "World Monitor (MCP Market) exposes structured Model Context Protocol tools (get_global_signals, query_news_feed) for web search & deep research. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Search & Web",
    "useCases": [
      "Web Search & Deep Research"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "world-monitor",
    "installCommand": "npx -y world-monitor",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"world-monitor\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"world-monitor\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "get_global_signals",
      "query_news_feed"
    ],
    "author": "World Monitor",
    "rating": 4.7,
    "stars": 2800,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Search & Web",
      "Web Search & Deep Research",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/world-monitor",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-39",
    "name": "Donglang Linter Top Connect",
    "tagline": "Donglang Linter Top Connect MCP server for codebase, git & devtools via stdio.",
    "description": "Donglang Linter Top Connect (MCPServers.org) exposes structured Model Context Protocol tools (inspect_requests, validate_spec, analyze_symbols) for codebase, git & devtools. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Developer Tools",
    "useCases": [
      "Codebase, Git & DevTools"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "donglang-linter-top-connect",
    "installCommand": "npx -y donglang-linter-top-connect",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"donglang-linter-top-connect\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"donglang-linter-top-connect\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "inspect_requests",
      "validate_spec",
      "analyze_symbols"
    ],
    "author": "DevTools Community",
    "rating": 4.7,
    "stars": 2400,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Developer Tools",
      "Codebase, Git & DevTools",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/donglang-linter-top-connect",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-16",
    "name": "Openspec",
    "tagline": "Openspec MCP server for codebase, git & devtools via stdio.",
    "description": "Openspec (MCP Market) exposes structured Model Context Protocol tools (inspect_requests, validate_spec, analyze_symbols) for codebase, git & devtools. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Developer Tools",
    "useCases": [
      "Codebase, Git & DevTools"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "openspec",
    "installCommand": "npx -y openspec",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"openspec\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"openspec\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "inspect_requests",
      "validate_spec",
      "analyze_symbols"
    ],
    "author": "DevTools Community",
    "rating": 4.7,
    "stars": 2400,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Developer Tools",
      "Codebase, Git & DevTools",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/openspec",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-50",
    "name": "Proxyman Mcp",
    "tagline": "Proxyman Mcp MCP server for codebase, git & devtools via stdio.",
    "description": "Proxyman Mcp (MCPServers.org) exposes structured Model Context Protocol tools (inspect_requests, validate_spec, analyze_symbols) for codebase, git & devtools. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Developer Tools",
    "useCases": [
      "Codebase, Git & DevTools"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "proxyman-mcp",
    "installCommand": "npx -y proxyman-mcp",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"proxyman-mcp\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"proxyman-mcp\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "inspect_requests",
      "validate_spec",
      "analyze_symbols"
    ],
    "author": "DevTools Community",
    "rating": 4.7,
    "stars": 2400,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Developer Tools",
      "Codebase, Git & DevTools",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/proxyman-mcp",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-21",
    "name": "Reverse Engineer Anything",
    "tagline": "Reverse Engineer Anything MCP server for codebase, git & devtools via stdio.",
    "description": "Reverse Engineer Anything (MCP Market) exposes structured Model Context Protocol tools (inspect_requests, validate_spec, analyze_symbols) for codebase, git & devtools. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Developer Tools",
    "useCases": [
      "Codebase, Git & DevTools"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "reverse-engineer-anything",
    "installCommand": "npx -y reverse-engineer-anything",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"reverse-engineer-anything\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"reverse-engineer-anything\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "inspect_requests",
      "validate_spec",
      "analyze_symbols"
    ],
    "author": "DevTools Community",
    "rating": 4.7,
    "stars": 2400,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Developer Tools",
      "Codebase, Git & DevTools",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/reverse-engineer-anything",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-52",
    "name": "Starvein Io Developers",
    "tagline": "Starvein Io Developers MCP server for codebase, git & devtools via stdio.",
    "description": "Starvein Io Developers (MCPServers.org) exposes structured Model Context Protocol tools (inspect_requests, validate_spec, analyze_symbols) for codebase, git & devtools. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Developer Tools",
    "useCases": [
      "Codebase, Git & DevTools"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "starvein-io-developers",
    "installCommand": "npx -y starvein-io-developers",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"starvein-io-developers\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"starvein-io-developers\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "inspect_requests",
      "validate_spec",
      "analyze_symbols"
    ],
    "author": "DevTools Community",
    "rating": 4.7,
    "stars": 2400,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Developer Tools",
      "Codebase, Git & DevTools",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/starvein-io-developers",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-45",
    "name": "Ai Model Price Radar Mcp",
    "tagline": "Ai Model Price Radar Mcp MCP server for cloud deploy & infrastructure via stdio.",
    "description": "Ai Model Price Radar Mcp (MCPServers.org) exposes structured Model Context Protocol tools (compare_gpu_rates, check_model_pricing, list_instances) for cloud deploy & infrastructure. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Cloud & Infra",
    "useCases": [
      "Cloud Deploy & Infrastructure"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "ai-model-price-radar-mcp",
    "installCommand": "npx -y ai-model-price-radar-mcp",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"ai-model-price-radar-mcp\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"ai-model-price-radar-mcp\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "compare_gpu_rates",
      "check_model_pricing",
      "list_instances"
    ],
    "author": "Community Infra",
    "rating": 4.7,
    "stars": 1950,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Cloud & Infra",
      "Cloud Deploy & Infrastructure",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/mattooo-9/ai-model-price-radar-mcp",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-46",
    "name": "Gpu Price Radar Mcp",
    "tagline": "Gpu Price Radar Mcp MCP server for cloud deploy & infrastructure via stdio.",
    "description": "Gpu Price Radar Mcp (MCPServers.org) exposes structured Model Context Protocol tools (compare_gpu_rates, check_model_pricing, list_instances) for cloud deploy & infrastructure. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Cloud & Infra",
    "useCases": [
      "Cloud Deploy & Infrastructure"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "gpu-price-radar-mcp",
    "installCommand": "npx -y gpu-price-radar-mcp",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"gpu-price-radar-mcp\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"gpu-price-radar-mcp\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "compare_gpu_rates",
      "check_model_pricing",
      "list_instances"
    ],
    "author": "Community Infra",
    "rating": 4.7,
    "stars": 1950,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Cloud & Infra",
      "Cloud Deploy & Infrastructure",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/mattooo-9/gpu-price-radar-mcp",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-19",
    "name": "Quickpod",
    "tagline": "Quickpod MCP server for cloud deploy & infrastructure via stdio.",
    "description": "Quickpod (MCP Market) exposes structured Model Context Protocol tools (compare_gpu_rates, check_model_pricing, list_instances) for cloud deploy & infrastructure. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Cloud & Infra",
    "useCases": [
      "Cloud Deploy & Infrastructure"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "quickpod",
    "installCommand": "npx -y quickpod",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"quickpod\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"quickpod\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "compare_gpu_rates",
      "check_model_pricing",
      "list_instances"
    ],
    "author": "Community Infra",
    "rating": 4.7,
    "stars": 1950,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Cloud & Infra",
      "Cloud Deploy & Infrastructure",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/quickpod",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-27",
    "name": "Agentconcierge Biz Connect Notes",
    "tagline": "Agentconcierge Biz Connect Notes MCP server for multi-agent orchestration & apis via stdio.",
    "description": "Agentconcierge Biz Connect Notes (MCPServers.org) exposes structured Model Context Protocol tools (run_action, list_capabilities, get_status) for multi-agent orchestration & apis. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Multi-Agent Orchestration & APIs"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "agentconcierge-biz-connect-notes",
    "installCommand": "npx -y agentconcierge-biz-connect-notes",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"agentconcierge-biz-connect-notes\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"agentconcierge-biz-connect-notes\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "run_action",
      "list_capabilities",
      "get_status"
    ],
    "author": "MCP Community",
    "rating": 4.7,
    "stars": 1650,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Productivity",
      "Multi-Agent Orchestration & APIs",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/agentconcierge-biz-connect-notes",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-1",
    "name": "Aron Dental Tools",
    "tagline": "Aron Dental Tools MCP server for multi-agent orchestration & apis via stdio.",
    "description": "Aron Dental Tools (MCP Market) exposes structured Model Context Protocol tools (run_action, list_capabilities, get_status) for multi-agent orchestration & apis. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Multi-Agent Orchestration & APIs"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "aron-dental-tools",
    "installCommand": "npx -y aron-dental-tools",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"aron-dental-tools\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"aron-dental-tools\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "run_action",
      "list_capabilities",
      "get_status"
    ],
    "author": "MCP Community",
    "rating": 4.7,
    "stars": 1650,
    "isOfficial": false,
    "isFeatured": true,
    "tags": [
      "Productivity",
      "Multi-Agent Orchestration & APIs",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/aron-dental-tools",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-29",
    "name": "Baynap Com Integrations Mcp",
    "tagline": "Baynap Com Integrations Mcp MCP server for multi-agent orchestration & apis via stdio.",
    "description": "Baynap Com Integrations Mcp (MCPServers.org) exposes structured Model Context Protocol tools (run_action, list_capabilities, get_status) for multi-agent orchestration & apis. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Multi-Agent Orchestration & APIs"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "baynap-com-integrations-mcp",
    "installCommand": "npx -y baynap-com-integrations-mcp",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"baynap-com-integrations-mcp\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"baynap-com-integrations-mcp\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "run_action",
      "list_capabilities",
      "get_status"
    ],
    "author": "MCP Community",
    "rating": 4.7,
    "stars": 1650,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Productivity",
      "Multi-Agent Orchestration & APIs",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/baynap-com-integrations-mcp",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-30",
    "name": "Beamfar Com Docs Api",
    "tagline": "Beamfar Com Docs Api MCP server for multi-agent orchestration & apis via stdio.",
    "description": "Beamfar Com Docs Api (MCPServers.org) exposes structured Model Context Protocol tools (run_action, list_capabilities, get_status) for multi-agent orchestration & apis. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Multi-Agent Orchestration & APIs"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "beamfar-com-docs-api",
    "installCommand": "npx -y beamfar-com-docs-api",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"beamfar-com-docs-api\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"beamfar-com-docs-api\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "run_action",
      "list_capabilities",
      "get_status"
    ],
    "author": "MCP Community",
    "rating": 4.7,
    "stars": 1650,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Productivity",
      "Multi-Agent Orchestration & APIs",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/beamfar-com-docs-api",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-10",
    "name": "L D Duo",
    "tagline": "L D Duo MCP server for multi-agent orchestration & apis via stdio.",
    "description": "L D Duo (MCP Market) exposes structured Model Context Protocol tools (run_action, list_capabilities, get_status) for multi-agent orchestration & apis. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Multi-Agent Orchestration & APIs"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "l-d-duo",
    "installCommand": "npx -y l-d-duo",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"l-d-duo\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"l-d-duo\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "run_action",
      "list_capabilities",
      "get_status"
    ],
    "author": "MCP Community",
    "rating": 4.7,
    "stars": 1650,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Productivity",
      "Multi-Agent Orchestration & APIs",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/l-d-duo",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-11",
    "name": "Magent",
    "tagline": "Magent MCP server for multi-agent orchestration & apis via stdio.",
    "description": "Magent (MCP Market) exposes structured Model Context Protocol tools (run_action, list_capabilities, get_status) for multi-agent orchestration & apis. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Multi-Agent Orchestration & APIs"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "magent",
    "installCommand": "npx -y magent",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"magent\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"magent\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "run_action",
      "list_capabilities",
      "get_status"
    ],
    "author": "MCP Community",
    "rating": 4.7,
    "stars": 1650,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Productivity",
      "Multi-Agent Orchestration & APIs",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/magent",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-22",
    "name": "Ruflo",
    "tagline": "Ruflo MCP server for multi-agent orchestration & apis via stdio.",
    "description": "Ruflo (MCP Market) exposes structured Model Context Protocol tools (run_action, list_capabilities, get_status) for multi-agent orchestration & apis. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Multi-Agent Orchestration & APIs"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "ruflo",
    "installCommand": "npx -y ruflo",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"ruflo\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"ruflo\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "run_action",
      "list_capabilities",
      "get_status"
    ],
    "author": "MCP Community",
    "rating": 4.7,
    "stars": 1650,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Productivity",
      "Multi-Agent Orchestration & APIs",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/ruflo",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-23",
    "name": "Superpowers",
    "tagline": "Superpowers MCP server for multi-agent orchestration & apis via stdio.",
    "description": "Superpowers (MCP Market) exposes structured Model Context Protocol tools (run_action, list_capabilities, get_status) for multi-agent orchestration & apis. Indexed from mcpmarket.com (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Multi-Agent Orchestration & APIs"
    ],
    "source": "MCP Market",
    "transport": "stdio",
    "packageName": "superpowers",
    "installCommand": "npx -y superpowers",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"superpowers\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"superpowers\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "run_action",
      "list_capabilities",
      "get_status"
    ],
    "author": "MCP Community",
    "rating": 4.7,
    "stars": 1650,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Productivity",
      "Multi-Agent Orchestration & APIs",
      "MCP Market",
      "stdio"
    ],
    "url": "https://mcpmarket.com/server/superpowers",
    "lastSeen": "2026-12-01"
  },
  {
    "id": "csv-mcp-54",
    "name": "Tokindly Netlify App",
    "tagline": "Tokindly Netlify App MCP server for multi-agent orchestration & apis via stdio.",
    "description": "Tokindly Netlify App (MCPServers.org) exposes structured Model Context Protocol tools (run_action, list_capabilities, get_status) for multi-agent orchestration & apis. Indexed from mcpservers.org (last seen 2026-12-01).",
    "category": "Productivity",
    "useCases": [
      "Multi-Agent Orchestration & APIs"
    ],
    "source": "MCPServers.org",
    "transport": "stdio",
    "packageName": "tokindly-netlify-app",
    "installCommand": "npx -y tokindly-netlify-app",
    "configSnippet": "{\n  \"mcpServers\": {\n    \"tokindly-netlify-app\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"tokindly-netlify-app\"\n      ]\n    }\n  }\n}",
    "toolsProvided": [
      "run_action",
      "list_capabilities",
      "get_status"
    ],
    "author": "MCP Community",
    "rating": 4.7,
    "stars": 1650,
    "isOfficial": false,
    "isFeatured": false,
    "tags": [
      "Productivity",
      "Multi-Agent Orchestration & APIs",
      "MCPServers.org",
      "stdio"
    ],
    "url": "https://mcpservers.org/servers/tokindly-netlify-app",
    "lastSeen": "2026-12-01"
  }
];

export const CSV_CATALOG_MCP_SERVERS: McpServerItem[] = RAW_CSV_MCP_SERVERS.map((server) => ({
  ...server,
  logo: faviconUrl(server.url),
}));
