import React, { memo, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  Code2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FileCode2,
  Layers,
  LayoutTemplate,
  Plug,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Terminal,
  Wand2,
  Wrench,
  Zap,
} from 'lucide-react';
import type {
  AgentItem,
  EcosystemSectionKey,
  McpServerItem,
  PromptItem,
  SkillItem,
  TemplateItem,
  DesignMdItem,
} from '../types';
import { faviconUrl, handleCoverError, handleLogoError } from '../utils/media';

export type SelectedEcosystemItem =
  | { kind: 'skills'; item: SkillItem }
  | { kind: 'agents'; item: AgentItem }
  | { kind: 'mcp'; item: McpServerItem }
  | { kind: 'templates'; item: TemplateItem }
  | { kind: 'prompts'; item: PromptItem }
  | { kind: 'designmd'; item: DesignMdItem };

const CopyPillButton: React.FC<{
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}> = ({ text, label = 'Copy', copiedLabel = 'Copied', className = '' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
        copied
          ? 'bg-accent/20 text-accent border-accent/30'
          : 'bg-white/5 text-text-secondary border-white/10 hover:text-white hover:bg-white/10'
      } ${className}`}
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
};

interface SectionShellProps {
  badge: string;
  badgeIcon: React.ReactNode;
  title: string;
  accentWord: string;
  description: string;
  searchPlaceholder: string;
  search: string;
  onSearchChange: (val: string) => void;
  categories: string[];
  categoryCounts?: Record<string, number>;
  activeCategory: string | null;
  onSelectCategory: (cat: string | null) => void;
  useCases?: string[];
  useCaseCounts?: Record<string, number>;
  activeUseCase?: string | null;
  onSelectUseCase?: (uc: string | null) => void;
  resultCount: number;
  unitLabel: string;
  toolbar?: React.ReactNode;
  children: React.ReactNode;
}

const SectionShell: React.FC<SectionShellProps> = ({
  badge,
  badgeIcon,
  title,
  accentWord,
  description,
  searchPlaceholder,
  search,
  onSearchChange,
  categories,
  categoryCounts,
  activeCategory,
  onSelectCategory,
  useCases,
  useCaseCounts,
  activeUseCase,
  onSelectUseCase,
  resultCount,
  unitLabel,
  toolbar,
  children,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    className="space-y-8 sm:space-y-10 pb-20 pt-6"
  >
    {/* Hero Banner */}
    <div className="relative py-10 px-5 sm:py-14 sm:px-8 md:px-12 rounded-[2rem] sm:rounded-[3rem] bg-[#0A0A0A] border border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(255,107,0,0.12),transparent_50%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="space-y-5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
            {badgeIcon}
            <span>{badge}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display text-white tracking-tight leading-[1.05]">
            {title} <span className="text-primary">{accentWord}</span>
          </h1>
          <p className="text-lg text-text-secondary leading-relaxed">{description}</p>
        </div>

        <div className="w-full lg:w-96 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-text-secondary/60 focus:border-primary/40 focus:bg-white/[0.07] outline-none transition-all"
          />
        </div>
      </div>
    </div>

    {/* Optional Toolbar */}
    {toolbar}

    {/* Use Case Arrangement Strip */}
    {useCases && useCases.length > 0 && onSelectUseCase && (
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-white/5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold uppercase tracking-widest text-white">
              Arrange by Use Case
            </span>
          </div>
          {activeUseCase && (
            <button
              type="button"
              onClick={() => onSelectUseCase(null)}
              className="text-xs font-semibold text-primary hover:underline"
            >
              Clear Use Case
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectUseCase(null)}
            className={`category-pill text-xs ${!activeUseCase ? 'active' : ''}`}
          >
            All Use Cases
          </button>
          {useCases.map((uc) => (
            <button
              key={uc}
              type="button"
              onClick={() => onSelectUseCase(activeUseCase === uc ? null : uc)}
              className={`category-pill text-xs inline-flex items-center gap-1.5 ${
                activeUseCase === uc ? 'active' : ''
              }`}
            >
              <span>{uc}</span>
              {useCaseCounts?.[uc] !== undefined && (
                <span className="text-[10px] opacity-75 font-mono">
                  ({useCaseCounts[uc].toLocaleString()})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    )}

    {/* Category Pills */}
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-2.5 overflow-x-auto py-1 custom-scrollbar">
        <button
          onClick={() => onSelectCategory(null)}
          className={`category-pill ${!activeCategory ? 'active' : ''}`}
        >
          All Categories
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelectCategory(activeCategory === cat ? null : cat)}
            className={`category-pill inline-flex items-center gap-1.5 whitespace-nowrap ${
              activeCategory === cat ? 'active' : ''
            }`}
          >
            <span>{cat}</span>
            {categoryCounts?.[cat] !== undefined && (
              <span className="text-[10px] opacity-75 font-mono">
                {categoryCounts[cat].toLocaleString()}
              </span>
            )}
          </button>
        ))}
      </div>
      <span className="text-xs font-bold uppercase tracking-widest text-text-secondary">
        {resultCount.toLocaleString()} {unitLabel}
      </span>
    </div>

    {resultCount > 0 ? (
      children
    ) : (
      <div className="p-16 rounded-[2.5rem] bg-card border border-white/5 text-center space-y-3">
        <p className="text-lg font-bold text-white">No matching {unitLabel} found</p>
        <p className="text-sm text-text-secondary">
          Try clearing your search filter, use case, or choosing another category.
        </p>
      </div>
    )}
  </motion.div>
);

const matchesText = (query: string, fields: (string | string[] | undefined)[]) => {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return fields.some((field) =>
    Array.isArray(field)
      ? field.some((v) => v.toLowerCase().includes(q))
      : (field || '').toLowerCase().includes(q)
  );
};

function PaginatedGrid<T extends { id: string }>({
  items,
  renderItem,
  unitLabel,
  pageSize = 24,
}: {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  unitLabel: string;
  pageSize?: number;
}) {
  const [visibleCount, setVisibleCount] = useState(pageSize);

  useEffect(() => {
    setVisibleCount(pageSize);
  }, [items, pageSize]);

  const visibleItems = items.slice(0, visibleCount);
  const remaining = items.length - visibleItems.length;

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {visibleItems.map((item) => renderItem(item))}
      </div>
      {remaining > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + pageSize)}
            className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm font-bold text-white hover:bg-white/10 hover:border-primary/30 transition-colors"
          >
            Load {Math.min(pageSize, remaining)} more {unitLabel} ({remaining.toLocaleString()} remaining)
          </button>
          {items.length <= 240 ? (
            <button
              type="button"
              onClick={() => setVisibleCount(items.length)}
              className="px-5 py-3 rounded-2xl bg-primary/10 border border-primary/20 text-sm font-bold text-primary hover:bg-primary/20 transition-colors"
            >
              Show All ({items.length})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setVisibleCount((c) => Math.min(items.length, c + 120))}
              className="px-5 py-3 rounded-2xl bg-primary/10 border border-primary/20 text-sm font-bold text-primary hover:bg-primary/20 transition-colors"
            >
              Load +120
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// -------------------- Card Components --------------------

export const SkillCard: React.FC<{ item: SkillItem; onClick: () => void }> = memo(({ item, onClick }) => (
  <div
    onClick={onClick}
    className="tech-card rounded-2xl p-4 sm:p-5 cursor-pointer group flex flex-col justify-between gap-4"
  >
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-2.5">
        <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center overflow-hidden p-1 shrink-0">
          <img
            src={item.logo || faviconUrl(item.url || 'skills-hub.ai')}
            alt={`${item.name} logo`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={(e) => handleLogoError(e, item.name, item.url || 'skills-hub.ai')}
            className="w-full h-full rounded-lg object-cover"
          />
        </div>
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          {item.securityStatus && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-accent/15 text-accent border border-accent/25 text-[10px] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3 h-3" /> {item.securityStatus}
            </span>
          )}
          {item.isNew && (
            <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider">
              New
            </span>
          )}
          <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-semibold text-text-secondary">
            {item.category}
          </span>
        </div>
      </div>

      <div>
        <h3 className="text-base sm:text-lg font-bold text-white font-display group-hover:text-primary transition-colors line-clamp-1">
          {item.name}
        </h3>
        {item.source && (
          <p className="text-[11px] font-semibold text-primary/85 mt-0.5 truncate">
            {item.source} · {item.author}
          </p>
        )}
        <p className="text-xs text-text-secondary mt-1.5 line-clamp-2 leading-relaxed">
          {item.tagline}
        </p>
      </div>

      <div className="flex flex-wrap gap-1">
        {item.useCases?.[0] && (
          <span className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-[10px] font-semibold text-primary truncate max-w-full">
            {item.useCases[0]}
          </span>
        )}
        {item.compatibilities.slice(0, 2).map((c) => (
          <span
            key={c}
            className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[10px] font-medium text-white/80"
          >
            {c}
          </span>
        ))}
      </div>
    </div>

    <div className="space-y-3 pt-3 border-t border-white/5">
      <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/10">
        <code className="text-[11px] font-mono text-white/75 truncate">{item.installCommand}</code>
        <CopyPillButton text={item.installCommand} label="Copy" />
      </div>

      <div className="flex items-center justify-between text-[11px] text-text-secondary">
        <span className="flex items-center gap-1 text-accent font-bold">
          <Star className="w-3.5 h-3.5 fill-current" /> {item.rating}
          {item.stars && (
            <span className="text-text-secondary font-medium ml-0.5">
              ({(item.stars / 1000).toFixed(1)}k)
            </span>
          )}
        </span>
        <span className="font-mono">{item.installs.toLocaleString()} installs</span>
      </div>
    </div>
  </div>
));

export const AgentCard: React.FC<{ item: AgentItem; onClick: () => void }> = memo(({ item, onClick }) => (
  <div
    onClick={onClick}
    className="tech-card rounded-2xl p-4 sm:p-5 cursor-pointer group flex flex-col justify-between gap-4"
  >
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-2.5">
        <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center overflow-hidden p-1 shrink-0">
          <img
            src={item.logo || faviconUrl(item.url || 'github.com')}
            alt={`${item.name} logo`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={(e) => handleLogoError(e, item.name, item.url || 'github.com')}
            className="w-full h-full rounded-lg object-cover"
          />
        </div>
        <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono font-semibold text-text-secondary truncate max-w-[140px]">
          {item.model}
        </span>
      </div>

      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-primary truncate">{item.role}</p>
        <h3 className="text-base sm:text-lg font-bold text-white font-display mt-0.5 group-hover:text-primary transition-colors line-clamp-1">
          {item.name}
        </h3>
        <p className="text-xs text-text-secondary mt-1 line-clamp-2 leading-relaxed">
          {item.tagline}
        </p>
      </div>

      <div className="flex flex-wrap gap-1">
        {item.tools.slice(0, 3).map((t) => (
          <span
            key={t}
            className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[10px] font-medium text-white/80"
          >
            {t}
          </span>
        ))}
      </div>
    </div>

    <div className="flex items-center justify-between pt-3 border-t border-white/5 text-[11px]">
      <div className="flex items-center gap-2">
        <span className="px-2 py-0.5 rounded bg-accent/10 text-accent border border-accent/20 font-bold text-[10px] uppercase tracking-wider">
          {item.pricing}
        </span>
        <span className="flex items-center gap-1 text-accent font-bold">
          <Star className="w-3 h-3 fill-current" /> {item.rating}
        </span>
      </div>
      <span className="text-text-secondary font-mono">
        {item.deployments.toLocaleString()} runs
      </span>
    </div>
  </div>
));

export const McpCard: React.FC<{ item: McpServerItem; onClick: () => void }> = memo(({ item, onClick }) => (
  <div
    onClick={onClick}
    className="tech-card rounded-2xl p-4 sm:p-5 cursor-pointer group flex flex-col justify-between gap-4"
  >
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-2.5">
        <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center overflow-hidden p-1 shrink-0">
          <img
            src={item.logo || faviconUrl(item.url)}
            alt={`${item.name} logo`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={(e) => handleLogoError(e, item.name, item.url)}
            className="w-full h-full rounded-lg object-cover"
          />
        </div>
        <div className="flex items-center gap-1.5">
          {item.isOfficial && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-accent/15 text-accent border border-accent/25 text-[10px] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3 h-3" /> Official
            </span>
          )}
          <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-text-secondary">
            {item.transport}
          </span>
        </div>
      </div>

      <div>
        <h3 className="text-base sm:text-lg font-bold text-white font-display group-hover:text-primary transition-colors line-clamp-1">
          {item.name}
        </h3>
        <p className="text-[11px] font-mono text-primary/85 mt-0.5 truncate">
          {item.packageName}{item.source ? ` · ${item.source}` : ''}
        </p>
        <p className="text-xs text-text-secondary mt-1.5 line-clamp-2 leading-relaxed">
          {item.tagline}
        </p>
      </div>

      <div className="flex flex-wrap gap-1">
        {item.useCases?.[0] && (
          <span className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-[10px] font-semibold text-primary truncate max-w-full">
            {item.useCases[0]}
          </span>
        )}
        {item.toolsProvided.slice(0, 2).map((toolName) => (
          <span
            key={toolName}
            className="px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[10px] font-mono text-white/80"
          >
            {toolName}
          </span>
        ))}
        {item.toolsProvided.length > 2 && (
          <span className="px-1.5 py-0.5 text-[10px] text-text-secondary font-mono">
            +{item.toolsProvided.length - 2}
          </span>
        )}
      </div>
    </div>

    <div className="space-y-2.5 pt-3 border-t border-white/5">
      <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/10">
        <code className="text-[11px] font-mono text-white/75 truncate">{item.installCommand}</code>
        <CopyPillButton text={item.configSnippet} label="Config" copiedLabel="Copied JSON" />
      </div>
      <div className="flex items-center justify-between text-[11px] text-text-secondary">
        <span className="flex items-center gap-1 text-accent font-bold">
          <Star className="w-3.5 h-3.5 fill-current" /> {(item.stars / 1000).toFixed(1)}k stars
        </span>
        <span>{item.category}</span>
      </div>
    </div>
  </div>
));

export const TemplateCard: React.FC<{ item: TemplateItem; onClick: () => void }> = memo(({
  item,
  onClick,
}) => (
  <div
    onClick={onClick}
    className="tech-card rounded-2xl overflow-hidden cursor-pointer group flex flex-col justify-between"
  >
    <div>
      <div className="relative aspect-[16/9] overflow-hidden bg-white/5 border-b border-white/5">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
          referrerPolicy="no-referrer"
          onError={(e) => handleCoverError(e, item.logo)}
        />
      </div>

      <div className="p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-primary">{item.category}</span>
            {item.isNew && (
              <span className="px-1.5 py-0.5 rounded bg-primary/15 text-primary text-[9px] font-bold uppercase">
                New
              </span>
            )}
          </div>
          <span className="font-bold text-white">{item.price}</span>
        </div>

        <div className="flex items-center gap-2">
          <img
            src={item.logo || faviconUrl(item.previewUrl || item.author.name)}
            alt={`${item.title} logo`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={(e) => handleLogoError(e, item.title, item.previewUrl || item.author.name)}
            className="w-7 h-7 rounded-lg border border-white/10 bg-white/5 object-cover shrink-0"
          />
          <h3 className="text-base font-bold text-white font-display group-hover:text-primary transition-colors line-clamp-1">
            {item.title}
          </h3>
        </div>
        <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">{item.tagline}</p>
        <div className="flex flex-wrap gap-1 pt-0.5">
          {item.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[10px] font-medium text-white/80"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>

    <div className="px-4 py-3 border-t border-white/5 flex items-center justify-between text-[11px] text-text-secondary">
      <div className="flex items-center gap-1.5 min-w-0">
        <img
          src={item.author.avatar}
          alt={item.author.name}
          loading="lazy"
          decoding="async"
          className="w-5 h-5 rounded-full border border-white/10 shrink-0"
          referrerPolicy="no-referrer"
        />
        <span className="font-medium text-white/80 truncate">{item.author.name}</span>
      </div>
      <div className="flex items-center gap-2.5 shrink-0">
        <span className="flex items-center gap-1 text-accent font-bold">
          <Star className="w-3 h-3 fill-current" /> {item.rating}
        </span>
        <span className="font-mono">{item.downloads.toLocaleString()}</span>
      </div>
    </div>
  </div>
));

export const PromptCard: React.FC<{ item: PromptItem; onClick: () => void }> = memo(({
  item,
  onClick,
}) => (
  <div
    onClick={onClick}
    className="tech-card rounded-2xl p-4 sm:p-5 cursor-pointer group flex flex-col justify-between gap-4"
  >
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
          <Wand2 className="w-4 h-4" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-semibold text-text-secondary">
            {item.category}
          </span>
        </div>
      </div>

      <div>
        <h3 className="text-base sm:text-lg font-bold text-white font-display group-hover:text-primary transition-colors line-clamp-1">
          {item.title}
        </h3>
        <p className="text-xs text-text-secondary mt-1 line-clamp-2 leading-relaxed">
          {item.tagline}
        </p>
      </div>

      <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 font-mono text-[11px] text-white/75 line-clamp-2 leading-relaxed">
        {item.promptText}
      </div>

      <div className="flex flex-wrap gap-1">
        {item.variables.slice(0, 3).map((v) => (
          <span
            key={v}
            className="px-1.5 py-0.5 rounded bg-primary/10 border border-primary/20 text-[10px] font-mono text-primary"
          >
            {`{{${v}}}`}
          </span>
        ))}
      </div>
    </div>

    <div className="flex items-center justify-between pt-3 border-t border-white/5">
      <div className="flex items-center gap-2.5 text-[11px] text-text-secondary">
        <span className="flex items-center gap-1 text-accent font-bold">
          <Star className="w-3 h-3 fill-current" /> {item.rating}
        </span>
        <span className="font-mono">{item.copies.toLocaleString()} copies</span>
      </div>
      <CopyPillButton text={item.promptText} label="Copy Prompt" />
    </div>
  </div>
));

export const DesignMdCard: React.FC<{ item: DesignMdItem; onClick: () => void }> = memo(({
  item,
  onClick,
}) => (
  <div
    onClick={onClick}
    className="tech-card rounded-2xl overflow-hidden cursor-pointer group flex flex-col justify-between"
  >
    <div>
      <div className="relative aspect-[16/9] overflow-hidden bg-white/5 border-b border-white/5">
        <img
          src={item.thumbnail}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
          referrerPolicy="no-referrer"
          onError={(e) => handleCoverError(e, item.logo)}
        />
      </div>

      <div className="p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-semibold text-primary">{item.category}</span>
          {item.isNew && (
            <span className="px-1.5 py-0.5 rounded bg-primary/15 text-primary text-[9px] font-bold uppercase">
              New
            </span>
          )}
        </div>
        <div className="flex items-center gap-2.5">
          <img
            src={item.logo}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="w-8 h-8 rounded-lg border border-white/10 bg-white/5 object-cover shrink-0"
            referrerPolicy="no-referrer"
            onError={(e) => handleLogoError(e, item.name, item.url)}
          />
          <div className="min-w-0">
            <h3 className="text-base font-bold text-white font-display group-hover:text-primary transition-colors truncate">
              {item.name}
            </h3>
            <p className="text-[11px] font-mono text-primary/80 truncate">
              {item.url.replace(/^https?:\/\//, '')}
            </p>
          </div>
        </div>
        <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">{item.tagline}</p>
        <div className="p-2.5 rounded-lg bg-black/50 border border-white/10 font-mono text-[10px] text-white/75 line-clamp-2">
          {item.designMdPreview}
        </div>
      </div>
    </div>

    <div className="px-4 py-3 border-t border-white/5 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2.5 text-[11px] text-text-secondary min-w-0">
        <span className="flex items-center gap-1 text-accent font-bold shrink-0">
          <Star className="w-3 h-3 fill-current" /> {item.rating}
        </span>
        <span className="truncate">{item.author}</span>
      </div>
      <CopyPillButton text={item.designMdPreview} label="Copy MD" />
    </div>
  </div>
));

// -------------------- Dedicated Section Pages --------------------

const SKILL_REGISTRIES = [
  { name: 'SkillsLLM', url: 'https://skillsllm.com', note: 'Security-Vetted Index' },
  { name: 'Skills Hub', url: 'https://skills-hub.ai', note: 'Open SKILL.md Registry' },
  { name: 'UI Skills', url: 'https://www.ui-skills.com', note: 'UI & Motion Craft' },
  { name: 'MCP Market', url: 'https://mcpmarket.com/tools/skills', note: 'Leaderboard & Utilities' },
  { name: 'OpenAI Skills', url: 'https://github.com/openai/skills', note: 'Curated Codex Skills' },
  { name: 'MCPServers.org', url: 'https://mcpservers.org/agent-skills', note: 'Agent Skills Directory' },
  { name: 'Claude Marketplaces', url: 'https://claudemarketplaces.com/skills', note: 'Claude Code Plugins' },
  { name: 'TasteSkill', url: 'https://www.tasteskill.dev', note: 'Frontend Design Taste' },
] as const;

export const SkillsPage: React.FC<{
  items: SkillItem[];
  isLoading?: boolean;
  onSelect: (item: SkillItem) => void;
}> = ({ items, isLoading = false, onSelect }) => {
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);
  const [category, setCategory] = useState<string | null>(null);
  const [useCase, setUseCase] = useState<string | null>(null);
  const [sourceFilter, setSourceFilter] = useState<string | null>(null);

  const { categories, categoryCounts, useCases, useCaseCounts, sources, sourceCounts } = useMemo(() => {
    const catMap: Record<string, number> = {};
    const ucMap: Record<string, number> = {};
    const srcMap: Record<string, number> = {};
    for (const item of items) {
      catMap[item.category] = (catMap[item.category] || 0) + 1;
      for (const uc of item.useCases || []) {
        ucMap[uc] = (ucMap[uc] || 0) + 1;
      }
      if (item.source) {
        srcMap[item.source] = (srcMap[item.source] || 0) + 1;
      }
    }
    return {
      categories: Object.keys(catMap).sort((a, b) => catMap[b] - catMap[a]),
      categoryCounts: catMap,
      useCases: Object.keys(ucMap).sort((a, b) => ucMap[b] - ucMap[a]),
      useCaseCounts: ucMap,
      sources: Object.keys(srcMap).sort((a, b) => srcMap[b] - srcMap[a]),
      sourceCounts: srcMap,
    };
  }, [items]);

  const filtered = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
    return items.filter((i) => {
      if (category && i.category !== category) return false;
      if (useCase && !(i.useCases || []).includes(useCase)) return false;
      if (sourceFilter && i.source !== sourceFilter) return false;
      if (!q) return true;
      return (
        i.name.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        (i.source || '').toLowerCase().includes(q) ||
        i.author.toLowerCase().includes(q) ||
        (i.useCases || []).some((u) => u.toLowerCase().includes(q)) ||
        i.tagline.toLowerCase().includes(q)
      );
    });
  }, [items, category, useCase, sourceFilter, deferredSearch]);

  return (
    <SectionShell
      badge={`Agent Skills · ${items.length.toLocaleString()}${isLoading ? '+' : ''}`}
      badgeIcon={<Wrench className="w-3.5 h-3.5" />}
      title="Modular AI"
      accentWord="Skills"
      description="Complete catalog of portable SKILL.md modules indexed from SkillsLLM, Skills Hub, UI Skills, OpenAI Skills, Claude Marketplaces, and MCPServers.org — arranged by use case and category."
      searchPlaceholder="Search 16,000+ skills, authors, registries, or use cases..."
      search={search}
      onSearchChange={setSearch}
      categories={categories}
      categoryCounts={categoryCounts}
      activeCategory={category}
      onSelectCategory={setCategory}
      useCases={useCases}
      useCaseCounts={useCaseCounts}
      activeUseCase={useCase}
      onSelectUseCase={setUseCase}
      resultCount={filtered.length}
      unitLabel="skills"
      toolbar={
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-2xl bg-card border border-white/5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-text-secondary mr-1">
              Registry:
            </span>
            <button
              type="button"
              onClick={() => setSourceFilter(null)}
              className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all ${
                !sourceFilter
                  ? 'bg-primary/15 border-primary/30 text-primary'
                  : 'bg-white/5 border-white/10 text-text-secondary hover:text-white'
              }`}
            >
              All ({items.length.toLocaleString()})
            </button>
            {sources.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => setSourceFilter(sourceFilter === src ? null : src)}
                className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all inline-flex items-center gap-1.5 ${
                  sourceFilter === src
                    ? 'bg-primary/15 border-primary/30 text-primary'
                    : 'bg-white/5 border-white/10 text-text-secondary hover:text-white'
                }`}
              >
                <span>{src}</span>
                <span className="text-[10px] opacity-75 font-mono">
                  {sourceCounts[src].toLocaleString()}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isLoading && (
              <span className="px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 text-[11px] font-semibold text-primary animate-pulse">
                Loading full catalog...
              </span>
            )}
            <span className="text-[11px] font-bold uppercase tracking-widest text-text-secondary">
              Sources:
            </span>
            {SKILL_REGISTRIES.slice(0, 4).map((reg) => (
              <a
                key={reg.name}
                href={reg.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-medium text-white/80 hover:text-primary hover:border-primary/30 transition-colors"
                title={reg.note}
              >
                <span>{reg.name}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      }
    >
      <PaginatedGrid
        items={filtered}
        unitLabel="skills"
        renderItem={(item) => (
          <SkillCard key={item.id} item={item} onClick={() => onSelect(item)} />
        )}
      />
    </SectionShell>
  );
};

export const AgentsPage: React.FC<{
  items: AgentItem[];
  onSelect: (item: AgentItem) => void;
}> = ({ items, onSelect }) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const categories = useMemo(() => Array.from(new Set(items.map((i) => i.category))), [items]);

  const filtered = useMemo(
    () =>
      items.filter(
        (i) =>
          (!category || i.category === category) &&
          matchesText(search, [i.name, i.role, i.tagline, i.model, i.tools, i.tags])
      ),
    [items, category, search]
  );

  return (
    <SectionShell
      badge="Autonomous Agents"
      badgeIcon={<Bot className="w-3.5 h-3.5" />}
      title="Specialized AI"
      accentWord="Agents"
      description="Pre-configured autonomous workers equipped with domain system prompts, tool bindings, and guardrails for engineering, research, and ops."
      searchPlaceholder="Search agents, roles, or models..."
      search={search}
      onSearchChange={setSearch}
      categories={categories}
      activeCategory={category}
      onSelectCategory={setCategory}
      resultCount={filtered.length}
      unitLabel="agents"
    >
      <PaginatedGrid
        items={filtered}
        unitLabel="agents"
        renderItem={(item) => (
          <AgentCard key={item.id} item={item} onClick={() => onSelect(item)} />
        )}
      />
    </SectionShell>
  );
};

export const McpPage: React.FC<{
  items: McpServerItem[];
  onSelect: (item: McpServerItem) => void;
}> = ({ items, onSelect }) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [useCase, setUseCase] = useState<string | null>(null);
  const [sourceFilter, setSourceFilter] = useState<string | null>(null);

  const { categories, categoryCounts, useCases, useCaseCounts, sources, sourceCounts } = useMemo(() => {
    const catMap: Record<string, number> = {};
    const ucMap: Record<string, number> = {};
    const srcMap: Record<string, number> = {};
    for (const item of items) {
      catMap[item.category] = (catMap[item.category] || 0) + 1;
      for (const uc of item.useCases || []) {
        ucMap[uc] = (ucMap[uc] || 0) + 1;
      }
      if (item.source) {
        srcMap[item.source] = (srcMap[item.source] || 0) + 1;
      }
    }
    return {
      categories: Object.keys(catMap).sort((a, b) => catMap[b] - catMap[a]),
      categoryCounts: catMap,
      useCases: Object.keys(ucMap).sort((a, b) => ucMap[b] - ucMap[a]),
      useCaseCounts: ucMap,
      sources: Object.keys(srcMap).sort((a, b) => srcMap[b] - srcMap[a]),
      sourceCounts: srcMap,
    };
  }, [items]);

  const filtered = useMemo(
    () =>
      items.filter(
        (i) =>
          (!category || i.category === category) &&
          (!useCase || (i.useCases || []).includes(useCase)) &&
          (!sourceFilter || i.source === sourceFilter) &&
          matchesText(search, [
            i.name,
            i.packageName,
            i.tagline,
            i.useCases,
            i.toolsProvided,
            i.source,
            i.tags,
          ])
      ),
    [items, category, useCase, sourceFilter, search]
  );

  return (
    <SectionShell
      badge={`Model Context Protocol · ${items.length}`}
      badgeIcon={<Server className="w-3.5 h-3.5" />}
      title="Verified"
      accentWord="MCP Servers"
      description="Complete directory of Model Context Protocol servers indexed from MCPServers.org and MCP Market — arranged by use case and category with ready-to-paste JSON configs."
      searchPlaceholder="Search MCP servers, packages, use cases, or tools..."
      search={search}
      onSearchChange={setSearch}
      categories={categories}
      categoryCounts={categoryCounts}
      activeCategory={category}
      onSelectCategory={setCategory}
      useCases={useCases}
      useCaseCounts={useCaseCounts}
      activeUseCase={useCase}
      onSelectUseCase={setUseCase}
      resultCount={filtered.length}
      unitLabel="MCP servers"
      toolbar={
        sources.length > 0 ? (
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-card border border-white/5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-text-secondary mr-1">
                Registry:
              </span>
              <button
                type="button"
                onClick={() => setSourceFilter(null)}
                className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all ${
                  !sourceFilter
                    ? 'bg-primary/15 border-primary/30 text-primary'
                    : 'bg-white/5 border-white/10 text-text-secondary hover:text-white'
                }`}
              >
                All ({items.length})
              </button>
              {sources.map((src) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setSourceFilter(sourceFilter === src ? null : src)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all inline-flex items-center gap-1.5 ${
                    sourceFilter === src
                      ? 'bg-primary/15 border-primary/30 text-primary'
                      : 'bg-white/5 border-white/10 text-text-secondary hover:text-white'
                  }`}
                >
                  <span>{src}</span>
                  <span className="text-[10px] opacity-75 font-mono">
                    {sourceCounts[src]}
                  </span>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <a
                href="https://mcpservers.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-medium text-white/80 hover:text-primary hover:border-primary/30 transition-colors"
              >
                MCPServers.org <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://mcpmarket.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-medium text-white/80 hover:text-primary hover:border-primary/30 transition-colors"
              >
                MCP Market <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ) : undefined
      }
    >
      <PaginatedGrid
        items={filtered}
        unitLabel="MCP servers"
        renderItem={(item) => (
          <McpCard key={item.id} item={item} onClick={() => onSelect(item)} />
        )}
      />
    </SectionShell>
  );
};

export const TemplatesPage: React.FC<{
  items: TemplateItem[];
  onSelect: (item: TemplateItem) => void;
}> = ({ items, onSelect }) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const categories = useMemo(() => Array.from(new Set(items.map((i) => i.category))), [items]);

  const filtered = useMemo(
    () =>
      items.filter(
        (i) =>
          (!category || i.category === category) &&
          matchesText(search, [i.title, i.tagline, i.stack, i.tags])
      ),
    [items, category, search]
  );

  return (
    <SectionShell
      badge="Starter Kits & Blueprints"
      badgeIcon={<LayoutTemplate className="w-3.5 h-3.5" />}
      title="Production"
      accentWord="Templates"
      description="Full-stack AI starter kits, RAG blueprints, workflow automations, and conversion-focused UI templates to ship faster."
      searchPlaceholder="Search templates, stacks, or workflows..."
      search={search}
      onSearchChange={setSearch}
      categories={categories}
      activeCategory={category}
      onSelectCategory={setCategory}
      resultCount={filtered.length}
      unitLabel="templates"
    >
      <PaginatedGrid
        items={filtered}
        unitLabel="templates"
        renderItem={(item) => (
          <TemplateCard key={item.id} item={item} onClick={() => onSelect(item)} />
        )}
      />
    </SectionShell>
  );
};

export const PromptsPage: React.FC<{
  items: PromptItem[];
  onSelect: (item: PromptItem) => void;
}> = ({ items, onSelect }) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const categories = useMemo(() => Array.from(new Set(items.map((i) => i.category))), [items]);

  const filtered = useMemo(
    () =>
      items.filter(
        (i) =>
          (!category || i.category === category) &&
          matchesText(search, [i.title, i.tagline, i.promptText, i.recommendedModel, i.tags])
      ),
    [items, category, search]
  );

  return (
    <SectionShell
      badge="Prompt Library"
      badgeIcon={<Wand2 className="w-3.5 h-3.5" />}
      title="Battle-Tested"
      accentWord="Prompts"
      description="Structured, parameterized prompts with variable placeholders and model recommendations for engineering, design, research, and copy."
      searchPlaceholder="Search prompts, variables, or tasks..."
      search={search}
      onSearchChange={setSearch}
      categories={categories}
      activeCategory={category}
      onSelectCategory={setCategory}
      resultCount={filtered.length}
      unitLabel="prompts"
    >
      <PaginatedGrid
        items={filtered}
        unitLabel="prompts"
        renderItem={(item) => (
          <PromptCard key={item.id} item={item} onClick={() => onSelect(item)} />
        )}
      />
    </SectionShell>
  );
};

export const DesignMdPage: React.FC<{
  items: DesignMdItem[];
  onSelect: (item: DesignMdItem) => void;
}> = ({ items, onSelect }) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const categories = useMemo(() => Array.from(new Set(items.map((i) => i.category))), [items]);

  const filtered = useMemo(
    () =>
      items.filter(
        (i) =>
          (!category || i.category === category) &&
          matchesText(search, [i.name, i.tagline, i.description, i.url, i.tags, i.highlights])
      ),
    [items, category, search]
  );

  return (
    <SectionShell
      badge="DESIGN.md Ecosystem"
      badgeIcon={<FileCode2 className="w-3.5 h-3.5" />}
      title="Agent-Ready"
      accentWord="Design MD"
      description="Curated DESIGN.md directories, generators, and style libraries so AI coding assistants build cohesive, intentional interfaces."
      searchPlaceholder="Search Design MD tools, style libraries, or generators..."
      search={search}
      onSearchChange={setSearch}
      categories={categories}
      activeCategory={category}
      onSelectCategory={setCategory}
      resultCount={filtered.length}
      unitLabel="Design MD resources"
    >
      <PaginatedGrid
        items={filtered}
        unitLabel="resources"
        renderItem={(item) => (
          <DesignMdCard key={item.id} item={item} onClick={() => onSelect(item)} />
        )}
      />
    </SectionShell>
  );
};

// -------------------- Detail View --------------------

export const EcosystemItemDetailView: React.FC<{
  selected: SelectedEcosystemItem;
  onBack: () => void;
}> = ({ selected, onBack }) => {
  const [promptVars, setPromptVars] = useState<Record<string, string>>({});

  const renderedPrompt = useMemo(() => {
    if (selected.kind !== 'prompts') return '';
    return selected.item.variables.reduce((acc, variable) => {
      const value = promptVars[variable]?.trim();
      return value ? acc.split(`{{${variable}}}`).join(value) : acc;
    }, selected.item.promptText);
  }, [selected, promptVars]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="space-y-10 py-6 pb-20"
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors group"
      >
        <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10">
          <ArrowLeft className="w-4 h-4" />
        </div>
        <span className="font-bold text-sm">Back to {selected.kind.toUpperCase()}</span>
      </button>

      {selected.kind === 'skills' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="p-8 md:p-10 rounded-[2.5rem] bg-card border border-white/5 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
                  {selected.item.category}
                </span>
                {selected.item.useCases?.map((uc) => (
                  <span
                    key={uc}
                    className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold"
                  >
                    {uc}
                  </span>
                ))}
                {selected.item.source && (
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white/80">
                    {selected.item.source}
                  </span>
                )}
                {selected.item.securityStatus && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/15 border border-accent/25 text-accent text-xs font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5" /> {selected.item.securityStatus}
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white/80">
                  {selected.item.pricing}
                </span>
              </div>
              <h1 className="text-4xl font-bold text-white font-display">{selected.item.name}</h1>
              <p className="text-lg text-text-secondary leading-relaxed">{selected.item.description}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {selected.item.tags.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full bg-white/5 text-xs text-text-secondary">
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-[2.5rem] bg-card border border-white/5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white font-display flex items-center gap-2">
                  <FileCode2 className="w-5 h-5 text-primary" /> SKILL.md Preview
                </h2>
                <CopyPillButton text={selected.item.skillPreview} label="Copy Markdown" />
              </div>
              <pre className="p-5 rounded-2xl bg-black/70 border border-white/10 font-mono text-xs text-white/85 overflow-x-auto leading-relaxed whitespace-pre-wrap">
                {selected.item.skillPreview}
              </pre>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-8 rounded-[2.5rem] bg-card border border-white/5 space-y-6 sticky top-24">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-text-secondary">Install Command</p>
                <div className="p-3.5 rounded-xl bg-black/70 border border-white/10 font-mono text-xs text-primary break-all">
                  {selected.item.installCommand}
                </div>
                <CopyPillButton
                  text={selected.item.installCommand}
                  label="Copy Install Command"
                  className="w-full justify-center py-2.5"
                />
              </div>

              <div className="space-y-3 pt-4 border-t border-white/5">
                <p className="text-xs font-bold uppercase tracking-widest text-text-secondary">Compatible With</p>
                <div className="flex flex-wrap gap-2">
                  {selected.item.compatibilities.map((c) => (
                    <span key={c} className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-white">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-sm">
                <span className="text-text-secondary">Author</span>
                <span className="font-bold text-white">{selected.item.author}</span>
              </div>
              {selected.item.stars && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">GitHub Stars</span>
                  <span className="font-bold text-white">{selected.item.stars.toLocaleString()}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Installs</span>
                <span className="font-bold text-white">{selected.item.installs.toLocaleString()}</span>
              </div>
              {selected.item.url && (
                <a
                  href={selected.item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-2xl bg-primary text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                >
                  Open in {selected.item.source || 'Registry'} <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {selected.kind === 'agents' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="p-8 md:p-10 rounded-[2.5rem] bg-card border border-white/5 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold uppercase tracking-widest">
                  {selected.item.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white/80">
                  {selected.item.model}
                </span>
              </div>
              <h1 className="text-4xl font-bold text-white font-display">{selected.item.name}</h1>
              <p className="text-sm font-bold uppercase tracking-widest text-primary">{selected.item.role}</p>
              <p className="text-lg text-text-secondary leading-relaxed">{selected.item.description}</p>
            </div>

            <div className="p-8 rounded-[2.5rem] bg-card border border-white/5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white font-display flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-primary" /> System Instructions
                </h2>
                <CopyPillButton text={selected.item.systemPromptPreview} label="Copy System Prompt" />
              </div>
              <pre className="p-5 rounded-2xl bg-black/70 border border-white/10 font-mono text-xs text-white/85 overflow-x-auto leading-relaxed whitespace-pre-wrap">
                {selected.item.systemPromptPreview}
              </pre>
            </div>

            <div className="p-8 rounded-[2.5rem] bg-card border border-white/5 space-y-4">
              <h2 className="text-xl font-bold text-white font-display">Core Capabilities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selected.item.capabilities.map((cap) => (
                  <div key={cap} className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <Zap className="w-4 h-4 text-accent shrink-0" />
                    <span className="text-sm font-medium text-white">{cap}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-8 rounded-[2.5rem] bg-card border border-white/5 space-y-6 sticky top-24">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-text-secondary">Connected Tools</p>
                <div className="flex flex-wrap gap-2">
                  {selected.item.tools.map((t) => (
                    <span key={t} className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-white">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-sm">
                <span className="text-text-secondary">Author</span>
                <span className="font-bold text-white">{selected.item.author}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Deployments</span>
                <span className="font-bold text-white">{selected.item.deployments.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Pricing</span>
                <span className="font-bold text-accent">{selected.item.pricing}</span>
              </div>
              {selected.item.url && (
                <a
                  href={selected.item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-2xl bg-primary text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                >
                  Open Agent Platform <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {selected.kind === 'mcp' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="p-8 md:p-10 rounded-[2.5rem] bg-card border border-white/5 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-widest">
                  {selected.item.transport}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white/80">
                  {selected.item.category}
                </span>
                {selected.item.useCases?.map((uc) => (
                  <span
                    key={uc}
                    className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold"
                  >
                    {uc}
                  </span>
                ))}
                {selected.item.isOfficial && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
                    <ShieldCheck className="w-3.5 h-3.5" /> Official Server
                  </span>
                )}
              </div>
              <h1 className="text-4xl font-bold text-white font-display">{selected.item.name}</h1>
              <p className="text-sm font-mono text-primary">{selected.item.packageName}</p>
              <p className="text-lg text-text-secondary leading-relaxed">{selected.item.description}</p>
            </div>

            <div className="p-8 rounded-[2.5rem] bg-card border border-white/5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white font-display flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-accent" /> MCP Client Config (JSON)
                </h2>
                <CopyPillButton text={selected.item.configSnippet} label="Copy Config" />
              </div>
              <pre className="p-5 rounded-2xl bg-black/70 border border-white/10 font-mono text-xs text-white/85 overflow-x-auto leading-relaxed">
                {selected.item.configSnippet}
              </pre>
            </div>

            <div className="p-8 rounded-[2.5rem] bg-card border border-white/5 space-y-4">
              <h2 className="text-xl font-bold text-white font-display">Exposed MCP Tools</h2>
              <div className="flex flex-wrap gap-2.5">
                {selected.item.toolsProvided.map((t) => (
                  <span
                    key={t}
                    className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 font-mono text-xs text-white"
                  >
                    {t}()
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-8 rounded-[2.5rem] bg-card border border-white/5 space-y-6 sticky top-24">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-text-secondary">Run Command</p>
                <div className="p-3.5 rounded-xl bg-black/70 border border-white/10 font-mono text-xs text-accent break-all">
                  {selected.item.installCommand}
                </div>
                <CopyPillButton
                  text={selected.item.installCommand}
                  label="Copy Command"
                  className="w-full justify-center py-2.5"
                />
              </div>

              <a
                href={selected.item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-2xl bg-primary text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
              >
                View Documentation <ExternalLink className="w-4 h-4" />
              </a>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-sm">
                <span className="text-text-secondary">Maintainer</span>
                <span className="font-bold text-white">{selected.item.author}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">GitHub Stars</span>
                <span className="font-bold text-white">{selected.item.stars.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {selected.kind === 'templates' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="aspect-video rounded-[2.5rem] overflow-hidden border border-white/10">
              <img
                src={selected.item.image}
                alt={selected.item.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
                {selected.item.category}
              </span>
              <h1 className="text-4xl font-bold text-white font-display">{selected.item.title}</h1>
              <p className="text-lg text-text-secondary leading-relaxed">{selected.item.description}</p>
            </div>
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-white font-display">Included Tech Stack</h2>
              <div className="flex flex-wrap gap-2">
                {selected.item.stack.map((tech) => (
                  <span key={tech} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-white">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-8 rounded-[2.5rem] bg-card border border-white/5 space-y-6 sticky top-24">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-text-secondary">License</p>
                <p className="text-4xl font-bold text-white mt-1">{selected.item.price}</p>
              </div>
              {selected.item.previewUrl && (
                <a
                  href={selected.item.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-2xl bg-primary text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                >
                  <Download className="w-4 h-4" /> Use Template
                </a>
              )}
              <div className="pt-4 border-t border-white/5 flex items-center gap-3">
                <img
                  src={selected.item.author.avatar}
                  alt={selected.item.author.name}
                  className="w-10 h-10 rounded-full border border-white/10"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-text-secondary font-bold">Creator</p>
                  <p className="text-sm font-bold text-white">{selected.item.author.name}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm pt-2 border-t border-white/5">
                <span className="text-text-secondary">Uses</span>
                <span className="font-bold text-white">{selected.item.downloads.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {selected.kind === 'prompts' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="p-8 md:p-10 rounded-[2.5rem] bg-card border border-white/5 space-y-4">
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
                {selected.item.category}
              </span>
              <h1 className="text-4xl font-bold text-white font-display">{selected.item.title}</h1>
              <p className="text-lg text-text-secondary leading-relaxed">{selected.item.description}</p>
            </div>

            <div className="p-8 rounded-[2.5rem] bg-card border border-white/5 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-bold text-white font-display flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" /> Prompt Template
                </h2>
                <CopyPillButton text={renderedPrompt} label="Copy Filled Prompt" />
              </div>
              <pre className="p-5 rounded-2xl bg-black/70 border border-white/10 font-mono text-xs text-white/90 overflow-x-auto leading-relaxed whitespace-pre-wrap">
                {renderedPrompt}
              </pre>
            </div>

            <div className="p-8 rounded-[2.5rem] bg-card border border-white/5 space-y-3">
              <h2 className="text-lg font-bold text-white font-display">Example Output</h2>
              <p className="text-sm font-mono text-text-secondary leading-relaxed">
                {selected.item.exampleOutput}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-8 rounded-[2.5rem] bg-card border border-white/5 space-y-5 sticky top-24">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white font-display">Fill Variables</h3>
                <p className="text-xs text-text-secondary">
                  Customize placeholders before copying.
                </p>
              </div>
              <div className="space-y-3">
                {selected.item.variables.map((v) => (
                  <div key={v} className="space-y-1.5">
                    <label className="text-[11px] font-mono text-primary font-bold">{`{{${v}}}`}</label>
                    <input
                      type="text"
                      value={promptVars[v] || ''}
                      onChange={(e) => setPromptVars((prev) => ({ ...prev, [v]: e.target.value }))}
                      placeholder={`Enter ${v.replace(/_/g, ' ')}...`}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder:text-text-secondary/50 focus:border-primary/40 outline-none"
                    />
                  </div>
                ))}
              </div>
              <div className="pt-4 border-t border-white/5 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Best Model</span>
                  <span className="font-bold text-white">{selected.item.recommendedModel}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Total Copies</span>
                  <span className="font-bold text-white">{selected.item.copies.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selected.kind === 'designmd' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="aspect-video rounded-[2.5rem] overflow-hidden border border-white/10 bg-white/5">
              <img
                src={selected.item.thumbnail}
                alt={selected.item.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-8 md:p-10 rounded-[2.5rem] bg-card border border-white/5 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
                  {selected.item.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white/80">
                  {selected.item.author}
                </span>
              </div>
              <h1 className="text-4xl font-bold text-white font-display">{selected.item.name}</h1>
              <p className="text-lg text-text-secondary leading-relaxed">{selected.item.description}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {selected.item.tags.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full bg-white/5 text-xs text-text-secondary">
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-[2.5rem] bg-card border border-white/5 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-bold text-white font-display flex items-center gap-2">
                  <FileCode2 className="w-5 h-5 text-primary" /> DESIGN.md Snippet
                </h2>
                <CopyPillButton text={selected.item.designMdPreview} label="Copy DESIGN.md" />
              </div>
              <pre className="p-5 rounded-2xl bg-black/70 border border-white/10 font-mono text-xs text-white/85 overflow-x-auto leading-relaxed whitespace-pre-wrap">
                {selected.item.designMdPreview}
              </pre>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-8 rounded-[2.5rem] bg-card border border-white/5 space-y-6 sticky top-24">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-text-secondary">Highlights</p>
                <ul className="space-y-2.5">
                  {selected.item.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5 text-sm text-white">
                      <Check className="w-4 h-4 text-accent shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-sm">
                <span className="text-text-secondary">Rating</span>
                <span className="font-bold text-accent flex items-center gap-1">
                  <Star className="w-4 h-4 fill-current" /> {selected.item.rating}
                </span>
              </div>
              <a
                href={selected.item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-2xl bg-primary text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
              >
                Visit Website <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

// -------------------- Explore Page Preview Sections --------------------

interface ExploreEcosystemSectionsProps {
  skills: SkillItem[];
  agents: AgentItem[];
  mcpServers: McpServerItem[];
  templates: TemplateItem[];
  prompts: PromptItem[];
  designMds: DesignMdItem[];
  onNavigateSection: (section: EcosystemSectionKey) => void;
  onSelectItem: (item: SelectedEcosystemItem) => void;
}

const ExploreSectionHeader: React.FC<{
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  onCtaClick: () => void;
}> = ({ icon, iconBg, title, subtitle, ctaLabel, onCtaClick }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${iconBg}`}>
        {icon}
      </div>
      <div>
        <h2 className="text-3xl font-bold font-display text-white">{title}</h2>
        <p className="text-text-secondary text-sm">{subtitle}</p>
      </div>
    </div>
    <button
      onClick={onCtaClick}
      className="group flex items-center gap-2 text-sm font-bold text-primary hover:text-white transition-colors self-start sm:self-auto"
    >
      {ctaLabel} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </button>
  </div>
);

