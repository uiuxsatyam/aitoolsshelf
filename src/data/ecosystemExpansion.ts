import type {
  AgentItem,
  McpServerItem,
  PromptItem,
  SkillItem,
  TemplateItem,
} from '../types';
import { avatarUrl, faviconUrl, screenshotUrl } from '../utils/media';

type SkillSeed = [
  name: string,
  category: SkillItem['category'],
  tagline: string,
  author: string,
  source: NonNullable<SkillItem['source']>,
  securityStatus: NonNullable<SkillItem['securityStatus']>,
  stars: number,
  installs: number,
  compatibilities: string[],
  installCommand: string,
  tags: string[],
  instructions: string
];

const EXTRA_SKILL_SEEDS: SkillSeed[] = [
  ['Tailwind v4 Migration Guide', 'Frontend', 'Upgrade legacy Tailwind v3 configs to CSS-first @theme tokens.', 'Tailwind Labs', 'Skills Hub', 'Verified', 5400, 12100, ['Claude Code', 'Cursor', 'Codex'], 'npx @skills-hub-ai/cli install tailwind-v4-migration', ['Tailwind', 'CSS', 'Migration'], 'Convert tailwind.config.js theme extensions to @theme CSS variables and replace deprecated utilities.'],
  ['Next.js App Router Architect', 'Frontend', 'Server Actions, streaming Suspense boundaries, and route caching.', 'Vercel Labs', 'Skills Hub', 'Verified', 6900, 15800, ['Claude Code', 'Cursor', 'Antigravity'], 'npx skills add vercel-labs/nextjs-app-router', ['Next.js', 'RSC', 'Caching'], 'Keep layouts server-rendered, push interactivity to leaf client components, and validate every server action payload.'],
  ['Accessibility (WCAG 2.2) Auditor', 'Frontend', 'Automated keyboard navigation, ARIA roles, and contrast checks.', 'Deque Community', 'SkillsLLM', 'Audited', 3800, 9100, ['Claude Code', 'Cursor', 'Copilot'], 'npx skills add a11y/wcag-auditor', ['WCAG', 'ARIA', 'A11y'], 'Audit focus order, interactive role semantics, skip links, and 4.5:1 text contrast across dark and light surfaces.'],
  ['shadcn/ui Component Craftsman', 'Frontend', 'Build accessible Radix + Tailwind primitives without style drift.', 'shadcn Community', 'MCP Market', 'Verified', 6100, 14300, ['Cursor', 'Claude Code', 'v0'], 'npx skills add mcpmarket/shadcn-craftsman', ['shadcn/ui', 'Radix', 'React'], 'Compose variants with class-variance-authority and preserve keyboard focus rings and disabled states.'],
  ['Python AsyncIO & FastAPI Patterns', 'Coding', 'Structured FastAPI dependency injection, Pydantic v2, and pooling.', 'FastAPI Guild', 'Skills Hub', 'Verified', 4300, 10200, ['Claude Code', 'Codex', 'Cursor'], 'npx @skills-hub-ai/cli install fastapi-patterns', ['Python', 'FastAPI', 'Async'], 'Enforce lifespan context managers, async SQLAlchemy sessions, and typed Pydantic v2 response schemas.'],
  ['TypeScript Strict Refactorer', 'Coding', 'Eliminate `any` leaks with discriminated unions and generics.', 'TS Guild', 'SkillsLLM', 'Audited', 3500, 8400, ['Cursor', 'Claude Code', 'Antigravity'], 'npx skills add tsguild/strict-refactor', ['TypeScript', 'Types', 'Refactor'], 'Replace unsafe type assertions with Zod runtime guards and exhaustive switch statements.'],
  ['Stripe Billing & Webhooks', 'Coding', 'Idempotent checkout, customer portal, and webhook signature verification.', 'Stripe Dev', 'Skills Hub', 'Verified', 7800, 17900, ['Claude Code', 'Cursor', 'Codex'], 'npx @skills-hub-ai/cli install stripe-billing', ['Stripe', 'Webhooks', 'Payments'], 'Verify stripe-signature headers using raw buffers and handle subscription lifecycle events idempotently.'],
  ['Prisma & Drizzle Schema Safe-Migrate', 'Coding', 'Zero-downtime database migrations, indexes, and relation checks.', 'DB Craft', 'MCP Market', 'Verified', 4100, 9600, ['Claude Code', 'Cursor', 'Codex'], 'npx skills add mcpmarket/drizzle-safe-migrate', ['Drizzle', 'Prisma', 'Postgres'], 'Separate expand-and-contract column migrations and verify foreign-key indexes before generating SQL.'],
  ['Kubernetes & Helm Hardener', 'DevOps', 'Enforce non-root containers, resource limits, and network policies.', 'CNCF Community', 'SkillsLLM', 'Audited', 3200, 7100, ['Claude Code', 'Codex', 'Antigravity'], 'npx skills add skillsllm/k8s-hardener', ['Kubernetes', 'Helm', 'Security'], 'Audit manifests for readOnlyRootFilesystem, dropped Linux capabilities, and explicit CPU/memory requests.'],
  ['Terraform & OpenTofu Reviewer', 'DevOps', 'Catch state drift, over-permissive IAM roles, and public S3 buckets.', 'CloudOps', 'Skills Hub', 'Verified', 4700, 8900, ['Claude Code', 'Cursor', 'Codex'], 'npx @skills-hub-ai/cli install terraform-reviewer', ['Terraform', 'AWS', 'IaC'], 'Require least-privilege IAM policies, encrypted state backends, and tagged cloud resources.'],
  ['Docker Multi-Stage Optimizer', 'DevOps', 'Shrink container images with distroless bases and BuildKit caching.', 'InfraKit', 'MCP Market', 'Audited', 2900, 6800, ['Claude Code', 'Codex', 'Cursor'], 'npx skills add mcpmarket/docker-optimizer', ['Docker', 'Containers', 'BuildKit'], 'Split dependency installation from source copy and switch runtime stages to non-root distroless images.'],
  ['OpenTelemetry Trace Instrumentor', 'DevOps', 'Add structured spans, trace propagation, and metrics across services.', 'OTel Community', 'SkillsLLM', 'Verified', 2600, 5400, ['Claude Code', 'Cursor', 'Antigravity'], 'npx skills add skillsllm/otel-instrumentor', ['OpenTelemetry', 'Tracing', 'Logs'], 'Propagate W3C traceparent headers and attach bounded attributes without logging PII.'],
  ['Vitest & Testing Library Strategist', 'Testing', 'Write fast unit/integration tests targeting behavior over internals.', 'TestCraft', 'Skills Hub', 'Verified', 4400, 11200, ['Claude Code', 'Cursor', 'Codex'], 'npx @skills-hub-ai/cli install vitest-strategist', ['Vitest', 'Testing', 'React'], 'Query elements by accessible role, mock only network boundaries, and keep tests deterministic.'],
  ['API Contract & Fuzz Tester', 'Testing', 'Generate edge-case boundary tests from OpenAPI & Zod schemas.', 'QA Lab', 'SkillsLLM', 'Audited', 2300, 4900, ['Claude Code', 'Codex'], 'npx skills add skillsllm/api-fuzz-tester', ['OpenAPI', 'Fuzzing', 'QA'], 'Test malformed JSON, boundary integers, auth bypass attempts, and idempotency replays.'],
  ['Load & Latency Benchmark Runner', 'Testing', 'Author k6 / autocannon load scripts and diagnose p99 tail latency.', 'PerfOps', 'MCP Market', 'Verified', 2100, 4600, ['Claude Code', 'Codex'], 'npx skills add mcpmarket/k6-benchmark', ['k6', 'Performance', 'p99'], 'Measure p50/p95/p99 latency under realistic ramp profiles and isolate DB query bottlenecks.'],
  ['OWASP API Top 10 Pentester', 'Security', 'Systematic audit for BOLA, mass assignment, and JWT misconfigs.', 'AppSec Guild', 'SkillsLLM', 'Audited', 5200, 10800, ['Claude Code', 'Antigravity', 'Cursor'], 'npx skills add skillsllm/owasp-api-pentest', ['OWASP', 'JWT', 'AppSec'], 'Inspect every object-level endpoint for tenant ownership enforcement and strict field allowlists.'],
  ['SOC2 & GDPR Code Readiness', 'Security', 'Map logging redaction, encryption-at-rest, and retention controls.', 'TrustOps', 'Skills Hub', 'Verified', 3100, 6200, ['Claude Code', 'Antigravity'], 'npx @skills-hub-ai/cli install soc2-code-readiness', ['SOC2', 'GDPR', 'Compliance'], 'Verify audit log immutability, PII scrubbing in error reporters, and TLS enforcement.'],
  ['GitHub Actions Secret & OIDC Guard', 'Security', 'Replace long-lived cloud keys with short-lived OIDC tokens.', 'SecOps Guild', 'MCP Market', 'Audited', 2950, 6100, ['Claude Code', 'Codex'], 'npx skills add mcpmarket/gha-oidc-guard', ['GitHub Actions', 'OIDC', 'Security'], 'Pin third-party actions to commit SHAs and scope workflow GITHUB_TOKEN permissions to minimum read/write.'],
  ['Competitive Benchmark Synthesizer', 'Research', 'Compare pricing, latency, limits, and docs with cited tables.', 'SynthLab', 'Skills Hub', 'Verified', 3400, 7700, ['Antigravity', 'Claude Code', 'Perplexity'], 'npx @skills-hub-ai/cli install competitive-benchmark', ['Benchmark', 'Market Intel', 'Tables'], 'Verify feature availability directly against primary docs and flag unconfirmed pricing claims.'],
  ['RFC & Architecture Decision Record', 'Research', 'Draft crisp ADRs with context, alternatives, and rollback plans.', 'StaffEng', 'SkillsLLM', 'Verified', 4100, 9300, ['Claude Code', 'Antigravity', 'Cursor'], 'npx skills add skillsllm/adr-author', ['ADR', 'RFC', 'Architecture'], 'State constraints, compare at least two rejected alternatives, and define measurable success metrics.'],
  ['ArXiv & Paper Digest Builder', 'Research', 'Distill ML papers into equations, ablation takeaways, and code links.', 'ML Reading Club', 'MCP Market', 'Verified', 3700, 8100, ['Claude Code', 'Antigravity', 'NotebookLM'], 'npx skills add mcpmarket/arxiv-digest', ['Papers', 'ML', 'Research'], 'Summarize baseline datasets, ablation deltas, compute budget, and reproducibility gaps.'],
  ['XLSX Financial & Pivot Modeler', 'Documents', 'Build multi-sheet Excel models with audited formulas and formatting.', 'Anthropic / FinOps', 'Skills Hub', 'Verified', 6400, 13400, ['Claude.ai', 'Claude Code', 'Antigravity'], 'npx @skills-hub-ai/cli install xlsx-modeler', ['Excel', 'XLSX', 'Finance'], 'Use dynamic Excel formulas instead of hardcoded totals and validate zero #REF! or #DIV/0! errors.'],
  ['Markdown-to-Changelog Publisher', 'Documents', 'Convert merged git PRs into user-facing release notes automatically.', 'ReleaseKit', 'MCP Market', 'Verified', 2800, 6400, ['Claude Code', 'Codex', 'Cursor'], 'npx skills add mcpmarket/changelog-publisher', ['Changelog', 'Git', 'Docs'], 'Group commits into Features, Improvements, and Fixes while omitting internal refactors.'],
  ['OpenAPI to Interactive Docs', 'Documents', 'Generate clean endpoint examples, curl snippets, and error catalogs.', 'DocsCraft', 'SkillsLLM', 'Verified', 2450, 5200, ['Claude Code', 'Cursor'], 'npx skills add skillsllm/openapi-docs', ['OpenAPI', 'SDK', 'Docs'], 'Produce copy-pasteable curl, TypeScript, and Python examples matching schema types exactly.'],
  ['Linear & GitHub Issue Syncer', 'Automation', 'Triage bugs, deduplicate issues, and link PRs cleanly.', 'FlowCraft', 'MCP Market', 'Verified', 3900, 8800, ['Claude Code', 'Antigravity', 'Cursor'], 'npx skills add mcpmarket/linear-github-sync', ['Linear', 'GitHub', 'Triage'], 'Check for duplicate open issues before filing and attach reproduction steps and severity labels.'],
  ['Cron & Queue Dead-Letter Handler', 'Automation', 'Build resilient scheduled jobs with locking and idempotency keys.', 'FlowCraft', 'Skills Hub', 'Verified', 2700, 5900, ['Claude Code', 'Codex'], 'npx @skills-hub-ai/cli install queue-resilience', ['Queues', 'Cron', 'Retries'], 'Use advisory locks or deduplication keys to prevent duplicate job execution across worker restarts.'],
  ['Motion & Micro-Interaction Designer', 'Design', 'Craft crisp GPU-composited animations with reduced-motion support.', 'MotionLab', 'Skills Hub', 'Verified', 4600, 10500, ['Cursor', 'Antigravity', 'Claude Code'], 'npx @skills-hub-ai/cli install motion-craft', ['Motion', 'CSS', 'UX'], 'Animate only transform and opacity properties and respect prefers-reduced-motion media queries.'],
  ['Dark-Mode Surface & Contrast System', 'Design', 'Design layered #050505/#0A0A0A surfaces with readable borders.', 'PixelFoundry', 'SkillsLLM', 'Verified', 3300, 7400, ['Cursor', 'Antigravity', 'Figma MCP'], 'npx skills add skillsllm/dark-surface-system', ['Dark UI', 'Contrast', 'Tokens'], 'Separate elevation via hairline white/10 borders and subtle tint contrast rather than muddy drop shadows.'],
  ['Email HTML & React Email Builder', 'Design', 'Responsive transactional emails tested across Gmail, Outlook & Apple Mail.', 'Resend Community', 'MCP Market', 'Verified', 3850, 8600, ['Claude Code', 'Cursor', 'Codex'], 'npx skills add mcpmarket/react-email-builder', ['React Email', 'HTML', 'Transactional'], 'Keep table-based fallback structure and inline critical styles for Outlook and Gmail compatibility.'],
  ['pgvector Hybrid Search & Reranker', 'Data & ML', 'Combine dense embeddings with BM25 lexical search and RRF fusion.', 'RAG Guild', 'Skills Hub', 'Verified', 5100, 11400, ['Claude Code', 'Cursor', 'Antigravity'], 'npx @skills-hub-ai/cli install pgvector-hybrid-rag', ['pgvector', 'RAG', 'Search'], 'Combine cosine similarity and tsvector FTS using Reciprocal Rank Fusion before cross-encoder reranking.'],
  ['LLM Eval Dataset & Scorer Builder', 'Data & ML', 'Create golden eval sets and deterministic + rubric judges.', 'EvalLab', 'SkillsLLM', 'Audited', 3600, 7900, ['Claude Code', 'Codex', 'Python SDK'], 'npx skills add skillsllm/eval-scorer-builder', ['Evals', 'Datasets', 'Benchmarks'], 'Pair exact JSON schema checks with calibrated LLM judge rubrics covering faithfulness and completeness.'],
  ['DuckDB & Parquet Local ETL', 'Data & ML', 'Query gigabytes of Parquet/CSV locally with vectorized SQL.', 'DataStack', 'MCP Market', 'Verified', 4200, 9500, ['Claude Code', 'Codex', 'Python SDK'], 'npx skills add mcpmarket/duckdb-etl', ['DuckDB', 'Parquet', 'SQL'], 'Use projection pushdown and partition filters when reading S3 or local Parquet datasets.'],
];

