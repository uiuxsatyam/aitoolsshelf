import { Tool, Category, Collection, MarketplaceItem, Article, Coupon } from './types';
import {
  EXTRA_MARKETPLACE_ITEMS,
  EXTRA_ARTICLES,
} from './data/catalogExpansion';
import {
  CSV_CATEGORIES,
  CSV_TOOLS,
  CSV_COLLECTIONS,
  CSV_COUPONS,
} from './data/csvCatalog';
import {
  AI_MARKETPLACE_ITEMS,
  AI_MARKETPLACE_CATEGORIES,
  CLASSIC_MARKETPLACE_CATEGORIES,
} from './data/marketplaceAiData';
import {
  avatarUrl,
  ddgIconUrl,
  faviconUrl,
  getHostname,
  initialLogoUrl,
  screenshotUrl,
} from './utils/media';

export { AI_MARKETPLACE_CATEGORIES, CLASSIC_MARKETPLACE_CATEGORIES };

const isPlaceholderUrl = (src?: string) =>
  !src ||
  src.includes('picsum.photos') ||
  src.includes('s0.wp.com/mshots') ||
  src.includes('aixploria.com/aix-media/outils/');

const AIX_DOMAIN_OVERRIDES: Record<string, { url: string; replaceShot?: boolean }> = {
  'aix-nano-banana-3-google': { url: 'https://gemini.google.com', replaceShot: true },
  'aix-geopixel': { url: 'https://huggingface.co', replaceShot: true },
  'aix-decibri': { url: 'https://github.com', replaceShot: true },
  'aix-anyflow-2-0': { url: 'https://developer.nvidia.com', replaceShot: true },
  'aix-easyfaceswap': { url: 'https://easyfaceswap.com', replaceShot: true },
  'aix-prelulu': { url: 'https://prelulu.com', replaceShot: true },
  'aix-vidu-s3': { url: 'https://vidu.com', replaceShot: true },
  'aix-gemini-transcribe-1': { url: 'https://ai.google.dev', replaceShot: true },
  'aix-ai-gocode': { url: 'https://aigocode.com', replaceShot: true },
  'aix-botreon': { url: 'https://botreon.com', replaceShot: true },
  'aix-fridgesnapai-recipes': { url: 'https://fridgesnapai.recipes', replaceShot: true },
  'aix-ai-math-solver': { url: 'https://wolframalpha.com', replaceShot: true },
  'aix-capafy-ai': { url: 'https://capafy.ai', replaceShot: true },
  'aix-wondershare-repairit': { url: 'https://repairit.wondershare.com', replaceShot: true },
  'aix-miraga-ai': { url: 'https://miraga.ai', replaceShot: true },
  'aix-tiktok-for-business': { url: 'https://ads.tiktok.com', replaceShot: true },
  'aix-dokie-ai': { url: 'https://dokie.ai', replaceShot: true },
  'aix-veo-3-google-deepmind': { url: 'https://deepmind.google', replaceShot: true },
  'aix-pimeyes': { url: 'https://pimeyes.com', replaceShot: true },
  'aix-moltbook': { url: 'https://moltbook.com', replaceShot: true },
  'aix-opus-clip': { url: 'https://opus.pro', replaceShot: true },
  'aix-remover-zmo': { url: 'https://zmo.ai', replaceShot: true },
  'aix-microsoft-copilot-ai': { url: 'https://copilot.microsoft.com', replaceShot: true },
};

const TOOL_HOST_REMAP: Record<string, string> = {
  'useblackbox.io': 'blackbox.ai',
  'marketplace.kore.ai': 'kore.ai',
};

const DDG_LOGO_HOSTS = new Set([
  'prowritingaid.com',
  'aider.chat',
  'play.ht',
  'dante-ai.com',
  'protectai.com',
  'robinai.com',
  'csm.ai',
  'agent.ai',
]);