export const ExploreEcosystemSections: React.FC<ExploreEcosystemSectionsProps> = ({
  skills,
  agents,
  mcpServers,
  templates,
  prompts,
  designMds,
  onNavigateSection,
  onSelectItem,
}) => (
  <div className="space-y-24 pt-16 border-t border-white/5">
    {/* Skills Section */}
    <section className="space-y-8">
      <ExploreSectionHeader
        icon={<Wrench className="w-6 h-6 text-primary" />}
        iconBg="bg-primary/10"
        title="Agent Skills"
        subtitle="Installable SKILL.md playbooks for Claude Code, Cursor, Codex & Antigravity"
        ctaLabel="Explore All Skills"
        onCtaClick={() => onNavigateSection('skills')}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.slice(0, 3).map((item) => (
          <SkillCard key={item.id} item={item} onClick={() => onSelectItem({ kind: 'skills', item })} />
        ))}
      </div>
    </section>

    {/* Agents Section */}
    <section className="space-y-8 pt-12 border-t border-white/5">
      <ExploreSectionHeader
        icon={<Bot className="w-6 h-6 text-secondary" />}
        iconBg="bg-secondary/10"
        title="AI Agents"
        subtitle="Autonomous role-based agents ready to review code, triage bugs, and run research"
        ctaLabel="Explore All Agents"
        onCtaClick={() => onNavigateSection('agents')}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.slice(0, 3).map((item) => (
          <AgentCard key={item.id} item={item} onClick={() => onSelectItem({ kind: 'agents', item })} />
        ))}
      </div>
    </section>

    {/* MCP Servers Section */}
    <section className="space-y-8 pt-12 border-t border-white/5">
      <ExploreSectionHeader
        icon={<Cpu className="w-6 h-6 text-accent" />}
        iconBg="bg-accent/10"
        title="MCP Servers"
        subtitle="Model Context Protocol integrations with one-click JSON config snippets"
        ctaLabel="Explore All MCP Servers"
        onCtaClick={() => onNavigateSection('mcp')}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mcpServers.slice(0, 3).map((item) => (
          <McpCard key={item.id} item={item} onClick={() => onSelectItem({ kind: 'mcp', item })} />
        ))}
      </div>
    </section>

    {/* Templates Section */}
    <section className="space-y-8 pt-12 border-t border-white/5">
      <ExploreSectionHeader
        icon={<Layers className="w-6 h-6 text-primary" />}
        iconBg="bg-primary/10"
        title="Templates & Starters"
        subtitle="Ship faster with SaaS kits, RAG blueprints, and workflow automations"
        ctaLabel="Explore All Templates"
        onCtaClick={() => onNavigateSection('templates')}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.slice(0, 3).map((item) => (
          <TemplateCard
            key={item.id}
            item={item}
            onClick={() => onSelectItem({ kind: 'templates', item })}
          />
        ))}
      </div>
    </section>

    {/* Prompts Section */}
    <section className="space-y-8 pt-12 border-t border-white/5">
      <ExploreSectionHeader
        icon={<Wand2 className="w-6 h-6 text-secondary" />}
        iconBg="bg-secondary/10"
        title="Prompt Library"
        subtitle="Parameterized, high-signal prompts ready to customize and copy"
        ctaLabel="Explore All Prompts"
        onCtaClick={() => onNavigateSection('prompts')}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {prompts.slice(0, 3).map((item) => (
          <PromptCard key={item.id} item={item} onClick={() => onSelectItem({ kind: 'prompts', item })} />
        ))}
      </div>
    </section>

    {/* Design MD Section */}
    <section className="space-y-8 pt-12 border-t border-white/5">
      <ExploreSectionHeader
        icon={<FileCode2 className="w-6 h-6 text-primary" />}
        iconBg="bg-primary/10"
        title="Design MD"
        subtitle="Portable DESIGN.md directories, style libraries, and token generators"
        ctaLabel="Explore All Design MD"
        onCtaClick={() => onNavigateSection('designmd')}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {designMds.slice(0, 3).map((item) => (
          <DesignMdCard key={item.id} item={item} onClick={() => onSelectItem({ kind: 'designmd', item })} />
        ))}
      </div>
    </section>
  </div>
);
