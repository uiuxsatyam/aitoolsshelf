import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  FileCode2,
  Heart,
  Layers,
  ListChecks,
  Search,
  Server,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Tag,
  Terminal,
  Wand2,
  X,
  Zap,
} from 'lucide-react';
import type { MarketplaceCategory, MarketplaceItem } from '../types';
import {
  faviconUrl,
  handleCoverError,
  handleLogoError,
} from '../utils/media';
import {
  AI_MARKETPLACE_CATEGORIES,
  CLASSIC_MARKETPLACE_CATEGORIES,
} from '../data/marketplaceAiData';

type FocusTab =
  | 'all'
  | 'ai-tools-templates'
  | 'bullets-prompts'
  | 'skills-mcp'
  | 'classic';

type PriceFilter = 'all' | 'free' | 'paid';

const STACK_FILTERS = [
  'All Stacks',
  'Claude',
  'Cursor',
  'ChatGPT',
  'MCP',
  'Notion',
  'Next.js / React',
  'Figma',
] as const;

const FOCUS_TABS: { id: FocusTab; label: string }[] = [
  { id: 'all', label: 'AI Priority' },
  { id: 'ai-tools-templates', label: 'AI Tools & Templates' },
  { id: 'bullets-prompts', label: 'Bullet Points & Prompts' },
  { id: 'skills-mcp', label: 'Skills & MCP Kits' },
  { id: 'classic', label: 'Design & Classic Assets' },
];

const CATEGORY_DESCRIPTIONS: Partial<Record<MarketplaceCategory, string>> = {
  'AI Tools & Bundles':
    'Agent workbenches, eval harnesses, voice-to-PRD copilots, and production AI toolkits.',
  'AI Templates':
    'Streaming AI SaaS starters, RAG citation apps, Remotion video kits, and Notion AI OS builds.',
  'AI Bullet Points':
    'Metric-first resume bullets, investor pitch slide bullets, PRD specs, and outbound matrices.',
  'AI Skills':
    'Drop-in SKILL.md modules teaching Claude Code, Cursor, and Antigravity taste and rigor.',
  'AI Prompts & Systems':
    'Structured JSON prompts, .cursorrules architectures, SQL suites, and launch copy systems.',
  'MCP & Agent Kits':
    'Model Context Protocol servers, OAuth tool integrations, and multi-agent swarm workflows.',
};

const getCategoryIcon = (category: MarketplaceCategory) => {
  switch (category) {
    case 'AI Tools & Bundles':
      return <Bot className="w-4 h-4 text-primary" />;
    case 'AI Templates':
      return <Sparkles className="w-4 h-4 text-primary" />;
    case 'AI Bullet Points':
      return <ListChecks className="w-4 h-4 text-primary" />;
    case 'AI Skills':
      return <Wand2 className="w-4 h-4 text-primary" />;
    case 'AI Prompts & Systems':
      return <Terminal className="w-4 h-4 text-primary" />;
    case 'MCP & Agent Kits':
      return <Server className="w-4 h-4 text-primary" />;
    default:
      return <Layers className="w-4 h-4 text-text-secondary" />;
  }
};

const isAiCategory = (category: MarketplaceCategory) =>
  AI_MARKETPLACE_CATEGORIES.includes(category);

const matchesStackFilter = (item: MarketplaceItem, stack: string) => {
  if (stack === 'All Stacks') return true;
  const haystack = [
    item.title,
    item.description,
    item.format ?? '',
    ...(item.tags ?? []),
    ...(item.compatibility ?? []),
  ]
    .join(' ')
    .toLowerCase();

  if (stack === 'Next.js / React') {
    return haystack.includes('next') || haystack.includes('react');
  }
  return haystack.includes(stack.toLowerCase());
};

