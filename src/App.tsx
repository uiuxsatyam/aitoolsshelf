import React, { memo, useState, useMemo, useEffect } from 'react';
import {
  Search,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  Mail,
  Star,
  ExternalLink,
  Bookmark,
  Zap,
  TrendingUp,
  Sparkles,
  LayoutGrid,
  List,
  Filter,
  User,
  Plus,
  Home,
  BookOpen,
  Layers,
  ShoppingBag,
  Send,
  ChevronRight,
  Heart,
  Clock,
  Settings,
  Sun,
  Moon,
  MoreHorizontal,
  Share2,
  Copy,
  Check,
  Calendar,
  Globe,
  ShieldCheck,
  MessageSquare,
  ShoppingCart,
  FileText,
  Tag,
  DownloadCloud,
  StarHalf,
  Bot,
  Cpu,
  BrainCircuit,
  Library,
  Minus,
  Smile,
  Paperclip,
  ArrowUp,
  Wrench,
  Server,
  LayoutTemplate,
  Wand2,
  FileCode2,
  PenTool,
  Image,
  Video,
  Code,
  Music,
  BarChart3,
  Palette,
  Database,
  Box,
  Briefcase,
  GraduationCap,
  HeartPulse,
  Scale,
  DollarSign,
  PanelLeftClose,
  PanelLeftOpen,
  Target,
  Workflow,
  Languages,
  Compass,
  Megaphone
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import {
  Tool,
  Category,
  Collection,
  MarketplaceItem,
  Article,
  Coupon,
  SkillItem,
  AgentItem,
  McpServerItem,
  TemplateItem,
  PromptItem,
  DesignMdItem
} from './types';
import { dbService } from './lib/db';
import {
  TOOLS,
  CATEGORIES,
  COLLECTIONS,
  MARKETPLACE_ITEMS,
  ARTICLES,
  COUPONS,
  SKILLS,
  AGENTS,
  MCP_SERVERS,
  TEMPLATES,
  PROMPTS,
  DESIGN_MD_ITEMS,
  AI_MARKETPLACE_CATEGORIES,
  loadAllCsvSkills,
  TOTAL_SKILLS_COUNT,
} from './constants';
import {
  MarketplacePage,
  MarketplaceItemDetail
} from './components/MarketplaceView';
import { avatarUrl, getHostname, handleCoverError, handleLogoError } from './utils/media';
import {
  SkillsPage,
  AgentsPage,
  McpPage,
  TemplatesPage,
  PromptsPage,
  DesignMdPage,
  EcosystemItemDetailView,
  ExploreEcosystemSections,
  SelectedEcosystemItem
} from './components/EcosystemSections';

const Modal: React.FC<{ isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-lg bg-[#0A0A0A] border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden"
      >
        <div className="p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white font-display">{title}</h2>
            <button onClick={onClose} className="p-2 rounded-xl bg-white/5 text-text-secondary hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          {children}
        </div>
      </motion.div>
    </div>
  );
};



const ArticlesPage: React.FC<{ articles: Article[]; onSelectArticle: (article: Article) => void }> = ({ articles, onSelectArticle }) => {
  const topPicks = articles.slice(0, 2);
  const latestArticles = articles.slice(2);

  return (
    <div className="space-y-16 pb-20 pt-6">
      <header className="text-center max-w-3xl mx-auto py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold tracking-wider uppercase mb-6"
        >
          <FileText className="w-3 h-3" />
          AI Insights & News
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 font-display">Latest from the <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">AI Frontier</span></h1>
        <p className="text-xl text-text-secondary">Deep dives into technology, tutorials, and the future of artificial intelligence.</p>
      </header>

      {/* Top Picks Section */}
      {topPicks.length > 0 && (
        <section className="space-y-8">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Star className="text-primary w-4 h-4" />
            </div>
            <h2 className="text-3xl font-bold font-display text-white">Top Picks of the Week</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {topPicks.map((article, idx) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => onSelectArticle(article)}
                className="tech-card group cursor-pointer rounded-2xl flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden bg-white/5 border-b border-white/5">
                  <img src={article.image} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" alt={article.title} referrerPolicy="no-referrer" />
                </div>
                <div className="p-5 space-y-3.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-primary text-[11px] font-bold text-white uppercase tracking-wider">Featured</span>
                      <span className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] font-semibold text-text-secondary">{article.category}</span>
                      <span className="text-[11px] text-text-secondary ml-auto">{article.date}</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white group-hover:text-primary transition-colors leading-snug">{article.title}</h2>
                    <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">{article.subtitle}</p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <div className="flex items-center gap-2.5">
                      <img src={article.author.avatar} loading="lazy" decoding="async" className="w-7 h-7 rounded-full border border-white/10" alt="" referrerPolicy="no-referrer" />
                      <p className="text-xs font-bold text-white">{article.author.name}</p>
                    </div>
                    <span className="text-xs text-text-secondary flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {article.readTime}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Latest Articles Section */}
      {latestArticles.length > 0 && (
        <section className="space-y-8 pt-8">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4">
            <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
              <FileText className="text-secondary w-4 h-4" />
            </div>
            <h2 className="text-3xl font-bold font-display text-white">Latest Insights</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestArticles.map((article, idx) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => onSelectArticle(article)}
                className="tech-card group cursor-pointer rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/9] overflow-hidden bg-white/5 border-b border-white/5">
                    <img src={article.image} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" alt={article.title} referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-4 sm:p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-text-secondary">
                      <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 font-semibold text-primary">
                        {article.category}
                      </span>
                      <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {article.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors leading-snug line-clamp-2">{article.title}</h3>
                    <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">{article.subtitle}</p>
                  </div>
                </div>
                <div className="px-4 sm:px-5 py-3 border-t border-white/5 flex items-center justify-between text-xs text-text-secondary">
                  <div className="flex items-center gap-2">
                    <img src={article.author.avatar} loading="lazy" decoding="async" className="w-5 h-5 rounded-full border border-white/10" alt="" referrerPolicy="no-referrer" />
                    <span className="text-[11px] font-semibold text-white">{article.author.name}</span>
                  </div>
                  <span className="text-[11px]">{article.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

const ArticleDetail: React.FC<{ article: Article; onBack: () => void }> = ({ article, onBack }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto pb-20"
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors mb-12 group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        Back to Articles
      </button>

      <header className="mb-16">
        <div className="flex items-center gap-3 text-secondary font-bold text-sm uppercase tracking-widest mb-6">
          <span className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20">{article.category}</span>
          <span className="text-white/20">•</span>
          <span>{article.date}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-white mb-6 sm:mb-8 font-display leading-[1.1]">{article.title}</h1>
        <p className="text-lg sm:text-2xl text-text-secondary leading-relaxed mb-8 sm:mb-10">{article.subtitle}</p>

        <div className="flex items-center justify-between py-8 border-y border-white/5">
          <div className="flex items-center gap-4">
            <img src={article.author.avatar} className="w-14 h-14 rounded-full border-2 border-secondary/20" alt="" referrerPolicy="no-referrer" />
            <div>
              <p className="text-lg font-bold text-white">{article.author.name}</p>
              <p className="text-sm text-text-secondary">{article.author.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all"><Share2 className="w-5 h-5" /></button>
            <button className="p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all"><Bookmark className="w-5 h-5" /></button>
          </div>
        </div>
      </header>

      <div className="aspect-[21/9] rounded-[3rem] overflow-hidden mb-16 border border-white/5">
        <img src={article.image} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
      </div>

      <div className="prose prose-invert prose-lg max-w-none">
        <p className="text-xl text-text-secondary leading-[1.8] mb-8">
          {article.content}
        </p>
        <p className="text-xl text-text-secondary leading-[1.8] mb-8">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
        </p>
        <h2 className="text-3xl font-bold text-white mt-16 mb-8">The Impact of AI on Creativity</h2>
        <p className="text-xl text-text-secondary leading-[1.8] mb-8">
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
        </p>
        <blockquote className="border-l-4 border-secondary pl-8 my-12 italic text-2xl text-white font-serif">
          "The best way to predict the future is to create it, and AI is the ultimate tool for creation."
        </blockquote>
      </div>

      <footer className="mt-20 pt-12 border-t border-white/5">
        <div className="flex flex-wrap gap-3">
          {article.tags.map(tag => (
            <span key={tag} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-text-secondary hover:text-white transition-colors cursor-pointer">
              #{tag}
            </span>
          ))}
        </div>
      </footer>
    </motion.div>
  );
};


const AIAssistant: React.FC<{ isOpen: boolean; onClose: () => void; tools: Tool[] }> = ({ isOpen, onClose, tools }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string; chips?: string[] }[]>([
    {
      role: 'assistant',
      content: "Hello! I'm your ToolShelf AI concierge. How can I help you today?",
      chips: ["Special Offers", "Design Tools", "Content Creation", "New Stacks"]
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (userMessage: string = input.trim()) => {
    if (!userMessage || isLoading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: [{
          role: "user",
          parts: [{
            text: `You are an AI assistant for "ToolShelf AI", a directory of AI tools. 
            Here is the list of available tools in our directory: ${JSON.stringify(tools.slice(0, 50).map(t => ({ name: t.name, category: t.category, tagline: t.tagline, tags: t.tags })))}.
            
            User asks: ${userMessage}
            
            Provide helpful recommendations, suggest tool stacks for specific workflows, and guide the user. Keep your response concise, professional, and friendly. If appropriate, suggest 2-3 short quick-action follow-up questions.` }]
        }]
      });

      const aiResponse = response.text || "I'm sorry, I couldn't generate a response.";
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: "I encountered a small hiccup. Could you try asking that again?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-[100]"
          />
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'tween', ease: [0.22, 1, 0.36, 1], duration: 0.22 }}
            className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 w-full sm:max-w-[420px] h-[100dvh] sm:h-[min(700px,86dvh)] bg-[#0A0A0A]/95 backdrop-blur-xl rounded-none sm:rounded-[2.5rem] z-[110] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] flex flex-col overflow-hidden border-0 sm:border sm:border-white/10"
          >
            {/* Header */}
            <div className="blue-banner-surface bg-gradient-to-r from-[#2962FF] to-[#1D68FF] p-6 sm:p-8 pb-8 sm:pb-10 pt-[max(1.5rem,env(safe-area-inset-top))] relative overflow-hidden shrink-0">
              <div className="absolute top-0 right-0 p-6 flex gap-4 text-white/70">
                <button className="hover:text-white transition-colors"><MoreHorizontal className="w-5 h-5" /></button>
                <button onClick={onClose} className="hover:text-white transition-colors"><Minus className="w-5 h-5" /></button>
              </div>
              <div className="flex items-center gap-5 relative z-10">
                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border-2 border-white/25 shadow-xl overflow-hidden p-1">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                    <img src={avatarUrl('ToolShelf AI Concierge')} alt="Concierge" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-white tracking-tight">ToolShelf AI</h3>
                  <p className="text-blue-100 text-sm font-medium">You can ask me anything</p>
                </div>
              </div>
              {/* Decorative Blur Elements */}
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 blur-3xl rounded-full" />
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-300/20 blur-3xl rounded-full" />
            </div>

            {/* Chat Area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-8 pt-10 space-y-8 bg-black/20 custom-scrollbar"
            >
              {messages.map((msg, i) => (
                <div key={i} className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start items-start gap-4'}`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-lg text-[10px] text-white font-bold tracking-tighter">TS</div>
                    )}
                    <div className={`max-w-[82%] px-6 py-4 text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                      ? 'bg-primary text-white rounded-[2rem] rounded-tr-none'
                      : 'bg-white/5 border border-white/10 text-gray-200 backdrop-blur-sm rounded-[2rem] rounded-tl-none font-medium'
                      }`}>
                      {msg.content}
                    </div>
                  </motion.div>
                  {msg.chips && (
                    <div className="flex flex-wrap gap-3 pl-12 pr-4">
                      {msg.chips.map(chip => (
                        <button
                          key={chip}
                          onClick={() => handleSend(chip)}
                          className="px-5 py-2 rounded-full border border-white/10 bg-white/5 text-[11px] font-bold text-primary shadow-sm hover:bg-primary hover:text-white hover:border-primary transition-all active:scale-95"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-lg text-[10px] text-white font-bold tracking-tighter">TS</div>
                  <div className="bg-white/5 border border-white/10 px-6 py-4 rounded-[2rem] rounded-tl-none flex gap-1.5 shadow-sm">
                    <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-pulse" />
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-primary/80 rounded-full animate-pulse [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-8 border-t border-white/5 bg-[#0A0A0A]">
              <div className="relative flex items-center gap-4">
                <div className="flex-1 relative group">
                  <div className="absolute inset-y-0 left-0 pl-1 border-r border-white/10 flex items-center justify-center w-10">
                    <div className="w-5 h-5 border-2 border-white/20 rounded-sm rotate-45 transform transition-colors group-focus-within:border-primary" />
                  </div>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Search tools, ask anything..."
                    className="w-full bg-transparent border-none py-4 pl-12 pr-4 text-sm focus:ring-0 outline-none transition-all text-white placeholder:text-gray-600 font-medium"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <button className="text-gray-500 hover:text-primary transition-colors"><Smile className="w-6 h-6" /></button>
                  <button className="text-gray-500 hover:text-primary transition-colors"><Paperclip className="w-6 h-6" /></button>
                  <button
                    onClick={() => handleSend()}
                    disabled={isLoading || !input.trim()}
                    className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:shadow-xl hover:shadow-primary/20 transition-all disabled:opacity-30 disabled:grayscale group active:scale-90"
                  >
                    <ArrowUp className="w-6 h-6 transition-transform group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

type AppView =
  | 'explore'
  | 'collections'
  | 'marketplace'
  | 'articles'
  | 'coupons'
  | 'newest'
  | 'newsletter'
  | 'skills'
  | 'agents'
  | 'mcp'
  | 'templates'
  | 'prompts'
  | 'designmd';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('explore');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [selectedCollection, setSelectedCollection] = useState<Collection | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedMarketplaceItem, setSelectedMarketplaceItem] = useState<MarketplaceItem | null>(null);
  const [selectedEcosystemItem, setSelectedEcosystemItem] = useState<SelectedEcosystemItem | null>(null);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'submission' | 'coupon'>('submission');
  const mainScrollRef = React.useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Database State (hydrated immediately from local bundle, synced in background with Firebase)
  const [tools, setTools] = useState<Tool[]>(TOOLS);
  const [categories, setCategories] = useState<Category[]>(CATEGORIES);
  const [collections, setCollections] = useState<Collection[]>(COLLECTIONS);
  const [marketplaceItems, setMarketplaceItems] = useState<MarketplaceItem[]>(MARKETPLACE_ITEMS);
  const [articles, setArticles] = useState<Article[]>(ARTICLES);
  const [coupons, setCoupons] = useState<Coupon[]>(COUPONS);
  const [skills, setSkills] = useState<SkillItem[]>(SKILLS);
  const [isLoadingFullSkills, setIsLoadingFullSkills] = useState(true);
  const [agents, setAgents] = useState<AgentItem[]>(AGENTS);
  const [mcpServers, setMcpServers] = useState<McpServerItem[]>(MCP_SERVERS);
  const [templates, setTemplates] = useState<TemplateItem[]>(TEMPLATES);
  const [prompts, setPrompts] = useState<PromptItem[]>(PROMPTS);
  const [designMds, setDesignMds] = useState<DesignMdItem[]>(DESIGN_MD_ITEMS);
  const [visibleToolsCount, setVisibleToolsCount] = useState(24);
  const [directoryPricing, setDirectoryPricing] = useState<'all' | 'Free' | 'Freemium' | 'Paid'>('all');
  const [directorySort, setDirectorySort] = useState<'default' | 'rating' | 'trending' | 'newest'>('default');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedUseCase, setSelectedUseCase] = useState<string | null>(null);
  const [spotlightTab, setSpotlightTab] = useState<'popular' | 'newest' | 'ecosystem'>('popular');
  const [collectionShelfTab, setCollectionShelfTab] = useState<'all' | 'new' | 'popular'>('all');
  const [collectionCarouselOffset, setCollectionCarouselOffset] = useState(0);
  const [isCatFilterOpen, setIsCatFilterOpen] = useState(true);
  const [isUseCaseFilterOpen, setIsUseCaseFilterOpen] = useState(true);
  const [isPriceFilterOpen, setIsPriceFilterOpen] = useState(true);
  const [isTagFilterOpen, setIsTagFilterOpen] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('toolshelf-sidebar-collapsed') === 'true';
  });
  const [railTooltip, setRailTooltip] = useState<{ label: string; badge?: string; top: number } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('toolshelf-sidebar-collapsed', String(isSidebarCollapsed));
    } catch {
      // ignore storage errors
    }
    if (!isSidebarCollapsed) setRailTooltip(null);
  }, [isSidebarCollapsed]);

  const handleRailHover = (label: string, badge?: string) => (e: React.MouseEvent<HTMLElement>) => {
    if (!isSidebarCollapsed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setRailTooltip({ label, badge, top: rect.top + rect.height / 2 });
  };
  const handleRailLeave = () => setRailTooltip(null);
  const [marketplaceWishlist, setMarketplaceWishlist] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem('aitoolshelf-marketplace-wishlist');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const toggleMarketplaceWishlist = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setMarketplaceWishlist(prev => {
      const next = prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id];
      try {
        localStorage.setItem('aitoolshelf-marketplace-wishlist', JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'light';
    return localStorage.getItem('aitoolshelf-theme') === 'dark' ? 'dark' : 'light';
  });
  const isLoading = false;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('light', theme === 'light');
    localStorage.setItem('aitoolshelf-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#F6F7FB' : '#050505');
    }
  }, [theme]);

  const navigateToView = (nextView: AppView) => {
    setView(nextView);
    setSelectedTool(null);
    setSelectedCategory(null);
    setSelectedUseCase(null);
    setSelectedCollection(null);
    setSelectedArticle(null);
    setSelectedMarketplaceItem(null);
    setSelectedEcosystemItem(null);
    setIsSidebarOpen(false);
  };

  useEffect(() => {
    setVisibleToolsCount(24);
  }, [searchQuery, selectedCategory, directoryPricing, directorySort, selectedTags]);

  useEffect(() => {
    let cancelled = false;
    loadAllCsvSkills()
      .then((allSkills) => {
        if (!cancelled && allSkills.length > 0) {
          setSkills(allSkills);
        }
      })
      .catch((error) => {
        console.error('Error loading full skills catalog chunk:', error);
      })
      .finally(() => {
        if (!cancelled) setIsLoadingFullSkills(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          toolsData,
          catData,
          colData,
          marketData,
          artData,
          coupData,
          skillsData,
          agentsData,
          mcpData,
          templatesData,
          promptsData,
          designMdData,
        ] = await Promise.all([
          dbService.getTools().catch(() => []),
          dbService.getCategories().catch(() => []),
          dbService.getCollections().catch(() => []),
          dbService.getMarketplace().catch(() => []),
          dbService.getArticles().catch(() => []),
          dbService.getCoupons().catch(() => []),
          dbService.getSkills().catch(() => []),
          dbService.getAgents().catch(() => []),
          dbService.getMcpServers().catch(() => []),
          dbService.getTemplates().catch(() => []),
          dbService.getPrompts().catch(() => []),
          dbService.getDesignMds().catch(() => []),
        ]);

        if (toolsData.length > 0) {
          const mergedTools = new Map(TOOLS.map((t) => [t.id, t]));
          const seenNames = new Set(TOOLS.map((t) => t.name.trim().toLowerCase()));
          for (const item of toolsData) {
            const normName = (item.name || '').trim().toLowerCase();
            if (!mergedTools.has(item.id) && normName && !seenNames.has(normName) && item.thumbnail && !item.thumbnail.includes('picsum.photos') && !item.thumbnail.includes('s0.wp.com/mshots')) {
              mergedTools.set(item.id, item);
              seenNames.add(normName);
            }
          }
          setTools(Array.from(mergedTools.values()));
        }
        if (catData.length > 0 && catData.length >= CATEGORIES.length) setCategories(catData);
        if (colData.length > 0 && colData.length >= COLLECTIONS.length) setCollections(colData);
        if (marketData.length > 0 && marketData.length >= MARKETPLACE_ITEMS.length) setMarketplaceItems(marketData);
        if (artData.length > 0 && artData.length >= ARTICLES.length) setArticles(artData);
        if (coupData.length > 0 && coupData.length >= COUPONS.length) setCoupons(coupData);
        if (skillsData.length > 0 && skillsData.length >= TOTAL_SKILLS_COUNT) setSkills(skillsData);
        if (agentsData.length > 0 && agentsData.length >= AGENTS.length) setAgents(agentsData);
        if (mcpData.length > 0 && mcpData.length >= MCP_SERVERS.length) setMcpServers(mcpData);
        if (templatesData.length > 0 && templatesData.length >= TEMPLATES.length) setTemplates(templatesData);
        if (promptsData.length > 0 && promptsData.length >= PROMPTS.length) setPrompts(promptsData);
        if (designMdData.length > 0 && designMdData.length >= DESIGN_MD_ITEMS.length) setDesignMds(designMdData);
      } catch (error) {
        console.error("Error fetching data from Firebase:", error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (mainScrollRef.current) {
        setIsScrolled(mainScrollRef.current.scrollTop > 20);
      }
    };
    const scrollArea = mainScrollRef.current;
    scrollArea?.addEventListener('scroll', handleScroll);
    return () => scrollArea?.removeEventListener('scroll', handleScroll);
  }, []);

  // Reset scroll on navigation
  useEffect(() => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTo(0, 0);
    }
  }, [view, selectedCategory, selectedTool, selectedCollection, selectedArticle, selectedMarketplaceItem, selectedEcosystemItem]);

  const filteredTools = useMemo(() => {
    const q = searchQuery.toLowerCase();
    const matched = tools.filter(tool => {
      const name = tool.name || '';
      const tagline = tool.tagline || '';
      const desc = tool.description || '';
      const tags = tool.tags || [];
      const useCases = tool.useCases || [];
      const matchesSearch = !q || name.toLowerCase().includes(q) ||
        tagline.toLowerCase().includes(q) ||
        desc.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tags.some(tag => tag.toLowerCase().includes(q)) ||
        useCases.some(uc => uc.toLowerCase().includes(q));
      const matchesCategory = selectedCategory ? tool.category === selectedCategory : true;
      const matchesUseCase = selectedUseCase ? useCases.includes(selectedUseCase) : true;
      const matchesPricing = directoryPricing === 'all' ? true : tool.pricing === directoryPricing;
      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.some((tag) => tags.some((t) => t.toLowerCase() === tag.toLowerCase()));
      return matchesSearch && matchesCategory && matchesUseCase && matchesPricing && matchesTags;
    });

    if (directorySort === 'rating') {
      return [...matched].sort((a, b) => b.rating - a.rating);
    }
    if (directorySort === 'trending') {
      return [...matched].sort((a, b) => Number(Boolean(b.isTrending)) - Number(Boolean(a.isTrending)) || b.rating - a.rating);
    }
    if (directorySort === 'newest') {
      return [...matched].sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || b.rating - a.rating);
    }
    return matched;
  }, [searchQuery, selectedCategory, selectedUseCase, directoryPricing, directorySort, selectedTags, tools]);

  const topUseCases = useMemo(() => {
    const counts = new Map<string, number>();
    for (const t of tools) {
      for (const uc of t.useCases || []) {
        counts.set(uc, (counts.get(uc) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [tools]);

  const newestSpotlightTools = useMemo(() => {
    return tools.filter(t => t.isNew).slice(0, 4);
  }, [tools]);

  const shelfCollections = useMemo(() => {
    if (collectionShelfTab === 'popular') {
      return [...collections].sort((a, b) => b.toolCount - a.toolCount);
    }
    if (collectionShelfTab === 'new') {
      return [...collections].reverse();
    }
    return collections;
  }, [collections, collectionShelfTab]);

  const topFilterTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const t of tools) {
      for (const tag of t.tags || []) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
  }, [tools]);

  const featuredTools = useMemo(() => {
    const featured = tools.filter(t => t.isFeatured);
    if (selectedCategory) {
      return featured.filter(tool => tool.category === selectedCategory);
    }
    return featured;
  }, [tools, selectedCategory]);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}>
      <div className="flex h-[100dvh] bg-background overflow-hidden font-sans">

        {/* Mobile Drawer Backdrop */}
        {isSidebarOpen && (
          <div
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          />
        )}

        {/* Sidebar (Fluid Collapsible Floating-Icon Rail on Desktop) */}
        <aside
          onMouseLeave={handleRailLeave}
          className={`fixed inset-y-0 left-0 z-50 bg-card/95 backdrop-blur-xl border-r border-white/10 transition-[width,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
            } lg:relative lg:translate-x-0 ${isSidebarCollapsed ? 'w-72 lg:w-[80px]' : 'w-72 lg:w-[268px]'}`}
        >
          {/* Floating Desktop Collapse Toggle */}
          <button
            type="button"
            onClick={() => setIsSidebarCollapsed((prev) => !prev)}
            aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden lg:flex absolute -right-3.5 top-6 w-7 h-7 rounded-full bg-card border border-white/15 shadow-md items-center justify-center text-text-secondary hover:text-primary hover:border-primary/40 hover:scale-105 transition-all z-50"
          >
            {isSidebarCollapsed ? <PanelLeftOpen className="w-3.5 h-3.5" /> : <PanelLeftClose className="w-3.5 h-3.5" />}
          </button>

          <div
            className={`flex flex-col h-full pt-[max(1rem,env(safe-area-inset-top))] pb-[max(0.85rem,env(safe-area-inset-bottom))] transition-all duration-300 ${isSidebarCollapsed ? 'p-3.5 lg:px-2.5 lg:py-4' : 'px-3.5 py-4'
              }`}
          >
            {/* Brand Wordmark */}
            <div className={`flex items-center mb-4 ${isSidebarCollapsed ? 'lg:justify-center justify-between' : 'justify-between px-1.5'}`}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`flex items-center cursor-pointer group ${isSidebarCollapsed ? 'lg:px-0 px-1' : 'px-1'}`}
                onClick={() => navigateToView('explore')}
                onMouseEnter={handleRailHover('ToolShelf AI')}
                onMouseLeave={handleRailLeave}
              >
                {isSidebarCollapsed && (
                  <span className="hidden lg:inline-flex items-center justify-center text-sm font-black tracking-tight text-white font-display whitespace-nowrap">
                    TS<span className="text-primary">.AI</span>
                  </span>
                )}
                <div className={`flex flex-col overflow-hidden transition-all duration-200 ${isSidebarCollapsed ? 'lg:hidden' : ''}`}>
                  <span className="text-xl sm:text-[22px] font-black tracking-tight text-white font-display leading-none whitespace-nowrap">
                    ToolShelf <span className="text-primary">AI</span>
                  </span>
                  <span className="text-[10px] font-bold text-text-secondary tracking-[0.22em] uppercase mt-1.5 whitespace-nowrap">AI Directory</span>
                </div>
              </motion.div>
              <button
                type="button"
                onClick={() => setIsSidebarOpen(false)}
                aria-label="Close navigation menu"
                className="lg:hidden p-2 rounded-xl bg-white/5 text-text-secondary hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation */}
            <nav className={`flex-1 space-y-0.5 overflow-y-auto custom-scrollbar ${isSidebarCollapsed ? 'lg:pr-0 pr-1' : 'pr-1'}`}>
              <SidebarItem collapsed={isSidebarCollapsed} tone="blue" onRailHover={handleRailHover('Explore')} onRailLeave={handleRailLeave} icon={<Home className="w-3.5 h-3.5" />} label="Explore" active={view === 'explore' && !selectedCategory && !selectedTool && !selectedEcosystemItem} onClick={() => navigateToView('explore')} />
              <SidebarItem collapsed={isSidebarCollapsed} tone="indigo" onRailHover={handleRailHover('Articles')} onRailLeave={handleRailLeave} icon={<FileText className="w-3.5 h-3.5" />} label="Articles" active={view === 'articles' && !selectedArticle} onClick={() => navigateToView('articles')} />
              <SidebarItem collapsed={isSidebarCollapsed} tone="violet" onRailHover={handleRailHover('Collections', 'Hot')} onRailLeave={handleRailLeave} icon={<Layers className="w-3.5 h-3.5" />} label="Collections" active={view === 'collections' && !selectedCollection} onClick={() => navigateToView('collections')} badge="Hot" />
              <SidebarItem collapsed={isSidebarCollapsed} tone="emerald" onRailHover={handleRailHover('Marketplace', 'AI')} onRailLeave={handleRailLeave} icon={<ShoppingBag className="w-3.5 h-3.5" />} label="Marketplace" badge="AI" active={view === 'marketplace' && !selectedMarketplaceItem} onClick={() => navigateToView('marketplace')} />
              <SidebarItem collapsed={isSidebarCollapsed} tone="cyan" onRailHover={handleRailHover('Profile')} onRailLeave={handleRailLeave} icon={<User className="w-3.5 h-3.5" />} label="Profile" />

              <div className={isSidebarCollapsed ? 'pt-3 pb-1 lg:pt-3 lg:pb-1 lg:border-t lg:border-white/10' : 'pt-4 pb-1'}>
                <p className={`px-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-text-secondary/70 mb-1.5 ${isSidebarCollapsed ? 'lg:hidden' : ''}`}>AI Ecosystem</p>
                <div className="space-y-0.5">
                  <SidebarItem
                    collapsed={isSidebarCollapsed}
                    tone="blue"
                    onRailHover={handleRailHover('Skills', 'New')}
                    onRailLeave={handleRailLeave}
                    icon={<Wrench className="w-3.5 h-3.5" />}
                    label="Skills"
                    badge="New"
                    active={view === 'skills' || selectedEcosystemItem?.kind === 'skills'}
                    onClick={() => navigateToView('skills')}
                  />
                  <SidebarItem
                    collapsed={isSidebarCollapsed}
                    tone="indigo"
                    onRailHover={handleRailHover('Agents')}
                    onRailLeave={handleRailLeave}
                    icon={<Bot className="w-3.5 h-3.5" />}
                    label="Agents"
                    active={view === 'agents' || selectedEcosystemItem?.kind === 'agents'}
                    onClick={() => navigateToView('agents')}
                  />
                  <SidebarItem
                    collapsed={isSidebarCollapsed}
                    tone="emerald"
                    onRailHover={handleRailHover('MCP Servers')}
                    onRailLeave={handleRailLeave}
                    icon={<Server className="w-3.5 h-3.5" />}
                    label="MCP Servers"
                    active={view === 'mcp' || selectedEcosystemItem?.kind === 'mcp'}
                    onClick={() => navigateToView('mcp')}
                  />
                  <SidebarItem
                    collapsed={isSidebarCollapsed}
                    tone="violet"
                    onRailHover={handleRailHover('Templates')}
                    onRailLeave={handleRailLeave}
                    icon={<LayoutTemplate className="w-3.5 h-3.5" />}
                    label="Templates"
                    active={view === 'templates' || selectedEcosystemItem?.kind === 'templates'}
                    onClick={() => navigateToView('templates')}
                  />
                  <SidebarItem
                    collapsed={isSidebarCollapsed}
                    tone="amber"
                    onRailHover={handleRailHover('Prompts')}
                    onRailLeave={handleRailLeave}
                    icon={<Wand2 className="w-3.5 h-3.5" />}
                    label="Prompts"
                    active={view === 'prompts' || selectedEcosystemItem?.kind === 'prompts'}
                    onClick={() => navigateToView('prompts')}
                  />
                  <SidebarItem
                    collapsed={isSidebarCollapsed}
                    tone="rose"
                    onRailHover={handleRailHover('Design MD', 'New')}
                    onRailLeave={handleRailLeave}
                    icon={<FileCode2 className="w-3.5 h-3.5" />}
                    label="Design MD"
                    badge="New"
                    active={view === 'designmd' || selectedEcosystemItem?.kind === 'designmd'}
                    onClick={() => navigateToView('designmd')}
                  />
                </div>
              </div>

              <div className={isSidebarCollapsed ? 'pt-3 pb-1 lg:pt-3 lg:pb-1 lg:border-t lg:border-white/10' : 'pt-3.5 pb-1'}>
                <p className={`px-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-text-secondary/70 mb-1.5 ${isSidebarCollapsed ? 'lg:hidden' : ''}`}>Browse</p>
                <div className="space-y-0.5">
                  <SidebarItem
                    collapsed={isSidebarCollapsed}
                    tone="emerald"
                    onRailHover={handleRailHover('Coupon Codes')}
                    onRailLeave={handleRailLeave}
                    icon={<Tag className="w-3.5 h-3.5" />}
                    label="Coupon Codes"
                    active={view === 'coupons'}
                    onClick={() => navigateToView('coupons')}
                  />
                  <SidebarItem
                    collapsed={isSidebarCollapsed}
                    tone="blue"
                    onRailHover={handleRailHover('Newest Additions')}
                    onRailLeave={handleRailLeave}
                    icon={<Sparkles className="w-3.5 h-3.5" />}
                    label="Newest Additions"
                    active={view === 'newest'}
                    onClick={() => navigateToView('newest')}
                  />
                  <SidebarItem
                    collapsed={isSidebarCollapsed}
                    tone="indigo"
                    onRailHover={handleRailHover('Newsletter')}
                    onRailLeave={handleRailLeave}
                    icon={<Mail className="w-3.5 h-3.5" />}
                    label="Newsletter"
                    active={view === 'newsletter'}
                    onClick={() => navigateToView('newsletter')}
                  />
                </div>
              </div>

              <div className={isSidebarCollapsed ? 'pt-3 pb-1 lg:pt-3 lg:pb-1 lg:border-t lg:border-white/10' : 'pt-3.5 pb-2'}>
                <p className={`px-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-text-secondary/70 mb-1.5 ${isSidebarCollapsed ? 'lg:hidden' : ''}`}>Categories</p>
                <div className="space-y-0.5">
                  {categories.map((cat, idx) => (
                    <SidebarItem
                      key={cat.id}
                      collapsed={isSidebarCollapsed}
                      tone={(['blue', 'indigo', 'cyan', 'emerald', 'violet', 'amber'] as const)[idx % 6]}
                      onRailHover={handleRailHover(cat.name)}
                      onRailLeave={handleRailLeave}
                      icon={getCategoryIconElement(cat.id, cat.name)}
                      label={cat.name}
                      active={selectedCategory === cat.id}
                      onClick={() => {
                        navigateToView('explore');
                        setSelectedCategory(cat.id);
                        setSearchQuery('');
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className={isSidebarCollapsed ? 'pt-3 pb-2 lg:pt-3 lg:pb-2 lg:border-t lg:border-white/10' : 'pt-3 pb-2'}>
                <p className={`px-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-text-secondary/70 mb-1.5 ${isSidebarCollapsed ? 'lg:hidden' : ''}`}>Trending Now</p>
                <div className={isSidebarCollapsed ? 'lg:flex lg:flex-col lg:items-center lg:gap-2 space-y-1.5 lg:space-y-0 px-1 lg:px-0' : 'space-y-1.5 px-1'}>
                  {tools.filter(t => t.isTrending).slice(0, 3).map(tool => (
                    <motion.div
                      key={tool.id}
                      whileHover={{ y: -1 }}
                      onMouseEnter={handleRailHover(tool.name, 'Trending')}
                      onMouseLeave={handleRailLeave}
                      onClick={() => {
                        setSelectedTool(tool);
                        setSelectedEcosystemItem(null);
                        setSelectedArticle(null);
                        setSelectedMarketplaceItem(null);
                      }}
                      className={`flex items-center cursor-pointer group/trending ${isSidebarCollapsed
                        ? 'gap-2.5 p-1 lg:p-0 lg:justify-center lg:w-9 lg:h-9 rounded-xl lg:bg-white/5 lg:border lg:border-white/10 lg:hover:border-primary/40 lg:shadow-sm'
                        : 'gap-2.5 px-2 py-1.5 rounded-xl hover:bg-white/5'
                        }`}
                    >
                      <img src={tool.logo} onError={(e) => handleLogoError(e, tool.name, tool.url)} className="w-7 h-7 rounded-lg object-cover border border-white/10 shrink-0" alt={tool.name} referrerPolicy="no-referrer" />
                      <div className={`flex-1 min-w-0 ${isSidebarCollapsed ? 'lg:hidden' : ''}`}>
                        <p className="text-xs font-bold text-white leading-tight group-hover/trending:text-primary transition-colors">{tool.name}</p>
                        <p className="text-[10px] text-text-secondary line-clamp-1">{tool.tagline}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </nav>

            {/* Bottom Actions */}
            <div className={`pt-2.5 border-t border-white/10 space-y-1 ${isSidebarCollapsed ? 'lg:flex lg:flex-col lg:items-center' : ''}`}>
              <motion.button
                type="button"
                whileHover={{ x: isSidebarCollapsed ? 0 : 2, y: isSidebarCollapsed ? -1 : 0 }}
                onMouseEnter={handleRailHover('Submit a Tool')}
                onMouseLeave={handleRailLeave}
                aria-label="Submit a Tool"
                className={`sidebar-item w-full text-primary hover:bg-primary/10 ${isSidebarCollapsed ? 'lg:justify-center lg:px-0 lg:w-10 lg:h-10 lg:rounded-2xl' : ''
                  }`}
                onClick={() => {
                  setModalType('submission');
                  setIsSubmitModalOpen(true);
                }}
              >
                <span className={`flex items-center justify-center w-7 h-7 rounded-lg shrink-0 transition-all duration-200 border border-primary/25 bg-primary/10 text-primary ${isSidebarCollapsed ? 'lg:w-9 lg:h-9 lg:rounded-xl' : ''}`}>
                  <Zap className="w-3.5 h-3.5" />
                </span>
                <span className={`font-bold whitespace-normal leading-tight ${isSidebarCollapsed ? 'lg:hidden' : ''}`}>Submit a Tool</span>
              </motion.button>
              <SidebarItem
                collapsed={isSidebarCollapsed}
                tone="cyan"
                onRailHover={handleRailHover('Settings')}
                onRailLeave={handleRailLeave}
                icon={<Settings className="w-3.5 h-3.5" />}
                label="Settings"
                onClick={() => navigateToView('explore')}
              />
            </div>
          </div>
        </aside>

        {/* Floating Tooltip Overlay for Collapsed Sidebar Icons */}
        {isSidebarCollapsed && railTooltip && (
          <div
            style={{ top: railTooltip.top }}
            className="hidden lg:flex fixed left-[92px] -translate-y-1/2 z-[120] items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-xl border border-white/15 pointer-events-none whitespace-nowrap"
          >
            <span>{railTooltip.label}</span>
            {railTooltip.badge && (
              <span className="px-1.5 py-0.5 rounded bg-primary text-white text-[9px] font-bold uppercase">
                {railTooltip.badge}
              </span>
            )}
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">

          {/* Header */}
          <header className={`min-h-16 sm:h-20 pt-[env(safe-area-inset-top)] flex items-center justify-between px-4 sm:px-8 transition-all duration-300 z-30 shrink-0 ${isScrolled ? 'bg-background/90 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'}`}>
            <div className="flex items-center gap-3 sm:gap-6 flex-1 min-w-0">
              <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} aria-label="Open menu" className="lg:hidden p-2 -ml-1 rounded-xl text-text-secondary hover:text-white hover:bg-white/5 transition-colors">
                <Menu className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={() => navigateToView('explore')}
                className="flex items-center lg:hidden min-w-0"
              >
                <span className="text-lg font-black tracking-tight text-white font-display truncate">
                  ToolShelf <span className="text-primary">AI</span>
                </span>
              </button>
              <div className="hidden xl:flex items-center gap-8 text-sm font-medium text-text-secondary">
                <button
                  onClick={() => navigateToView('explore')}
                  className={`relative py-2 transition-colors hover:text-primary ${view === 'explore' && !selectedTool && !selectedCategory && !selectedCollection && !selectedArticle && !selectedMarketplaceItem && !selectedEcosystemItem ? 'text-primary font-semibold' : ''}`}
                >
                  Browse AI Tools
                  {view === 'explore' && !selectedTool && !selectedCategory && !selectedCollection && !selectedArticle && !selectedMarketplaceItem && !selectedEcosystemItem && <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
                </button>
                <button
                  onClick={() => navigateToView('coupons')}
                  className={`relative py-2 transition-colors hover:text-primary ${view === 'coupons' ? 'text-primary font-semibold' : ''}`}
                >
                  Deals
                  {view === 'coupons' && <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
                </button>
                <button
                  onClick={() => navigateToView('newest')}
                  className={`relative py-2 transition-colors hover:text-primary flex items-center gap-1.5 ${view === 'newest' ? 'text-primary font-semibold' : ''}`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Newest
                  {view === 'newest' && <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
                </button>
                <button
                  onClick={() => navigateToView('marketplace')}
                  className={`relative py-2 transition-colors hover:text-primary flex items-center gap-1.5 ${view === 'marketplace' ? 'text-primary font-semibold' : ''}`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Marketplace
                  {view === 'marketplace' && <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
                </button>
                <button
                  onClick={() => navigateToView('skills')}
                  className={`relative py-2 transition-colors hover:text-primary flex items-center gap-1.5 ${view === 'skills' ? 'text-primary font-semibold' : ''}`}
                >
                  AI Ecosystem
                  {view === 'skills' && <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4 shrink-0">
              <div className="relative hidden md:block group">
                <div className="relative flex items-center">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary w-4 h-4 group-focus-within:text-primary transition-colors" />
                  <input
                    type="text"
                    placeholder="Search AI tools..."
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-1 focus:ring-primary/50 outline-none w-56 xl:w-72 transition-all group-focus-within:bg-white/10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileSearchOpen((prev) => !prev)}
                aria-label="Toggle search"
                className="md:hidden p-2 rounded-xl text-text-secondary hover:text-white hover:bg-white/5 transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-1.5 sm:gap-2.5">
                <span className="hidden sm:inline-flex">
                  <HeaderAction icon={<Heart className="w-5 h-5" />} />
                </span>
                <ThemeToggle
                  theme={theme}
                  onToggle={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                />
              </div>
              <div className="hidden sm:block w-px h-6 bg-white/10 mx-1" />
              <button
                type="button"
                onClick={() => {
                  setModalType('submission');
                  setIsSubmitModalOpen(true);
                }}
                className="header-submit-btn hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors shrink-0"
              >
                Submit Tool
              </button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsAIAssistantOpen(true)}
                aria-label="Open AI Assistant"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary p-[1px] relative group shrink-0"
              >
                <div className="w-full h-full rounded-[11px] bg-primary flex items-center justify-center overflow-hidden">
                  <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-white relative z-10" />
                </div>
                <div className="absolute -top-1 -right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-accent rounded-full border-2 border-background animate-pulse" />
              </motion.button>
            </div>
          </header>

          {/* Mobile Expandable Search Bar */}
          {isMobileSearchOpen && (
            <div className="md:hidden px-4 pb-3 pt-1 border-b border-white/5 bg-background/95 shrink-0">
              <div className="relative flex items-center">
                <Search className="absolute left-3.5 text-text-secondary w-4 h-4" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search AI tools, tags..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (view !== 'explore') navigateToView('explore');
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-10 text-sm text-white outline-none focus:border-primary/40"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 text-text-secondary hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Scrollable Area */}
          <div ref={mainScrollRef} className="flex-1 overflow-y-auto custom-scrollbar mobile-scroll-touch px-4 sm:px-8 pb-28 lg:pb-12">
            <AnimatePresence mode="wait">
              {selectedTool ? (
                <ToolDetail
                  tool={selectedTool}
                  tools={tools}
                  onBack={() => setSelectedTool(null)}
                  onSelectTool={(t) => setSelectedTool(t)}
                />
              ) : selectedArticle ? (
                <ArticleDetail article={selectedArticle} onBack={() => setSelectedArticle(null)} />
              ) : selectedMarketplaceItem ? (
                <MarketplaceItemDetail
                  item={selectedMarketplaceItem}
                  allItems={marketplaceItems}
                  wishlist={marketplaceWishlist}
                  onToggleWishlist={toggleMarketplaceWishlist}
                  onSelectItem={setSelectedMarketplaceItem}
                  onBack={() => setSelectedMarketplaceItem(null)}
                />
              ) : selectedEcosystemItem ? (
                <EcosystemItemDetailView selected={selectedEcosystemItem} onBack={() => setSelectedEcosystemItem(null)} />
              ) : view === 'skills' ? (
                <SkillsPage
                  items={skills}
                  isLoading={isLoadingFullSkills}
                  onSelect={(item) => setSelectedEcosystemItem({ kind: 'skills', item })}
                />
              ) : view === 'agents' ? (
                <AgentsPage items={agents} onSelect={(item) => setSelectedEcosystemItem({ kind: 'agents', item })} />
              ) : view === 'mcp' ? (
                <McpPage items={mcpServers} onSelect={(item) => setSelectedEcosystemItem({ kind: 'mcp', item })} />
              ) : view === 'templates' ? (
                <TemplatesPage items={templates} onSelect={(item) => setSelectedEcosystemItem({ kind: 'templates', item })} />
              ) : view === 'prompts' ? (
                <PromptsPage items={prompts} onSelect={(item) => setSelectedEcosystemItem({ kind: 'prompts', item })} />
              ) : view === 'designmd' ? (
                <DesignMdPage items={designMds} onSelect={(item) => setSelectedEcosystemItem({ kind: 'designmd', item })} />
              ) : view === 'coupons' ? (
                <CouponsPage
                  coupons={coupons}
                  tools={tools}
                  isSubmitModalOpen={isSubmitModalOpen}
                  setIsSubmitModalOpen={setIsSubmitModalOpen}
                  setModalType={setModalType}
                />
              ) : view === 'newest' ? (
                <NewestAdditionsPage tools={tools} categories={categories} onSelectTool={setSelectedTool} />
              ) : view === 'marketplace' ? (
                <MarketplacePage
                  items={marketplaceItems}
                  onSelectItem={setSelectedMarketplaceItem}
                  wishlist={marketplaceWishlist}
                  onToggleWishlist={toggleMarketplaceWishlist}
                  setIsSubmitModalOpen={setIsSubmitModalOpen}
                  setModalType={setModalType}
                />
              ) : view === 'newsletter' ? (
                <NewsletterPage />
              ) : view === 'articles' ? (
                <ArticlesPage articles={articles} onSelectArticle={setSelectedArticle} />
              ) : view === 'collections' ? (
                selectedCollection ? (
                  <CollectionDetail collection={selectedCollection} tools={tools} onBack={() => setSelectedCollection(null)} onToolClick={(t) => setSelectedTool(t)} />
                ) : (
                  <CollectionsPage
                    collections={collections}
                    categories={categories}
                    tools={tools}
                    onCollectionClick={(c) => setSelectedCollection(c)}
                    onToolClick={(t) => setSelectedTool(t)}
                    onFilter={(q) => {
                      setSearchQuery(q);
                      setView('explore');
                      setSelectedTool(null);
                      setSelectedCategory(null);
                      setSelectedCollection(null);
                      setSelectedArticle(null);
                    }}
                    onCategorySelect={(catId) => {
                      setSelectedCategory(catId);
                      setView('explore');
                      setSelectedTool(null);
                      setSelectedCollection(null);
                      setSelectedArticle(null);
                      setSearchQuery('');
                    }}
                  />
                )
              ) : (
                <motion.div
                  key="explore"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="space-y-16 pt-6"
                >
                  {/* Category Header (if selected) */}
                  {selectedCategory && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="relative py-16 px-10 rounded-[3rem] bg-card/40 border border-white/5 overflow-hidden group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-50" />
                      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="space-y-4 text-center md:text-left">
                          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
                            Category
                          </div>
                          <h1 className="text-5xl md:text-6xl font-bold font-display text-white">
                            {categories.find(c => c.id === selectedCategory)?.name}
                          </h1>
                          <p className="text-xl text-text-secondary max-w-xl">
                            Discover the best AI tools for {categories.find(c => c.id === selectedCategory)?.name.toLowerCase()}.
                          </p>
                        </div>
                        <button
                          onClick={() => setSelectedCategory(null)}
                          className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all flex items-center gap-2 group/back"
                        >
                          <ArrowLeft className="w-5 h-5 group-hover/back:-translate-x-1 transition-transform" />
                          Back to All Tools
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Royal Blue Winter Hero Showcase */}
                  {!selectedCategory && (
                    <section className="blue-banner-surface relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#2563EB] via-[#1D68FF] to-[#3B5BDB] px-5 py-12 sm:px-12 sm:py-16 md:py-20 text-center shadow-[0_24px_60px_-15px_rgba(29,104,255,0.35)]">
                      {/* Animated Fluid Winter Waves, Frost Glow & Scattering Droplets */}
                      <WinterWaveBackdrop />

                      <div className="relative z-10 max-w-4xl mx-auto space-y-6">
                        <p className="text-xs sm:text-sm font-medium text-blue-100">
                          Curated AI Directory · {tools.length}+ Tools · {skills.length + mcpServers.length + agents.length}+ Ecosystem Assets
                        </p>

                        <div className="space-y-4">
                          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] font-display text-white">
                            Everything your workflow needs to master AI, all in one place.
                          </h1>
                          <p className="text-blue-100 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed">
                            Explore top AI tools, autonomous agents, skills, MCP servers, templates, and prompts to transform your daily output.
                          </p>
                        </div>

                        {/* Centered Action Pills (Screenshot CTA Pair) */}
                        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' })}
                            className="banner-pill-cta px-6 py-3 rounded-full bg-white text-blue-950 font-semibold text-sm shadow-sm hover:bg-blue-50 transition-colors"
                          >
                            Browse {tools.length}+ Tools
                          </button>
                          <button
                            type="button"
                            onClick={() => navigateToView('skills')}
                            className="px-6 py-3 rounded-full border border-white/40 bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
                          >
                            Explore AI Skills &amp; MCP
                          </button>
                        </div>

                        {/* Clean Hero Search Input */}
                        <div className="max-w-2xl mx-auto pt-2">
                          <div className="relative flex items-center bg-white rounded-full p-1.5 shadow-lg">
                            <Search className="ml-4 text-slate-400 w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                            <input
                              type="text"
                              placeholder={`Search ${tools.length.toLocaleString()}+ AI tools, use cases, skills, MCP servers...`}
                              className="w-full bg-transparent px-3 sm:px-4 py-2 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 outline-none"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button
                              type="button"
                              onClick={() => document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' })}
                              className="px-5 py-2 rounded-full bg-[#1D68FF] hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-colors shrink-0"
                            >
                              Search
                            </button>
                          </div>
                        </div>

                        {/* Trusted By Ecosystem Wordmarks */}
                        <div className="pt-6 space-y-3">
                          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-blue-100/80">
                            Covering leading AI platforms &amp; ecosystems
                          </p>
                          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-white/85 text-sm sm:text-base font-bold tracking-tight font-display">
                            <span className="opacity-90">OpenAI</span>
                            <span className="opacity-90">Anthropic</span>
                            <span className="opacity-90">NVIDIA</span>
                            <span className="opacity-90">DeepMind</span>
                            <span className="opacity-90">Notion</span>
                            <span className="opacity-90">Vercel</span>
                          </div>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* Spotlight Underline Tabs + Horizontal Split Feature Rows (Screenshot Panel 2) */}
                  {!selectedCategory && (
                    <section className="space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
                        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
                          <button
                            type="button"
                            onClick={() => setSpotlightTab('popular')}
                            className={`pb-3.5 text-sm font-semibold inline-flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${spotlightTab === 'popular'
                              ? 'border-primary text-primary'
                              : 'border-transparent text-text-secondary hover:text-white'
                              }`}
                          >
                            <TrendingUp className="w-4 h-4" />
                            Popular Tools
                          </button>
                          <button
                            type="button"
                            onClick={() => setSpotlightTab('newest')}
                            className={`pb-3.5 text-sm font-semibold inline-flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${spotlightTab === 'newest'
                              ? 'border-primary text-primary'
                              : 'border-transparent text-text-secondary hover:text-white'
                              }`}
                          >
                            <Star className="w-4 h-4" />
                            New Tools
                          </button>
                          <button
                            type="button"
                            onClick={() => setSpotlightTab('ecosystem')}
                            className={`pb-3.5 text-sm font-semibold inline-flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${spotlightTab === 'ecosystem'
                              ? 'border-primary text-primary'
                              : 'border-transparent text-text-secondary hover:text-white'
                              }`}
                          >
                            <Bot className="w-4 h-4" />
                            Skills &amp; MCP
                            <span className="px-2 py-0.5 rounded-full bg-primary/15 text-primary text-[11px] font-bold">
                              +{(Math.max(skills.length, TOTAL_SKILLS_COUNT) + mcpServers.length).toLocaleString()}
                            </span>
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' })}
                          className="mb-2 px-3.5 py-1.5 rounded-xl bg-card border border-white/10 text-xs font-semibold text-white hover:border-primary/40 transition-colors inline-flex items-center gap-2"
                        >
                          <Filter className="w-3.5 h-3.5 text-text-secondary" />
                          Filters
                        </button>
                      </div>

                      {spotlightTab === 'ecosystem' ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                          {skills.slice(0, 3).map((skill) => (
                            <div
                              key={skill.id}
                              onClick={() => setSelectedEcosystemItem({ kind: 'skills', item: skill })}
                              className="tech-card rounded-2xl p-4 cursor-pointer flex flex-col justify-between gap-3"
                            >
                              <div className="space-y-2.5">
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-2 min-w-0">
                                    <img
                                      src={skill.logo}
                                      alt={skill.name}
                                      onError={(e) => handleLogoError(e, skill.name, skill.url || 'skills-hub.ai')}
                                      className="w-8 h-8 rounded-lg border border-white/10 bg-white/5 object-cover shrink-0"
                                    />
                                    <div className="min-w-0">
                                      <div className="flex items-center gap-1">
                                        <h3 className="text-sm font-bold text-white font-display truncate">{skill.name}</h3>
                                        <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                                      </div>
                                      <p className="text-[11px] text-text-secondary truncate">{skill.source || skill.category}</p>
                                    </div>
                                  </div>
                                  <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] font-bold shrink-0">
                                    {skill.pricing}
                                  </span>
                                </div>

                                <div className="rounded-xl bg-slate-900/90 p-2.5 border border-white/10 text-left">
                                  <pre className="text-[11px] font-mono text-slate-100 whitespace-pre-wrap line-clamp-2 leading-relaxed">
                                    {skill.installCommand}
                                  </pre>
                                </div>

                                <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                                  {skill.tagline}
                                </p>
                              </div>

                              <div className="pt-2.5 border-t border-white/5 flex items-center justify-between gap-2 text-[11px]">
                                <span className="text-text-secondary font-medium">
                                  {skill.installs.toLocaleString()} installs
                                </span>
                                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#1D68FF] text-white font-semibold">
                                  Inspect <ExternalLink className="w-3 h-3" />
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                          {(spotlightTab === 'popular' ? featuredTools.slice(0, 3) : newestSpotlightTools.slice(0, 3)).map((tool) => {
                            const host = getHostname(tool.url);
                            return (
                              <div
                                key={`split-${tool.id}`}
                                onClick={() => setSelectedTool(tool)}
                                className="tech-card rounded-2xl p-4 cursor-pointer flex flex-col justify-between gap-3"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-2 min-w-0">
                                    <img
                                      src={tool.logo}
                                      alt={tool.name}
                                      onError={(e) => handleLogoError(e, tool.name, tool.url)}
                                      className="w-8 h-8 rounded-lg border border-white/10 bg-white/5 object-cover shrink-0"
                                    />
                                    <div className="min-w-0">
                                      <div className="flex items-center gap-1">
                                        <h3 className="text-sm font-bold text-white font-display truncate">{tool.name}</h3>
                                        <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                                      </div>
                                      <p className="text-[11px] font-mono text-text-secondary truncate">{host}</p>
                                    </div>
                                  </div>
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] font-bold text-white shrink-0">
                                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                                    {tool.rating.toFixed(1)}
                                  </span>
                                </div>

                                <div className="grid grid-cols-12 gap-3 items-center">
                                  <div className="col-span-7 space-y-1.5">
                                    <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                                      {tool.tagline}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5 text-[11px] text-primary font-medium">
                                      <span className="truncate">#{tool.category.replace(/\s+/g, '')}</span>
                                      {tool.tags[0] && (
                                        <span className="truncate">#{tool.tags[0].replace(/\s+/g, '')}</span>
                                      )}
                                    </div>
                                  </div>
                                  <div className="col-span-5">
                                    <div className="aspect-[16/10] rounded-lg overflow-hidden border border-white/10 bg-white/5">
                                      <img
                                        src={tool.thumbnail || tool.screenshots[0]}
                                        alt={tool.name}
                                        loading="lazy"
                                        decoding="async"
                                        onError={(e) => handleCoverError(e, tool.logo)}
                                        className="w-full h-full object-cover"
                                        referrerPolicy="no-referrer"
                                      />
                                    </div>
                                  </div>
                                </div>

                                <div className="pt-2.5 border-t border-white/5 flex items-center justify-between gap-2 text-[11px]">
                                  <span className="px-2 py-0.5 rounded bg-primary/10 text-primary font-semibold">
                                    {tool.pricing}
                                  </span>
                                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#1D68FF] hover:bg-blue-700 text-white font-semibold transition-colors">
                                    View Tool <ExternalLink className="w-3 h-3" />
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  )}

                  {/* Stats Row */}
                  {!selectedCategory && (
                    <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <StatCard label="Total AI Tools" value={`${tools.length}+`} icon={<Layers className="w-5 h-5 text-primary" />} />
                      <StatCard label="Skills, Agents & MCP" value={`${(Math.max(skills.length, TOTAL_SKILLS_COUNT) + mcpServers.length + agents.length + designMds.length).toLocaleString()}+`} icon={<Bot className="w-5 h-5 text-primary" />} />
                      <StatCard label="Categories" value={String(categories.length)} icon={<LayoutGrid className="w-5 h-5 text-primary" />} />
                      <StatCard label="Templates & Prompts" value={`${templates.length + prompts.length}+`} icon={<Wand2 className="w-5 h-5 text-primary" />} />
                    </section>
                  )}

                  {/* Royal Blue Curated Collections Shelf (Screenshot Bottom-Right Showcase) */}
                  {!selectedCategory && (
                    <section className="blue-banner-surface rounded-3xl bg-gradient-to-br from-[#2962FF] via-[#1D68FF] to-[#1E40AF] p-5 sm:p-8 space-y-6 shadow-[0_20px_50px_-15px_rgba(29,104,255,0.3)]">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3 flex-wrap">
                          <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
                            Curated Collections
                          </h2>
                          <div className="flex items-center gap-1 bg-white/15 p-1 rounded-xl">
                            {([
                              { id: 'all', label: 'All' },
                              { id: 'new', label: 'New' },
                              { id: 'popular', label: 'Popular' },
                            ] as const).map((tab) => (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => {
                                  setCollectionShelfTab(tab.id);
                                  setCollectionCarouselOffset(0);
                                }}
                                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${collectionShelfTab === tab.id
                                  ? 'bg-white text-slate-900'
                                  : 'text-white/85 hover:bg-white/15'
                                  }`}
                              >
                                {tab.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setView('collections')}
                            className="text-xs font-semibold text-white/90 hover:text-white mr-2 inline-flex items-center gap-1"
                          >
                            All {collections.length} stacks <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label="Previous collections"
                            onClick={() => setCollectionCarouselOffset((prev) => Math.max(0, prev - 3))}
                            disabled={collectionCarouselOffset === 0}
                            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 disabled:opacity-40 text-white flex items-center justify-center transition-colors"
                          >
                            <ArrowLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            aria-label="Next collections"
                            onClick={() =>
                              setCollectionCarouselOffset((prev) =>
                                prev + 3 >= shelfCollections.length ? 0 : prev + 3
                              )
                            }
                            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                          >
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {shelfCollections.slice(collectionCarouselOffset, collectionCarouselOffset + 3).map((collection) => {
                          const includedNames = (collection.toolIds || [])
                            .map((tid) => tools.find((t) => t.id === tid)?.name)
                            .filter((x): x is string => Boolean(x))
                            .slice(0, 3);

                          return (
                            <div
                              key={collection.id}
                              onClick={() => { setView('collections'); setSelectedCollection(collection); }}
                              className="banner-inner-card group cursor-pointer bg-white rounded-2xl p-4 shadow-lg flex flex-col justify-between gap-4 hover:-translate-y-1 transition-transform duration-200"
                            >
                              <div className="space-y-3">
                                <div className="flex items-center justify-between text-xs">
                                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D68FF]">
                                    <BookOpen className="w-3.5 h-3.5" />
                                    Curated Stack
                                  </span>
                                  <span className="text-slate-500 font-medium">
                                    {collection.toolCount} tools
                                  </span>
                                </div>

                                <div className="aspect-[16/9] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                                  <img
                                    src={collection.coverImage}
                                    loading="lazy"
                                    decoding="async"
                                    alt={collection.title}
                                    onError={(e) => handleCoverError(e, collection.author.avatar)}
                                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                                    referrerPolicy="no-referrer"
                                  />
                                </div>

                                <div className="space-y-1">
                                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#1D68FF] transition-colors line-clamp-1 font-display">
                                    {collection.title}
                                  </h3>
                                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                                    {collection.description}
                                  </p>
                                </div>

                                <div className="space-y-1.5 pt-1">
                                  <p className="text-[11px] font-semibold text-slate-500">
                                    Inside this Stack:
                                  </p>
                                  <ul className="space-y-1">
                                    {(includedNames.length ? includedNames : collection.tags.slice(0, 3)).map((entry) => (
                                      <li key={entry} className="flex items-center gap-1.5 text-xs text-slate-700">
                                        <Check className="w-3.5 h-3.5 text-[#1D68FF] shrink-0" />
                                        <span className="truncate">{entry}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>

                              <span className="w-full py-2.5 rounded-xl bg-[#1D68FF] group-hover:bg-blue-700 text-white text-xs font-semibold text-center transition-colors block">
                                View Stack
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  )}

                  {/* Full Directory: Left "Apply Filters" Panel + Right 3-Column Card Grid (Screenshot Top-Right Panel) */}
                  <section id="directory" className="pt-4 space-y-6">
                    <div className="flex flex-col lg:flex-row gap-7 items-start">
                      {/* Left Sidebar: Apply Filters */}
                      <aside className="w-full lg:w-64 shrink-0 rounded-2xl border border-slate-400/25 bg-card shadow-sm p-4 space-y-4 lg:sticky lg:top-4">
                        <div className="flex items-center justify-between">
                          <h2 className="text-sm font-bold text-white">Apply Filters</h2>
                          {(selectedCategory || selectedUseCase || directoryPricing !== 'all' || selectedTags.length > 0 || searchQuery) && (
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedCategory(null);
                                setSelectedUseCase(null);
                                setDirectoryPricing('all');
                                setSelectedTags([]);
                                setSearchQuery('');
                              }}
                              className="text-xs font-semibold text-primary hover:underline"
                            >
                              Reset
                            </button>
                          )}
                        </div>

                        <div className="relative">
                          <Search className="w-3.5 h-3.5 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search directory..."
                            className="w-full pl-8 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder:text-text-secondary outline-none focus:border-primary"
                          />
                        </div>

                        {/* Categories Accordion */}
                        <div className="border-t border-white/10 pt-3 space-y-2">
                          <button
                            type="button"
                            onClick={() => setIsCatFilterOpen((o) => !o)}
                            className="w-full flex items-center justify-between text-xs font-bold text-white"
                          >
                            <span className="flex items-center gap-1.5">
                              <LayoutGrid className="w-3.5 h-3.5 text-primary" />
                              Categories
                            </span>
                            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isCatFilterOpen ? 'rotate-180' : ''}`} />
                          </button>
                          {isCatFilterOpen && (
                            <div className="space-y-1.5 max-h-56 overflow-y-auto custom-scrollbar pr-1">
                              <label className="flex items-center justify-between gap-2 text-xs cursor-pointer py-1 text-text-secondary hover:text-white">
                                <span className="flex items-center gap-2">
                                  <input
                                    type="checkbox"
                                    checked={!selectedCategory}
                                    onChange={() => setSelectedCategory(null)}
                                    className="rounded border-white/20 text-primary focus:ring-primary"
                                  />
                                  <span>All Categories</span>
                                </span>
                                <span className="text-[11px] font-mono">{tools.length}</span>
                              </label>
                              {categories.map((cat) => {
                                const count = tools.filter((t) => t.category === cat.id).length;
                                const checked = selectedCategory === cat.id;
                                return (
                                  <label
                                    key={cat.id}
                                    className={`flex items-center justify-between gap-2 text-xs cursor-pointer py-1 ${checked ? 'text-primary font-semibold' : 'text-text-secondary hover:text-white'
                                      }`}
                                  >
                                    <span className="flex items-center gap-2 min-w-0">
                                      <input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={() => setSelectedCategory(checked ? null : cat.id)}
                                        className="rounded border-white/20 text-primary focus:ring-primary shrink-0"
                                      />
                                      <span className="truncate">{cat.name}</span>
                                    </span>
                                    <span className="text-[11px] font-mono shrink-0">{count}</span>
                                  </label>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        {/* Use Cases Accordion */}
                        <div className="border-t border-white/10 pt-3 space-y-2">
                          <button
                            type="button"
                            onClick={() => setIsUseCaseFilterOpen((o) => !o)}
                            className="w-full flex items-center justify-between text-xs font-bold text-white"
                          >
                            <span className="flex items-center gap-1.5">
                              <Target className="w-3.5 h-3.5 text-primary" />
                              Use Cases
                            </span>
                            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isUseCaseFilterOpen ? 'rotate-180' : ''}`} />
                          </button>
                          {isUseCaseFilterOpen && (
                            <div className="space-y-1.5 max-h-56 overflow-y-auto custom-scrollbar pr-1">
                              <label className="flex items-center justify-between gap-2 text-xs cursor-pointer py-1 text-text-secondary hover:text-white">
                                <span className="flex items-center gap-2">
                                  <input
                                    type="checkbox"
                                    checked={!selectedUseCase}
                                    onChange={() => setSelectedUseCase(null)}
                                    className="rounded border-white/20 text-primary focus:ring-primary"
                                  />
                                  <span>All Use Cases</span>
                                </span>
                                <span className="text-[11px] font-mono">{tools.length}</span>
                              </label>
                              {topUseCases.map(([useCase, count]) => {
                                const checked = selectedUseCase === useCase;
                                return (
                                  <label
                                    key={useCase}
                                    className={`flex items-center justify-between gap-2 text-xs cursor-pointer py-1 ${checked ? 'text-primary font-semibold' : 'text-text-secondary hover:text-white'
                                      }`}
                                  >
                                    <span className="flex items-center gap-2 min-w-0">
                                      <input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={() => setSelectedUseCase(checked ? null : useCase)}
                                        className="rounded border-white/20 text-primary focus:ring-primary shrink-0"
                                      />
                                      <span className="truncate">{useCase}</span>
                                    </span>
                                    <span className="text-[11px] font-mono shrink-0">{count}</span>
                                  </label>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        {/* Pricing Accordion */}
                        <div className="border-t border-white/10 pt-3 space-y-2">
                          <button
                            type="button"
                            onClick={() => setIsPriceFilterOpen((o) => !o)}
                            className="w-full flex items-center justify-between text-xs font-bold text-white"
                          >
                            <span className="flex items-center gap-1.5">
                              <Tag className="w-3.5 h-3.5 text-primary" />
                              Pricing Tier
                            </span>
                            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isPriceFilterOpen ? 'rotate-180' : ''}`} />
                          </button>
                          {isPriceFilterOpen && (
                            <div className="space-y-1.5">
                              {(['all', 'Free', 'Freemium', 'Paid'] as const).map((tier) => {
                                const checked = directoryPricing === tier;
                                const count = tier === 'all' ? tools.length : tools.filter((t) => t.pricing === tier).length;
                                return (
                                  <label
                                    key={tier}
                                    className={`flex items-center justify-between gap-2 text-xs cursor-pointer py-0.5 ${checked ? 'text-primary font-semibold' : 'text-text-secondary hover:text-white'
                                      }`}
                                  >
                                    <span className="flex items-center gap-2">
                                      <input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={() => setDirectoryPricing(checked && tier !== 'all' ? 'all' : tier)}
                                        className="rounded border-white/20 text-primary focus:ring-primary"
                                      />
                                      <span>{tier === 'all' ? 'All Pricing' : tier}</span>
                                    </span>
                                    <span className="text-[11px] font-mono">{count}</span>
                                  </label>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        {/* Popular Tags Accordion */}
                        <div className="border-t border-white/10 pt-3 space-y-2">
                          <button
                            type="button"
                            onClick={() => setIsTagFilterOpen((o) => !o)}
                            className="w-full flex items-center justify-between text-xs font-bold text-white"
                          >
                            <span className="flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-primary" />
                              Workflow Tags
                            </span>
                            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isTagFilterOpen ? 'rotate-180' : ''}`} />
                          </button>
                          {isTagFilterOpen && (
                            <div className="space-y-1.5 max-h-48 overflow-y-auto custom-scrollbar pr-1">
                              {topFilterTags.map(([tag, count]) => {
                                const checked = selectedTags.includes(tag);
                                return (
                                  <label
                                    key={tag}
                                    className={`flex items-center justify-between gap-2 text-xs cursor-pointer py-0.5 ${checked ? 'text-primary font-semibold' : 'text-text-secondary hover:text-white'
                                      }`}
                                  >
                                    <span className="flex items-center gap-2 min-w-0">
                                      <input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={() =>
                                          setSelectedTags((prev) =>
                                            prev.includes(tag)
                                              ? prev.filter((t) => t !== tag)
                                              : [...prev, tag]
                                          )
                                        }
                                        className="rounded border-white/20 text-primary focus:ring-primary shrink-0"
                                      />
                                      <span className="truncate">{tag}</span>
                                    </span>
                                    <span className="text-[11px] font-mono shrink-0">{count}</span>
                                  </label>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </aside>

                      {/* Right Column: Top Sort Bar + 3-Col Screenshot Tool Grid */}
                      <div className="flex-1 min-w-0 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-white/10">
                          <div>
                            <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
                              {selectedUseCase
                                ? selectedUseCase
                                : selectedCategory
                                  ? `${categories.find(c => c.id === selectedCategory)?.name} Directory`
                                  : 'Full AI Directory'}
                            </h2>
                            <p className="text-xs text-text-secondary">
                              Showing {Math.min(visibleToolsCount, filteredTools.length)} of {filteredTools.length} AI tools
                              {selectedCategory && selectedUseCase ? ` · Filtered by ${categories.find(c => c.id === selectedCategory)?.name}` : ''}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <select
                              aria-label="Sort AI tools directory"
                              value={directorySort}
                              onChange={(e) => setDirectorySort(e.target.value as 'default' | 'rating' | 'trending' | 'newest')}
                              className="px-3.5 py-2 rounded-xl bg-card border border-white/10 text-xs font-semibold text-white outline-none focus:border-primary cursor-pointer"
                            >
                              <option value="default" className="bg-card text-white">Curated Order</option>
                              <option value="newest" className="bg-card text-white">Last Added</option>
                              <option value="rating" className="bg-card text-white">Highest Rated</option>
                              <option value="trending" className="bg-card text-white">Trending First</option>
                            </select>
                          </div>
                        </div>

                        {filteredTools.length === 0 ? (
                          <div className="rounded-2xl border border-white/10 bg-card p-10 text-center space-y-3">
                            <p className="text-base font-bold text-white">No AI tools match those filters</p>
                            <p className="text-xs text-text-secondary">Try unchecking a category or clearing your search query.</p>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedCategory(null);
                                setSelectedUseCase(null);
                                setDirectoryPricing('all');
                                setSelectedTags([]);
                                setSearchQuery('');
                              }}
                              className="px-5 py-2 rounded-full bg-[#1D68FF] text-white text-xs font-semibold"
                            >
                              Reset Filters
                            </button>
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                            {filteredTools.slice(0, visibleToolsCount).map((tool, idx) => (
                              <ToolCard key={`tool-${tool.id}`} tool={tool} index={idx} onClick={() => setSelectedTool(tool)} />
                            ))}
                          </div>
                        )}

                        {filteredTools.length > visibleToolsCount && (
                          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                            <button
                              type="button"
                              onClick={() => setVisibleToolsCount(prev => prev + 24)}
                              className="px-8 py-2.5 rounded-full bg-[#1D68FF] hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors"
                            >
                              Show More ({filteredTools.length - visibleToolsCount} left)
                            </button>
                            <button
                              type="button"
                              onClick={() => setVisibleToolsCount(filteredTools.length)}
                              className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-white hover:border-primary/40 transition-colors"
                            >
                              Show All ({filteredTools.length})
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </section>

                  {/* Explore Sections (Moved below for categories) */}
                  <div className="space-y-24">
                    {/* Browse by Category Section */}
                    <section className="space-y-10 pt-16 border-t border-white/5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                            <LayoutGrid className="text-primary w-6 h-6" />
                          </div>
                          <div>
                            <h2 className="text-3xl font-bold font-display">Explore other Categories</h2>
                            <p className="text-text-secondary text-sm">Find tools tailored to your specific industry</p>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3.5 sm:gap-4">
                        {categories.map((cat, idx) => {
                          const tone = (['blue', 'indigo', 'violet', 'emerald', 'amber', 'cyan', 'rose'] as const)[idx % 7];
                          const isSelected = selectedCategory === cat.id;
                          const toolCount = tools.filter(t => t.category === cat.id).length;
                          return (
                            <motion.button
                              key={cat.id}
                              type="button"
                              whileHover={{ y: -3 }}
                              onClick={() => {
                                setSelectedCategory(cat.id);
                                setSelectedUseCase(null);
                                document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' });
                              }}
                              className={`tech-card flex flex-col items-center gap-3 p-5 rounded-2xl transition-all group ${isSelected ? 'bg-primary/10 ring-2 ring-primary/40' : ''}`}
                            >
                              <div
                                className={`cat-icon-badge w-14 h-14 rounded-2xl border flex items-center justify-center shadow-sm transition-all duration-200 group-hover:scale-110 group-hover:-rotate-3 ${
                                  isSelected
                                    ? 'bg-primary text-white border-primary shadow-[0_8px_20px_-6px_rgba(37,99,235,0.55)]'
                                    : CATEGORY_BADGE_TONES[tone]
                                }`}
                              >
                                {getCategoryIconElement(cat.id, cat.name, 'w-6 h-6')}
                              </div>
                              <div className="text-center space-y-0.5">
                                <p className="text-xs sm:text-sm font-bold text-white group-hover:text-primary transition-colors leading-snug">
                                  {cat.name}
                                </p>
                                <p className="text-[10px] font-semibold text-text-secondary uppercase tracking-wider">
                                  {toolCount} Tools
                                </p>
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>
                    </section>

                    {/* Browse by Use Case Section */}
                    <section className="space-y-8 pt-14 border-t border-white/10">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                            <Target className="text-primary w-6 h-6" />
                          </div>
                          <div>
                            <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">Browse by Use Case</h2>
                            <p className="text-text-secondary text-sm">Discover the best AI tools arranged by what you need to accomplish</p>
                          </div>
                        </div>
                        {selectedUseCase && (
                          <button
                            type="button"
                            onClick={() => setSelectedUseCase(null)}
                            className="text-xs font-semibold text-primary hover:underline"
                          >
                            Clear Use Case Filter
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {topUseCases.slice(0, 16).map(([useCase, count]) => {
                          const ucTools = tools.filter(t => (t.useCases || []).includes(useCase)).slice(0, 3);
                          const isActive = selectedUseCase === useCase;
                          return (
                            <motion.button
                              key={useCase}
                              type="button"
                              whileHover={{ y: -3 }}
                              onClick={() => {
                                setSelectedUseCase(isActive ? null : useCase);
                                setSelectedCategory(null);
                                document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' });
                              }}
                              className={`tech-card text-left p-4 rounded-2xl transition-all flex flex-col justify-between gap-3 ${isActive ? 'ring-1 ring-primary/40 bg-primary/10' : ''}`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <p className="text-sm font-bold text-white leading-snug">{useCase}</p>
                                <span className="px-2 py-0.5 rounded-full bg-primary/15 text-primary text-[11px] font-bold shrink-0">
                                  {count}
                                </span>
                              </div>
                              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                                <div className="flex -space-x-2">
                                  {ucTools.map((ut) => (
                                    <img
                                      key={ut.id}
                                      src={ut.logo}
                                      alt={ut.name}
                                      loading="lazy"
                                      onError={(e) => handleLogoError(e, ut.name, ut.url)}
                                      className="w-6 h-6 rounded-full border border-white/20 bg-card object-cover"
                                      referrerPolicy="no-referrer"
                                    />
                                  ))}
                                </div>
                                <span className="text-[11px] font-semibold text-primary inline-flex items-center gap-1">
                                  Explore <ArrowRight className="w-3 h-3" />
                                </span>
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>
                    </section>
                  </div>

                  {/* Explore Ecosystem Sections (Skills, Agents, MCP, Templates, Prompts) */}
                  {!selectedCategory && (
                    <ExploreEcosystemSections
                      skills={skills}
                      agents={agents}
                      mcpServers={mcpServers}
                      templates={templates}
                      prompts={prompts}
                      designMds={designMds}
                      onNavigateSection={(section) => navigateToView(section)}
                      onSelectItem={(item) => setSelectedEcosystemItem(item)}
                    />
                  )}

                  {/* Newsletter Section */}
                  <section className="py-16 sm:py-28 relative overflow-hidden">
                    <div className="absolute inset-0 bg-primary/5 -skew-y-3 origin-right scale-110" />
                    <div className="max-w-4xl mx-auto px-4 sm:px-10 text-center relative z-10 space-y-8 sm:space-y-12">
                      <div className="space-y-4 sm:space-y-6">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
                          <Mail className="w-4 h-4" /> Weekly AI Insights
                        </div>
                        <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold font-display tracking-tight">Stay ahead of the curve</h2>
                        <p className="text-base sm:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">Get the latest AI tools, collections, and workflow tips delivered to your inbox every Monday.</p>
                      </div>
                      <form className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-2xl mx-auto p-2 rounded-[1.5rem] sm:rounded-[2rem] bg-white/5 border border-white/10">
                        <input
                          type="email"
                          placeholder="Enter your email address"
                          className="flex-1 bg-transparent px-5 sm:px-8 py-4 sm:py-5 rounded-2xl focus:outline-none text-white font-medium placeholder:text-text-secondary/50"
                        />
                        <button className="bg-primary hover:bg-primary-hover text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold transition-all shadow-2xl shadow-primary/40 flex items-center justify-center gap-3 group">
                          Subscribe Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </form>
                      <p className="text-sm text-text-secondary font-medium">Join 50,000+ AI enthusiasts. No spam, ever.</p>
                    </div>
                  </section>

                  {/* Footer */}
                  <footer className="pt-12 border-t border-white/5">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                      <div className="space-y-6">
                        <div className="flex items-center gap-3">
                          <BrandMark size="md" />
                          <div className="flex flex-col">
                            <span className="text-xl font-black tracking-tight text-white font-display leading-none">
                              ToolShelf <span className="text-primary">AI</span>
                            </span>
                            <span className="text-[9px] font-bold text-text-secondary tracking-[0.22em] uppercase mt-1">AI Directory</span>
                          </div>
                        </div>
                        <p className="text-sm text-text-secondary leading-relaxed">
                          The world's most comprehensive directory of AI tools and resources. Curated by experts, trusted by creators.
                        </p>
                        <div className="flex items-center gap-4">
                          <FooterSocial icon={<Globe className="w-4 h-4" />} />
                          <FooterSocial icon={<Share2 className="w-4 h-4" />} />
                          <FooterSocial icon={<MessageSquare className="w-4 h-4" />} />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-white font-bold mb-6">Platform</h4>
                        <ul className="space-y-4 text-sm text-text-secondary">
                          <li><button onClick={() => { setView('explore'); setSelectedTool(null); setSelectedCategory(null); setSelectedCollection(null); }} className="hover:text-primary transition-colors">Browse Tools</button></li>
                          <li><button className="hover:text-primary transition-colors">Submit Tool</button></li>
                          <li><button className="hover:text-primary transition-colors">Categories</button></li>
                          <li><button onClick={() => { setView('collections'); setSelectedCollection(null); setSelectedTool(null); }} className="hover:text-primary transition-colors">Collections</button></li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-white font-bold mb-6">Resources</h4>
                        <ul className="space-y-4 text-sm text-text-secondary">
                          <li><button onClick={() => navigateToView('skills')} className="hover:text-primary transition-colors">Skills</button></li>
                          <li><button onClick={() => navigateToView('agents')} className="hover:text-primary transition-colors">AI Agents</button></li>
                          <li><button onClick={() => navigateToView('mcp')} className="hover:text-primary transition-colors">MCP Servers</button></li>
                          <li><button onClick={() => navigateToView('templates')} className="hover:text-primary transition-colors">Templates</button></li>
                          <li><button onClick={() => navigateToView('prompts')} className="hover:text-primary transition-colors">Prompts</button></li>
                          <li><button onClick={() => navigateToView('designmd')} className="hover:text-primary transition-colors">Design MD</button></li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-white font-bold mb-6">Company</h4>
                        <ul className="space-y-4 text-sm text-text-secondary">
                          <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                          <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                          <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                          <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                        </ul>
                      </div>
                    </div>
                    <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-text-secondary font-medium">
                      <p>© 2026 ToolShelf AI. All rights reserved.</p>
                      <div className="flex items-center gap-6">
                        <a href="#" className="hover:text-white transition-colors">Status</a>
                        <a href="#" className="hover:text-white transition-colors">Security</a>
                        <a href="#" className="hover:text-white transition-colors">Cookies</a>
                      </div>
                    </div>
                  </footer>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>

        {/* Mobile Native Bottom Tab Bar */}
        <nav
          aria-label="Mobile quick navigation"
          className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-card/95 backdrop-blur-xl border-t border-white/10 pb-[env(safe-area-inset-bottom)]"
        >
          <div className="grid grid-cols-5 h-16">
            <MobileTabButton
              icon={<Home className="w-5 h-5" />}
              label="Explore"
              active={view === 'explore' && !selectedEcosystemItem && !selectedTool}
              onClick={() => navigateToView('explore')}
            />
            <MobileTabButton
              icon={<Wrench className="w-5 h-5" />}
              label="Skills"
              active={view === 'skills' || selectedEcosystemItem?.kind === 'skills'}
              onClick={() => navigateToView('skills')}
            />
            <MobileTabButton
              icon={<Bot className="w-5 h-5" />}
              label="Agents"
              active={view === 'agents' || selectedEcosystemItem?.kind === 'agents'}
              onClick={() => navigateToView('agents')}
            />
            <MobileTabButton
              icon={<Server className="w-5 h-5" />}
              label="MCP"
              active={view === 'mcp' || selectedEcosystemItem?.kind === 'mcp'}
              onClick={() => navigateToView('mcp')}
            />
            <MobileTabButton
              icon={<Menu className="w-5 h-5" />}
              label="More"
              active={isSidebarOpen || ['templates', 'prompts', 'designmd', 'marketplace', 'collections', 'articles', 'coupons', 'newest', 'newsletter'].includes(view)}
              onClick={() => setIsSidebarOpen(true)}
            />
          </div>
        </nav>

        {/* Back to Top */}
        <AnimatePresence>
          {isScrolled && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              onClick={() => {
                mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="fixed bottom-24 right-4 lg:bottom-8 lg:right-8 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-2xl shadow-primary/40 z-30 hover:scale-110 active:scale-95 transition-transform"
            >
              <ChevronDown className="w-6 h-6 rotate-180" />
            </motion.button>
          )}
        </AnimatePresence>

        <AIAssistant isOpen={isAIAssistantOpen} onClose={() => setIsAIAssistantOpen(false)} tools={tools} />

        {/* Global Submission Modal */}
        <Modal
          isOpen={isSubmitModalOpen}
          onClose={() => setIsSubmitModalOpen(false)}
          title={modalType === 'submission' ? "Submit your Product" : "Submit a Coupon"}
        >
          {modalType === 'submission' ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-widest">Product Title</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-primary outline-none transition-all" placeholder="e.g. SaaS Boilerplate" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-widest">Category</label>
                <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-primary outline-none transition-all">
                  {[...AI_MARKETPLACE_CATEGORIES, 'Templates', 'Boilerplates', 'Design Systems', 'Courses', 'Ebooks', 'Assets'].map(cat => <option key={cat} value={cat} className="bg-[#0A0A0A] text-white">{cat}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-widest">Product URL</label>
                <input type="url" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-primary outline-none transition-all" placeholder="https://..." />
              </div>
              <button
                onClick={() => setIsSubmitModalOpen(false)}
                className="w-full py-4 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-all mt-4"
              >
                Submit for Review
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-widest">Tool Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-primary outline-none transition-all" placeholder="e.g. Jasper" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-widest">Coupon Code</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-primary outline-none transition-all" placeholder="SAVE50" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-widest">Discount Details</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-primary outline-none transition-all" placeholder="50% OFF on Annual Plan" />
              </div>
              <button
                onClick={() => setIsSubmitModalOpen(false)}
                className="w-full py-4 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-all mt-4"
              >
                Submit Coupon
              </button>
            </div>
          )}
        </Modal>
      </div>
    </MotionConfig>
  );
};



const BrandMark: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'md' }) => (
  <div
    className={`bg-gradient-to-br from-[#3B82F6] via-[#1D68FF] to-[#1D4ED8] flex items-center justify-center shadow-[0_6px_18px_rgba(29,104,255,0.3)] shrink-0 ${size === 'sm' ? 'w-8 h-8 rounded-lg' : 'w-10 h-10 rounded-xl'
      }`}
  >
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={size === 'sm' ? 'w-5 h-5' : 'w-6 h-6'}
    >
      <g fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 9v14" />
        <path d="M15 9v14" />
        <path d="M19.5 10l3.2 13" />
        <path d="M7.5 23.5h17" />
      </g>
      <circle cx="24" cy="8.5" r="2" fill="#FFFFFF" />
    </svg>
  </div>
);

const WINTER_DROPLETS: Array<{ left: string; bottom: string; size: number; dx: string; dy: string; dur: string; delay: string }> = [
  { left: '5%', bottom: '18%', size: 5, dx: '22px', dy: '-44px', dur: '2.9s', delay: '0s' },
  { left: '11%', bottom: '14%', size: 4, dx: '-18px', dy: '-38px', dur: '3.4s', delay: '0.7s' },
  { left: '17%', bottom: '20%', size: 6, dx: '28px', dy: '-54px', dur: '3.1s', delay: '1.3s' },
  { left: '23%', bottom: '15%', size: 3.5, dx: '-14px', dy: '-32px', dur: '2.6s', delay: '0.4s' },
  { left: '29%', bottom: '21%', size: 5.5, dx: '24px', dy: '-48px', dur: '3.5s', delay: '1.8s' },
  { left: '35%', bottom: '16%', size: 4, dx: '16px', dy: '-40px', dur: '2.8s', delay: '0.9s' },
  { left: '41%', bottom: '19%', size: 6.5, dx: '-24px', dy: '-56px', dur: '3.6s', delay: '2.1s' },
  { left: '47%', bottom: '15%', size: 4.5, dx: '20px', dy: '-42px', dur: '3.0s', delay: '0.2s' },
  { left: '53%', bottom: '20%', size: 5, dx: '-22px', dy: '-50px', dur: '3.3s', delay: '1.5s' },
  { left: '59%', bottom: '16%', size: 3.5, dx: '14px', dy: '-34px', dur: '2.7s', delay: '2.4s' },
  { left: '65%', bottom: '22%', size: 6, dx: '26px', dy: '-52px', dur: '3.2s', delay: '0.6s' },
  { left: '71%', bottom: '15%', size: 4, dx: '-16px', dy: '-38px', dur: '2.9s', delay: '1.9s' },
  { left: '77%', bottom: '19%', size: 5.5, dx: '20px', dy: '-46px', dur: '3.4s', delay: '1.1s' },
  { left: '83%', bottom: '17%', size: 4.5, dx: '-20px', dy: '-42px', dur: '3.1s', delay: '2.6s' },
  { left: '89%', bottom: '21%', size: 6, dx: '18px', dy: '-50px', dur: '3.5s', delay: '0.3s' },
  { left: '94%', bottom: '15%', size: 4, dx: '-22px', dy: '-36px', dur: '2.8s', delay: '1.6s' },
];

const WINTER_SNOW_FLURRIES: Array<{ left: string; top: string; size: number; drift: string; dur: string; delay: string }> = [
  { left: '8%', top: '8%', size: 3, drift: '18px', dur: '8.5s', delay: '0s' },
  { left: '16%', top: '4%', size: 4, drift: '-22px', dur: '10.2s', delay: '1.8s' },
  { left: '26%', top: '10%', size: 2.5, drift: '16px', dur: '7.8s', delay: '3.2s' },
  { left: '38%', top: '5%', size: 3.5, drift: '-14px', dur: '9.4s', delay: '0.9s' },
  { left: '50%', top: '7%', size: 4, drift: '20px', dur: '11s', delay: '4.1s' },
  { left: '62%', top: '3%', size: 3, drift: '-18px', dur: '8.8s', delay: '2.3s' },
  { left: '74%', top: '9%', size: 3.5, drift: '24px', dur: '9.8s', delay: '5.0s' },
  { left: '84%', top: '6%', size: 2.5, drift: '-16px', dur: '8.2s', delay: '1.2s' },
  { left: '92%', top: '11%', size: 4, drift: '-20px', dur: '10.6s', delay: '3.7s' },
];

const WinterWaveBackdrop: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
    {/* Frosted Winter Sky Glows */}
    <div className="absolute -top-28 -left-20 w-[420px] h-[420px] rounded-full bg-sky-200/20 blur-3xl" />
    <div className="absolute top-6 right-1/4 w-72 h-72 rounded-full bg-cyan-200/15 blur-3xl" />
    <div className="absolute -bottom-32 -right-16 w-[480px] h-[480px] rounded-full bg-indigo-950/35 blur-3xl" />

    {/* Soft Winter Snow / Ice Mist Flurries */}
    {WINTER_SNOW_FLURRIES.map((flake, idx) => (
      <span
        key={idx}
        style={
          {
            left: flake.left,
            top: flake.top,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            '--snow-drift': flake.drift,
            '--snow-dur': flake.dur,
            '--snow-delay': flake.delay,
          } as React.CSSProperties
        }
        className="winter-snow absolute rounded-full"
      />
    ))}

    {/* Layered Seamless Fluid Winter Waves */}
    <div className="winter-wave-swell absolute -bottom-2 inset-x-0 h-48 sm:h-60">
      {/* Back Glacial Mist Wave */}
      <svg
        viewBox="0 0 2880 320"
        preserveAspectRatio="none"
        fill="none"
        className="winter-wave-track-slow absolute bottom-0 left-0 w-[200%] h-full opacity-30"
      >
        <defs>
          <linearGradient id="winterWaveBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          d="M0,170 C240,170 480,105 720,105 C960,105 1200,170 1440,170 C1680,170 1920,105 2160,105 C2400,105 2640,170 2880,170 L2880,320 L0,320 Z"
          fill="url(#winterWaveBack)"
        />
      </svg>

      {/* Mid Frosted Swell Wave */}
      <svg
        viewBox="0 0 2880 320"
        preserveAspectRatio="none"
        fill="none"
        className="winter-wave-track-mid absolute bottom-0 left-0 w-[200%] h-[86%] opacity-40"
      >
        <defs>
          <linearGradient id="winterWaveMid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <path
          d="M0,150 C240,150 480,225 720,225 C960,225 1200,150 1440,150 C1680,150 1920,225 2160,225 C2400,225 2640,150 2880,150 L2880,320 L0,320 Z"
          fill="url(#winterWaveMid)"
        />
        <path
          d="M0,150 C240,150 480,225 720,225 C960,225 1200,150 1440,150 C1680,150 1920,225 2160,225 C2400,225 2640,150 2880,150"
          stroke="#E0F2FE"
          strokeOpacity="0.55"
          strokeWidth="2.5"
        />
      </svg>

      {/* Front Crisp Ice-Foam Crest Wave */}
      <svg
        viewBox="0 0 2880 320"
        preserveAspectRatio="none"
        fill="none"
        className="winter-wave-track-fast absolute bottom-0 left-0 w-[200%] h-[72%] opacity-45"
      >
        <defs>
          <linearGradient id="winterWaveFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <path
          d="M0,210 C240,210 480,135 720,135 C960,135 1200,210 1440,210 C1680,210 1920,135 2160,135 C2400,135 2640,210 2880,210 L2880,320 L0,320 Z"
          fill="url(#winterWaveFront)"
        />
        <path
          d="M0,210 C240,210 480,135 720,135 C960,135 1200,210 1440,210 C1680,210 1920,135 2160,135 C2400,135 2640,210 2880,210"
          stroke="#FFFFFF"
          strokeOpacity="0.7"
          strokeWidth="3"
        />
      </svg>

      {/* Scattering Water Droplets & Ice Spray */}
      {WINTER_DROPLETS.map((drop, idx) => (
        <span
          key={idx}
          style={
            {
              left: drop.left,
              bottom: drop.bottom,
              width: `${drop.size}px`,
              height: `${drop.size}px`,
              '--drop-x': drop.dx,
              '--drop-y': drop.dy,
              '--drop-dur': drop.dur,
              '--drop-delay': drop.delay,
            } as React.CSSProperties
          }
          className="winter-droplet absolute rounded-full"
        />
      ))}
    </div>
  </div>
);

const MobileTabButton: React.FC<{
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}> = ({ icon, label, active, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`relative flex flex-col items-center justify-center gap-1 transition-colors active:scale-95 ${active ? 'text-primary' : 'text-text-secondary hover:text-white'
      }`}
  >
    {active && (
      <span className="absolute top-0 w-8 h-0.5 rounded-full bg-primary shadow-[0_0_8px_rgba(255,107,0,0.8)]" />
    )}
    {icon}
    <span className="text-[10px] font-bold tracking-tight">{label}</span>
  </button>
);

type SidebarTone = 'blue' | 'indigo' | 'emerald' | 'amber' | 'violet' | 'cyan' | 'rose';

const SIDEBAR_TONE_CLASSES: Record<SidebarTone, string> = {
  blue: 'bg-blue-500/12 text-primary border-blue-500/20',
  indigo: 'bg-indigo-500/12 text-indigo-400 border-indigo-500/20',
  emerald: 'bg-emerald-500/12 text-emerald-400 border-emerald-500/20',
  amber: 'bg-amber-500/12 text-amber-400 border-amber-500/20',
  violet: 'bg-violet-500/12 text-violet-400 border-violet-500/20',
  cyan: 'bg-cyan-500/12 text-cyan-400 border-cyan-500/20',
  rose: 'bg-rose-500/12 text-rose-400 border-rose-500/20',
};

const CATEGORY_BADGE_TONES: Record<SidebarTone, string> = {
  blue: 'bg-gradient-to-br from-blue-500/20 to-sky-500/10 text-primary border-blue-500/25',
  indigo: 'bg-gradient-to-br from-indigo-500/20 to-blue-500/10 text-indigo-400 border-indigo-500/25',
  emerald: 'bg-gradient-to-br from-emerald-500/20 to-teal-500/10 text-emerald-400 border-emerald-500/25',
  amber: 'bg-gradient-to-br from-amber-500/20 to-orange-500/10 text-amber-400 border-amber-500/25',
  violet: 'bg-gradient-to-br from-violet-500/20 to-purple-500/10 text-violet-400 border-violet-500/25',
  cyan: 'bg-gradient-to-br from-cyan-500/20 to-sky-500/10 text-cyan-400 border-cyan-500/25',
  rose: 'bg-gradient-to-br from-rose-500/20 to-pink-500/10 text-rose-400 border-rose-500/25',
};

const getCategoryIconElement = (id: string, name: string, sizeClass = 'w-4 h-4'): React.ReactNode => {
  const key = `${id} ${name}`.toLowerCase();
  if (key.includes('writ') || key.includes('content') || key.includes('copy')) return <PenTool className={sizeClass} />;
  if (key.includes('image') || key.includes('photo')) return <Image className={sizeClass} />;
  if (key.includes('video') || key.includes('avatar') || key.includes('film')) return <Video className={sizeClass} />;
  if (key.includes('code') || key.includes('dev') || key.includes('program')) return <Code className={sizeClass} />;
  if (key.includes('audio') || key.includes('music') || key.includes('voice') || key.includes('speech')) return <Music className={sizeClass} />;
  if (key.includes('nocode') || key.includes('no-code') || key.includes('website')) return <Globe className={sizeClass} />;
  if (key.includes('ecom') || key.includes('fashion')) return <ShoppingBag className={sizeClass} />;
  if (key.includes('seo') || key.includes('visibility')) return <TrendingUp className={sizeClass} />;
  if (key.includes('sale') || key.includes('lead')) return <Target className={sizeClass} />;
  if (key.includes('market') || key.includes('social')) return <Megaphone className={sizeClass} />;
  if (key.includes('design') || key.includes('present') || key.includes('art')) return <Palette className={sizeClass} />;
  if (key.includes('data') || key.includes('sql') || key.includes('analytics')) return <BarChart3 className={sizeClass} />;
  if (key.includes('3d') || key.includes('model') || key.includes('gaming')) return <Box className={sizeClass} />;
  if (key.includes('chat') || key.includes('assistant')) return <MessageSquare className={sizeClass} />;
  if (key.includes('auto')) return <Workflow className={sizeClass} />;
  if (key.includes('agent')) return <Bot className={sizeClass} />;
  if (key.includes('research') || key.includes('search')) return <Search className={sizeClass} />;
  if (key.includes('security') || key.includes('detect') || key.includes('osint')) return <ShieldCheck className={sizeClass} />;
  if (key.includes('translat') || key.includes('dubb')) return <Languages className={sizeClass} />;
  if (key.includes('edu') || key.includes('learn')) return <GraduationCap className={sizeClass} />;
  if (key.includes('health') || key.includes('med')) return <HeartPulse className={sizeClass} />;
  if (key.includes('legal')) return <Scale className={sizeClass} />;
  if (key.includes('fin') || key.includes('account')) return <DollarSign className={sizeClass} />;
  if (key.includes('hr') || key.includes('resume') || key.includes('job') || key.includes('business')) return <Briefcase className={sizeClass} />;
  if (key.includes('estate') || key.includes('travel') || key.includes('lifestyle')) return <Compass className={sizeClass} />;
  if (key.includes('product')) return <Zap className={sizeClass} />;
  return <Sparkles className={sizeClass} />;
};

const SidebarItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  badge?: string;
  collapsed?: boolean;
  tone?: SidebarTone;
  onRailHover?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onRailLeave?: () => void;
  onClick?: () => void;
}> = ({ icon, label, active, badge, collapsed, tone = 'blue', onRailHover, onRailLeave, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    onMouseEnter={onRailHover}
    onMouseLeave={onRailLeave}
    aria-label={label}
    className={`sidebar-item w-full group transition-all duration-200 ${collapsed ? 'lg:justify-center lg:px-0 lg:py-1.5' : ''
      } ${active ? 'active' : ''}`}
  >
    <span
      className={`flex items-center justify-center border transition-all duration-200 shrink-0 ${collapsed
        ? 'w-7 h-7 rounded-lg lg:w-10 lg:h-10 lg:rounded-2xl lg:shadow-sm lg:group-hover:-translate-y-0.5'
        : 'w-7 h-7 rounded-lg'
        } ${active
          ? 'bg-primary text-white border-primary shadow-[0_6px_16px_-4px_rgba(37,99,235,0.5)] ring-2 ring-primary/25'
          : `${SIDEBAR_TONE_CLASSES[tone]} group-hover:scale-105 group-hover:shadow-md`
        }`}
    >
      {icon}
    </span>
    <span className={`flex-1 text-left font-medium leading-tight whitespace-normal ${collapsed ? 'lg:hidden' : ''}`}>{label}</span>
    {badge && (
      <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider bg-primary/15 text-primary shrink-0 ${collapsed ? 'lg:hidden' : ''}`}>
        {badge}
      </span>
    )}
  </button>
);

const ThemeToggle: React.FC<{ theme: 'dark' | 'light'; onToggle: () => void }> = ({ theme, onToggle }) => {
  const isLight = theme === 'light';
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      onClick={onToggle}
      className={`relative w-[68px] h-9 rounded-full p-1 border transition-colors duration-300 overflow-hidden cursor-pointer flex items-center ${isLight
        ? 'bg-gradient-to-r from-amber-100 via-orange-100 to-sky-100 border-orange-300/70 shadow-[0_4px_16px_rgba(255,107,0,0.22)]'
        : 'bg-[#0F172A] border-white/15 shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)]'
        }`}
    >
      {/* Animated Sky Stars / Sun Glow */}
      <motion.span
        animate={{ opacity: isLight ? 0 : 1, scale: isLight ? 0.6 : 1 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 pointer-events-none"
      >
        <span className="absolute top-2 left-9 w-1 h-1 rounded-full bg-white/80 animate-pulse" />
        <span className="absolute bottom-2.5 left-12 w-1 h-1 rounded-full bg-amber-300/80" />
        <span className="absolute top-3.5 left-13 w-0.5 h-0.5 rounded-full bg-sky-300/90" />
      </motion.span>
      <motion.span
        animate={{ opacity: isLight ? 1 : 0, scale: isLight ? 1 : 0.7 }}
        transition={{ duration: 0.25 }}
        className="absolute left-2.5 w-3 h-3 rounded-full bg-amber-400/30 blur-[2px] pointer-events-none"
      />

      {/* Sliding Sun / Moon Thumb */}
      <motion.div
        animate={{ x: isLight ? 32 : 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center shadow-md ${isLight
          ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-orange-500/40'
          : 'bg-gradient-to-br from-slate-800 to-indigo-950 text-amber-200 border border-white/15'
          }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isLight ? (
            <motion.span
              key="sun"
              initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center"
            >
              <Sun className="w-4 h-4 fill-amber-200 text-white" />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={{ rotate: 90, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -90, scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center"
            >
              <Moon className="w-3.5 h-3.5 fill-amber-200/80 text-amber-100" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </button>
  );
};

const HeaderAction: React.FC<{ icon: React.ReactNode }> = ({ icon }) => (
  <motion.button
    whileHover={{ y: -2, backgroundColor: 'rgba(255,255,255,0.1)' }}
    whileTap={{ scale: 0.95 }}
    className="p-2.5 text-text-secondary hover:text-white rounded-xl transition-colors"
  >
    {icon}
  </motion.button>
);

const StatCard: React.FC<{ label: string; value: string; icon: React.ReactNode }> = ({ label, value, icon }) => (
  <div className="glow-card rounded-2xl p-6 flex items-center gap-5">
    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
      {icon}
    </div>
    <div>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">{label}</p>
    </div>
  </div>
);

const FooterSocial: React.FC<{ icon: React.ReactNode }> = ({ icon }) => (
  <button className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-text-secondary hover:text-white hover:bg-white/10 transition-all">
    {icon}
  </button>
);

const FeaturedSkeleton: React.FC = () => (
  <div className="space-y-6">
    <div className="aspect-[16/10] rounded-[3rem] bg-white/5 shimmer border border-white/5" />
    <div className="flex items-start justify-between px-4">
      <div className="space-y-3 flex-1">
        <div className="h-7 bg-white/5 rounded-lg w-3/4 shimmer" />
        <div className="h-4 bg-white/5 rounded-lg w-1/2 shimmer" />
      </div>
      <div className="w-12 h-8 bg-white/5 rounded-xl shimmer" />
    </div>
  </div>
);

const FeaturedCard: React.FC<{ tool: Tool; index: number; onClick: () => void }> = memo(({ tool, index, onClick }) => {
  const host = getHostname(tool.url);
  const specChips = [
    tool.category,
    tool.features?.[0],
    tool.useCases?.[0] || tool.tags?.[0],
  ].filter(Boolean) as string[];

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, delay: Math.min(index, 5) * 0.03 }}
      onClick={onClick}
      className="tech-card group cursor-pointer rounded-2xl flex flex-col justify-between"
    >
      <div>
        <div className="aspect-[16/9] w-full overflow-hidden bg-white/5 border-b border-white/5">
          <img
            src={tool.thumbnail || tool.screenshots[0]}
            alt={tool.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
            referrerPolicy="no-referrer"
            onError={(e) => handleCoverError(e, tool.logo)}
          />
        </div>

        <div className="p-4 space-y-2.5">
          <div className="flex items-start justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={tool.logo}
                alt={tool.name}
                loading="lazy"
                decoding="async"
                onError={(e) => handleLogoError(e, tool.name, tool.url)}
                className="w-9 h-9 rounded-lg object-cover border border-white/10 bg-white/5 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-primary transition-colors truncate font-display">
                    {tool.name}
                  </h3>
                  {tool.isNew && (
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[9px] font-bold uppercase shrink-0">
                      New
                    </span>
                  )}
                </div>
                <p className="text-[11px] font-mono text-text-secondary truncate">{host}</p>
              </div>
            </div>

            <div className="flex items-center gap-1 bg-accent/10 text-accent px-2 py-0.5 rounded-md text-xs font-bold border border-accent/20 shrink-0">
              <Star className="w-3 h-3 fill-current" />
              {tool.rating.toFixed(1)}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-text-secondary line-clamp-2 leading-relaxed">
            {tool.tagline}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {specChips.slice(0, 3).map((chip) => (
              <span
                key={chip}
                className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[10px] font-medium text-text-secondary truncate max-w-[145px]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 border-t border-white/5 flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`font-semibold px-2 py-0.5 rounded border shrink-0 ${tool.pricing === 'Free'
              ? 'bg-green-500/10 text-emerald-400 border-green-500/20'
              : tool.pricing === 'Freemium'
                ? 'bg-orange-500/10 text-orange-400 border-orange-500/20'
                : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
              }`}
          >
            {tool.pricing}
          </span>
          {tool.isTrending && (
            <span className="inline-flex items-center gap-1 font-semibold text-primary shrink-0">
              <TrendingUp className="w-3 h-3" /> Trending
            </span>
          )}
          {tool.dateAdded && (
            <span className="text-text-secondary truncate hidden sm:inline">{tool.dateAdded}</span>
          )}
        </div>
        <span className="inline-flex items-center gap-1 font-semibold text-text-secondary group-hover:text-primary transition-colors shrink-0">
          Inspect <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </motion.article>
  );
});

const ToolCard: React.FC<{ tool: Tool; index: number; onClick: () => void }> = memo(({ tool, onClick }) => {
  const host = getHostname(tool.url);
  const categoryName = CATEGORIES.find((c) => c.id === tool.category)?.name || tool.category;

  return (
    <article
      onClick={onClick}
      className="tech-card group cursor-pointer rounded-2xl flex flex-col justify-between"
    >
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900/20 border-b border-white/10">
          <img
            src={tool.thumbnail || (tool.screenshots && tool.screenshots.length > 0 ? tool.screenshots[0] : tool.logo)}
            alt={`${tool.name} preview`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300 ease-out"
            referrerPolicy="no-referrer"
            onError={(e) => handleCoverError(e, tool.logo)}
          />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/55 via-slate-950/15 to-transparent pointer-events-none" />
          {tool.isNew && (
            <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-bold uppercase tracking-wider shadow-sm border border-white/25">
              New
            </span>
          )}
          <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-slate-950/75 backdrop-blur-md text-white border border-white/20 text-[10px] font-semibold shadow-sm">
            {tool.pricing}
          </span>
        </div>

        <div className="p-4 space-y-3">
          {/* App Identity Header */}
          <div className="flex items-start justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={tool.logo}
                alt={tool.name}
                loading="lazy"
                decoding="async"
                className="w-9 h-9 rounded-xl object-cover border border-white/15 bg-white/5 shadow-sm shrink-0"
                referrerPolicy="no-referrer"
                onError={(e) => handleLogoError(e, tool.name, tool.url)}
              />
              <div className="min-w-0">
                <h3 className="font-bold text-white text-sm sm:text-[15px] leading-snug truncate group-hover:text-primary transition-colors font-display">
                  {tool.name}
                </h3>
                <p className="text-[11px] font-mono text-text-secondary truncate flex items-center gap-1">
                  <Globe className="w-3 h-3 shrink-0 opacity-75" />
                  {host}
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-500/12 border border-amber-400/30 text-amber-500 text-[11px] font-bold shrink-0">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              {tool.rating.toFixed(1)}
            </div>
          </div>

          <p className="text-text-secondary text-xs line-clamp-2 leading-relaxed">
            {tool.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 text-[10px] font-semibold truncate max-w-[165px]">
              <Tag className="w-2.5 h-2.5 shrink-0" />
              {categoryName}
            </span>
            {tool.isTrending && (
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] font-semibold">
                <TrendingUp className="w-2.5 h-2.5" /> Popular
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 border-t border-white/10 bg-white/[0.02] flex items-center justify-between gap-2 text-[11px]">
        <span className="truncate text-text-secondary font-medium">
          {tool.useCases?.[0] || tool.features?.[0] || tool.tags?.[0] || tool.pricing}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-primary shrink-0 group-hover:translate-x-0.5 transition-transform">
          View <ChevronRight className="w-3 h-3" />
        </span>
      </div>
    </article>
  );
});

const isDirectoryListingUrl = (url?: string) => {
  if (!url) return false;
  const low = url.toLowerCase();
  return low.includes('aitoolsdirectory.com') || low.includes('aixploria.com') || low.includes('theailibrary.co');
};

const ToolDetail: React.FC<{
  tool: Tool;
  tools: Tool[];
  onBack: () => void;
  onSelectTool?: (tool: Tool) => void;
}> = ({ tool, tools, onBack, onSelectTool }) => {
  const [copied, setCopied] = useState(false);
  const officialHost = getHostname(tool.url);
  const isDirectoryFallback = isDirectoryListingUrl(tool.url);
  const visitLabel = isDirectoryFallback ? 'Open Tool Profile' : 'Visit Website';
  const coverSrc =
    tool.thumbnail || (tool.screenshots && tool.screenshots.length > 0 ? tool.screenshots[0] : tool.logo);

  const handleCopy = () => {
    navigator.clipboard.writeText(tool.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-10 sm:space-y-12 py-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button onClick={onBack} className="flex items-center gap-2 text-text-secondary hover:text-white transition-all group">
          <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-white/10">
            <ArrowRight className="w-4 h-4 rotate-180" />
          </div>
          <span className="font-bold">Back to Directory</span>
        </button>
        <div className="flex items-center gap-3">
          <DetailAction icon={<Share2 className="w-4 h-4" />} label="Share" />
          <DetailAction icon={<Bookmark className="w-4 h-4" />} label="Save" />
        </div>
      </div>

      {/* Split Header: Tool Info Left, Full Uncropped Featured Image Right */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="tech-card rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 lg:p-10 shadow-2xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Brand, Summary, Badges, Primary Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-primary/15 border border-primary/25 text-primary text-xs font-bold uppercase tracking-wider">
                {CATEGORIES.find((c) => c.id === tool.category)?.name || tool.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-xs">
                {tool.pricing}
              </span>
              <span className="px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent font-bold text-xs inline-flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-current" /> {tool.rating}
              </span>
            </div>

            <div className="flex items-center gap-4 sm:gap-5 min-w-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl bg-white/5 border border-white/10 p-1.5 shadow-lg">
                <img
                  src={tool.logo}
                  alt={tool.name}
                  onError={(e) => handleLogoError(e, tool.name, tool.url)}
                  className="w-full h-full rounded-xl object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-1 min-w-0">
                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white font-display tracking-tight leading-tight">
                  {tool.name}
                </h1>
                <p className="text-xs sm:text-sm font-mono text-primary truncate">{officialHost}</p>
              </div>
            </div>

            <p className="text-base sm:text-lg text-text-secondary font-medium leading-relaxed">
              {tool.tagline}
            </p>

            {tool.tags && tool.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tool.tags.slice(0, 5).map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-text-secondary"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-button px-6 py-3.5 text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2"
              >
                <span>{visitLabel}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="px-5 py-3.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-bold text-text-secondary hover:text-white transition-all inline-flex items-center gap-2"
              >
                {copied ? <Check className="w-4 h-4 text-accent" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Whole Featured Image Uncropped */}
          <div className="lg:col-span-6">
            <div className="detail-media-frame rounded-2xl border border-white/10 bg-[#070B14]/70 p-2 sm:p-3 overflow-hidden flex items-center justify-center shadow-inner">
              <img
                src={coverSrc}
                alt={`${tool.name} showcase`}
                className="w-full h-auto max-h-[380px] object-contain rounded-xl transition-transform duration-500 hover:scale-[1.015]"
                referrerPolicy="no-referrer"
                onError={(e) => handleCoverError(e, tool.logo)}
              />
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
        <div className="lg:col-span-2 space-y-12">
          {/* Content */}
          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-display">Overview</h2>
              <p className="text-text-secondary leading-relaxed text-lg">{tool.description}</p>
            </div>

            {/* Gallery */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold font-display flex items-center gap-3">
                <LayoutGrid className="text-primary w-6 h-6" /> Product Gallery
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(tool.screenshots || []).map((s, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.015 }}
                    className="detail-media-frame rounded-3xl border border-white/10 bg-[#070B14]/60 p-2 overflow-hidden shadow-xl flex items-center justify-center"
                  >
                    <img
                      src={s}
                      alt={`${tool.name} screenshot ${i + 1}`}
                      className="w-full h-auto max-h-[280px] object-contain rounded-2xl"
                      referrerPolicy="no-referrer"
                      onError={(e) => handleCoverError(e, tool.logo)}
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6 p-8 bg-white/5 rounded-[2rem] border border-white/5">
                <h3 className="text-xl font-bold flex items-center gap-3">
                  <Zap className="text-primary w-6 h-6" /> Key Features
                </h3>
                <ul className="space-y-4">
                  {(tool.features || []).map(f => (
                    <li key={f} className="flex items-start gap-3 text-text-secondary">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="font-medium">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6 p-8 bg-white/5 rounded-[2rem] border border-white/5">
                <h3 className="text-xl font-bold flex items-center gap-3">
                  <ShieldCheck className="text-accent w-6 h-6" /> Use Cases
                </h3>
                <ul className="space-y-4">
                  {(tool.useCases || []).map(u => (
                    <li key={u} className="flex items-start gap-3 text-text-secondary">
                      <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center mt-0.5">
                        <ArrowRight className="w-3 h-3 text-accent" />
                      </div>
                      <span className="font-medium">{u}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <div className="bg-card border border-white/5 rounded-[2.5rem] p-8 space-y-10 shadow-2xl sticky top-24">
            <div className="space-y-4">
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-button w-full py-4 text-lg"
              >
                {visitLabel} <ExternalLink className="w-5 h-5" />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="w-full py-4 rounded-xl border border-white/10 font-bold hover:bg-white/5 transition-all flex items-center justify-center gap-3 text-text-secondary hover:text-white"
              >
                {copied ? <Check className="w-5 h-5 text-accent" /> : <Copy className="w-5 h-5" />}
                {copied ? 'Copied!' : 'Copy Link'}
              </button>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-text-secondary uppercase tracking-[0.2em]">Pricing Model</p>
                <span className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-[10px] font-bold uppercase">{tool.pricing}</span>
              </div>
              <p className="text-4xl font-bold text-white">
                {tool.pricing === 'Paid' ? '$19/mo' : tool.pricing === 'Freemium' ? 'Free Start' : '100% Free'}
              </p>
              <p className="text-sm text-text-secondary font-medium">Pricing may vary based on usage and features.</p>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-bold text-text-secondary uppercase tracking-[0.2em]">Community Rating</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-accent">
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} className={`w-6 h-6 ${i <= Math.floor(tool.rating) ? 'fill-current' : 'opacity-20'}`} />
                  ))}
                </div>
                <span className="text-3xl font-bold">{tool.rating}</span>
              </div>
              <p className="text-sm text-text-secondary font-medium">Based on 1,240 verified user reviews.</p>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-bold text-text-secondary uppercase tracking-[0.2em]">Tags & Metadata</p>
              <div className="flex flex-wrap gap-2">
                {tool.tags.map(t => (
                  <span key={t} className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/5 text-[11px] font-bold text-text-secondary uppercase hover:bg-white/10 transition-colors cursor-default">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 space-y-3">
              <div className="flex items-center gap-3 text-sm text-text-secondary font-medium">
                <Calendar className="w-4 h-4" /> Added on March 24, 2026
              </div>
              <div className="flex items-center gap-3 text-sm text-text-secondary font-medium">
                <Globe className="w-4 h-4" /> Global availability
              </div>
            </div>

            <button className="w-full bg-white/5 hover:bg-white/10 text-white py-4 rounded-2xl font-bold transition-all border border-white/5 flex items-center justify-center gap-2">
              <MessageSquare className="w-4 h-4" /> Read All Reviews
            </button>
          </div>
        </div>
      </div>

      {/* Similar Tools */}
      <div className="space-y-8 pt-12 border-t border-white/5">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold font-display">Similar Tools</h2>
          <button className="text-primary font-bold text-sm hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.filter(t => t.category === tool.category && t.id !== tool.id).slice(0, 4).map((t) => (
            <ToolCard
              key={`similar-${t.id}`}
              tool={t}
              index={0}
              onClick={() => (onSelectTool ? onSelectTool(t) : onBack())}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const DetailAction: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
  <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-bold text-text-secondary hover:text-white hover:bg-white/10 transition-all">
    {icon} {label}
  </button>
);

const CollectionsPage: React.FC<{
  collections: Collection[];
  categories: Category[];
  tools: Tool[];
  onCollectionClick: (c: Collection) => void;
  onToolClick: (t: Tool) => void;
  onFilter: (query: string) => void;
  onCategorySelect: (categoryId: string | null) => void;
}> = ({ collections, categories, tools, onCollectionClick, onToolClick, onFilter, onCategorySelect }) => {
  const [collectionTab, setCollectionTab] = useState<'all' | 'popular' | 'new'>('all');

  const sortedCollections = useMemo(() => {
    if (collectionTab === 'popular') {
      return [...collections].sort((a, b) => b.toolCount - a.toolCount);
    }
    if (collectionTab === 'new') {
      return [...collections].reverse();
    }
    return collections;
  }, [collections, collectionTab]);

  const featuredCollection = sortedCollections[0] || collections[0] || ({} as Collection);
  const featuredIncludedTools = useMemo(
    () =>
      (featuredCollection.toolIds || [])
        .map((tid) => tools.find((t) => t.id === tid))
        .filter((t): t is Tool => Boolean(t))
        .slice(0, 4),
    [featuredCollection, tools]
  );
  const otherCollections = sortedCollections.slice(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="space-y-14 pt-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl font-bold font-display text-white">Curated Collections</h1>
          <p className="text-base sm:text-lg text-text-secondary max-w-2xl">
            Hand-picked stacks of AI tools organized by workflow, engineering team need, and creative discipline.
          </p>
        </div>
        <div className="flex items-center gap-1 bg-white/5 border border-white/10 p-1 rounded-xl self-start md:self-auto">
          {([
            { id: 'all', label: 'All' },
            { id: 'popular', label: 'Popular' },
            { id: 'new', label: 'New' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCollectionTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${collectionTab === tab.id
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:text-white'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Curated Collection Spotlight */}
      <section>
        <div
          onClick={() => onCollectionClick(featuredCollection)}
          className="tech-card group cursor-pointer rounded-2xl grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-6 p-4 sm:p-6 flex items-center bg-white/[0.02] border-b lg:border-b-0 lg:border-r border-white/5">
            <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/10 bg-white/5">
              <img
                src={featuredCollection.coverImage}
                alt={featuredCollection.title}
                onError={(e) => handleCoverError(e, featuredCollection.author?.avatar)}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(featuredCollection.tags || []).slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] font-semibold text-text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-bold text-primary">
                  Featured Stack · {featuredCollection.toolCount} tools
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight font-display group-hover:text-primary transition-colors">
                {featuredCollection.title}
              </h2>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                {featuredCollection.description}
              </p>

              {/* Included Tools Preview Grid */}
              {featuredIncludedTools.length > 0 && (
                <div className="pt-2 space-y-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-text-secondary">
                    Included in this collection
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {featuredIncludedTools.map((tool) => (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToolClick(tool);
                        }}
                        className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-primary/40 transition-colors text-left"
                      >
                        <img
                          src={tool.logo}
                          alt={tool.name}
                          onError={(e) => handleLogoError(e, tool.name, tool.url)}
                          className="w-8 h-8 rounded-lg object-cover border border-white/10 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-white truncate">{tool.name}</p>
                          <p className="text-[11px] text-text-secondary truncate">{tool.pricing}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
              <div className="flex items-center gap-3">
                <img
                  src={featuredCollection?.author?.avatar || ''}
                  alt={featuredCollection?.author?.name || 'Curator'}
                  className="w-9 h-9 rounded-full border border-white/10"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="text-[10px] text-text-secondary font-semibold uppercase tracking-wider">Curated by</p>
                  <p className="text-sm font-bold text-white">{featuredCollection?.author?.name || 'ToolShelf AI'}</p>
                </div>
              </div>
              <span className="px-4 py-2.5 rounded-xl bg-primary text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 group-hover:bg-primary/90 transition-colors">
                Explore Collection <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {otherCollections.map((collection) => (
          <div
            key={collection.id}
            onClick={() => onCollectionClick(collection)}
            className="tech-card group cursor-pointer rounded-2xl flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/9] relative overflow-hidden bg-white/5 border-b border-white/5">
                <img
                  src={collection.coverImage}
                  loading="lazy"
                  decoding="async"
                  alt={collection.title}
                  onError={(e) => handleCoverError(e, collection.author?.avatar)}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {collection.tags?.slice(0, 3).map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-medium text-text-secondary">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-[11px] font-bold text-primary shrink-0">
                    {collection.toolCount} tools
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight font-display group-hover:text-primary transition-colors line-clamp-1">
                  {collection.title}
                </h3>
                <p className="text-text-secondary text-xs sm:text-sm leading-relaxed line-clamp-2">
                  {collection.description}
                </p>
              </div>
            </div>
            <div className="px-4 py-3 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <img src={collection.author?.avatar || ''} loading="lazy" decoding="async" alt={collection.author?.name || 'Curator'} className="w-6 h-6 rounded-full border border-white/10 shrink-0" referrerPolicy="no-referrer" />
                <span className="text-xs font-semibold text-white truncate">{collection.author?.name || 'ToolShelf AI'}</span>
              </div>
              <div className="flex -space-x-1.5 shrink-0">
                {(collection.toolIds || []).slice(0, 4).map((tid) => {
                  const tool = tools.find(t => t.id === tid);
                  return tool ? (
                    <div key={tid} className="w-6 h-6 rounded-md border border-card bg-white/10 overflow-hidden">
                      <img src={tool.logo} loading="lazy" decoding="async" alt={tool.name} onError={(e) => handleLogoError(e, tool.name, tool.url)} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Trending Tools Section */}
      <section className="space-y-12 pt-16 border-t border-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
              <TrendingUp className="text-primary w-6 h-6" />
            </div>
            <div>
              <h2 className="text-3xl font-bold font-display">Trending Now</h2>
              <p className="text-text-secondary text-sm">Most popular tools across all collections</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tools.filter(t => t.isTrending).slice(0, 4).map((tool, idx) => (
            <ToolCard key={tool.id} tool={tool} index={idx} onClick={() => onToolClick(tool)} />
          ))}
        </div>
      </section>

      {/* Category-wise Tools */}
      <section className="space-y-12 pt-16 border-t border-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
              <LayoutGrid className="text-primary w-6 h-6" />
            </div>
            <div>
              <h2 className="text-3xl font-bold font-display">Browse by Category</h2>
              <p className="text-text-secondary text-sm">Explore tools organized by their primary function</p>
            </div>
          </div>
          <button
            onClick={() => onCategorySelect(null)}
            className="text-sm font-bold text-primary hover:underline flex items-center gap-2"
          >
            View All Categories <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-16">
          {categories.map(category => {
            const categoryTools = tools.filter(t => t.category === category.id);
            if (categoryTools.length === 0) return null;
            return (
              <div key={category.id} className="space-y-6">
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      {getCategoryIconElement(category.id, category.name)}
                    </div>
                    <h3 className="text-xl font-bold text-white">{category.name}</h3>
                    <span className="text-[10px] font-bold text-text-secondary bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
                      {categoryTools.length} Tools
                    </span>
                  </div>
                  <button
                    onClick={() => onCategorySelect(category.id)}
                    className="text-xs font-bold text-text-secondary hover:text-primary transition-colors"
                  >
                    See all {category.name}
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {categoryTools.slice(0, 4).map((tool, idx) => (
                    <ToolCard key={tool.id} tool={tool} index={idx} onClick={() => onToolClick(tool)} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Use Case-wise Tools */}
      <section className="space-y-12 pt-16 border-t border-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center">
              <ShieldCheck className="text-secondary w-6 h-6" />
            </div>
            <div>
              <h2 className="text-3xl font-bold font-display">Browse by Use Case</h2>
              <p className="text-text-secondary text-sm">Find the perfect tool for your specific needs</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {Array.from(new Set(tools.flatMap(t => t.useCases || []))).slice(0, 4).map(useCase => {
            const useCaseTools = tools.filter(t => (t.useCases || []).includes(useCase));
            return (
              <div key={useCase} className="space-y-6 p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all group">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white group-hover:text-secondary transition-colors">{useCase}</h3>
                  <button
                    onClick={() => onFilter(useCase)}
                    className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary/20 hover:text-secondary transition-all"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {useCaseTools.slice(0, 6).map(tool => (
                    <motion.div
                      key={tool.id}
                      whileHover={{ scale: 1.05 }}
                      onClick={() => onToolClick(tool)}
                      className="flex items-center gap-2.5 p-2 pr-3.5 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:border-secondary/30 transition-all"
                    >
                      <img src={tool.logo} onError={(e) => handleLogoError(e, tool.name, tool.url)} className="w-7 h-7 rounded-lg object-cover" alt={tool.name} referrerPolicy="no-referrer" />
                      <span className="text-xs font-bold text-white">{tool.name}</span>
                    </motion.div>
                  ))}
                  {useCaseTools.length > 6 && (
                    <button
                      type="button"
                      onClick={() => onFilter(useCase)}
                      className="px-3.5 py-2 rounded-xl bg-secondary/15 text-secondary text-xs font-bold hover:bg-secondary/25 transition-colors"
                    >
                      +{useCaseTools.length - 6} more
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-3 pt-4">
          <p className="w-full text-xs font-bold text-text-secondary uppercase tracking-widest mb-2">More Use Cases</p>
          {Array.from(new Set(tools.flatMap(t => t.useCases || []))).slice(4).map(useCase => (
            <button
              key={useCase}
              onClick={() => onFilter(useCase)}
              className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-text-secondary hover:text-white hover:bg-white/10 transition-all"
            >
              {useCase}
            </button>
          ))}
        </div>
      </section>

      {/* Workflow-wise Tools */}
      <section className="space-y-12 pt-16 border-t border-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
              <Zap className="text-accent w-6 h-6" />
            </div>
            <div>
              <h2 className="text-3xl font-bold font-display">Browse by Workflow</h2>
              <p className="text-text-secondary text-sm">Optimize your creative and technical pipelines</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Array.from(new Set(tools.flatMap(t => t.tags || []))).slice(0, 6).map(tag => {
            const tagTools = tools.filter(t => (t.tags || []).includes(tag));
            return (
              <div key={tag} className="space-y-6 p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Sparkles className="w-5 h-5 text-accent" />
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">{tag}</h3>
                  <button
                    onClick={() => onFilter(tag)}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent/20 hover:text-accent transition-all"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
                <div className="space-y-4">
                  {tagTools.slice(0, 1).map(tool => (
                    <div key={`${tag}-thumb`} className="relative h-32 -mx-8 -mt-8 mb-4 overflow-hidden">
                      <img
                        src={tool.thumbnail || (tool.screenshots && tool.screenshots.length > 0 ? tool.screenshots[0] : 'https://images.unsplash.com/photo-1677442136019-21780ecad995')}
                        className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-700"
                        alt=""
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                    </div>
                  ))}
                  {tagTools.slice(0, 3).map(tool => (
                    <motion.div
                      key={tool.id}
                      whileHover={{ x: 4 }}
                      onClick={() => onToolClick(tool)}
                      className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 border border-white/5 cursor-pointer hover:border-accent/30 transition-all"
                    >
                      <img src={tool.logo} alt={tool.name} className="w-10 h-10 rounded-xl object-cover" referrerPolicy="no-referrer" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white truncate">{tool.name}</p>
                        <p className="text-[10px] text-text-secondary font-medium truncate">{tool.tagline}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-text-secondary" />
                    </motion.div>
                  ))}
                  {tagTools.length > 3 && (
                    <button
                      onClick={() => onFilter(tag)}
                      className="w-full py-3 rounded-2xl bg-white/5 text-[10px] font-bold text-text-secondary uppercase tracking-widest hover:bg-white/10 transition-colors"
                    >
                      View {tagTools.length - 3} More Tools
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
};


const CollectionDetail: React.FC<{ collection: Collection; tools: Tool[]; onBack: () => void; onToolClick: (t: Tool) => void }> = ({ collection, tools, onBack, onToolClick }) => {
  const collectionTools = tools.filter(t => collection?.toolIds?.includes(t.id));

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="space-y-10 py-6 pb-20"
    >
      {/* Top Back Navigation (always unobstructed above cover image) */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-text-secondary hover:text-white hover:bg-white/10 transition-colors text-sm font-bold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collections</span>
        </button>
        <div className="flex items-center gap-2">
          {collection?.tags?.slice(0, 3).map(tag => (
            <span key={tag} className="hidden sm:inline-flex px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Clean Split Collection Header (Text Left, Uncropped Cover Right) */}
      <div className="tech-card rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap gap-2 sm:hidden">
              {collection?.tags?.map(tag => (
                <span key={tag} className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest">
                  {tag}
                </span>
              ))}
            </div>
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight font-display">{collection.title}</h1>
              <p className="text-base sm:text-lg text-text-secondary leading-relaxed">{collection.description}</p>
            </div>
            <div className="flex flex-wrap items-center gap-6 sm:gap-10 pt-4 border-t border-white/5">
              <div className="flex items-center gap-3">
                <img src={collection?.author?.avatar || ''} alt={collection?.author?.name || 'Curator'} className="w-11 h-11 rounded-full border border-white/10" referrerPolicy="no-referrer" />
                <div>
                  <p className="text-[10px] text-text-secondary font-bold uppercase tracking-widest">Curated by</p>
                  <p className="text-sm sm:text-base font-bold text-white">{collection?.author?.name || 'ToolShelf AI'}</p>
                </div>
              </div>
              <div className="w-px h-8 bg-white/10 hidden sm:block" />
              <div>
                <p className="text-[10px] text-text-secondary font-bold uppercase tracking-widest">Included</p>
                <p className="text-sm sm:text-base font-bold text-white">{collectionTools.length} Hand-picked Tools</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="detail-media-frame rounded-2xl border border-white/10 bg-[#070B14]/70 p-2 sm:p-3 flex items-center justify-center overflow-hidden shadow-inner">
              <img
                src={collection.coverImage}
                alt={collection.title}
                className="w-full h-auto max-h-[360px] object-contain rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl sm:text-4xl font-bold font-display">Inside this Collection</h2>
          <div className="flex items-center gap-2 text-text-secondary text-sm font-bold">
            <LayoutGrid className="w-5 h-5" /> {collectionTools.length} Tools
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {collectionTools.map((tool, idx) => (
            <ToolCard key={tool.id} tool={tool} index={idx} onClick={() => onToolClick(tool)} />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const NewsletterPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-16 pb-20 pt-6"
    >
      {/* Hero Section */}
      <div className="relative py-12 px-6 sm:py-24 sm:px-10 rounded-[2rem] sm:rounded-[3rem] bg-[#0A0A0A] border border-white/5 overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-50" />

        <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto space-y-6 sm:space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest"
          >
            <Mail className="w-4 h-4" /> Weekly AI Insights
          </motion.div>

          <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold font-display text-white tracking-tight leading-none">
            Stay ahead of the <span className="text-primary italic">AI Curve</span>
          </h1>

          <p className="text-base sm:text-xl text-text-secondary leading-relaxed">
            Join 50,000+ creators and developers getting the latest AI tools, workflow hacks, and industry news delivered to their inbox every Monday morning.
          </p>

          <form className="w-full max-w-xl flex flex-col sm:flex-row gap-3 sm:gap-4 p-2 rounded-[1.5rem] sm:rounded-[2rem] bg-white/5 border border-white/10">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 bg-transparent px-5 sm:px-8 py-4 sm:py-5 rounded-2xl focus:outline-none text-white font-medium placeholder:text-text-secondary/50"
            />
            <button className="bg-primary hover:bg-primary-hover text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold transition-all shadow-2xl shadow-primary/40 flex items-center justify-center gap-3 group whitespace-nowrap">
              Subscribe Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="flex items-center gap-8 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img key={i} src={`https://i.pravatar.cc/100?img=${i + 10}`} className="w-10 h-10 rounded-full border-2 border-background" alt="" />
              ))}
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold text-white border-2 border-background">+12k</div>
            </div>
            <p className="text-sm text-text-secondary font-medium">Trusted by teams at OpenAI, Google & Meta</p>
          </div>
        </div>
      </div>

      {/* Recent Editions */}
      <section className="space-y-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center">
              <Layers className="text-secondary w-6 h-6" />
            </div>
            <div>
              <h2 className="text-3xl font-bold font-display text-white">Recent Editions</h2>
              <p className="text-text-secondary text-sm">Catch up on what you might have missed</p>
            </div>
          </div>
          <button className="text-sm font-bold text-primary hover:underline">View All Archive</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { date: 'March 24, 2026', title: 'The Rise of Agentic AI Workflows', description: 'How new autonomous agents are changing the way we build software and manage products.', tools: 12 },
            { date: 'March 17, 2026', title: 'Top 10 Video Generation Tools', description: 'A comprehensive comparison of the latest video models from Sora to Runway Gen-3.', tools: 8 },
            { date: 'March 10, 2026', title: 'Designing with AI: New Paradigms', description: 'Breaking down how Figma and Framer are integrating AI into the core design loop.', tools: 15 }
          ].map((edition, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8 }}
              className="p-8 rounded-[2rem] bg-card border border-white/5 space-y-6 hover:border-primary/20 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-text-secondary uppercase tracking-widest">{edition.date}</span>
                <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-bold text-primary uppercase tracking-widest">{edition.tools} Tools</span>
              </div>
              <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors leading-tight">{edition.title}</h3>
              <p className="text-text-secondary leading-relaxed line-clamp-3">{edition.description}</p>
              <div className="pt-4 flex items-center gap-2 text-sm font-bold text-white">
                Read Edition <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Perks Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-primary/5 rounded-[3rem] p-12 border border-primary/10">
        <div className="space-y-6">
          <h2 className="text-4xl font-bold font-display text-white leading-tight">Why subscribe to <span className="text-primary italic">ToolShelf AI Weekly?</span></h2>
          <ul className="space-y-4">
            {[
              "Exclusive early access to new AI tool launches",
              "Curated 'Tool Stacks' for specific industries",
              "Member-only discounts & coupon codes",
              "Deep dives into AI industry trends & news"
            ].map((perk, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                  <Check className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="text-text-secondary font-medium">{perk}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
          <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="" />
          <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-2xl animate-pulse">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const CouponsPage: React.FC<{
  coupons: Coupon[];
  tools: Tool[];
  isSubmitModalOpen: boolean;
  setIsSubmitModalOpen: (open: boolean) => void;
  setModalType: (type: 'submission' | 'coupon') => void;
}> = ({ coupons, tools, isSubmitModalOpen, setIsSubmitModalOpen, setModalType }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="pt-8 pb-12 px-0 sm:px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-4"
          >
            <Tag className="w-3 h-3" />
            Exclusive Deals
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight"
          >
            AI Tool <span className="text-primary">Coupon Codes</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-text-secondary max-w-2xl mx-auto"
          >
            Save big on your favorite AI tools with our curated list of exclusive discounts and promo codes.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coupons.map((coupon, index) => (
            <motion.div
              key={coupon.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="tech-card group rounded-2xl"
            >
              <div className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 p-1.5 flex items-center justify-center overflow-hidden border border-white/10">
                      <img src={coupon.toolLogo} onError={(e) => handleLogoError(e, coupon.toolName, tools.find(t => t.id === coupon.toolId)?.url)} alt={coupon.toolName} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-primary transition-colors">{coupon.toolName}</h3>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[11px] text-text-secondary">Verified</span>
                        {coupon.isVerified && <ShieldCheck className="w-3 h-3 text-emerald-400" />}
                      </div>
                    </div>
                  </div>
                  <div className="px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 text-primary text-xs font-bold">
                    {coupon.discount}
                  </div>
                </div>

                <p className="text-text-secondary text-xs sm:text-sm mb-4 line-clamp-2 leading-relaxed">
                  {coupon.description}
                </p>

                <div className="space-y-4">
                  <div className="relative">
                    <button
                      onClick={() => handleCopy(coupon.code, coupon.id)}
                      className="relative w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all group/btn overflow-hidden"
                    >
                      <span className="font-mono text-lg font-bold text-white tracking-wider">{coupon.code}</span>
                      <div className="flex items-center gap-2">
                        {copiedId === coupon.id ? (
                          <>
                            <span className="text-xs text-emerald-400 font-medium">Copied!</span>
                            <Check className="w-4 h-4 text-emerald-400" />
                          </>
                        ) : (
                          <>
                            <span className="text-xs text-text-secondary group-hover/btn:text-primary transition-colors">Copy</span>
                            <Copy className="w-4 h-4 text-text-secondary group-hover/btn:text-primary transition-colors" />
                          </>
                        )}
                      </div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-xs text-text-secondary">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>Expires: {coupon.expiryDate}</span>
                    </div>
                    <a
                      href={tools.find(t => t.id === coupon.toolId)?.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-primary hover:underline font-semibold"
                    >
                      Visit Store
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Submit a Coupon CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 p-8 rounded-3xl bg-primary/5 border border-primary/15 text-center"
        >
          <h2 className="text-2xl font-bold text-white mb-2">Have a coupon code?</h2>
          <p className="text-text-secondary mb-6">Help the community save money by sharing a verified discount code.</p>
          <button
            onClick={() => {
              setModalType('coupon');
              setIsSubmitModalOpen(true);
            }}
            className="px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 transition-all flex items-center gap-2 mx-auto"
          >
            <Plus className="w-4 h-4" />
            Submit Coupon
          </button>
        </motion.div>
      </div>
    </div>
  );
};

const NewestAdditionsPage: React.FC<{ tools: Tool[]; categories: Category[]; onSelectTool: (tool: Tool) => void }> = ({ tools, categories, onSelectTool }) => {
  const newestTools = useMemo(() => {
    return [...tools].sort((a, b) => {
      if (!a.dateAdded) return 1;
      if (!b.dateAdded) return -1;
      return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
    }).slice(0, 12);
  }, [tools]);

  return (
    <div className="space-y-16 pb-20 pt-6">
      <div className="mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-4"
        >
          <Sparkles className="w-3 h-3" />
          Freshly Added
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight"
        >
          Newest <span className="text-primary">AI Additions</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-text-secondary max-w-2xl mx-auto"
        >
          Stay ahead of the curve with the latest AI tools and technologies added to our directory this week.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {newestTools.map((tool, index) => (
          <ToolCard
            key={tool.id}
            tool={tool}
            index={index}
            onClick={() => onSelectTool(tool)}
          />
        ))}
      </div>

      {/* Categories CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-16 p-8 sm:p-12 rounded-3xl bg-card border border-white/10 relative overflow-hidden group"
      >
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-white mb-4">Explore by Category</h2>
            <p className="text-text-secondary max-w-md">Looking for something specific? Browse our comprehensive categories to find the perfect AI tool for your needs.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.slice(0, 4).map(cat => (
              <div key={cat.id} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-text-secondary font-medium">
                {cat.name}
              </div>
            ))}
            <div className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-bold cursor-pointer hover:bg-primary/90 transition-colors">
              View All Categories
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default App;