const INITIALS_LOGO_HOSTS = new Set([
  'tome.app',
  'getclockwise.com',
  'lovo.ai',
  'splashmusic.com',
  'dora.run',
  'phind.com',
  'ezdubs.ai',
  'kubiya.ai',
  'miraga.ai',
  'prelulu.com',
]);

const resolveToolMedia = (tool: Tool): Tool => {
  const aixFix = AIX_DOMAIN_OVERRIDES[tool.id];
  const effectiveUrl = aixFix?.url || tool.url;
  const rawHost = getHostname(effectiveUrl);
  const host = TOOL_HOST_REMAP[rawHost] || rawHost;
  const cleanUrl = TOOL_HOST_REMAP[rawHost] ? `https://${host}` : tool.url;

  const realScreenshot = screenshotUrl(effectiveUrl, 1200, 675);
  const validShots = aixFix?.replaceShot
    ? []
    : (tool.screenshots || []).filter((s) => !isPlaceholderUrl(s));
  const thumbnail =
    !aixFix?.replaceShot && !isPlaceholderUrl(tool.thumbnail)
      ? tool.thumbnail!
      : validShots[0] || realScreenshot;
  const screenshots = validShots.length > 0 ? validShots : [thumbnail];

  let logo = tool.logo;
  if (isPlaceholderUrl(logo) || TOOL_HOST_REMAP[rawHost] || DDG_LOGO_HOSTS.has(host) || INITIALS_LOGO_HOSTS.has(host)) {
    if (INITIALS_LOGO_HOSTS.has(host)) {
      logo = initialLogoUrl(tool.name);
    } else if (DDG_LOGO_HOSTS.has(host)) {
      logo = ddgIconUrl(host);
    } else {
      logo = faviconUrl(host);
    }
  }

  return {
    ...tool,
    url: cleanUrl,
    logo,
    thumbnail,
    screenshots,
  };
};

export const CATEGORIES: Category[] = CSV_CATEGORIES;

export const TOOLS: Tool[] = CSV_TOOLS.map(resolveToolMedia);


