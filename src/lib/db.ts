import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  query, 
  where, 
  limit, 
  orderBy,
  addDoc,
  updateDoc,
  deleteDoc,
  Timestamp,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './firebase';
import type { 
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
} from '../types';

// Collections
const TOOLS_COLLECTION = 'tools';
const CATEGORIES_COLLECTION = 'categories';
const COLLECTIONS_COLLECTION = 'collections';
const MARKETPLACE_COLLECTION = 'marketplace';
const COUPONS_COLLECTION = 'coupons';
const ARTICLES_COLLECTION = 'articles';
const SKILLS_COLLECTION = 'skills';
const AGENTS_COLLECTION = 'agents';
const MCP_COLLECTION = 'mcp_servers';
const TEMPLATES_COLLECTION = 'templates';
const PROMPTS_COLLECTION = 'prompts';
const DESIGN_MDS_COLLECTION = 'design_mds';

const requireDb = () => {
  if (!db) {
    throw new Error('Firebase is not configured.');
  }
  return db;
};

export const dbService = {
  // Tools
  async getTools(category?: string) {
    if (!db) return [];
    const toolsRef = collection(db, TOOLS_COLLECTION);
    const q = category 
      ? query(toolsRef, where('category', '==', category), orderBy('dateAdded', 'desc'))
      : query(toolsRef, orderBy('dateAdded', 'desc'));
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Tool));
  },

  async getToolById(id: string) {
    if (!db) return null;
    const toolDoc = await getDoc(doc(db, TOOLS_COLLECTION, id));
    return toolDoc.exists() ? ({ id: toolDoc.id, ...toolDoc.data() } as Tool) : null;
  },

  async addTool(tool: Omit<Tool, 'id'>) {
    const toolsRef = collection(requireDb(), TOOLS_COLLECTION);
    return await addDoc(toolsRef, {
      ...tool,
      dateAdded: new Date().toISOString()
    });
  },

  async updateTool(id: string, data: Partial<Tool>) {
    const toolRef = doc(requireDb(), TOOLS_COLLECTION, id);
    return await updateDoc(toolRef, data);
  },

  async deleteTool(id: string) {
    const toolRef = doc(requireDb(), TOOLS_COLLECTION, id);
    return await deleteDoc(toolRef);
  },

  // Categories
  async getCategories() {
    if (!db) return [];
    const snapshot = await getDocs(collection(db, CATEGORIES_COLLECTION));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Category));
  },

  async addCategory(category: Omit<Category, 'id'>) {
    const categoriesRef = collection(requireDb(), CATEGORIES_COLLECTION);
    return await addDoc(categoriesRef, category);
  },

  // Collections
  async getCollections() {
    if (!db) return [];
    const snapshot = await getDocs(collection(db, COLLECTIONS_COLLECTION));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Collection));
  },

  async addCollection(col: Omit<Collection, 'id'>) {
    const collectionsRef = collection(requireDb(), COLLECTIONS_COLLECTION);
    return await addDoc(collectionsRef, col);
  },

  // Marketplace
  async getMarketplace() {
    if (!db) return [];
    const snapshot = await getDocs(collection(db, MARKETPLACE_COLLECTION));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MarketplaceItem));
  },

  async addMarketplaceItem(item: Omit<MarketplaceItem, 'id'>) {
    const marketplaceRef = collection(requireDb(), MARKETPLACE_COLLECTION);
    return await addDoc(marketplaceRef, item);
  },

  // Coupons
  async getCoupons() {
    if (!db) return [];
    const snapshot = await getDocs(collection(db, COUPONS_COLLECTION));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Coupon));
  },

  async addCoupon(coupon: Omit<Coupon, 'id'>) {
    const couponsRef = collection(requireDb(), COUPONS_COLLECTION);
    return await addDoc(couponsRef, coupon);
  },

  // Articles
  async getArticles() {
    if (!db) return [];
    const snapshot = await getDocs(collection(db, ARTICLES_COLLECTION));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Article));
  },

  async addArticle(article: Omit<Article, 'id'>) {
    const articlesRef = collection(requireDb(), ARTICLES_COLLECTION);
    return await addDoc(articlesRef, article);
  },

  // Ecosystem Sections (Skills, Agents, MCP Servers, Templates, Prompts)
  async getSkills() {
    if (!db) return [];
    const snapshot = await getDocs(collection(db, SKILLS_COLLECTION));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as SkillItem));
  },

  async getAgents() {
    if (!db) return [];
    const snapshot = await getDocs(collection(db, AGENTS_COLLECTION));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AgentItem));
  },

  async getMcpServers() {
    if (!db) return [];
    const snapshot = await getDocs(collection(db, MCP_COLLECTION));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as McpServerItem));
  },

  async getTemplates() {
    if (!db) return [];
    const snapshot = await getDocs(collection(db, TEMPLATES_COLLECTION));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TemplateItem));
  },

  async getPrompts() {
    if (!db) return [];
    const snapshot = await getDocs(collection(db, PROMPTS_COLLECTION));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PromptItem));
  },

  async getDesignMds() {
    if (!db) return [];
    const snapshot = await getDocs(collection(db, DESIGN_MDS_COLLECTION));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as DesignMdItem));
  }
};
