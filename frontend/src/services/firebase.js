import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import logger from "../lib/logger";
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,

  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,

  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,

  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,

  messagingSenderId:
    import.meta.env
      .VITE_FIREBASE_MESSAGING_SENDER_ID,

  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

/**
 * =====================================================
 * Validate Environment Variables
 * =====================================================
 */

const requiredEnv = [
  "VITE_FIREBASE_API_KEY",
  "VITE_FIREBASE_AUTH_DOMAIN",
  "VITE_FIREBASE_PROJECT_ID",
  "VITE_FIREBASE_STORAGE_BUCKET",
  "VITE_FIREBASE_MESSAGING_SENDER_ID",
  "VITE_FIREBASE_APP_ID",
];

requiredEnv.forEach((key) => {
  if (!import.meta.env[key]) {
    throw new Error(
      `Missing Firebase environment variable: ${key}`,
    );
  }
});

/**
 * =====================================================
 * Firebase App
 * =====================================================
 */

const app = initializeApp(firebaseConfig);

/**
 * =====================================================
 * Firebase Services
 * =====================================================
 */

export const auth = getAuth(app);

export const db = getFirestore(app);

/**
 * =====================================================
 * Development Logging
 * =====================================================
 */

logger.debug(
  "Firebase",
  "Firebase initialized",
);

export default app;