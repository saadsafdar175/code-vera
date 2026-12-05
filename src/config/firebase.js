import { initializeApp, getApps, getApp } from "firebase/app";

export const firebaseConfig = {
  apiKey: "AIzaSyBs-agl3hnVI1Lkx3AIaFitd1uOqEFtCuQ",
  authDomain: "code-vera.firebaseapp.com",
  projectId: "code-vera",
  storageBucket: "code-vera.firebasestorage.app",
  messagingSenderId: "281503358486",
  appId: "1:281503358486:web:f511d3e343c88d88ed9f37",
  measurementId: "G-XMRPP910R5",
};

// Prevent duplicate Firebase app initialization during HMR / reloads
export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let cachedAnalyticsModule = null;
let analyticsPromise = null;
let firestoreModulePromise = null;

const getAnalyticsModule = () => {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (cachedAnalyticsModule) return Promise.resolve(cachedAnalyticsModule);
  if (analyticsPromise) return analyticsPromise;

  analyticsPromise = import("firebase/analytics")
    .then(async ({ getAnalytics, isSupported, logEvent }) => {
      const supported = await isSupported();
      if (!supported) return null;
      cachedAnalyticsModule = {
        instance: getAnalytics(app),
        logEvent,
      };
      return cachedAnalyticsModule;
    })
    .catch(() => null);

  return analyticsPromise;
};

export const getFirestoreModule = () => {
  if (!firestoreModulePromise) {
    firestoreModulePromise = import("firebase/firestore").then((mod) => ({
      db: mod.getFirestore(app),
      collection: mod.collection,
      addDoc: mod.addDoc,
      doc: mod.doc,
      setDoc: mod.setDoc,
      serverTimestamp: mod.serverTimestamp,
    }));
  }
  return firestoreModulePromise;
};

export const trackEvent = async (eventName, eventParams = {}) => {
  try {
    const mod = await getAnalyticsModule();
    if (mod) {
      mod.logEvent(mod.instance, eventName, {
        timestamp: new Date().toISOString(),
        ...eventParams,
      });
    }
  } catch {
    // Analytics should never break user flows
  }
};

export default app;
