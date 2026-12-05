import { initializeApp } from "firebase/app";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBs-agl3hnVI1Lkx3AIaFitd1uOqEFtCuQ",
  authDomain: "code-vera.firebaseapp.com",
  projectId: "code-vera",
  storageBucket: "code-vera.firebasestorage.app",
  messagingSenderId: "281503358486",
  appId: "1:281503358486:web:f511d3e343c88d88ed9f37",
  measurementId: "G-XMRPP910R5"
};

// Initialize Firebase App (lightweight core only)
export const app = initializeApp(firebaseConfig);

// Lazy-loaded Firebase Analytics & Firestore instances
export let analytics = null;
let analyticsPromise = null;
let firestorePromise = null;

const getAnalyticsInstance = () => {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (cachedAnalyticsModule) return Promise.resolve(cachedAnalyticsModule);
  if (analyticsPromise) return analyticsPromise;

  analyticsPromise = import("firebase/analytics")
    .then(async ({ getAnalytics, isSupported, logEvent }) => {
      const supported = await isSupported();
      if (supported) {
        analytics = getAnalytics(app);
        return { instance: analytics, logEvent };
      }
      return null;
    })
    .catch((err) => {
      console.warn("Firebase Analytics initialization notice:", err);
      return null;
    });

  return analyticsPromise;
};

let cachedAnalyticsModule = null;
const ensureAnalytics = async () => {
  if (cachedAnalyticsModule) return cachedAnalyticsModule;
  const res = await getAnalyticsInstance();
  if (res && res.instance) {
    cachedAnalyticsModule = res;
    return res;
  }
  return null;
};

const getFirestoreDb = () => {
  if (!firestorePromise) {
    firestorePromise = import("firebase/firestore").then(
      ({ getFirestore, collection, addDoc, serverTimestamp }) => ({
        db: getFirestore(app),
        collection,
        addDoc,
        serverTimestamp
      })
    );
  }
  return firestorePromise;
};

/**
 * Log custom analytics event safely to Firebase Analytics
 * @param {string} eventName
 * @param {object} eventParams
 */
export const trackEvent = async (eventName, eventParams = {}) => {
  try {
    const mod = await ensureAnalytics();
    if (mod) {
      mod.logEvent(mod.instance, eventName, {
        timestamp: new Date().toISOString(),
        ...eventParams
      });
    }
  } catch (error) {
    console.debug(`[Firebase Analytics Notice] Could not log event "${eventName}":`, error);
  }
};

/**
 * Save user contact message / email / SMS inquiry to Firebase Firestore
 * @param {object} param0 - { name, email, service, message }
 * @returns {Promise<{ success: boolean, id?: string, error?: any }>}
 */
export const saveMessageToFirebase = async ({ name, email, service, message }) => {
  try {
    const { db, collection, addDoc, serverTimestamp } = await getFirestoreDb();
    const docRef = await addDoc(collection(db, "inquiries"), {
      name: name ? name.trim() : "",
      email: email ? email.trim() : "",
      service: service || "Website Development",
      message: message ? message.trim() : "",
      createdAt: serverTimestamp(),
      submittedAt: new Date().toISOString(),
      status: "new",
      platform: typeof navigator !== "undefined" ? navigator.platform : "web",
      url: typeof window !== "undefined" ? window.location.href : ""
    });

    await trackEvent("message_stored_firebase", {
      service: service || "Website Development",
      has_email: Boolean(email),
      inquiry_id: docRef.id
    });

    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("❌ [Firebase Firestore ERROR]", error.code || error.message);

    trackEvent("message_firebase_error", {
      error_code: error.code || "unknown",
      error_message: error.message || "Failed to write"
    });
    return { success: false, error };
  }
};

export default app;