export const EXTRA_SKILLS: SkillItem[] = EXTRA_SKILL_SEEDS.map((s, idx) => {
  const [name, category, tagline, author, source, securityStatus, stars, installs, compatibilities, installCommand, tags, instructions] = s;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const urlMap = {
    'Skills Hub': 'https://skills-hub.ai',
    'MCP Market': 'https://mcpmarket.com/tools/skills',
    'SkillsLLM': 'https://skillsllm.com',
    'AIToolShelf': 'https://skills-hub.ai',
  };
  return {
    id: `sk${17 + idx}`,
    name,
    slug,
    tagline,
    description: `${tagline} Curated via ${source} with ${securityStatus.toLowerCase()} safety checks for production AI coding workflows.`,
    category,
    author,
    source,
    securityStatus,
    stars,
    compatibilities,
    installCommand,
    skillPreview: `---\nname: ${slug}\ndescription: ${tagline}\n---\n${instructions}`,
    tags,
    installs,
    rating: Number((4.7 + (idx % 3) * 0.1).toFixed(1)),
    pricing: 'Open Source',
    isFeatured: idx % 7 === 0,
    isNew: idx % 4 === 0,
    url: urlMap[source],
  };
});

type AgentSeed = [
  name: string,
  role: string,
  category: AgentItem['category'],
  tagline: string,
  model: string,
  tools: string[],
  capabilities: string[],
  pricing: AgentItem['pricing'],
  deployments: number,
  tags: string[]
];