export const MARKETPLACE_ITEMS: MarketplaceItem[] = [
  ...AI_MARKETPLACE_ITEMS,
  {
    id: 'm1',
    title: 'Osh | Conversion Alchemy',
    description: 'A premium conversion-focused template for high-growth SaaS startups.',
    price: '$99.00',
    category: 'Templates',
    image: screenshotUrl('https://framer.com/marketplace', 900, 600),
    logo: faviconUrl('framer.com'),
    url: 'https://framer.com/marketplace',
    author: {
      name: 'Osh Alchemy',
      avatar: avatarUrl('Osh Alchemy')
    },
    rating: 4.9,
    sales: 1240,
    tags: ['SaaS', 'Conversion', 'Framer'],
    isNew: true,
  },
  {
    id: 'm2',
    title: 'Atomik Design System',
    description: 'The ultimate design system for Figma, used by over 10,000 designers.',
    price: '$129.00',
    category: 'Figma Templates',
    image: screenshotUrl('https://figma.com/community', 900, 600),
    logo: faviconUrl('figma.com'),
    url: 'https://figma.com/community',
    author: {
      name: 'DesignStork',
      avatar: avatarUrl('DesignStork')
    },
    rating: 4.9,
    sales: 15000,
    tags: ['Design System', 'Figma', 'UI Kit'],
  },
  {
    id: 'm3',
    title: 'Aura UI Kit',
    description: 'Modern and clean UI kit for mobile and web apps.',
    price: '$59.00',
    category: 'UI Kits',
    image: screenshotUrl('https://ui.shadcn.com', 900, 600),
    logo: faviconUrl('ui.shadcn.com'),
    url: 'https://ui.shadcn.com',
    author: {
      name: 'PixelPerfect',
      avatar: avatarUrl('PixelPerfect')
    },
    rating: 4.8,
    sales: 3200,
    tags: ['UI Kit', 'Mobile', 'Figma'],
    isNew: true,
  },
  {
    id: 'm4',
    title: 'Helvetica Pro Pack',
    description: 'The complete Helvetica family for professional design.',
    price: '$249.00',
    category: 'Fonts',
    image: screenshotUrl('https://www.monotype.com', 900, 600),
    logo: faviconUrl('monotype.com'),
    url: 'https://www.monotype.com',
    author: {
      name: 'Monotype',
      avatar: avatarUrl('Monotype')
    },
    rating: 4.9,
    sales: 500,
    tags: ['Typography', 'Pro', 'Classic'],
  },
  {
    id: 'm5',
    title: 'Abstract 3D Pack',
    description: 'High-resolution 3D illustrations for your next landing page.',
    price: '$39.00',
    category: 'Illustrations',
    image: screenshotUrl('https://spline.design', 900, 600),
    logo: faviconUrl('spline.design'),
    url: 'https://spline.design',
    author: {
      name: 'VoxelStudio',
      avatar: avatarUrl('VoxelStudio')
    },
    rating: 4.7,
    sales: 1800,
    tags: ['3D', 'Abstract', 'Web'],
    isNew: true,
  },
  {
    id: 'm6',
    title: 'SaaS Pro Template',
    description: 'Professional SaaS landing page template built with Framer.',
    price: '$49.00',
    category: 'Framer Templates',
    image: screenshotUrl('https://framer.com/templates', 900, 600),
    logo: faviconUrl('framer.com'),
    url: 'https://framer.com/templates',
    author: {
      name: 'FramerBite',
      avatar: avatarUrl('FramerBite')
    },
    rating: 4.8,
    sales: 2100,
    tags: ['SaaS', 'Framer', 'Landing Page'],
  },
  {
    id: 'm7',
    title: 'Humaaan Characters',
    description: 'Flat illustration pack of diverse people and characters.',
    price: 'Free',
    category: 'Illustrations',
    image: screenshotUrl('https://humaaans.com', 900, 600),
    logo: faviconUrl('humaaans.com'),
    url: 'https://humaaans.com',
    author: {
      name: 'Pablo Stanley',
      avatar: avatarUrl('Pablo Stanley')
    },
    rating: 4.9,
    sales: 45000,
    tags: ['Characters', 'Free', 'Community'],
  },
  {
    id: 'm8',
    title: 'Inter Pro Typography',
    description: 'Enhanced Inter font family with exclusive weights and styles.',
    price: '$29.00',
    category: 'Fonts',
    image: screenshotUrl('https://rsms.me/inter/', 900, 600),
    logo: faviconUrl('rsms.me'),
    url: 'https://rsms.me/inter/',
    author: {
      name: 'Inter Studio',
      avatar: avatarUrl('Inter Studio')
    },
    rating: 4.8,
    sales: 12000,
    tags: ['Typography', 'Inter', 'Web'],
  },
  {
    id: 'm9',
    title: 'Modern WordPress Theme',
    description: 'Fully responsive, SEO-optimized theme for modern blogs and portfolios.',
    price: '$49.00',
    category: 'Wordpress Themes',
    image: screenshotUrl('https://wordpress.org/themes/', 900, 600),
    logo: faviconUrl('wordpress.org'),
    url: 'https://wordpress.org/themes/',
    author: {
      name: 'ThemeFlow',
      avatar: avatarUrl('ThemeFlow')
    },
    rating: 4.9,
    sales: 850,
    tags: ['WordPress', 'SEO', 'Responsive'],
    isNew: true,
  },
  {
    id: 'm10',
    title: 'Tailwind Mastery Kit',
    description: 'Comprehensive UI kit built with pure Tailwind CSS and React.',
    price: '$79.00',
    category: 'Tailwind UI Kits',
    image: screenshotUrl('https://tailwindcss.com', 900, 600),
    logo: faviconUrl('tailwindcss.com'),
    url: 'https://tailwindcss.com',
    author: {
      name: 'TailwindExpert',
      avatar: avatarUrl('TailwindExpert')
    },
    rating: 5.0,
    sales: 2400,
    tags: ['Tailwind', 'React', 'UI Kits'],
    isNew: true,
  },
  {
    id: 'm11',
    title: 'Nexus Design System',
    description: 'The most comprehensive design system for enterprise products.',
    price: '$149.00',
    category: 'Design Systems',
    image: screenshotUrl('https://radix-ui.com', 900, 600),
    logo: faviconUrl('radix-ui.com'),
    url: 'https://radix-ui.com',
    author: {
      name: 'NexusLab',
      avatar: avatarUrl('NexusLab')
    },
    rating: 4.9,
    sales: 1100,
    tags: ['Enterprise', 'Figma', 'System'],
  },
  {
    id: 'm12',
    title: 'Linear Icon Library',
    description: '3,000+ pixel-perfect mini icons for web and mobile apps.',
    price: '$25.00',
    category: 'Icon Library',
    image: screenshotUrl('https://lucide.dev', 900, 600),
    logo: faviconUrl('lucide.dev'),
    url: 'https://lucide.dev',
    author: {
      name: 'Iconic',
      avatar: avatarUrl('Iconic')
    },
    rating: 4.8,
    sales: 5600,
    tags: ['Icons', 'Library', 'SVG'],
    isNew: true,
  },
  {
    id: 'm13',
    title: 'SEO Power Plugin',
    description: 'Automate your SEO optimization with AI-powered keyword analysis.',
    price: '$39.00',
    category: 'Plugins',
    image: screenshotUrl('https://yoast.com', 900, 600),
    logo: faviconUrl('yoast.com'),
    url: 'https://yoast.com',
    author: {
      name: 'PluginPro',
      avatar: avatarUrl('PluginPro')
    },
    rating: 4.7,
    sales: 3100,
    tags: ['SEO', 'AI', 'WordPress'],
  },
  ...EXTRA_MARKETPLACE_ITEMS,
];


