import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc } from 'firebase/firestore';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

// Load .env
dotenv.config({ path: resolve(process.cwd(), '.env') });

// Configuration
const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
  measurementId: process.env.VITE_FIREBASE_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Data to seed from constants.ts
// Note: We need to use relative path to constants.ts
import { TOOLS, CATEGORIES, COLLECTIONS, MARKETPLACE_ITEMS, ARTICLES, COUPONS, SKILLS, AGENTS, MCP_SERVERS, TEMPLATES, PROMPTS, DESIGN_MD_ITEMS } from '../src/constants.js';

async function seed() {
  console.log('🚀 Starting database seed...');

  const collections = [
    { name: 'tools', data: TOOLS },
    { name: 'categories', data: CATEGORIES },
    { name: 'collections', data: COLLECTIONS },
    { name: 'marketplace', data: MARKETPLACE_ITEMS },
    { name: 'articles', data: ARTICLES },
    { name: 'coupons', data: COUPONS },
    { name: 'skills', data: SKILLS },
    { name: 'agents', data: AGENTS },
    { name: 'mcp_servers', data: MCP_SERVERS },
    { name: 'templates', data: TEMPLATES },
    { name: 'prompts', data: PROMPTS },
    { name: 'design_mds', data: DESIGN_MD_ITEMS },
  ];

  for (const group of collections) {
    console.log(`📦 Seeding collection: ${group.name}...`);
    for (const item of group.data) {
      // Use the 'id' from the item if it exists, otherwise Firestore generates one
      const docId = (item as any).id?.toString() || undefined;
      const colRef = collection(db, group.name);
      
      try {
        if (docId) {
          await setDoc(doc(db, group.name, docId), item);
        } else {
          // If no ID, but we usually have it in this project
          console.warn(`⚠️ Item in ${group.name} has no ID, skipping for setDoc.`);
        }
      } catch (err) {
        console.error(`❌ Error seeding item in ${group.name}:`, err);
      }
    }
  }

  console.log('✅ Database seeding complete!');
  process.exit(0);
}

seed().catch(console.error);