const EXTRA_AGENT_SEEDS: AgentSeed[] = [
  ['Migration Architect Agent', 'Framework & SDK Upgrade Specialist', 'Engineering', 'Plans and executes multi-file React, Next.js, or Python major upgrades.', 'Claude 4 Sonnet', ['Git', 'Terminal', 'TypeScript AST'], ['Codemod generation', 'Breaking API mapping', 'Incremental PRs', 'Test repair'], 'Open Source', 14200, ['Migrations', 'TypeScript', 'Refactor']],
  ['Test Coverage Booster', 'Automated Unit & E2E Test Writer', 'Engineering', 'Identifies uncovered branches and writes deterministic Vitest & Playwright suites.', 'Gemini 4 Hydrogen', ['Vitest', 'Playwright MCP', 'Coverage'], ['Branch gap analysis', 'Fixture mocking', 'Flake verification', 'CI integration'], 'Open Source', 11800, ['Testing', 'Playwright', 'QA']],
  ['Database Schema Reviewer', 'Postgres & Index Optimization Agent', 'Engineering', 'Reviews SQL migrations for lock risks, missing FK indexes, and RLS gaps.', 'Claude 4 Sonnet', ['Postgres MCP', 'GitHub'], ['Lock analysis', 'RLS verification', 'Query EXPLAIN', 'Index hints'], 'Free', 9400, ['Postgres', 'Migrations', 'RLS']],
  ['ArXiv & Patent Deep Diver', 'Technical Literature Researcher', 'Research', 'Synthesizes prior art, benchmarks, and technical trade-offs with citations.', 'Gemini 4 Hydrogen', ['ArXiv API', 'Web Search', 'PDF Reader'], ['Citation triangulation', 'Method comparison', 'Benchmark audit', 'RFC briefs'], 'Free', 8700, ['Papers', 'R&D', 'Citations']],
  ['Customer Discovery Analyst', 'Call & Feedback Theme Extractor', 'Research', 'Clusters user interviews, Gong calls, and support tickets into roadmap themes.', 'Claude 4 Sonnet', ['Notion MCP', 'Linear', 'CSV'], ['Sentiment clustering', 'Feature frequency', 'Quote linking', 'PRD drafts'], 'Freemium', 6400, ['Product', 'Discovery', 'Interviews']],
  ['GEO Brand Visibility Monitor', 'AI Search Citation Analyst', 'Marketing', 'Audits how ChatGPT, Perplexity, and Gemini cite your brand vs competitors.', 'Gemini 4 Hydrogen', ['Web Search', 'Browser', 'Analytics'], ['Prompt matrix runs', 'Citation tracking', 'Content gap fixes', 'Weekly reports'], 'Freemium', 5900, ['GEO', 'SEO', 'Brand']],
  ['Lifecycle Email Strategist', 'Retention & Onboarding Flow Writer', 'Marketing', 'Designs behavior-triggered onboarding drips and activation nudges.', 'GPT-5 Mini', ['Segment', 'Resend', 'Docs'], ['Cohort messaging', 'Subject A/B tests', 'Plaintext variants', 'Churn winback'], 'Free', 5100, ['Email', 'Lifecycle', 'SaaS']],
  ['Technical Docs & Changelog Bot', 'Release Communication Agent', 'Marketing', 'Turns merged PRs into clear changelog posts, social threads, and docs updates.', 'Claude 4 Sonnet', ['GitHub MCP', 'MDX', 'Slack'], ['PR summarization', 'Doc diffing', 'Release notes', 'Screenshot cues'], 'Open Source', 7800, ['Docs', 'Changelog', 'DevRel']],
  ['Tier-2 Billing & Entitlement Agent', 'Subscription & Refund Resolver', 'Support', 'Inspects Stripe invoices, usage limits, and seat syncs to resolve billing tickets.', 'Claude 4 Sonnet', ['Stripe MCP', 'Postgres', 'Intercom'], ['Invoice lookup', 'Proration calc', 'Refund drafts', 'Audit trail'], 'Freemium', 6900, ['Stripe', 'Billing', 'Support']],
  ['Onboarding Concierge Agent', 'Interactive Setup & SDK Guide', 'Support', 'Walks new developers through API keys, webhooks, and first successful request.', 'Gemini 4 Hydrogen', ['Docs RAG', 'GitHub', 'Sandbox'], ['SDK snippets', 'Error diagnosis', 'Webhook test', 'Checklist'], 'Free', 8200, ['Onboarding', 'DevEx', 'Support']],
  ['FinOps Cloud Cost Watchdog', 'AWS/GCP Spend Anomaly Agent', 'Data & Ops', 'Detects idle GPUs, NAT spikes, and unattached volumes with savings PRs.', 'Claude 4 Sonnet', ['Cloudflare MCP', 'AWS Cost API', 'Slack'], ['Anomaly detection', 'Idle resource scan', 'Terraform PRs', 'Daily digest'], 'Open Source', 7100, ['FinOps', 'Cloud', 'Kubernetes']],
  ['Pipeline & ETL Self-Healer', 'Airflow / dbt Failure Responder', 'Data & Ops', 'Diagnoses broken dbt models and schema drift, proposing typed fixes.', 'Gemini 4 Hydrogen', ['dbt', 'BigQuery', 'GitHub'], ['Lineage trace', 'Schema diffing', 'SQL repair', 'Slack alert'], 'Freemium', 5600, ['dbt', 'ETL', 'DataOps']],
  ['Secret & Credential Leak Hunter', 'Repo & Commit History Scanner', 'Security', 'Scans diffs and git history for leaked API keys, tokens, and PII.', 'Claude 4 Sonnet', ['Git', 'Regex/Entropy', 'GitHub'], ['Entropy checks', 'Provider patterns', 'Rotation steps', 'Pre-commit'], 'Open Source', 13100, ['Secrets', 'AppSec', 'Git']],
  ['IAM & RBAC Policy Auditor', 'Least-Privilege Access Reviewer', 'Security', 'Audits AWS IAM, Supabase RLS, and K8s RBAC policies for privilege escalation.', 'Claude 4 Sonnet', ['Terraform', 'Supabase MCP', 'K8s'], ['Wildcard checks', 'Cross-tenant test', 'Policy diff', 'Remediation'], 'Open Source', 6200, ['IAM', 'RBAC', 'Zero Trust']],
];