export const ARTICLES: Article[] = [
  {
    id: 'a1',
    title: 'The Future of Generative AI in 2026',
    subtitle: 'How AI is reshaping the creative landscape and beyond.',
    content: 'Generative AI has evolved rapidly over the past few years. In 2026, we are seeing a shift from simple content generation to complex problem-solving and autonomous agents...',
    author: {
      name: 'Sarah Chen',
      avatar: avatarUrl('Sarah Chen'),
      role: 'AI Researcher',
    },
    date: 'March 28, 2026',
    readTime: '8 min read',
    category: 'Trends',
    image: screenshotUrl('https://www.anthropic.com', 1200, 675),
    tags: ['AI', 'Future', 'Technology'],
  },
  {
    id: 'a2',
    title: 'Mastering Prompt Engineering',
    subtitle: 'Advanced techniques for getting the best out of LLMs.',
    content: 'Prompt engineering is more than just asking questions. It is about understanding the underlying architecture of models and providing the right context and constraints...',
    author: {
      name: 'Alex Rivera',
      avatar: avatarUrl('Alex Rivera'),
      role: 'Prompt Engineer',
    },
    date: 'March 25, 2026',
    readTime: '12 min read',
    category: 'Tutorial',
    image: screenshotUrl('https://docs.anthropic.com', 1200, 675),
    tags: ['Prompt Engineering', 'LLM', 'Tutorial'],
  },
  ...EXTRA_ARTICLES,
];

export const COLLECTIONS: Collection[] = CSV_COLLECTIONS;

export const COUPONS: Coupon[] = CSV_COUPONS;

export {
  SKILLS,
  AGENTS,
  MCP_SERVERS,
  TEMPLATES,
  PROMPTS,
  DESIGN_MD_ITEMS,
  loadAllCsvSkills,
  TOTAL_SKILLS_COUNT,
  TOTAL_MCP_COUNT,
  SKILL_CATEGORIES_ORDER,
  SKILL_USE_CASES_ORDER,
  MCP_USE_CASES_ORDER,
} from './data/ecosystemData';
