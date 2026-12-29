export interface Tool {
  id: string;
  name: string;
  tagline: string;
  description: string;
  logo: string;
  category: string;
  tags: string[];
  pricing: 'Free' | 'Freemium' | 'Paid';
  rating: number;
  isTrending?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  url: string;
  features: string[];
  useCases: string[];
  screenshots: string[];
  thumbnail?: string;
  dateAdded?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  toolIds: string[];
  coverImage: string;
  toolCount: number;
  author: {
    name: string;
    avatar: string;
  };
  tags: string[];
}

export type MarketplaceCategory =
  | 'AI Tools & Bundles'
  | 'AI Templates'
  | 'AI Bullet Points'
  | 'AI Skills'
  | 'AI Prompts & Systems'
  | 'MCP & Agent Kits'
  | 'Templates'
  | 'Boilerplates'
  | 'Courses'
  | 'Ebooks'
  | 'Assets'
  | 'Framer Templates'
  | 'Figma Templates'
  | 'UI Kits'
  | 'Fonts'
  | 'Illustrations'
  | 'Wordpress Themes'
  | 'Tailwind UI Kits'
  | 'Design Systems'
  | 'Icon Library'
  | 'Plugins';

export interface MarketplaceItem {
  id: string;
  title: string;
  description: string;
  price: string;
  category: MarketplaceCategory;
  image: string;
  logo?: string;
  author: {
    name: string;
    avatar: string;
  };
  rating: number;
  sales: number;
  tags: string[];
  isNew?: boolean;
  isAiCore?: boolean;
  format?: string;
  compatibility?: string[];
  highlights?: string[];
  sampleBullets?: string[];
  url?: string;
}

export interface Coupon {
  id: string;
  toolId: string;
  toolName: string;
  toolLogo: string;
  code: string;
  discount: string;
  description: string;
  expiryDate: string;
  isVerified: boolean;
}

export interface Article {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  date: string;
  readTime: string;
  category: string;
  image: string;
  tags: string[];
}

export interface SkillItem {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category:
    | 'Coding'
    | 'Frontend'
    | 'DevOps'
    | 'Research'
    | 'Automation'
    | 'Design'
    | 'Security'
    | 'Testing'
    | 'Documents'
    | 'Data & ML'
    | 'AI & Agents'
    | 'Marketing & SEO'
    | '3D & Creative'
    | 'Business & Finance';
  useCases?: string[];
  author: string;
  source?:
    | 'Skills Hub'
    | 'MCP Market'
    | 'SkillsLLM'
    | 'UI Skills'
    | 'OpenAI Skills'
    | 'Claude Marketplaces'
    | 'MCPServers.org'
    | 'TasteSkill'
    | 'AIToolShelf';
  securityStatus?: 'Verified' | 'Audited';
  stars?: number;
  compatibilities: string[];
  installCommand: string;
  skillPreview: string;
  tags: string[];
  installs: number;
  rating: number;
  pricing: 'Free' | 'Open Source' | 'Pro';
  isFeatured?: boolean;
  isNew?: boolean;
  url?: string;
  logo?: string;
  lastSeen?: string;
}

export interface AgentItem {
  id: string;
  name: string;
  role: string;
  tagline: string;
  description: string;
  category: 'Engineering' | 'Research' | 'Marketing' | 'Support' | 'Data & Ops' | 'Security';
  model: string;
  capabilities: string[];
  tools: string[];
  systemPromptPreview: string;
  author: string;
  rating: number;
  deployments: number;
  pricing: 'Open Source' | 'Free' | 'Freemium' | 'Paid';
  tags: string[];
  isFeatured?: boolean;
  isNew?: boolean;
  url?: string;
  logo?: string;
}

export interface McpServerItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category:
    | 'Databases'
    | 'Developer Tools'
    | 'Cloud & Infra'
    | 'Productivity'
    | 'Search & Web'
    | 'Design'
    | 'Media & Voice';
  useCases?: string[];
  source?: 'MCP Market' | 'MCPServers.org' | 'AIToolShelf';
  transport: 'stdio' | 'SSE' | 'Streamable HTTP';
  packageName: string;
  installCommand: string;
  configSnippet: string;
  toolsProvided: string[];
  author: string;
  rating: number;
  stars: number;
  isOfficial?: boolean;
  isFeatured?: boolean;
  tags: string[];
  url: string;
  logo?: string;
  lastSeen?: string;
}

export interface TemplateItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'SaaS Starter' | 'AI Workflow' | 'Landing Page' | 'Dashboard' | 'Automation' | 'App Starter';
  stack: string[];
  image: string;
  logo?: string;
  previewUrl?: string;
  author: {
    name: string;
    avatar: string;
  };
  price: string;
  rating: number;
  downloads: number;
  tags: string[];
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface PromptItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'Coding' | 'System Prompts' | 'Copywriting' | 'UI/UX Design' | 'Data & Research' | 'Productivity';
  promptText: string;
  variables: string[];
  recommendedModel: string;
  exampleOutput: string;
  author: string;
  rating: number;
  copies: number;
  tags: string[];
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface DesignMdItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: 'Directories' | 'Generators' | 'Style Libraries' | 'Design Systems';
  url: string;
  logo: string;
  thumbnail: string;
  designMdPreview: string;
  highlights: string[];
  author: string;
  rating: number;
  tags: string[];
  isFeatured?: boolean;
  isNew?: boolean;
}

export type EcosystemSectionKey = 'skills' | 'agents' | 'mcp' | 'templates' | 'prompts' | 'designmd';