export const EXTRA_AGENTS: AgentItem[] = EXTRA_AGENT_SEEDS.map((a, idx) => {
  const [name, role, category, tagline, model, tools, capabilities, pricing, deployments, tags] = a;
  return {
    id: `ag${7 + idx}`,
    name,
    role,
    tagline,
    description: `${tagline} Built for ${category.toLowerCase()} teams with structured tool boundaries and verifiable outputs.`,
    category,
    model,
    capabilities,
    tools,
    systemPromptPreview: `You are ${name} (${role}). Use ${tools.join(', ')} carefully, cite exact evidence, and never mutate production state without explicit confirmation.`,
    author: 'AIToolShelf Curated',
    rating: Number((4.7 + (idx % 3) * 0.1).toFixed(1)),
    deployments,
    pricing,
    tags,
    isFeatured: idx % 5 === 0,
    isNew: idx % 3 === 0,
  };
});

type McpSeed = [
  name: string,
  category: McpServerItem['category'],
  tagline: string,
  transport: McpServerItem['transport'],
  packageName: string,
  installCommand: string,
  toolsProvided: string[],
  author: string,
  stars: number,
  isOfficial: boolean,
  tags: string[],
  url: string
];

const EXTRA_MCP_SEEDS: McpSeed[] = [
  ['Redis MCP Server', 'Databases', 'Inspect keys, streams, vector indexes, and cache TTLs in Redis.', 'stdio', '@redis/mcp-server', 'npx -y @redis/mcp-server', ['get_key', 'set_key', 'scan_keys', 'vector_search'], 'Redis', 5200, true, ['Redis', 'Cache', 'Vectors'], 'https://github.com/redis/mcp-redis'],
  ['MongoDB MCP Server', 'Databases', 'Query collections, aggregation pipelines, and indexes safely.', 'stdio', '@mongodb-js/mongodb-mcp-server', 'npx -y @mongodb-js/mongodb-mcp-server', ['find', 'aggregate', 'list_collections', 'explain'], 'MongoDB', 6100, true, ['MongoDB', 'NoSQL', 'Database'], 'https://github.com/mongodb-js/mongodb-mcp-server'],
  ['SQLite MCP Server', 'Databases', 'Zero-setup local SQLite querying, schema inspection, and memos.', 'stdio', '@modelcontextprotocol/server-sqlite', 'uvx mcp-server-sqlite --db-path ./app.db', ['read_query', 'write_query', 'describe_table'], 'Model Context Protocol', 8400, true, ['SQLite', 'Local', 'SQL'], 'https://github.com/modelcontextprotocol/servers'],
  ['Sentry MCP Server', 'Developer Tools', 'Inspect stack traces, issue frequency, and release regressions.', 'Streamable HTTP', '@sentry/mcp-server', 'npx -y @sentry/mcp-server', ['get_issue', 'list_events', 'search_errors', 'resolve_issue'], 'Sentry', 7300, true, ['Sentry', 'Errors', 'Debugging'], 'https://docs.sentry.io'],
  ['Linear MCP Server', 'Developer Tools', 'Create issues, search cycles, update statuses, and read roadmaps.', 'Streamable HTTP', '@linear/mcp-server', 'npx -y https://mcp.linear.app/sse', ['list_issues', 'create_issue', 'update_issue', 'get_project'], 'Linear', 9100, true, ['Linear', 'Issues', 'Product'], 'https://linear.app/docs/mcp'],
  ['Context7 Docs MCP', 'Developer Tools', 'Fetch up-to-date version-specific library docs directly into context.', 'stdio', '@upstash/context7-mcp', 'npx -y @upstash/context7-mcp', ['resolve_library_id', 'get_library_docs'], 'Upstash', 14600, true, ['Docs', 'Upstash', 'Libraries'], 'https://github.com/upstash/context7'],
  ['Vercel MCP Server', 'Cloud & Infra', 'Inspect deployments, build logs, domains, and environment vars.', 'Streamable HTTP', '@vercel/mcp-server', 'npx -y @vercel/mcp', ['list_deployments', 'get_build_logs', 'list_projects'], 'Vercel', 6800, true, ['Vercel', 'Deployments', 'Next.js'], 'https://vercel.com/docs/mcp'],
  ['AWS Documentation & Infra MCP', 'Cloud & Infra', 'Query AWS service docs, IAM best practices, and CDK templates.', 'stdio', 'awslabs.aws-documentation-mcp-server', 'uvx awslabs.aws-documentation-mcp-server@latest', ['search_documentation', 'read_documentation', 'recommend'], 'AWS Labs', 7900, true, ['AWS', 'Cloud', 'IAM'], 'https://github.com/awslabs/mcp'],
  ['Docker MCP Server', 'Cloud & Infra', 'Manage local containers, inspect logs, compose stacks, and images.', 'stdio', '@docker/mcp-server', 'docker mcp gateway run', ['list_containers', 'get_logs', 'compose_up'], 'Docker', 5500, true, ['Docker', 'Containers', 'Local'], 'https://docs.docker.com'],
  ['Slack Workspace MCP', 'Productivity', 'Read channel threads, post formatted updates, and search messages.', 'stdio', '@modelcontextprotocol/server-slack', 'npx -y @modelcontextprotocol/server-slack', ['list_channels', 'post_message', 'get_thread_replies'], 'Model Context Protocol', 8900, true, ['Slack', 'Messaging', 'Ops'], 'https://github.com/modelcontextprotocol/servers'],
  ['Google Drive & Docs MCP', 'Productivity', 'Search Drive files, read spreadsheets, and draft Google Docs.', 'stdio', '@anthropic/gdrive-mcp', 'npx -y @modelcontextprotocol/server-gdrive', ['search_files', 'read_doc', 'read_sheet'], 'Community / Official', 7100, false, ['Google Drive', 'Docs', 'Sheets'], 'https://github.com/modelcontextprotocol/servers'],
  ['Firecrawl Web Scraper MCP', 'Search & Web', 'Turn any website into clean LLM-ready Markdown or structured JSON.', 'stdio', 'firecrawl-mcp', 'npx -y firecrawl-mcp', ['firecrawl_scrape', 'firecrawl_crawl', 'firecrawl_extract'], 'Firecrawl', 11200, true, ['Scraping', 'Markdown', 'Crawl'], 'https://github.com/mendableai/firecrawl-mcp-server'],
  ['Brave Search MCP', 'Search & Web', 'Fast privacy-first web and local search results for agents.', 'stdio', '@modelcontextprotocol/server-brave-search', 'npx -y @modelcontextprotocol/server-brave-search', ['brave_web_search', 'brave_local_search'], 'Brave / MCP', 9400, true, ['Search', 'Web', 'RAG'], 'https://github.com/modelcontextprotocol/servers'],
  ['Canva Design MCP', 'Design', 'Generate, resize, and export branded Canva designs from prompts.', 'Streamable HTTP', '@canva/mcp-server', 'npx -y @canva/mcp-server', ['create_design', 'resize_design', 'export_design'], 'Canva', 4300, true, ['Canva', 'Design', 'Brand'], 'https://www.canva.dev'],
];

