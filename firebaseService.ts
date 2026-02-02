
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
  measurementId: process.env.FIREBASE_MEASUREMENT_ID
};

let db: any = null;

// Initialize Firebase only if we have the configuration
if (firebaseConfig.apiKey && firebaseConfig.projectId) {
  try {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    console.log("Nexus Intelligence: Firebase Connected");
  } catch (error) {
    console.error("Firebase Auth/Init Error:", error);
  }
}

/**
 * Tracks a search event in Firestore.
 */
export const trackUsage = async (query: string, mode: string, leadCount: number) => {
  if (!db) return;

  try {
    await addDoc(collection(db, "usage_logs"), {
      query,
      mode,
      leadCount,
      timestamp: serverTimestamp(),
      platform: 'web',
      userAgent: navigator.userAgent
    });
  } catch (error) {
    console.error("Analytics Log Error:", error);
  }
};
