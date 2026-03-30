import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, limit, query } from 'firebase/firestore';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

// Load .env
dotenv.config({ path: resolve(process.cwd(), '.env') });

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
  measurementId: process.env.VITE_FIREBASE_MEASUREMENT_ID
};

console.log('🔍 Testing connection for Project ID:', firebaseConfig.projectId);

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function testConnection() {
  try {
    console.log('📤 Attempting to write a test tool...');
    const docRef = await addDoc(collection(db, 'tools'), {
      name: 'Test Tool',
      description: 'Validation tool for Firebase setup',
      dateAdded: new Date().toISOString(),
      test: true
    });
    console.log('✅ Success! Test tool created with ID:', docRef.id);

    console.log('📥 Attempting to read tools...');
    const q = query(collection(db, 'tools'), limit(1));
    const snapshot = await getDocs(q);
    console.log('✅ Success! Found', snapshot.size, 'documents.');

  } catch (err: any) {
    console.error('❌ Operation Failed!');
    console.error('Error Code:', err.code);
    console.error('Error Message:', err.message);
    
    if (err.code === 'permission-denied') {
      console.error('👉 Suggestion: Your Security Rules are still blocking writes. Ensure "allow read, write: if true;" is published.');
    }
  }
}

testConnection();