export const EXTRA_MCP_SERVERS: McpServerItem[] = EXTRA_MCP_SEEDS.map((m, idx) => {
  const [name, category, tagline, transport, packageName, installCommand, toolsProvided, author, stars, isOfficial, tags, url] = m;
  const key = name.toLowerCase().split(' ')[0];
  return {
    id: `mcp${8 + idx}`,
    name,
    tagline,
    description: `${tagline} Exposes ${toolsProvided.length} structured MCP tools over ${transport} for compatible coding assistants and autonomous agents.`,
    category,
    transport,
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
    rating: Number((4.7 + (idx % 3) * 0.1).toFixed(1)),
    stars,
    isOfficial,
    isFeatured: idx % 4 === 0,
    tags,
    url,
  };
});

type TemplateSeed = [
  title: string,
  category: TemplateItem['category'],
  tagline: string,
  stack: string[],
  price: string,
  downloads: number,
  tags: string[]
];

const EXTRA_TEMPLATE_SEEDS: TemplateSeed[] = [
  ['AI Docs & Mintlify-Style Portal', 'SaaS Starter', 'MDX developer docs with built-in RAG chat and API playground.', ['Next.js', 'MDX', 'Tailwind', 'Algolia'], 'Free', 6320, ['Docs', 'MDX', 'Chat']],
  ['Marketplace & Directory Boilerplate', 'SaaS Starter', 'Launch curated directories with search, submissions, and sponsor slots.', ['React', 'Supabase', 'Tailwind', 'Stripe'], '$39', 4890, ['Directory', 'Stripe', 'Search']],
  ['Multi-Tenant B2B Workspace Kit', 'SaaS Starter', 'Org switching, RBAC roles, audit logs, and usage-based billing.', ['Next.js', 'Prisma', 'Clerk', 'Stripe'], '$49', 5410, ['B2B', 'RBAC', 'Multi-tenant']],
  ['Deep Research Multi-Agent Flow', 'AI Workflow', 'Planner -> Web Search -> Synthesizer -> Citation Verifier graph.', ['LangGraph', 'Python', 'Tavily'], 'Free', 7150, ['LangGraph', 'Research', 'Citations']],
  ['Support Ticket Auto-Triage Flow', 'AI Workflow', 'Classify, search KB, draft reply, and escalate high-severity bugs.', ['TypeScript', 'n8n', 'Linear API'], 'Free', 4920, ['Support', 'Triage', 'n8n']],
  ['Document Extraction & Structured JSON', 'AI Workflow', 'Parse invoices and contracts into validated Zod schemas at scale.', ['TypeScript', 'Zod', 'Gemini API'], 'Free', 5830, ['PDF', 'OCR', 'JSON']],
  ['Minimal DevTool Launch Page', 'Landing Page', 'Terminal demo hero, benchmark chart, pricing table, and waitlist.', ['React', 'Tailwind v4', 'Motion'], 'Free', 6740, ['DevTool', 'Terminal', 'Hero']],
  ['AI Studio Agency Portfolio', 'Landing Page', 'Case study bento grid, interactive prompt slider, and booking flow.', ['Astro', 'Tailwind', 'GSAP'], '$29', 3180, ['Agency', 'Bento', 'Portfolio']],
  ['Prompt Cost & Token Analytics UI', 'Dashboard', 'Track spend per tenant, cache hit rates, and latency histograms.', ['React', 'TypeScript', 'Tailwind'], 'Free', 4510, ['FinOps', 'Telemetry', 'Charts']],
  ['Human-in-the-Loop Review Queue', 'Dashboard', 'Keyboard-driven approval inbox for reviewing agent actions quickly.', ['React', 'TanStack Table', 'Tailwind'], 'Free', 3940, ['HITL', 'Moderation', 'Queue']],
  ['GitHub PR Security & Summary Bot', 'Automation', 'Webhook listener posting concise risk summaries on every new PR.', ['Node.js', 'GitHub App', 'Gemini'], 'Free', 5290, ['GitHub', 'PR Bot', 'CI']],
  ['Podcast-to-Newsletter Pipeline', 'Automation', 'Transcribe audio, extract highlights, and format weekly Substack drafts.', ['Make.com', 'Whisper', 'Notion'], '$19', 2760, ['Podcast', 'Newsletter', 'Audio']],
];

