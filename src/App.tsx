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
  Wand2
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
  PromptItem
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
  PROMPTS
} from './constants';
import {
  SkillsPage,
  AgentsPage,
  McpPage,
  TemplatesPage,
  PromptsPage,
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



const MarketplacePage: React.FC<{ 
  items: MarketplaceItem[];
  onSelectItem: (item: MarketplaceItem) => void; 
  isSubmitModalOpen: boolean; 
  setIsSubmitModalOpen: (open: boolean) => void;
  setModalType: (type: 'submission' | 'coupon') => void;
}> = ({ items, onSelectItem, isSubmitModalOpen, setIsSubmitModalOpen, setModalType }) => {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
  const categories = ['Templates', 'Framer Templates', 'Figma Templates', 'Wordpress Themes', 'Tailwind UI Kits', 'Design Systems', 'Icon Library', 'Plugins', 'UI Kits', 'Fonts', 'Illustrations', 'Boilerplates', 'Courses', 'Ebooks', 'Assets'];

  const toggleWishlist = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const featuredItems = useMemo(() => {
    return items.slice(0, 3);
  }, [items]);

  return (
    <div className="space-y-16 pb-20 pt-6">
      {/* Hero Section */}
      <div className="relative py-12 px-6 sm:py-16 sm:px-10 rounded-[2rem] sm:rounded-[3rem] bg-[#0A0A0A] border border-white/5 overflow-hidden group">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(255,107,0,0.12),transparent_55%)] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="space-y-6 text-center md:text-left max-w-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest"
            >
              <ShoppingBag className="w-3 h-3" />
              Premium Marketplace
            </motion.div>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold font-display text-white tracking-tight leading-none">
              Elevate your <span className="text-primary italic text-accent">AI Workflow</span>
            </h1>
            <p className="text-xl text-text-secondary">
              Discover premium templates, boilerplates, and assets crafted by world-class creators to accelerate your next big idea.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
              <button 
                onClick={() => {
                  setModalType('submission');
                  setIsSubmitModalOpen(true);
                }}
                className="px-8 py-4 rounded-2xl bg-primary text-white font-bold text-sm shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center gap-2"
              >
                <Zap className="w-4 h-4" />
                Submit a Product
              </button>
              <button className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-sm hover:bg-white/10 transition-all">
                Browse Archive
              </button>
            </div>
          </div>
          
          <div className="hidden lg:grid grid-cols-2 gap-4 w-full max-w-md">
            {featuredItems.slice(0, 2).map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="aspect-[4/5] rounded-2xl bg-white/5 border border-white/10 p-4 space-y-4 group/card cursor-pointer hover:border-primary/30 transition-all"
                onClick={() => onSelectItem(item)}
              >
                <div className="aspect-square rounded-xl overflow-hidden shadow-2xl">
                  <img src={item.image} className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-700" alt="" referrerPolicy="no-referrer" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">{item.category}</p>
                  <h3 className="text-sm font-bold text-white line-clamp-1 group-hover/card:text-primary transition-colors">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Dynamic Sections by Category */}
      {categories.map((category) => {
        const categoryItems = items.filter(item => item.category === category);
        if (categoryItems.length === 0) return null;
        const isExpanded = !!expandedCategories[category];
        const visibleCategoryItems = isExpanded ? categoryItems : categoryItems.slice(0, 4);

        return (
          <section key={category} className="space-y-10 group">
            <div className="flex items-center justify-between border-b border-white/5 pb-6">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Layers className="w-4 h-4 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold font-display text-white tracking-tight">{category}</h2>
                </div>
                <p className="text-text-secondary text-sm ml-11">The best curated {category.toLowerCase()} for your projects.</p>
              </div>
              {categoryItems.length > 4 && (
                <button 
                  className="group/more flex items-center gap-2 text-sm font-bold text-text-secondary hover:text-white transition-colors"
                  onClick={() => setExpandedCategories(prev => ({ ...prev, [category]: !isExpanded }))}
                >
                  {isExpanded ? 'Show less' : `View all (${categoryItems.length})`} <ArrowRight className={`w-4 h-4 transition-transform ${isExpanded ? '-rotate-90' : 'group-hover/more:translate-x-1'}`} />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {visibleCategoryItems.map((item) => (
                <div
                  key={item.id}
                  className="group/item cursor-pointer space-y-4 transition-transform duration-200 hover:-translate-y-1.5"
                  onClick={() => onSelectItem(item)}
                >
                  <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden border border-white/5 group-hover/item:border-primary/30 transition-colors duration-200 shadow-xl bg-card">
                    <img 
                      src={item.image} 
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover/item:scale-105 relative z-10" 
                      alt={item.title} 
                      referrerPolicy="no-referrer" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-500" />
                    
                    <button 
                      onClick={(e) => toggleWishlist(e, item.id)}
                      className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10 transition-all ${
                        wishlist.includes(item.id) ? 'bg-red-500 text-white border-red-500' : 'bg-black/50 text-white hover:bg-white hover:text-black'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${wishlist.includes(item.id) ? 'fill-current' : ''}`} />
                    </button>

                    {item.isNew && (
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary/90 backdrop-blur-md text-[9px] font-bold text-white uppercase tracking-widest shadow-lg">
                        NEW
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover/item:opacity-100 transition-all duration-500 translate-y-4 group-hover/item:translate-y-0">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 text-accent bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10">
                          <Star className="w-3 h-3 fill-current" />
                          <span className="text-[10px] font-bold">{item.rating}</span>
                        </div>
                      </div>
                      <div className="bg-white text-black px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest shadow-xl">
                        Explore
                      </div>
                    </div>
                  </div>
                  <div className="px-1 space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-lg font-bold text-white group-hover/item:text-primary transition-colors line-clamp-1">{item.title}</h3>
                      <span className="text-sm font-bold text-text-secondary whitespace-nowrap">{item.price}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img src={item.author.avatar} loading="lazy" decoding="async" className="w-5 h-5 rounded-full border border-white/10" alt="" referrerPolicy="no-referrer" />
                        <span className="text-xs text-text-secondary font-medium group-hover/item:text-white transition-colors">{item.author.name}</span>
                      </div>
                      <span className="text-[10px] font-bold text-text-secondary/60 uppercase tracking-widest">{item.sales} Sales</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      {/* Suggestion Section */}
      <section className="relative p-12 rounded-[3.5rem] bg-gradient-to-br from-primary/10 via-card to-secondary/10 border border-white/5 overflow-hidden text-center space-y-8">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/20 blur-[80px] rounded-full -mt-32" />
        <div className="space-y-4 relative z-10">
          <h2 className="text-4xl font-bold font-display text-white italic">Can't find what you're looking for?</h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto italic opacity-80">We're constantly adding new premium assets. Let us know what you need and we'll hunt it down for you.</p>
        </div>
        <button className="relative z-10 px-10 py-5 rounded-2xl bg-white text-black font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-2xl">
          Request a Template
        </button>
      </section>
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
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
              <Star className="text-orange-500 w-4 h-4" />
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
                className="group cursor-pointer relative rounded-[2.5rem] overflow-hidden border border-white/10 hover:border-orange-500/30 transition-all duration-500 shadow-2xl"
              >
                <div className="aspect-[16/10]">
                  <img src={article.image} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt={article.title} referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
                  <div className="media-overlay-content absolute top-6 left-6 flex gap-2">
                     <span className="px-4 py-1.5 rounded-full bg-orange-500 text-xs font-bold text-white uppercase tracking-widest shadow-lg">Featured</span>
                     <span className="px-4 py-1.5 rounded-full bg-black/75 border border-white/20 text-xs font-bold text-white uppercase tracking-widest">{article.category}</span>
                  </div>
                  
                  <div className="media-overlay-content absolute bottom-0 left-0 right-0 p-8 space-y-4">
                    <h2 className="text-2xl md:text-3xl font-bold text-white group-hover:text-orange-400 transition-colors leading-tight">{article.title}</h2>
                    <p className="text-white/80 line-clamp-2 leading-relaxed">{article.subtitle}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div className="flex items-center gap-3">
                        <img src={article.author.avatar} loading="lazy" decoding="async" className="w-8 h-8 rounded-full" alt="" referrerPolicy="no-referrer" />
                        <p className="text-sm font-bold text-white">{article.author.name}</p>
                      </div>
                      <span className="text-xs text-white/80 flex items-center gap-1.5"><Clock className="w-4 h-4" /> {article.readTime}</span>
                    </div>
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
                className="group cursor-pointer bg-card rounded-[2rem] border border-white/5 overflow-hidden hover:border-secondary/30 transition-all duration-500 shadow-xl"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={article.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt={article.title} referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-[10px] font-bold text-white uppercase tracking-widest">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-4 text-xs text-text-secondary">
                    <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {article.date}</span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {article.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-secondary transition-colors leading-snug line-clamp-2">{article.title}</h3>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <img src={article.author.avatar} className="w-6 h-6 rounded-full" alt="" referrerPolicy="no-referrer" />
                    <div>
                      <p className="text-[11px] font-bold text-white">{article.author.name}</p>
                    </div>
                  </div>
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
      content: "Hello! I'm your AIToolShelf concierge. How can I help you today?",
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
          parts: [{ text: `You are an AI assistant for "AIToolShelf", a directory of AI tools. 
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
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 sm:p-8 pb-8 sm:pb-10 pt-[max(1.5rem,env(safe-area-inset-top))] relative overflow-hidden shrink-0">
              <div className="absolute top-0 right-0 p-6 flex gap-4 text-white/60">
                <button className="hover:text-white transition-colors"><MoreHorizontal className="w-5 h-5" /></button>
                <button onClick={onClose} className="hover:text-white transition-colors"><Minus className="w-5 h-5" /></button>
              </div>
              <div className="flex items-center gap-5 relative z-10">
                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border-2 border-white/20 shadow-xl overflow-hidden p-1">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                    <img src="https://picsum.photos/seed/curator/100/100" alt="Concierge" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-white tracking-tight">AIToolShelf</h3>
                  <p className="text-orange-100 text-sm font-medium opacity-80">You can ask me anything</p>
                </div>
              </div>
              {/* Decorative Blur Elements */}
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 blur-3xl rounded-full" />
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-400/20 blur-3xl rounded-full" />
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
                      <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center shrink-0 shadow-lg text-[10px] text-white font-bold tracking-tighter">TS</div>
                    )}
                    <div className={`max-w-[82%] px-6 py-4 text-sm leading-relaxed shadow-sm ${
                      msg.role === 'user' 
                        ? 'bg-orange-500 text-white rounded-[2rem] rounded-tr-none' 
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
                          className="px-5 py-2 rounded-full border border-white/10 bg-white/5 text-[11px] font-bold text-orange-400 shadow-sm hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all active:scale-95"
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
                  <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center shrink-0 shadow-lg text-[10px] text-white font-bold tracking-tighter">TS</div>
                  <div className="bg-white/5 border border-white/10 px-6 py-4 rounded-[2rem] rounded-tl-none flex gap-1.5 shadow-sm">
                    <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-8 border-t border-white/5 bg-[#0A0A0A]">
              <div className="relative flex items-center gap-4">
                <div className="flex-1 relative group">
                  <div className="absolute inset-y-0 left-0 pl-1 border-r border-white/10 flex items-center justify-center w-10">
                    <div className="w-5 h-5 border-2 border-white/20 rounded-sm rotate-45 transform transition-colors group-focus-within:border-orange-500" />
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
                  <button className="text-gray-500 hover:text-orange-400 transition-colors"><Smile className="w-6 h-6" /></button>
                  <button className="text-gray-500 hover:text-orange-400 transition-colors"><Paperclip className="w-6 h-6" /></button>
                  <button
                    onClick={() => handleSend()}
                    disabled={isLoading || !input.trim()}
                    className="w-12 h-12 rounded-full bg-orange-500 text-white flex items-center justify-center hover:shadow-xl hover:shadow-orange-500/20 transition-all disabled:opacity-30 disabled:grayscale group active:scale-90"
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
  | 'prompts';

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
  const [agents, setAgents] = useState<AgentItem[]>(AGENTS);
  const [mcpServers, setMcpServers] = useState<McpServerItem[]>(MCP_SERVERS);
  const [templates, setTemplates] = useState<TemplateItem[]>(TEMPLATES);
  const [prompts, setPrompts] = useState<PromptItem[]>(PROMPTS);
  const [visibleToolsCount, setVisibleToolsCount] = useState(24);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    return localStorage.getItem('aitoolshelf-theme') === 'light' ? 'light' : 'dark';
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
    setSelectedCollection(null);
    setSelectedArticle(null);
    setSelectedMarketplaceItem(null);
    setSelectedEcosystemItem(null);
    setIsSidebarOpen(false);
  };

  useEffect(() => {
    setVisibleToolsCount(24);
  }, [searchQuery, selectedCategory]);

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
        ]);
        
        if (toolsData.length > 0) {
          const mergedTools = new Map(TOOLS.map((t) => [t.id, t]));
          for (const item of toolsData) {
            if (!mergedTools.has(item.id) && item.thumbnail && !item.thumbnail.includes('picsum.photos') && !item.thumbnail.includes('s0.wp.com/mshots')) {
              mergedTools.set(item.id, item);
            }
          }
          setTools(Array.from(mergedTools.values()));
        }
        if (catData.length > 0 && catData.length >= CATEGORIES.length) setCategories(catData);
        if (colData.length > 0 && colData.length >= COLLECTIONS.length) setCollections(colData);
        if (marketData.length > 0 && marketData.length >= MARKETPLACE_ITEMS.length) setMarketplaceItems(marketData);
        if (artData.length > 0 && artData.length >= ARTICLES.length) setArticles(artData);
        if (coupData.length > 0 && coupData.length >= COUPONS.length) setCoupons(coupData);
        if (skillsData.length > 0) setSkills(skillsData);
        if (agentsData.length > 0) setAgents(agentsData);
        if (mcpData.length > 0) setMcpServers(mcpData);
        if (templatesData.length > 0) setTemplates(templatesData);
        if (promptsData.length > 0) setPrompts(promptsData);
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
    return tools.filter(tool => {
      const name = tool.name || '';
      const tagline = tool.tagline || '';
      const tags = tool.tags || [];
      const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory ? tool.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, tools]);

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

      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-72 sm:w-64 bg-card/95 backdrop-blur-xl border-r border-white/5 transition-transform duration-300 ease-out transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}
      >
        <div className="flex flex-col h-full p-5 sm:p-6 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          {/* Logo */}
          <div className="flex items-center justify-between mb-8 sm:mb-10">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-3 px-2 cursor-pointer group" 
            onClick={() => navigateToView('explore')}
          >
            <div className="relative w-11 h-11 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 via-orange-600 to-amber-500 rounded-2xl rotate-6 group-hover:rotate-12 transition-transform duration-500 opacity-20 blur-sm" />
              <div className="relative w-10 h-10 bg-gradient-to-br from-orange-500 via-orange-600 to-orange-500 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,107,0,0.4)] group-hover:shadow-[0_0_30px_rgba(255,107,0,0.6)] transition-all duration-500 overflow-hidden">
                <Library className="text-white w-6 h-6 relative z-10" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tighter text-white font-display leading-none">AIToolShelf</span>
              <span className="text-[10px] font-bold text-orange-500 tracking-[0.3em] uppercase mt-1">AI Directory</span>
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
          <nav className="flex-1 space-y-1.5 overflow-y-auto custom-scrollbar pr-2">
            <SidebarItem icon={<Home className="w-4 h-4" />} label="Explore" active={view === 'explore' && !selectedCategory && !selectedTool && !selectedEcosystemItem} onClick={() => navigateToView('explore')} />
            <SidebarItem icon={<FileText className="w-4 h-4" />} label="Articles" active={view === 'articles' && !selectedArticle} onClick={() => navigateToView('articles')} />
            <SidebarItem icon={<Layers className="w-4 h-4" />} label="Collections" active={view === 'collections' && !selectedCollection} onClick={() => navigateToView('collections')} badge="Hot" />
            <SidebarItem icon={<ShoppingCart className="w-4 h-4" />} label="Marketplace" active={view === 'marketplace' && !selectedMarketplaceItem} onClick={() => navigateToView('marketplace')} />
            <SidebarItem icon={<User className="w-4 h-4" />} label="Profile" />

            <div className="pt-8 pb-2">
              <p className="px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary/60 mb-4">AI Ecosystem</p>
              <div className="space-y-1">
                <SidebarItem
                  icon={<Wrench className="w-4 h-4" />}
                  label="Skills"
                  badge="New"
                  active={view === 'skills' || selectedEcosystemItem?.kind === 'skills'}
                  onClick={() => navigateToView('skills')}
                />
                <SidebarItem
                  icon={<Bot className="w-4 h-4" />}
                  label="Agents"
                  active={view === 'agents' || selectedEcosystemItem?.kind === 'agents'}
                  onClick={() => navigateToView('agents')}
                />
                <SidebarItem
                  icon={<Server className="w-4 h-4" />}
                  label="MCP Servers"
                  active={view === 'mcp' || selectedEcosystemItem?.kind === 'mcp'}
                  onClick={() => navigateToView('mcp')}
                />
                <SidebarItem
                  icon={<LayoutTemplate className="w-4 h-4" />}
                  label="Templates"
                  active={view === 'templates' || selectedEcosystemItem?.kind === 'templates'}
                  onClick={() => navigateToView('templates')}
                />
                <SidebarItem
                  icon={<Wand2 className="w-4 h-4" />}
                  label="Prompts"
                  active={view === 'prompts' || selectedEcosystemItem?.kind === 'prompts'}
                  onClick={() => navigateToView('prompts')}
                />
              </div>
            </div>

            <div className="pt-6 pb-4">
              <p className="px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary/60 mb-4">Browse</p>
              <div className="space-y-1">
                <SidebarItem 
                  icon={<Tag className="w-4 h-4" />} 
                  label="Coupon Codes" 
                  active={view === 'coupons'}
                  onClick={() => navigateToView('coupons')}
                />
                <SidebarItem 
                  icon={<Sparkles className="w-4 h-4" />} 
                  label="Newest Additions" 
                  active={view === 'newest'}
                  onClick={() => navigateToView('newest')}
                />
                <SidebarItem 
                  icon={<Mail className="w-4 h-4" />} 
                  label="Newsletter" 
                  active={view === 'newsletter'}
                  onClick={() => navigateToView('newsletter')}
                />
              </div>
            </div>

            <div className="pt-4 pb-4">
              <p className="px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary/60 mb-4">Categories</p>
              <div className="space-y-1">
                {categories.map(cat => (
                  <SidebarItem 
                    key={cat.id} 
                    icon={<div className="w-4 h-4 flex items-center justify-center text-[10px] font-bold bg-white/5 rounded-md group-hover:bg-primary/20 transition-colors">{cat.name[0]}</div>} 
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

            <div className="pt-4 pb-4">
              <p className="px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary/60 mb-4">Trending Now</p>
              <div className="space-y-3 px-4">
                {tools.filter(t => t.isTrending).slice(0, 3).map(tool => (
                  <motion.div 
                    key={tool.id}
                    whileHover={{ x: 4 }}
                    onClick={() => {
                      setSelectedTool(tool);
                      setSelectedEcosystemItem(null);
                      setSelectedArticle(null);
                      setSelectedMarketplaceItem(null);
                    }}
                    className="flex items-center gap-3 cursor-pointer group/trending"
                  >
                    <img src={tool.logo} className="w-8 h-8 rounded-lg object-cover border border-white/10" alt="" referrerPolicy="no-referrer" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white truncate group-hover/trending:text-orange-500 transition-colors">{tool.name}</p>
                      <p className="text-[10px] text-text-secondary truncate">{tool.tagline}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </nav>

          {/* Bottom Actions */}
          <div className="pt-6 border-t border-white/5 space-y-2">
            <motion.button 
              whileHover={{ x: 4 }}
              className="sidebar-item w-full text-primary hover:bg-primary/10"
              onClick={() => {
                setModalType('submission');
                setIsSubmitModalOpen(true);
              }}
            >
              <Zap className="w-4 h-4" />
              <span className="font-bold">Submit a Tool</span>
            </motion.button>
            <SidebarItem icon={<Settings className="w-4 h-4" />} label="Settings" />
          </div>
        </div>
      </aside>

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
              className="flex items-center gap-2 lg:hidden min-w-0"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-md shrink-0">
                <Library className="w-4 h-4 text-white" />
              </div>
              <span className="text-base font-black tracking-tight text-white font-display truncate">AIToolShelf</span>
            </button>
            <div className="hidden xl:flex items-center gap-8 text-sm font-medium text-text-secondary">
              <button 
                onClick={() => navigateToView('explore')}
                className={`relative py-2 transition-colors hover:text-white ${view === 'explore' && !selectedTool && !selectedCategory && !selectedCollection && !selectedArticle && !selectedMarketplaceItem && !selectedEcosystemItem ? 'text-white' : ''}`}
              >
                Explore
                {view === 'explore' && !selectedTool && !selectedCategory && !selectedCollection && !selectedArticle && !selectedMarketplaceItem && !selectedEcosystemItem && <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500 shadow-[0_0_10px_rgba(255,107,0,0.8)]" />}
              </button>
              <button 
                onClick={() => navigateToView('coupons')}
                className={`relative py-2 transition-colors hover:text-white ${view === 'coupons' ? 'text-white' : ''}`}
              >
                Coupon Codes
                {view === 'coupons' && <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500 shadow-[0_0_10px_rgba(255,107,0,0.8)]" />}
              </button>
              <button 
                onClick={() => navigateToView('newest')}
                className={`relative py-2 transition-colors hover:text-white flex items-center gap-2 ${view === 'newest' ? 'text-white' : ''}`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Newest Additions
                {view === 'newest' && <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500 shadow-[0_0_10px_rgba(255,107,0,0.8)]" />}
              </button>
              <button 
                onClick={() => navigateToView('marketplace')}
                className={`relative py-2 transition-colors hover:text-white flex items-center gap-2 ${view === 'marketplace' ? 'text-white' : ''}`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Marketplace
                {view === 'marketplace' && <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500 shadow-[0_0_10px_rgba(255,107,0,0.8)]" />}
              </button>
              <button 
                onClick={() => navigateToView('newsletter')}
                className={`relative py-2 transition-colors hover:text-white flex items-center gap-2 ${view === 'newsletter' ? 'text-white' : ''}`}
              >
                <Mail className="w-3.5 h-3.5" />
                Newsletter
                {view === 'newsletter' && <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500 shadow-[0_0_10px_rgba(255,107,0,0.8)]" />}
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
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsAIAssistantOpen(true)}
              aria-label="Open AI Assistant"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-primary to-secondary p-[1px] relative group shrink-0"
            >
              <div className="w-full h-full rounded-[11px] bg-background flex items-center justify-center overflow-hidden">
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
              <ToolDetail tool={selectedTool} tools={tools} onBack={() => setSelectedTool(null)} />
            ) : selectedArticle ? (
              <ArticleDetail article={selectedArticle} onBack={() => setSelectedArticle(null)} />
            ) : selectedMarketplaceItem ? (
              <MarketplaceItemDetail item={selectedMarketplaceItem} onBack={() => setSelectedMarketplaceItem(null)} />
            ) : selectedEcosystemItem ? (
              <EcosystemItemDetailView selected={selectedEcosystemItem} onBack={() => setSelectedEcosystemItem(null)} />
            ) : view === 'skills' ? (
              <SkillsPage items={skills} onSelect={(item) => setSelectedEcosystemItem({ kind: 'skills', item })} />
            ) : view === 'agents' ? (
              <AgentsPage items={agents} onSelect={(item) => setSelectedEcosystemItem({ kind: 'agents', item })} />
            ) : view === 'mcp' ? (
              <McpPage items={mcpServers} onSelect={(item) => setSelectedEcosystemItem({ kind: 'mcp', item })} />
            ) : view === 'templates' ? (
              <TemplatesPage items={templates} onSelect={(item) => setSelectedEcosystemItem({ kind: 'templates', item })} />
            ) : view === 'prompts' ? (
              <PromptsPage items={prompts} onSelect={(item) => setSelectedEcosystemItem({ kind: 'prompts', item })} />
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
                isSubmitModalOpen={isSubmitModalOpen} 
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

                {/* Hero Section */}
                {!selectedCategory && (
                  <section className="relative rounded-[2rem] sm:rounded-[3.5rem] overflow-hidden bg-[#0A0A0A] border border-white/5 px-5 py-10 sm:p-14 md:p-24 lg:p-28 text-center shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] group transition-colors duration-300 hover:border-orange-500/15">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      {/* Lightweight GPU Mesh Gradient Layers */}
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,107,0,0.16),transparent_48%),radial-gradient(circle_at_85%_80%,rgba(245,158,11,0.12),transparent_48%),radial-gradient(circle_at_50%_50%,rgba(255,107,0,0.05),transparent_55%)]" />
                    </div>

                    <div className="relative z-10 max-w-6xl mx-auto space-y-7 sm:space-y-10 lg:space-y-12">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="inline-flex items-center gap-2.5 sm:gap-3 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-white/[0.03] border border-white/10 text-white/60 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] sm:tracking-[0.4em] shadow-2xl"
                      >
                        <div className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                        </div>
                        <span>The Ultimate Creative AI Hub</span>
                      </motion.div>
                      
                      <div className="space-y-4 sm:space-y-6">
                        <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tight leading-[0.95] sm:leading-[0.88] font-display text-white">
                          Supercharge your <br /> 
                          <span className="relative inline-block mt-2 sm:mt-4">
                            <span className="hero-gradient-word text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40">Workflow</span>
                            <div className="absolute -bottom-2 inset-x-0 h-1 bg-gradient-to-r from-transparent via-orange-500/50 to-transparent blur-[2px]" />
                          </span>
                        </h1>
                        
                        <p className="text-white/50 text-base sm:text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-medium tracking-tight px-2">
                          Find the perfect AI tool for any creative task. Curated collections, exclusive deals, and community ratings at your fingertips.
                        </p>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-4xl mx-auto pt-4 sm:pt-8">
                        <div className="relative flex-1 w-full group/input">
                          <div className="relative flex items-center">
                            <Search className="absolute left-4 sm:left-6 text-white/30 w-5 h-5 sm:w-6 sm:h-6 group-focus-within/input:text-orange-500 transition-colors" />
                            <input 
                              type="text" 
                              placeholder="Search AI tools, skills, prompts..." 
                              className="w-full bg-[#050505]/80 border border-white/10 rounded-2xl sm:rounded-3xl pl-12 sm:pl-16 pr-4 sm:pr-8 py-4 sm:py-6 outline-none focus:border-orange-500/30 transition-all text-base sm:text-xl text-white placeholder:text-white/20 shadow-2xl"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                            />
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' })}
                          className="relative w-full sm:w-auto h-13 sm:h-[70px] px-8 sm:px-12 group overflow-hidden rounded-2xl sm:rounded-[1.5rem] bg-orange-600 font-bold text-white shadow-[0_20px_50px_rgba(255,107,0,0.3)] hover:shadow-[0_25px_60px_rgba(255,107,0,0.4)] active:scale-95 transition-all duration-300 shrink-0"
                        >
                          <span className="relative z-10 flex items-center justify-center gap-2.5 text-base sm:text-lg tracking-tight">
                            Search Now <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </button>
                      </div>

                    <div className="flex flex-wrap items-center justify-center gap-8 pt-10">
                      <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                          {[1,2,3,4].map(i => (
                            <motion.div 
                              key={i} 
                              whileHover={{ y: -4, zIndex: 10 }}
                              className="w-12 h-12 rounded-full border-2 border-card bg-card overflow-hidden cursor-pointer shadow-xl"
                            >
                              <img src={`https://picsum.photos/seed/${i+50}/48/48`} alt="User" referrerPolicy="no-referrer" />
                            </motion.div>
                          ))}
                          <div className="w-12 h-12 rounded-full border-2 border-card bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary backdrop-blur-sm">
                            +12k
                          </div>
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-bold text-white">Active Community</p>
                          <p className="text-xs text-text-secondary">Join 50k+ AI enthusiasts</p>
                        </div>
                      </div>
                      <div className="w-px h-10 bg-white/10 hidden md:block" />
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 text-accent fill-current" />)}
                        </div>
                        <p className="text-sm font-bold text-white">4.9/5 <span className="text-text-secondary font-medium ml-1">Rating</span></p>
                      </div>
                    </div>
                  </div>

                  {/* Floating Elements */}
                  <div className="absolute inset-0 pointer-events-none opacity-100 hidden xl:block">
                    <FloatingElement icon={<TrendingUp className="w-4 h-4" />} label="Trending" count="12 New" top="10%" left="5%" color="blue" />
                    <FloatingElement icon={<Zap className="w-4 h-4" />} label="Productivity" count="450+" top="15%" right="8%" color="purple" />
                    <FloatingElement icon={<Layers className="w-4 h-4" />} label="Libraries" count="2.4k" bottom="20%" left="6%" color="indigo" />
                    <FloatingElement icon={<MessageSquare className="w-4 h-4" />} label="Chatbots" count="180+" bottom="10%" right="10%" color="cyan" />
                  </div>
                </section>
              )}

                {/* Stats Section */}
                {!selectedCategory && (
                  <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <StatCard label="Total Tools" value={`${tools.length}+`} icon={<Layers className="w-5 h-5 text-primary" />} />
                    <StatCard label="AI Skills & MCP" value={`${skills.length + mcpServers.length + agents.length}+`} icon={<Bot className="w-5 h-5 text-secondary" />} />
                    <StatCard label="Categories" value={String(categories.length)} icon={<LayoutGrid className="w-5 h-5 text-accent" />} />
                    <StatCard label="Templates & Prompts" value={`${templates.length + prompts.length}+`} icon={<Wand2 className="w-5 h-5 text-orange-500" />} />
                  </section>
                )}

                {/* Collections Teaser */}
                {!selectedCategory && (
                  <section className="space-y-8">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center">
                          <BookOpen className="text-secondary w-6 h-6" />
                        </div>
                        <div>
                          <h2 className="text-3xl font-bold font-display">Curated Collections</h2>
                          <p className="text-text-secondary text-sm">Expertly hand-picked tools for specific workflows</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => setView('collections')}
                        className="group flex items-center gap-2 text-sm font-bold text-primary hover:text-white transition-colors"
                      >
                        View All Collections <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {collections.slice(0, 3).map((collection, idx) => (
                        <motion.div
                          key={collection.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          whileHover={{ y: -8 }}
                          onClick={() => {setView('collections'); setSelectedCollection(collection);}}
                          className="group cursor-pointer bg-card rounded-[2.5rem] overflow-hidden border border-white/5 shadow-xl hover:border-secondary/30 transition-all"
                        >
                          <div className="aspect-[16/9] relative overflow-hidden">
                            <img src={collection.coverImage} loading="lazy" decoding="async" alt={collection.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" referrerPolicy="no-referrer" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                            <div className="media-overlay-content absolute bottom-6 left-8 right-8">
                              <h3 className="text-xl font-bold text-white leading-tight">{collection.title}</h3>
                            </div>
                          </div>
                          <div className="p-6 space-y-4">
                            <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">{collection.description}</p>
                            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                              <div className="flex items-center gap-2">
                                <img src={collection.author.avatar} alt={collection.author.name} className="w-6 h-6 rounded-full" referrerPolicy="no-referrer" />
                                <span className="text-xs font-medium text-text-secondary">{collection.author.name}</span>
                              </div>
                              <span className="text-xs font-bold text-primary">{collection.toolCount} Tools</span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Categories Bar */}
                <div className="flex items-center gap-3 overflow-x-auto py-3 sm:py-4 custom-scrollbar no-scrollbar sticky top-0 bg-background/90 backdrop-blur-md z-20 -mx-4 px-4 sm:-mx-8 sm:px-8">
                  <button 
                    onClick={() => setSelectedCategory(null)}
                    className={`category-pill ${!selectedCategory ? 'active' : ''}`}
                  >
                    All Tools
                  </button>
                  {categories.map(cat => (
                    <button 
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`category-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
                {/* Featured Section */}
                <section className="min-h-[450px]">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                        <Zap className="text-accent w-5 h-5" />
                      </div>
                      <h2 className="text-3xl font-bold font-display text-white">
                        {selectedCategory ? `Featured in ${categories.find(c => c.id === selectedCategory)?.name}` : 'Featured Excellence'}
                      </h2>
                    </div>
                  </div>
                  
                  <div className="relative">
                    {isLoading ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map(i => <FeaturedSkeleton key={`feat-skeleton-${i}`} />)}
                      </div>
                    ) : featuredTools.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredTools.slice(0, 6).map((tool, idx) => (
                          <FeaturedCard key={`featured-${tool.id}`} tool={tool} index={idx} onClick={() => setSelectedTool(tool)} />
                        ))}
                      </div>
                    ) : (
                      <div className="p-12 rounded-[2.5rem] bg-card border border-white/5 text-center flex flex-col items-center justify-center min-h-[200px]">
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                          <Zap className="text-text-secondary/30 w-8 h-8" />
                        </div>
                        <p className="text-text-secondary font-medium">No featured tools in this category yet.</p>
                      </div>
                    )}
                  </div>
                </section>

                {/* Main Directory Grid */}
                <section id="directory" className="pt-16 border-t border-white/5">
                  <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <LayoutGrid className="text-primary w-5 h-5" />
                      </div>
                      <h2 className="text-3xl font-bold font-display">
                        {selectedCategory ? `All ${categories.find(c => c.id === selectedCategory)?.name} Tools` : 'Full Directory'}
                      </h2>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-text-secondary font-medium">{filteredTools.length} tools found</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredTools.slice(0, visibleToolsCount).map((tool, idx) => (
                      <ToolCard key={`tool-${tool.id}`} tool={tool} index={idx} onClick={() => setSelectedTool(tool)} />
                    ))}
                  </div>
                  {filteredTools.length > visibleToolsCount && (
                    <div className="flex items-center justify-center gap-4 pt-10">
                      <button
                        type="button"
                        onClick={() => setVisibleToolsCount(prev => prev + 24)}
                        className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm font-bold text-white hover:bg-white/10 hover:border-primary/30 transition-colors"
                      >
                        Load 24 more tools ({filteredTools.length - visibleToolsCount} remaining)
                      </button>
                      <button
                        type="button"
                        onClick={() => setVisibleToolsCount(filteredTools.length)}
                        className="px-5 py-3 rounded-2xl bg-primary/10 border border-primary/20 text-sm font-bold text-primary hover:bg-primary/20 transition-colors"
                      >
                        Show All ({filteredTools.length})
                      </button>
                    </div>
                  )}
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
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                      {categories.map((cat) => (
                        <motion.button
                          key={cat.id}
                          whileHover={{ y: -4, backgroundColor: 'rgba(59, 130, 246, 0.05)' }}
                          onClick={() => {
                            setSelectedCategory(cat.id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`flex flex-col items-center gap-4 p-8 rounded-[2rem] border transition-all group ${selectedCategory === cat.id ? 'bg-primary/10 border-primary/30' : 'bg-card border-white/5'}`}
                        >
                          <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <span className="text-2xl group-hover:scale-110 transition-transform">{cat.name[0]}</span>
                          </div>
                          <div className="text-center">
                            <p className="text-sm font-bold text-white group-hover:text-primary transition-colors">{cat.name}</p>
                            <p className="text-[10px] font-medium text-text-secondary uppercase tracking-wider">{tools.filter(t => t.category === cat.id).length} Tools</p>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </section>

                  {/* Browse by Workflow Section */}
                  <section className="space-y-10 pt-16 border-t border-white/5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                          <Zap className="text-accent w-6 h-6" />
                        </div>
                        <div>
                          <h2 className="text-3xl font-bold font-display">Optimize your Workflow</h2>
                          <p className="text-text-secondary text-sm">Streamline your process with these specialized tags</p>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                      {Array.from(new Set(tools.flatMap(t => t.tags))).slice(0, 12).map((tag) => (
                        <motion.button
                          key={tag}
                          whileHover={{ scale: 1.05, borderColor: 'rgba(16, 185, 129, 0.5)' }}
                          onClick={() => setSearchQuery(tag)}
                          className="flex flex-col items-center gap-4 p-8 rounded-[2.5rem] bg-card border border-white/5 transition-all group relative overflow-hidden"
                        >
                          <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Plus className="w-4 h-4 text-accent" />
                          </div>
                          <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                            <Sparkles className="w-7 h-7 text-text-secondary group-hover:text-accent" />
                          </div>
                          <div className="text-center">
                            <p className="text-sm font-bold text-white group-hover:text-accent transition-colors">{tag}</p>
                            <p className="text-[10px] font-medium text-text-secondary uppercase tracking-wider">{(tools || []).filter(t => (t.tags || []).includes(tag)).length} Tools</p>
                          </div>
                        </motion.button>
                      ))}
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
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg">
                          <Library className="text-white w-6 h-6" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xl font-black tracking-tighter text-white font-display leading-none">AIToolShelf</span>
                          <span className="text-[8px] font-bold text-primary tracking-[0.3em] uppercase">AI Directory</span>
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
                        <li><button onClick={() => {setView('explore'); setSelectedTool(null); setSelectedCategory(null); setSelectedCollection(null);}} className="hover:text-primary transition-colors">Browse Tools</button></li>
                        <li><button className="hover:text-primary transition-colors">Submit Tool</button></li>
                        <li><button className="hover:text-primary transition-colors">Categories</button></li>
                        <li><button onClick={() => {setView('collections'); setSelectedCollection(null); setSelectedTool(null);}} className="hover:text-primary transition-colors">Collections</button></li>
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
                    <p>© 2026 AIToolShelf. All rights reserved.</p>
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
            active={isSidebarOpen || ['templates', 'prompts', 'marketplace', 'collections', 'articles', 'coupons', 'newest', 'newsletter'].includes(view)}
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
                {['Templates', 'Boilerplates', 'Courses', 'Ebooks', 'Assets', 'AI Tool'].map(cat => <option key={cat} value={cat}>{cat}</option>)}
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
              <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-orange-500 outline-none transition-all" placeholder="e.g. Jasper" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-secondary uppercase tracking-widest">Coupon Code</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-orange-500 outline-none transition-all" placeholder="SAVE50" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-secondary uppercase tracking-widest">Discount Details</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-orange-500 outline-none transition-all" placeholder="50% OFF on Annual Plan" />
            </div>
            <button 
              onClick={() => setIsSubmitModalOpen(false)}
              className="w-full py-4 rounded-xl bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 transition-all mt-4"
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



const MobileTabButton: React.FC<{
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}> = ({ icon, label, active, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`relative flex flex-col items-center justify-center gap-1 transition-colors active:scale-95 ${
      active ? 'text-primary' : 'text-text-secondary hover:text-white'
    }`}
  >
    {active && (
      <span className="absolute top-0 w-8 h-0.5 rounded-full bg-primary shadow-[0_0_8px_rgba(255,107,0,0.8)]" />
    )}
    {icon}
    <span className="text-[10px] font-bold tracking-tight">{label}</span>
  </button>
);

const SidebarItem: React.FC<{ 
  icon: React.ReactNode; 
  label: string; 
  active?: boolean; 
  badge?: string;
  onClick?: () => void;
}> = ({ icon, label, active, badge, onClick }) => (
  <button 
    onClick={onClick}
    className={`sidebar-item w-full group ${active ? 'active' : ''}`}
  >
    <span className={`${active ? 'text-primary' : 'text-text-secondary group-hover:text-white'} transition-colors duration-300`}>{icon}</span>
    <span className="flex-1 text-left font-medium">{label}</span>
    {badge && (
      <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${badge === 'Hot' ? 'bg-orange-500/20 text-orange-500' : 'bg-primary/20 text-primary'}`}>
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
      className={`relative w-[68px] h-9 rounded-full p-1 border transition-colors duration-300 overflow-hidden cursor-pointer flex items-center ${
        isLight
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
        className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center shadow-md ${
          isLight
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

const FloatingElement: React.FC<{ icon: React.ReactNode; label: string; count: string; top?: string; bottom?: string; left?: string; right?: string; color: string }> = ({ icon, label, count, top, bottom, left, right }) => (
  <motion.div 
    animate={{ 
      y: [0, -10, 0]
    }}
    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    className="absolute flex flex-col items-center gap-1 group/chip z-20 will-change-transform"
    style={{ top, bottom, left, right }}
  >
    <div className="px-6 py-4 rounded-[1.5rem] bg-[#0A0A0A]/90 border border-white/10 shadow-xl flex items-center gap-5 group-hover/chip:border-orange-500/50 transition-colors duration-200 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50" />
      <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500 relative z-10 group-hover/chip:bg-orange-500 group-hover/chip:text-white transition-colors duration-200">
        {icon}
      </div>
      <div className="text-left relative z-10">
        <p className="text-sm font-bold text-white tracking-tight">{label}</p>
        <p className="text-[11px] font-bold text-orange-500/80 uppercase tracking-[0.2em]">{count}</p>
      </div>
    </div>
  </motion.div>
);

const FeaturedCard: React.FC<{ tool: Tool; index: number; onClick: () => void }> = memo(({ tool, index, onClick }) => (
  <motion.div 
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.22, delay: Math.min(index, 5) * 0.03 }}
    onClick={onClick}
    className="group cursor-pointer space-y-6 transition-transform duration-200 hover:-translate-y-1.5 will-change-transform"
  >
    <div className="aspect-[16/10] rounded-[3rem] overflow-hidden border border-white/5 bg-card relative shadow-2xl group-hover:shadow-primary/20 transition-shadow duration-200">
      <img 
        src={tool.screenshots[0]} 
        alt={tool.name} 
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out relative z-10"
        referrerPolicy="no-referrer"
        onError={(e) => {
          const img = e.currentTarget;
          if (img.dataset.fallbackApplied) return;
          img.dataset.fallbackApplied = '1';
          img.src = tool.logo;
        }}
      />
      <div className="media-overlay-content absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-10 z-20">
        <div className="flex items-center justify-between w-full">
          <div className="space-y-3">
            <p className="text-white font-bold text-2xl tracking-tight">Explore {tool.name}</p>
            <div className="flex items-center gap-3 text-white/60 text-sm font-medium">
              <Globe className="w-4 h-4" /> {tool.url.replace('https://', '')}
              <div className="w-1 h-1 rounded-full bg-white/20" />
              <span>Visit Site</span>
            </div>
          </div>
          <div className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center shadow-2xl shadow-primary/40 transition-transform duration-200 group-hover:scale-105">
            <ArrowRight className="w-7 h-7" />
          </div>
        </div>
      </div>
      <div className="absolute top-6 right-6 bg-black/75 border border-white/20 text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg flex items-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-primary" />
        Featured
      </div>
      {tool.isTrending && (
        <div className="absolute top-6 left-6 bg-orange-500 text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg flex items-center gap-2">
          <TrendingUp className="w-3 h-3" /> Trending
        </div>
      )}
    </div>
    <div className="flex items-start justify-between px-4">
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors flex items-center gap-3 font-display">
          {tool.name}
          {tool.isNew && <span className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_8px_rgba(16,185,129,0.7)]" />}
        </h3>
        <p className="text-base text-text-secondary line-clamp-1 font-medium">{tool.tagline}</p>
      </div>
      <div className="flex items-center gap-2 bg-accent/10 text-accent px-3 py-1.5 rounded-xl text-sm font-bold border border-accent/20">
        <Star className="w-4 h-4 fill-current" /> {tool.rating}
      </div>
    </div>
  </motion.div>
));

const ToolCard: React.FC<{ tool: Tool; index: number; onClick: () => void }> = memo(({ tool, onClick }) => (
  <div
    onClick={onClick}
    className="glow-card rounded-[2rem] p-8 cursor-pointer group relative border border-white/5 hover:border-primary/30"
  >
    {/* Tool Thumbnail */}
    <div className="relative h-48 -mx-8 -mt-8 mb-6 overflow-hidden rounded-t-[2rem] bg-white/5">
      <img 
        src={tool.thumbnail || (tool.screenshots && tool.screenshots.length > 0 ? tool.screenshots[0] : tool.logo)} 
        alt={`${tool.name} preview`} 
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out relative z-10"
        referrerPolicy="no-referrer"
        onError={(e) => {
          const img = e.currentTarget;
          if (img.dataset.fallbackApplied) return;
          img.dataset.fallbackApplied = '1';
          img.src = tool.logo;
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60 z-20" />
      
      {/* Floating Badge */}
      {tool.isNew && (
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-blue-500 text-white text-[10px] font-bold uppercase tracking-widest shadow-lg z-30">
          New
        </div>
      )}
    </div>

    <div className="flex items-start gap-5 mb-6 relative z-10">
      <div className="relative w-16 h-16 shrink-0 rounded-2xl bg-white/5">
        <img 
          src={tool.logo} 
          alt={tool.name} 
          loading="lazy"
          decoding="async"
          className="relative w-16 h-16 rounded-2xl object-cover border border-white/10 shadow-xl group-hover:scale-105 transition-transform duration-200 z-10"
          referrerPolicy="no-referrer"
        />
        {tool.isTrending && (
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center shadow-xl border-2 border-card z-20">
            <TrendingUp className="w-3.5 h-3.5 text-white" />
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-white text-xl truncate group-hover:text-primary transition-colors tracking-tight font-display">{tool.name}</h3>
        <p className="text-text-secondary text-[10px] font-bold uppercase tracking-[0.2em] mt-1">{tool.category}</p>
      </div>
    </div>
    <p className="text-text-secondary text-sm mb-8 line-clamp-2 leading-relaxed h-10 relative z-10 font-medium">
      {tool.tagline}
    </p>
    <div className="flex items-center justify-between pt-6 border-t border-white/5 relative z-10">
      <div className="flex items-center gap-4">
        <span className={`text-[9px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-widest border ${
          tool.pricing === 'Free' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 
          tool.pricing === 'Freemium' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
        }`}>
          {tool.pricing}
        </span>
        <div className="flex items-center gap-1.5 text-accent text-sm font-bold">
          <Star className="w-4 h-4 fill-current" /> {tool.rating}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[10px] font-bold text-primary uppercase tracking-[0.2em]">
          View Detail
        </span>
        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-200 shadow-lg">
          <ChevronRight className="w-5 h-5" />
        </div>
      </div>
    </div>
  </div>
));

const ToolDetail: React.FC<{ tool: Tool; tools: Tool[]; onBack: () => void }> = ({ tool, tools, onBack }) => {
  const [copied, setCopied] = useState(false);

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
      className="space-y-12 py-6"
    >
      <div className="flex items-center justify-between">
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

      {/* Hero Image */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative h-[280px] sm:h-[360px] md:h-[400px] rounded-[2rem] sm:rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl group"
      >
        <img 
          src={tool.thumbnail || (tool.screenshots && tool.screenshots.length > 0 ? tool.screenshots[0] : tool.logo)} 
          alt={`${tool.name} hero`} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
          onError={(e) => {
            const img = e.currentTarget;
            if (img.dataset.fallbackApplied) return;
            img.dataset.fallbackApplied = '1';
            img.src = tool.logo;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        <div className="media-overlay-content absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6 min-w-0">
            <div className="w-14 h-14 sm:w-20 sm:h-20 shrink-0 rounded-2xl bg-black/50 backdrop-blur-md border border-white/20 p-1 shadow-2xl">
              <img src={tool.logo} alt={tool.name} className="w-full h-full rounded-xl object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="space-y-1 min-w-0">
              <h1 className="text-2xl sm:text-4xl font-bold text-white font-display tracking-tight truncate">{tool.name}</h1>
              <p className="text-sm sm:text-lg text-white/80 font-medium line-clamp-2">{tool.tagline}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 rounded-xl bg-black/75 border border-white/20 text-white font-bold text-sm">
              {tool.pricing}
            </div>
            <div className="px-4 py-2 rounded-xl bg-accent/20 border border-accent/30 text-accent font-bold text-sm flex items-center gap-2">
              <Star className="w-4 h-4 fill-current" /> {tool.rating}
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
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
                    whileHover={{ scale: 1.02 }}
                    className="rounded-3xl border border-white/5 overflow-hidden shadow-2xl group cursor-zoom-in"
                  >
                    <img src={s} alt="Screenshot" className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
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
              <button 
                onClick={() => window.open(tool.url, '_blank')}
                className="glow-button w-full py-4 text-lg"
              >
                Visit Official Website <ExternalLink className="w-5 h-5" />
              </button>
              <button 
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
                  {[1,2,3,4,5].map(i => (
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
            <ToolCard key={`similar-${t.id}`} tool={t} index={0} onClick={() => onBack(t)} />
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
  const featuredCollection = collections[0] || {} as any;
  const otherCollections = collections.slice(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-16 pt-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold font-display">Curated Collections</h1>
          <p className="text-xl text-text-secondary max-w-2xl">Hand-picked sets of AI tools for specific workflows, industries, and use cases.</p>
        </div>
        <div className="flex items-center gap-4 bg-white/5 p-1 rounded-xl">
          <button className="px-4 py-2 rounded-lg bg-white/10 text-white text-sm font-bold">All</button>
          <button className="px-4 py-2 rounded-lg text-text-secondary hover:text-white text-sm font-bold transition-colors">Popular</button>
          <button className="px-4 py-2 rounded-lg text-text-secondary hover:text-white text-sm font-bold transition-colors">New</button>
        </div>
      </div>
      {/* Featured Collection */}
      <section>
        <motion.div
          whileHover={{ y: -8 }}
          onClick={() => onCollectionClick(featuredCollection)}
          className="group cursor-pointer relative rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl aspect-[21/9] md:aspect-[21/7]"
        >
          <img 
            src={featuredCollection.coverImage} 
            alt={featuredCollection.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
          <div className="absolute inset-0 p-12 flex flex-col justify-center max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-[10px] font-bold uppercase tracking-widest">
              <Sparkles className="w-3 h-3" />
              <span>Featured Collection</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">{featuredCollection.title}</h2>
            <p className="text-lg md:text-xl text-white/70 line-clamp-2">{featuredCollection.description}</p>
            <div className="flex items-center gap-8 pt-6">
              <div className="flex items-center gap-4">
                <img src={featuredCollection?.author?.avatar || ''} alt={featuredCollection?.author?.name || 'Curator'} className="w-12 h-12 rounded-full border-2 border-white/20 shadow-xl" referrerPolicy="no-referrer" />
                <div className="text-left">
                  <p className="text-xs text-white/60 font-medium tracking-wider uppercase">Curated by</p>
                  <p className="text-base font-bold text-white">{featuredCollection?.author?.name || 'AIToolShelf Team'}</p>
                </div>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-left">
                <p className="text-xs text-white/60 font-medium tracking-wider uppercase">Tools</p>
                <p className="text-base font-bold text-white">{featuredCollection?.toolCount || 0}+ Items</p>
              </div>
            </div>
          </div>
          <div className="absolute bottom-12 right-12">
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: '#ffffff' }}
              className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-md text-black flex items-center justify-center shadow-2xl"
            >
              <ArrowRight className="w-10 h-10" />
            </motion.button>
          </div>
        </motion.div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {otherCollections.map((collection, idx) => (
          <motion.div
            key={collection.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -12 }}
            onClick={() => onCollectionClick(collection)}
            className="group cursor-pointer bg-card rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl hover:border-secondary/40 transition-all duration-500"
          >
            <div className="aspect-[21/10] relative overflow-hidden">
              <img src={collection.coverImage} alt={collection.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-10 right-10 flex items-end justify-between">
                <div className="space-y-2">
                  <div className="flex gap-2">
                    {collection.tags?.slice(0, 2).map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-bold text-white uppercase tracking-[0.2em]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-3xl font-bold text-white tracking-tight">{collection.title}</h3>
                </div>
                <div className="px-5 py-2.5 rounded-2xl bg-primary/90 backdrop-blur-md text-white text-xs font-bold shadow-2xl shadow-primary/40 border border-white/10">
                  {collection.toolCount} Tools
                </div>
              </div>
            </div>
            <div className="p-10 space-y-8">
              <p className="text-text-secondary text-lg leading-relaxed line-clamp-3">{collection.description}</p>
              <div className="flex items-center justify-between pt-8 border-t border-white/5">
                <div className="flex items-center gap-4">
                  <img src={collection.author?.avatar || ''} alt={collection.author?.name || 'Curator'} className="w-10 h-10 rounded-full border border-white/10 shadow-lg" referrerPolicy="no-referrer" />
                  <div className="text-left">
                    <p className="text-[10px] text-text-secondary font-bold uppercase tracking-widest">Curator</p>
                    <p className="text-sm font-bold text-white">{collection.author?.name || 'AIToolShelf'}</p>
                  </div>
                </div>
                <div className="flex -space-x-3">
                  {(collection.toolIds || []).slice(0, 4).map((tid, i) => {
                    const tool = tools.find(t => t.id === tid);
                    return tool ? (
                      <motion.div 
                        key={tid} 
                        whileHover={{ y: -4, zIndex: 10 }}
                        className="w-10 h-10 rounded-xl border-2 border-card bg-card overflow-hidden shadow-lg"
                      >
                        <img src={tool.logo} alt={tool.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </motion.div>
                    ) : null;
                  })}
                  {(collection.toolIds || []).length > 4 && (
                    <div className="w-10 h-10 rounded-xl border-2 border-card bg-white/5 flex items-center justify-center text-[10px] font-bold text-text-secondary backdrop-blur-sm">
                      +{(collection.toolIds || []).length - 4}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Trending Tools Section */}
      <section className="space-y-12 pt-16 border-t border-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center">
              <TrendingUp className="text-orange-500 w-6 h-6" />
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
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-lg">
                      {category.name[0]}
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
                <div className="flex flex-wrap gap-4">
                  {useCaseTools.map(tool => (
                    <motion.div 
                      key={tool.id}
                      whileHover={{ scale: 1.05 }}
                      onClick={() => onToolClick(tool)}
                      className="flex items-center gap-3 p-2 pr-4 rounded-xl bg-white/5 border border-white/5 cursor-pointer hover:border-secondary/30 transition-all"
                    >
                      <img src={tool.logo} className="w-8 h-8 rounded-lg object-cover" alt="" referrerPolicy="no-referrer" />
                      <span className="text-xs font-bold text-white">{tool.name}</span>
                    </motion.div>
                  ))}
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
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-16"
    >
      <div className="relative h-[60vh] -mx-10 -mt-10 rounded-b-[5rem] overflow-hidden group">
        <img 
          src={collection.coverImage} 
          alt={collection.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
        
        <div className="absolute top-12 left-12">
          <motion.button
            whileHover={{ scale: 1.1, x: -4 }}
            onClick={onBack}
            className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white font-bold text-sm shadow-2xl hover:bg-white/20 transition-all"
          >
            <ArrowLeft className="w-5 h-5" /> Back to Collections
          </motion.button>
        </div>

        <div className="absolute bottom-20 left-12 right-12 max-w-4xl space-y-8">
          <div className="flex flex-wrap gap-3">
            {collection?.tags?.map(tag => (
              <span key={tag} className="px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-[10px] font-bold uppercase tracking-[0.2em] shadow-2xl">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight leading-none font-display">{collection.title}</h1>
          <p className="text-xl md:text-2xl text-text-secondary max-w-3xl leading-relaxed font-medium">{collection.description}</p>
          
          <div className="flex items-center gap-12 pt-6">
            <div className="flex items-center gap-5">
              <img src={collection?.author?.avatar || ''} alt={collection?.author?.name || 'Curator'} className="w-16 h-16 rounded-full border-2 border-white/20 shadow-2xl" referrerPolicy="no-referrer" />
              <div>
                <p className="text-xs text-text-secondary font-bold uppercase tracking-widest mb-1">Curated by</p>
                <p className="text-xl font-bold text-white">{collection?.author?.name || 'AIToolShelf'}</p>
              </div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <p className="text-xs text-text-secondary font-bold uppercase tracking-widest mb-1">Total Tools</p>
              <p className="text-xl font-bold text-white">{collection.toolCount} Hand-picked Items</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-12">
        <div className="flex items-center justify-between">
          <h2 className="text-4xl font-bold font-display">Inside this Collection</h2>
          <div className="flex items-center gap-4 text-text-secondary text-sm font-bold">
            <LayoutGrid className="w-5 h-5" /> Grid View
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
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
          <h2 className="text-4xl font-bold font-display text-white leading-tight">Why subscribe to <span className="text-primary italic">AIToolShelf Weekly?</span></h2>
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

const MarketplaceItemDetail: React.FC<{ item: MarketplaceItem; onBack: () => void }> = ({ item, onBack }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-12"
    >
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-2 rounded-xl bg-white/5 border border-white/10 text-text-secondary hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 text-sm font-medium text-text-secondary">
          <span className="hover:text-white cursor-pointer transition-colors" onClick={onBack}>Marketplace</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-white">{item?.title || 'Product Detail'}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="aspect-video rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl">
            <img src={item.image} className="w-full h-full object-cover" alt={item.title} referrerPolicy="no-referrer" />
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {item.tags?.map(tag => (
                <span key={tag} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-text-secondary uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-5xl font-bold text-white font-display leading-tight">{item.title}</h1>
            <p className="text-xl text-text-secondary leading-relaxed">{item.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/5">
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-2">
              <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Rating</p>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="text-2xl font-bold text-white">{item.rating}</span>
              </div>
            </div>
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-2">
              <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Sales</p>
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <span className="text-2xl font-bold text-white">{item.sales.toLocaleString()}</span>
              </div>
            </div>
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-2">
              <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Category</p>
              <div className="flex items-center gap-2">
                <Tag className="w-5 h-5 text-secondary" />
                <span className="text-2xl font-bold text-white">{item.category}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="p-8 rounded-[2.5rem] bg-card/40 backdrop-blur-xl border border-white/10 shadow-2xl space-y-8 sticky top-24">
            <div className="space-y-2">
              <p className="text-sm font-bold text-text-secondary uppercase tracking-widest">Price</p>
              <p className="text-5xl font-bold text-white">{item.price}</p>
            </div>

            <div className="space-y-4">
              <button className="w-full py-5 rounded-2xl bg-primary text-white font-bold text-lg shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-3">
                <ShoppingCart className="w-6 h-6" />
                Buy Now
              </button>
              <button className="w-full py-5 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                <Heart className="w-6 h-6" />
                Add to Wishlist
              </button>
            </div>

            <div className="pt-8 border-t border-white/10 space-y-6">
              <div className="flex items-center gap-4">
                <img src={item.author.avatar} className="w-14 h-14 rounded-full border-2 border-white/10 shadow-xl" alt="" referrerPolicy="no-referrer" />
                <div>
                  <p className="text-xs text-text-secondary font-bold uppercase tracking-widest mb-1">Created by</p>
                  <p className="text-lg font-bold text-white">{item.author.name}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-text-secondary">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>Commercial License Included</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-text-secondary">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>Lifetime Updates</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-text-secondary">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>Premium Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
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
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-medium mb-4"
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
            AI Tool <span className="text-orange-500">Coupon Codes</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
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
              className="group relative bg-[#0A0A0A] border border-white/5 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5 p-2 flex items-center justify-center overflow-hidden border border-white/10">
                      <img src={coupon.toolLogo} alt={coupon.toolName} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white group-hover:text-orange-500 transition-colors">{coupon.toolName}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500">Verified</span>
                        {coupon.isVerified && <ShieldCheck className="w-3 h-3 text-green-500" />}
                      </div>
                    </div>
                  </div>
                  <div className="px-3 py-1 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-500 text-sm font-bold">
                    {coupon.discount}
                  </div>
                </div>

                <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                  {coupon.description}
                </p>

                <div className="space-y-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-orange-500/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <button
                      onClick={() => handleCopy(coupon.code, coupon.id)}
                      className="relative w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/50 transition-all group/btn overflow-hidden"
                    >
                      <span className="font-mono text-lg font-bold text-white tracking-wider">{coupon.code}</span>
                      <div className="flex items-center gap-2">
                        {copiedId === coupon.id ? (
                          <>
                            <span className="text-xs text-green-500 font-medium">Copied!</span>
                            <Check className="w-4 h-4 text-green-500" />
                          </>
                        ) : (
                          <>
                            <span className="text-xs text-gray-500 group-hover/btn:text-orange-500 transition-colors">Copy</span>
                            <Copy className="w-4 h-4 text-gray-500 group-hover/btn:text-orange-500 transition-colors" />
                          </>
                        )}
                      </div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>Expires: {coupon.expiryDate}</span>
                    </div>
                    <a
                      href={tools.find(t => t.id === coupon.toolId)?.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-orange-500 hover:underline"
                    >
                      Visit Store
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 blur-3xl rounded-full -mr-12 -mt-12 group-hover:bg-orange-500/10 transition-all" />
            </motion.div>
          ))}
        </div>

        {/* Submit a Coupon CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-orange-500/10 via-transparent to-orange-500/10 border border-white/5 text-center"
        >
          <h2 className="text-2xl font-bold text-white mb-2">Have a coupon code?</h2>
          <p className="text-gray-400 mb-6">Help the community save money by sharing a verified discount code.</p>
          <button 
            onClick={() => {
              setModalType('coupon');
              setIsSubmitModalOpen(true);
            }}
            className="px-6 py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-all flex items-center gap-2 mx-auto"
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
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-medium mb-4"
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
            Newest <span className="text-orange-500">AI Additions</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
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
          className="mt-16 p-12 rounded-3xl bg-[#0A0A0A] border border-white/5 relative overflow-hidden group"
        >
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-white mb-4">Explore by Category</h2>
              <p className="text-gray-400 max-w-md">Looking for something specific? Browse our comprehensive categories to find the perfect AI tool for your needs.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.slice(0, 4).map(cat => (
                <div key={cat.id} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-gray-300">
                  {cat.name}
                </div>
              ))}
              <div className="px-4 py-2 rounded-xl bg-orange-500 text-white text-sm font-bold cursor-pointer hover:bg-orange-600 transition-colors">
                View All Categories
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 blur-3xl rounded-full -mr-32 -mt-32 group-hover:bg-orange-500/10 transition-all" />
        </motion.div>
    </div>
  );
};

export default App;