const MarketplaceProductCard: React.FC<{
  item: MarketplaceItem;
  isWishlisted: boolean;
  onToggleWishlist: (e: React.MouseEvent, id: string) => void;
  onSelect: (item: MarketplaceItem) => void;
}> = ({ item, isWishlisted, onToggleWishlist, onSelect }) => {
  const isFree = item.price.toLowerCase() === 'free';
  const aiFocused = Boolean(item.isAiCore || isAiCategory(item.category));
  const logoSrc = item.logo || faviconUrl(item.url || item.author.name);

  return (
    <article
      onClick={() => onSelect(item)}
      className="tech-card group/item cursor-pointer rounded-2xl flex flex-col justify-between"
    >
      {/* Clean unobstructed cover media */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-white/5 border-b border-white/5">
        <img
          src={item.image}
          loading="lazy"
          decoding="async"
          alt={item.title}
          referrerPolicy="no-referrer"
          onError={(e) => handleCoverError(e, logoSrc)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover/item:scale-[1.03]"
        />
        <button
          type="button"
          aria-label={isWishlisted ? `Remove ${item.title} from wishlist` : `Save ${item.title} to wishlist`}
          onClick={(e) => onToggleWishlist(e, item.id)}
          className={`absolute top-2.5 right-2.5 w-7 h-7 rounded-full flex items-center justify-center border transition-colors z-20 ${
            isWishlisted
              ? 'bg-red-500 text-white border-red-500'
              : 'bg-black/75 text-white border-white/15 hover:bg-primary hover:border-primary'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Metadata cleanly organized below the cover */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className={`text-[11px] font-semibold truncate ${
                  aiFocused ? 'text-primary' : 'text-text-secondary'
                }`}
              >
                {item.category}
              </span>
              {item.isNew && (
                <span className="px-1.5 py-0.5 rounded bg-primary/15 text-primary text-[9px] font-bold uppercase tracking-wider shrink-0">
                  New
                </span>
              )}
            </div>
            <span
              className={`text-xs sm:text-sm font-bold shrink-0 ${
                isFree ? 'text-emerald-400' : 'text-white'
              }`}
            >
              {item.price}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <img
              src={logoSrc}
              alt={`${item.title} logo`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={(e) => handleLogoError(e, item.title, item.url || item.author.name)}
              className="w-7 h-7 rounded-lg object-cover border border-white/10 bg-white/5 shrink-0"
            />
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-white group-hover/item:text-primary transition-colors line-clamp-1">
                {item.title}
              </h3>
              {item.format && (
                <p className="text-[10px] font-mono text-text-secondary truncate">{item.format}</p>
              )}
            </div>
          </div>
          <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="space-y-2.5">
          {(item.compatibility?.length || item.tags?.length || item.sampleBullets?.length) && (
            <div className="flex flex-wrap items-center gap-1">
              {(item.compatibility ?? item.tags).slice(0, 3).map((stack) => (
                <span
                  key={stack}
                  className="px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[10px] font-medium text-text-secondary"
                >
                  {stack}
                </span>
              ))}
              {item.sampleBullets && item.sampleBullets.length > 0 && (
                <span className="px-1.5 py-0.5 rounded bg-primary/10 border border-primary/20 text-[10px] font-semibold text-primary">
                  {item.sampleBullets.length} bullets
                </span>
              )}
            </div>
          )}

          <div className="flex items-center justify-between pt-2.5 border-t border-white/5 text-[11px] text-text-secondary">
            <div className="flex items-center gap-1.5 min-w-0">
              <img
                src={item.author.avatar}
                loading="lazy"
                decoding="async"
                alt={item.author.name}
                referrerPolicy="no-referrer"
                className="w-4 h-4 rounded-full border border-white/10 shrink-0"
              />
              <span className="truncate font-medium group-hover/item:text-white transition-colors">
                {item.author.name}
              </span>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="flex items-center gap-0.5 font-semibold text-white">
                <Star className="w-3 h-3 text-secondary fill-current" />
                {item.rating.toFixed(1)}
              </span>
              <span>{item.sales.toLocaleString()} sales</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export const MarketplacePage: React.FC<{
  items: MarketplaceItem[];
  onSelectItem: (item: MarketplaceItem) => void;
  wishlist: string[];
  onToggleWishlist: (e: React.MouseEvent, id: string) => void;
  setIsSubmitModalOpen: (open: boolean) => void;
  setModalType: (type: 'submission' | 'coupon') => void;
}> = ({
  items,
  onSelectItem,
  wishlist,
  onToggleWishlist,
  setIsSubmitModalOpen,
  setModalType,
}) => {
  const [focusTab, setFocusTab] = useState<FocusTab>('all');
  const [selectedCategory, setSelectedCategory] = useState<MarketplaceCategory | 'All'>('All');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [stackFilter, setStackFilter] = useState<string>('All Stacks');
  const [localQuery, setLocalQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
  const [copiedBulletId, setCopiedBulletId] = useState<string | null>(null);

  const aiCoreItems = useMemo(
    () => items.filter((item) => item.isAiCore || isAiCategory(item.category)),
    [items]
  );

  const bulletSampleItems = useMemo(
    () => items.filter((item) => item.category === 'AI Bullet Points' && item.sampleBullets?.length),
    [items]
  );

  const spotlightPair = useMemo(() => {
    const picks = [
      items.find((i) => i.id === 'ai-m1'),
      items.find((i) => i.id === 'ai-m10'),
    ].filter((x): x is MarketplaceItem => Boolean(x));
    return picks.length === 2 ? picks : items.slice(0, 2);
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (priceFilter === 'free' && item.price.toLowerCase() !== 'free') return false;
      if (priceFilter === 'paid' && item.price.toLowerCase() === 'free') return false;
      if (!matchesStackFilter(item, stackFilter)) return false;

      if (focusTab === 'ai-tools-templates') {
        if (!['AI Tools & Bundles', 'AI Templates'].includes(item.category)) return false;
      } else if (focusTab === 'bullets-prompts') {
        if (!['AI Bullet Points', 'AI Prompts & Systems'].includes(item.category)) return false;
      } else if (focusTab === 'skills-mcp') {
        if (!['AI Skills', 'MCP & Agent Kits'].includes(item.category)) return false;
      } else if (focusTab === 'classic') {
        if (isAiCategory(item.category)) return false;
      }

      if (!q) return true;
      const haystack = [
        item.title,
        item.description,
        item.category,
        item.author.name,
        item.format ?? '',
        ...(item.tags ?? []),
        ...(item.compatibility ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [items, selectedCategory, priceFilter, stackFilter, focusTab, localQuery]);

  const visibleAiCategories = useMemo(
    () =>
      AI_MARKETPLACE_CATEGORIES.filter((cat) =>
        filteredItems.some((item) => item.category === cat)
      ),
    [filteredItems]
  );

  const visibleClassicCategories = useMemo(
    () =>
      CLASSIC_MARKETPLACE_CATEGORIES.filter((cat) =>
        filteredItems.some((item) => item.category === cat)
      ),
    [filteredItems]
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<MarketplaceCategory, number>();
    for (const item of items) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return counts;
  }, [items]);

  const handleCopySample = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedBulletId(id);
    setTimeout(() => setCopiedBulletId(null), 1800);
  };

  const resetFilters = () => {
    setFocusTab('all');
    setSelectedCategory('All');
    setPriceFilter('all');
    setStackFilter('All Stacks');
    setLocalQuery('');
  };

  const hasActiveFilter =
    focusTab !== 'all' ||
    selectedCategory !== 'All' ||
    priceFilter !== 'all' ||
    stackFilter !== 'All Stacks' ||
    localQuery.trim().length > 0;

  return (
    <div className="space-y-12 pb-20 pt-4 sm:pt-6">
      {/* AI-Focused Hero Section (Cobalt Blue Showcase Banner + Clean White Cards) */}
      <section className="blue-banner-surface relative p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#2B6BFF] via-[#1D68FF] to-[#3B5BDB] overflow-hidden shadow-[0_20px_50px_-15px_rgba(29,104,255,0.3)]">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5 text-left">
            <h1 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight leading-[1.08]">
              AI Marketplace for Tools, Templates, Bullet Points &amp; Skills
            </h1>
            <p className="text-base sm:text-lg text-blue-100 max-w-2xl leading-relaxed">
              Source ready-to-run AI bundles, streaming app templates, executive AI bullet point engines, SKILL.md packs, and MCP server kits — alongside curated design systems and UI assets.
            </p>

            {/* Quick Priority Stats Row (inline metadata) */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-blue-100 pt-1">
              <span className="flex items-center gap-2 font-semibold text-white">
                <Bot className="w-4 h-4 text-white" />
                {aiCoreItems.length} AI-Native Packs
              </span>
              <span className="flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-blue-100" />
                {categoryCounts.get('AI Bullet Points') ?? 0} Bullet Point Engines
              </span>
              <span className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-100" />
                {items.length} Total Listings
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  resetFilters();
                  document.getElementById('ai-core-shelves')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-full bg-white text-blue-950 font-bold text-sm hover:bg-blue-50 transition-colors flex items-center gap-2 shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-[#1D68FF]" />
                Explore AI Core
              </button>
              <button
                type="button"
                onClick={() => {
                  setModalType('submission');
                  setIsSubmitModalOpen(true);
                }}
                className="px-6 py-3 rounded-full bg-white/10 border border-white/40 text-white font-semibold text-sm hover:bg-white/20 transition-colors flex items-center gap-2"
              >
                <Zap className="w-4 h-4 text-white" />
                Submit AI Product
              </button>
            </div>
          </div>

          {/* Clean White Spotlight Cards inside Cobalt Banner */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
            {spotlightPair.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="banner-inner-card group/spot cursor-pointer rounded-2xl bg-white border border-white/20 overflow-hidden shadow-lg hover:-translate-y-1 transition-transform flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 border-b border-slate-200">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    onError={(e) => handleCoverError(e, item.logo)}
                    className="w-full h-full object-cover group-hover/spot:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#1D68FF] truncate">
                      {item.category}
                    </span>
                    <span className="text-xs font-bold text-slate-900">{item.price}</span>
                  </div>
                  <h2 className="text-sm font-bold text-slate-900 group-hover/spot:text-[#1D68FF] transition-colors line-clamp-1">
                    {item.title}
                  </h2>
                  <p className="text-[11px] text-slate-500 line-clamp-1">
                    {item.format ?? item.author.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI-First Focus Switcher & Live Filter Controls */}
      <section className="space-y-4">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          {/* AI Priority Mode Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {FOCUS_TABS.map((tab) => {
              const active = focusTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setFocusTab(tab.id);
                    setSelectedCategory('All');
                  }}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap border transition-colors ${
                    active
                      ? 'bg-primary text-white border-primary'
                      : 'bg-white/5 text-text-secondary border-white/10 hover:text-white hover:border-white/20'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Search + Stack + Price Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-none sm:w-64">
              <Search className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder="Search AI tools, bullets, skills..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white placeholder:text-text-secondary focus:border-primary outline-none transition-colors"
              />
              {localQuery && (
                <button
                  type="button"
                  aria-label="Clear marketplace search"
                  onClick={() => setLocalQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-secondary hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <select
              aria-label="Filter by AI stack"
              value={stackFilter}
              onChange={(e) => setStackFilter(e.target.value)}
              className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white outline-none focus:border-primary cursor-pointer"
            >
              {STACK_FILTERS.map((stack) => (
                <option key={stack} value={stack} className="bg-[#0A0A0A] text-white">
                  {stack}
                </option>
              ))}
            </select>

            <div className="flex items-center rounded-xl bg-white/5 border border-white/10 p-0.5">
              {(['all', 'free', 'paid'] as PriceFilter[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setPriceFilter(mode)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                    priceFilter === mode
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-white'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Direct Category Pills (AI Core listed first, Classic right after) */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`category-pill text-xs ${selectedCategory === 'All' ? 'active' : ''}`}
          >
            All Categories ({items.length})
          </button>
          {AI_MARKETPLACE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setFocusTab('all');
              }}
              className={`category-pill text-xs flex items-center gap-1.5 ${
                selectedCategory === cat ? 'active' : ''
              }`}
            >
              <Sparkles className="w-3 h-3 text-primary" />
              {cat} ({categoryCounts.get(cat) ?? 0})
            </button>
          ))}
          {CLASSIC_MARKETPLACE_CATEGORIES.filter((c) => (categoryCounts.get(c) ?? 0) > 0).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setFocusTab('all');
                }}
                className={`category-pill text-xs ${selectedCategory === cat ? 'active' : ''}`}
              >
                {cat} ({categoryCounts.get(cat) ?? 0})
              </button>
            )
          )}
        </div>
      </section>

      {/* Live AI Bullet Points Preview Workbench (shown on AI Priority / Bullet Points & Prompts) */}
      {(focusTab === 'all' || focusTab === 'bullets-prompts') &&
        selectedCategory === 'All' &&
        !localQuery &&
        stackFilter === 'All Stacks' &&
        bulletSampleItems.length > 0 && (
          <section className="rounded-2xl border border-white/10 bg-[#0A0A0A] p-5 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <ListChecks className="w-4 h-4 text-primary" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
                    AI Bullet Points — Live Sample Formulas
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-text-secondary">
                  Copy metric-anchored AI bullet points ready for resumes, pitch decks, PRDs, and customer case studies.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCategory('AI Bullet Points')}
                className="text-xs sm:text-sm font-semibold text-primary hover:underline flex items-center gap-1.5 self-start sm:self-auto"
              >
                Browse all {bulletSampleItems.length} bullet packs
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {bulletSampleItems.slice(0, 3).map((pack) => {
                const sample = pack.sampleBullets?.[0] ?? '';
                const isCopied = copiedBulletId === pack.id;
                return (
                  <div
                    key={pack.id}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectItem(pack)}
                          className="text-sm font-bold text-white hover:text-primary transition-colors text-left line-clamp-1"
                        >
                          {pack.title}
                        </button>
                        <span className="text-xs font-bold text-primary shrink-0">{pack.price}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed rounded-lg bg-white/5 border border-white/10 p-3">
                        &ldquo;{sample}&rdquo;
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <button
                        type="button"
                        onClick={() => handleCopySample(pack.id, sample)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-primary transition-colors"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            Copied bullet
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy sample bullet
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectItem(pack)}
                        className="text-xs font-medium text-text-secondary hover:text-white transition-colors"
                      >
                        Open pack →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

      {/* Empty State when filters match nothing */}
      {filteredItems.length === 0 && (
        <div className="rounded-2xl border border-white/10 bg-card p-10 text-center space-y-4">
          <p className="text-lg font-bold text-white">No marketplace products match those filters</p>
          <p className="text-sm text-text-secondary max-w-md mx-auto">
            Try clearing your search query or switching back to AI Priority to view all AI tools, templates, bullet points, skills, and design kits.
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              Reset Marketplace Filters
            </button>
          )}
        </div>
      )}

      {/* TIER 1: AI-First Marketplace Shelves */}
      {visibleAiCategories.length > 0 && (
        <div id="ai-core-shelves" className="space-y-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
                AI-Native Tools, Templates, Bullet Points &amp; Skills
              </h2>
              <p className="text-sm text-text-secondary mt-1">
                Prioritized packs built directly for modern AI coding agents, LLM pipelines, and daily AI workflows.
              </p>
            </div>
            <span className="text-xs font-semibold text-primary">
              {visibleAiCategories.reduce(
                (acc, cat) => acc + filteredItems.filter((i) => i.category === cat).length,
                0
              )}{' '}
              AI-first listings
            </span>
          </div>

          {visibleAiCategories.map((category) => {
            const categoryItems = filteredItems.filter((item) => item.category === category);
            const isExpanded =
              Boolean(expandedCategories[category]) ||
              selectedCategory === category ||
              focusTab !== 'all';
            const visibleList = isExpanded ? categoryItems : categoryItems.slice(0, 4);

            return (
              <section key={category} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        {getCategoryIcon(category)}
                      </div>
                      <h3 className="text-2xl font-bold font-display text-white tracking-tight">
                        {category}
                      </h3>
                      <span className="text-xs font-semibold text-text-secondary">
                        ({categoryItems.length})
                      </span>
                    </div>
                    <p className="text-text-secondary text-sm sm:ml-10">
                      {CATEGORY_DESCRIPTIONS[category] ??
                        `Curated ${category.toLowerCase()} for AI workflows.`}
                    </p>
                  </div>
                  {categoryItems.length > 4 && selectedCategory === 'All' && focusTab === 'all' && (
                    <button
                      type="button"
                      className="flex items-center gap-1.5 text-sm font-semibold text-text-secondary hover:text-white transition-colors self-start sm:self-auto"
                      onClick={() =>
                        setExpandedCategories((prev) => ({
                          ...prev,
                          [category]: !prev[category],
                        }))
                      }
                    >
                      {isExpanded ? 'Show less' : `View all (${categoryItems.length})`}
                      <ArrowRight
                        className={`w-4 h-4 transition-transform ${isExpanded ? '-rotate-90' : ''}`}
                      />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {visibleList.map((item) => (
                    <MarketplaceProductCard
                      key={item.id}
                      item={item}
                      isWishlisted={wishlist.includes(item.id)}
                      onToggleWishlist={onToggleWishlist}
                      onSelect={onSelectItem}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* TIER 2: Design Systems, UI Kits & Classic Assets ("keep the rest of the things") */}
      {visibleClassicCategories.length > 0 && (
        <div className="space-y-14 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
                Design Systems, UI Kits &amp; Classic Assets
              </h2>
              <p className="text-sm text-text-secondary mt-1">
                Framer templates, Figma systems, Tailwind kits, boilerplates, fonts, icons, courses, and digital assets.
              </p>
            </div>
            <span className="text-xs font-semibold text-text-secondary">
              {visibleClassicCategories.reduce(
                (acc, cat) => acc + filteredItems.filter((i) => i.category === cat).length,
                0
              )}{' '}
              classic listings
            </span>
          </div>

          {visibleClassicCategories.map((category) => {
            const categoryItems = filteredItems.filter((item) => item.category === category);
            const isExpanded =
              Boolean(expandedCategories[category]) || selectedCategory === category;
            const visibleList = isExpanded ? categoryItems : categoryItems.slice(0, 4);

            return (
              <section key={category} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                        <Layers className="w-4 h-4 text-text-secondary" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight">
                        {category}
                      </h3>
                      <span className="text-xs font-semibold text-text-secondary">
                        ({categoryItems.length})
                      </span>
                    </div>
                  </div>
                  {categoryItems.length > 4 && selectedCategory === 'All' && (
                    <button
                      type="button"
                      className="flex items-center gap-1.5 text-sm font-semibold text-text-secondary hover:text-white transition-colors self-start sm:self-auto"
                      onClick={() =>
                        setExpandedCategories((prev) => ({
                          ...prev,
                          [category]: !prev[category],
                        }))
                      }
                    >
                      {isExpanded ? 'Show less' : `View all (${categoryItems.length})`}
                      <ArrowRight
                        className={`w-4 h-4 transition-transform ${isExpanded ? '-rotate-90' : ''}`}
                      />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {visibleList.map((item) => (
                    <MarketplaceProductCard
                      key={item.id}
                      item={item}
                      isWishlisted={wishlist.includes(item.id)}
                      onToggleWishlist={onToggleWishlist}
                      onSelect={onSelectItem}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const MarketplaceItemDetail: React.FC<{
  item: MarketplaceItem;
  allItems: MarketplaceItem[];
  wishlist: string[];
  onToggleWishlist: (e: React.MouseEvent, id: string) => void;
  onSelectItem: (item: MarketplaceItem) => void;
  onBack: () => void;
}> = ({ item, allItems, wishlist, onToggleWishlist, onSelectItem, onBack }) => {
  const isWishlisted = wishlist.includes(item.id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [acquiredNotice, setAcquiredNotice] = useState(false);

  const relatedItems = useMemo(() => {
    return allItems
      .filter((other) => other.id !== item.id)
      .sort((a, b) => {
        const aSame = a.category === item.category ? 1 : 0;
        const bSame = b.category === item.category ? 1 : 0;
        return bSame - aSame || b.sales - a.sales;
      })
      .slice(0, 4);
  }, [allItems, item]);

  const handleCopyText = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handlePrimaryAction = () => {
    if (item.url) {
      window.open(item.url, '_blank', 'noopener,noreferrer');
    } else {
      setAcquiredNotice(true);
      setTimeout(() => setAcquiredNotice(false), 3000);
    }
  };

  const deliverables = item.highlights?.length
    ? item.highlights
    : [
        'Complete source files and modular deliverables',
        'Commercial usage rights with lifetime updates',
        'Clean documentation ready for rapid setup',
      ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="space-y-12 pb-16 pt-2"
    >
      {/* Top Bar above cover image */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Marketplace
        </button>
        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-text-secondary">
          <span className="hover:text-white cursor-pointer transition-colors" onClick={onBack}>
            Marketplace
          </span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-primary">{item.category}</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-white truncate max-w-[200px] sm:max-w-xs">{item.title}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          {/* Clean Uncropped Cover Image */}
          <div className="detail-media-frame rounded-3xl overflow-hidden border border-white/10 bg-[#070B14]/60 p-2 sm:p-3 flex items-center justify-center">
            <img
              src={item.image}
              alt={item.title}
              referrerPolicy="no-referrer"
              onError={(e) => handleCoverError(e, item.logo)}
              className="w-full h-auto max-h-[420px] object-contain rounded-2xl"
            />
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3.5 py-1 rounded-full bg-primary/15 border border-primary/25 text-xs font-bold text-primary">
                {item.category}
              </span>
              {item.format && (
                <span className="px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-white inline-flex items-center gap-1.5">
                  <FileCode2 className="w-3.5 h-3.5 text-primary" />
                  {item.format}
                </span>
              )}
              {item.tags?.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3.5">
              <img
                src={item.logo || faviconUrl(item.url || item.author.name)}
                alt={`${item.title} logo`}
                referrerPolicy="no-referrer"
                onError={(e) => handleLogoError(e, item.title, item.url || item.author.name)}
                className="w-11 h-11 rounded-xl border border-white/10 bg-white/5 object-cover shrink-0"
              />
              <h1 className="text-3xl sm:text-5xl font-bold text-white font-display leading-tight">
                {item.title}
              </h1>
            </div>
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Compatibility Stack Row */}
          {item.compatibility && item.compatibility.length > 0 && (
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                Compatible AI Models &amp; Tools
              </h2>
              <div className="flex flex-wrap gap-2">
                {item.compatibility.map((stack) => (
                  <span
                    key={stack}
                    className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-white"
                  >
                    {stack}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* What's Included Deliverables */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" />
              What&apos;s Included
            </h2>
            <ul className="space-y-3">
              {deliverables.map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm text-text-secondary">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive AI Bullet Point / Prompt Samples */}
          {item.sampleBullets && item.sampleBullets.length > 0 && (
            <div className="rounded-2xl border border-primary/25 bg-primary/[0.04] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <ListChecks className="w-4 h-4 text-primary" />
                  Sample AI Bullet Points &amp; Rules
                </h2>
                <button
                  type="button"
                  onClick={() => handleCopyText('all', item.sampleBullets!.join('\n'))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary/90 transition-colors"
                >
                  {copiedKey === 'all' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied all
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy all samples
                    </>
                  )}
                </button>
              </div>
              <div className="space-y-2.5">
                {item.sampleBullets.map((bullet, idx) => (
                  <div
                    key={idx}
                    className="flex items-start justify-between gap-3 rounded-xl bg-card border border-white/10 p-3.5"
                  >
                    <p className="text-sm text-white leading-relaxed">{bullet}</p>
                    <button
                      type="button"
                      aria-label={`Copy sample ${idx + 1}`}
                      onClick={() => handleCopyText(`b-${idx}`, bullet)}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-text-secondary hover:text-white transition-colors shrink-0"
                    >
                      {copiedKey === `b-${idx}` ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/5">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                Rating
              </p>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-secondary fill-current" />
                <span className="text-2xl font-bold text-white">{item.rating.toFixed(1)}</span>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                Sales
              </p>
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <span className="text-2xl font-bold text-white">{item.sales.toLocaleString()}</span>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                Category
              </p>
              <div className="flex items-center gap-2">
                <Tag className="w-5 h-5 text-secondary" />
                <span className="text-lg font-bold text-white truncate">{item.category}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Purchase / Access Card */}
        <div>
          <div className="p-6 sm:p-8 rounded-3xl bg-card border border-white/10 space-y-6 lg:sticky lg:top-24">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                License Price
              </p>
              <p className="text-4xl font-bold text-white">{item.price}</p>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={handlePrimaryAction}
                className="w-full py-4 rounded-xl bg-primary text-white font-bold text-base hover:bg-primary/90 transition-colors flex items-center justify-center gap-2.5"
              >
                {item.url ? (
                  <>
                    <ExternalLink className="w-5 h-5" />
                    {item.price.toLowerCase() === 'free' ? 'Access Official Pack' : 'Get Pack Online'}
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    {item.price.toLowerCase() === 'free' ? 'Download Free Pack' : 'Get Instant Access'}
                  </>
                )}
              </button>

              {acquiredNotice && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-400">
                  Added to your ToolShelf download queue — check your saved items to launch or copy templates.
                </div>
              )}

              <button
                type="button"
                onClick={(e) => onToggleWishlist(e, item.id)}
                className={`w-full py-3.5 rounded-xl border font-semibold text-sm transition-colors flex items-center justify-center gap-2 ${
                  isWishlisted
                    ? 'bg-red-500/15 border-red-500/40 text-red-400'
                    : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                {isWishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}
              </button>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={item.author.avatar}
                  alt={item.author.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full border border-white/10"
                />
                <div>
                  <p className="text-[11px] text-text-secondary font-semibold uppercase tracking-wider">
                    Created by
                  </p>
                  <p className="text-base font-bold text-white">{item.author.name}</p>
                </div>
              </div>

              <div className="space-y-2.5 text-sm text-text-secondary">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Commercial &amp; team project license</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Lifetime model &amp; version updates</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Verified structure &amp; clean exports</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Picks */}
      {relatedItems.length > 0 && (
        <section className="space-y-6 pt-8 border-t border-white/10">
          <h2 className="text-2xl font-bold font-display text-white">Related Marketplace Packs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedItems.map((rel) => (
              <MarketplaceProductCard
                key={rel.id}
                item={rel}
                isWishlisted={wishlist.includes(rel.id)}
                onToggleWishlist={onToggleWishlist}
                onSelect={onSelectItem}
              />
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
};