const EXTRA_TEMPLATE_URLS = [
  'https://nextjs.org',
  'https://supabase.com',
  'https://stripe.com',
  'https://langchain.com',
  'https://n8n.io',
  'https://zod.dev',
  'https://tailwindcss.com',
  'https://astro.build',
  'https://langfuse.com',
  'https://tanstack.com',
  'https://github.com',
  'https://make.com',
];

export const EXTRA_TEMPLATES: TemplateItem[] = EXTRA_TEMPLATE_SEEDS.map((t, idx) => {
  const [title, category, tagline, stack, price, downloads, tags] = t;
  const previewUrl = EXTRA_TEMPLATE_URLS[idx] || 'https://github.com';
  const authorName = ['Marcus Thorne', 'Sarah Chen', 'Alex Rivera', 'Elena Rostova'][idx % 4];
  return {
    id: `tpl${7 + idx}`,
    title,
    tagline,
    description: `${tagline} Built with ${stack.join(', ')} and structured for fast production customization.`,
    category,
    stack,
    image: screenshotUrl(previewUrl, 900, 600),
    logo: faviconUrl(previewUrl),
    previewUrl,
    author: {
      name: authorName,
      avatar: avatarUrl(authorName),
    },
    price,
    rating: Number((4.7 + (idx % 3) * 0.1).toFixed(1)),
    downloads,
    tags,
    isNew: idx % 3 === 0,
    isFeatured: idx % 4 === 0,
  };
});

type PromptSeed = [
  title: string,
  category: PromptItem['category'],
  tagline: string,
  variables: string[],
  recommendedModel: string,
  copies: number,
  tags: string[],
  promptText: string,
  exampleOutput: string
];

const EXTRA_PROMPT_SEEDS: PromptSeed[] = [
  ['SQL Query Optimizer & Index Advisor', 'Coding', 'Rewrite slow PostgreSQL queries and recommend composite indexes.', ['sql_query', 'table_schema'], 'Claude 4 Sonnet', 14200, ['SQL', 'Postgres', 'Performance'], 'Analyze this SQL query against the schema below.\n\nSchema:\n{{table_schema}}\n\nQuery:\n{{sql_query}}\n\nIdentify sequential scan risks, propose exact CREATE INDEX statements, and provide an optimized rewrite.', 'CREATE INDEX CONCURRENTLY idx_orders_tenant_created ON orders (tenant_id, created_at DESC);'],
  ['Root-Cause Bug Triage Partner', 'Coding', 'Narrow down stack traces and flaky async bugs methodically.', ['error_log', 'relevant_code'], 'Claude 4 Sonnet / Gemini 4 Hydrogen', 11500, ['Debugging', 'Stack Trace', 'RCA'], 'Given the error log and code snippet below, list the top 3 root-cause hypotheses ranked by likelihood, specify what single log or test confirms each, and provide a minimal safe patch.\n\nError:\n{{error_log}}\n\nCode:\n{{relevant_code}}', 'Hypothesis 1 (Race condition): useEffect cleanup lacks AbortController...'],
  ['MCP Tool Schema & Description Designer', 'System Prompts', 'Write unambiguous MCP tool descriptions that prevent misuse.', ['tool_purpose', 'input_fields'], 'Claude 4 Sonnet', 8300, ['MCP', 'Tool Calling', 'Schemas'], 'Craft an MCP tool definition for {{tool_purpose}} with inputs {{input_fields}}. Include crisp parameter descriptions, strict enum/format constraints, and guidance on when NOT to call this tool.', 'name: "search_invoices", description: "Read-only lookup by customer_id or date range..."'],
  ['Strict JSON Extraction Guardrail', 'System Prompts', 'Zero-hallucination schema extraction returning explicit nulls when missing.', ['target_schema', 'source_text'], 'Gemini 4 Hydrogen', 10900, ['JSON', 'Extraction', 'Guardrails'], 'Extract fields matching {{target_schema}} strictly from the text below. Never infer missing values—return null if absent.\n\nSource:\n{{source_text}}', '{"invoice_number": "INV-2041", "po_number": null}'],
  ['Release Changelog to Customer Email', 'Copywriting', 'Turn engineering PR notes into benefit-led product updates.', ['release_notes', 'product_name'], 'Gemini 4 Hydrogen / GPT-5', 7900, ['Changelog', 'Email', 'Product'], 'Convert these technical release notes for {{product_name}} into a friendly 200-word customer update organized by "What changed", "Why it helps you", and "Try it now".\n\nNotes:\n{{release_notes}}', 'Faster Dashboard Filtering: Search across 1,000+ tools with zero lag...'],
  ['Cold Outbound First-Line Personalizer', 'Copywriting', 'Write concise 4-sentence B2B emails grounded in real company news.', ['prospect_context', 'value_prop'], 'Claude 4 Sonnet', 9400, ['Outbound', 'Sales', 'B2B'], 'Draft a 75-word cold email referencing {{prospect_context}} and connecting it naturally to {{value_prop}}. Avoid hype, flattery, and exclamation marks.', 'Saw your team just rolled out SOC2 Type II across EU regions...'],
  ['Design System Token Naming Reviewer', 'UI/UX Design', 'Audit CSS variables for semantic clarity and dark-mode consistency.', ['token_list'], 'Claude 4 Sonnet', 6100, ['Tokens', 'CSS', 'Design System'], 'Review these UI tokens:\n{{token_list}}\n\nFlag raw color names leaking into semantic tokens, missing hover/focus/disabled states, and contrast risks on dark backgrounds.', 'Rename --orange-bg to --surface-accent-subtle...'],
  ['Empty State & Error Microcopy Writer', 'UI/UX Design', 'Write helpful, human error messages with clear recovery actions.', ['feature_name', 'failure_case'], 'Gemini 4 Hydrogen', 7200, ['UX Copy', 'Microcopy', 'States'], 'Write UI copy (Title <= 6 words, Body <= 18 words, Primary CTA) for {{feature_name}} when {{failure_case}} happens. Be specific and reassuring.', 'Title: "No matching MCP servers" / CTA: "Clear filters"'],
  ['Cohort Churn & Retention Hypothesis Brief', 'Data & Research', 'Turn retention metrics into prioritized product experiments.', ['cohort_metrics', 'product_stage'], 'Gemini 4 Hydrogen', 5800, ['Retention', 'Analytics', 'Growth'], 'Analyze these cohort numbers for a {{product_stage}} product:\n{{cohort_metrics}}\n\nIdentify the steepest drop-off window and propose 3 testable onboarding or activation experiments.', 'Week-1 to Week-2 drop (48% -> 19%) indicates setup friction...'],
  ['Academic Paper 5-Minute Executive Brief', 'Data & Research', 'Extract methodology, limitations, and practical impact from papers.', ['paper_abstract_or_text'], 'Claude 4 Sonnet', 8600, ['Papers', 'Summary', 'R&D'], 'Summarize the paper below in 5 sections: Core Claim, Baseline & Dataset, Key Quantitative Result, Limitations / Threats to Validity, and Real-World Applicability.\n\nText:\n{{paper_abstract_or_text}}', 'Core Claim: Speculative decoding reduces latency by 2.3x...'],
  ['Weekly Engineering Brag & Status Digest', 'Productivity', 'Summarize commits and closed tickets into a crisp Friday update.', ['raw_activity_log'], 'Gemini Flash / GPT-5 Mini', 9100, ['Status', 'Engineering', 'Updates'], 'Turn this raw activity log into a 1-minute leadership update with Shipped, In Progress, Metrics/Impact, and Blockers.\n\nLog:\n{{raw_activity_log}}', 'Shipped: 3x catalog expansion and progressive grid loading...'],
  ['Difficult Stakeholder Decision Memo', 'Productivity', 'Structure a 1-page trade-off memo to align leadership fast.', ['decision_topic', 'options_and_risks'], 'Claude 4 Sonnet', 7700, ['Memos', 'Leadership', 'Decisions'], 'Write a concise 1-page decision memo on {{decision_topic}} using these inputs:\n{{options_and_risks}}\n\nInclude: Recommendation up front, 2-option comparison table, Reversibility check, and Next Step.', 'Recommendation: Adopt Option B (two-way door)...'],
];

export const EXTRA_PROMPTS: PromptItem[] = EXTRA_PROMPT_SEEDS.map((p, idx) => {
  const [title, category, tagline, variables, recommendedModel, copies, tags, promptText, exampleOutput] = p;
  return {
    id: `pr${7 + idx}`,
    title,
    tagline,
    description: `${tagline} Designed for ${recommendedModel} with explicit placeholders for repeatable high-signal outputs.`,
    category,
    promptText,
    variables,
    recommendedModel,
    exampleOutput,
    author: ['Marcus Thorne', 'Sarah Chen', 'Alex Rivera', 'Elena Gilbert'][idx % 4],
    rating: Number((4.7 + (idx % 3) * 0.1).toFixed(1)),
    copies,
    tags,
    isNew: idx % 3 === 0,
    isFeatured: idx % 4 === 0,
  };
});
