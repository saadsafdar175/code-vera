import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { app, getFirestoreModule, trackEvent } from "../config/firebase";

export const auth = getAuth(app);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const AUTH_ERROR_MAP = {
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/user-not-found": "No account found with this email.",
  "auth/wrong-password": "Incorrect password. Please try again.",
  "auth/invalid-credential": "Email or password is incorrect.",
  "auth/email-already-in-use": "This email is already registered. Please sign in.",
  "auth/weak-password": "Password must contain at least 6 characters.",
  "auth/popup-closed-by-user": "Google sign-in was cancelled.",
  "auth/cancelled-popup-request": "Google sign-in was interrupted. Please try again.",
  "auth/popup-blocked": "Popup was blocked. Redirecting to Google sign-in...",
  "auth/unauthorized-domain": "This domain is not authorized in Firebase Console.",
  "auth/operation-not-allowed": "This sign-in method is not enabled in Firebase Authentication.",
  "auth/network-request-failed": "Network error. Please check your internet connection.",
  "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
  "auth/user-disabled": "This account has been disabled.",
  "auth/requires-recent-login": "Please sign in again to complete this action.",
};

export const getAuthErrorMessage = (error) => {
  if (!error) return "Something went wrong. Please try again.";
  if (typeof error === "string") return error;
  if (error.code && AUTH_ERROR_MAP[error.code]) {
    return AUTH_ERROR_MAP[error.code];
  }
  return error.message || "Something went wrong. Please try again.";
};

export const validateEmail = (email) => EMAIL_REGEX.test(String(email || "").trim());

// Non-blocking profile sync so Firestore security rules never block login/signup
const syncUserProfile = async (user, provider = "password", extraName = "") => {
  if (!user || !user.uid) return;
  try {
    const { db, doc, setDoc, serverTimestamp } = await getFirestoreModule();
    await setDoc(
      doc(db, "users", user.uid),
      {
        uid: user.uid,
        name: (user.displayName || extraName || "").trim(),
        email: (user.email || "").trim(),
        provider,
        lastLoginAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch {
    // Ignore silently if Firestore users collection rules are restricted
  }
};

export const registerWithEmail = async ({ name, email, password, remember = true }) => {
  const cleanName = String(name || "").trim();
  const cleanEmail = String(email || "").trim();

  if (cleanName.length < 2) {
    throw new Error("Please enter your full name (at least 2 characters).");
  }
  if (!validateEmail(cleanEmail)) {
    throw new Error("Please enter a valid email address.");
  }
  if (!password || password.length < 6) {
    throw new Error("Password must contain at least 6 characters.");
  }

  await setPersistence(
    auth,
    remember ? browserLocalPersistence : browserSessionPersistence
  );

  const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
  await updateProfile(credential.user, { displayName: cleanName });

  trackEvent("sign_up", { method: "email" });
  syncUserProfile(credential.user, "password", cleanName);

  return credential.user;
};

export const loginWithEmail = async ({ email, password, remember = true }) => {
  const cleanEmail = String(email || "").trim();

  if (!validateEmail(cleanEmail)) {
    throw new Error("Please enter a valid email address.");
  }
  if (!password) {
    throw new Error("Please enter your password.");
  }

  await setPersistence(
    auth,
    remember ? browserLocalPersistence : browserSessionPersistence
  );

  const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);

  trackEvent("login", { method: "email" });
  syncUserProfile(credential.user, "password");

  return credential.user;
};

export const loginWithGoogle = async (remember = true) => {
  await setPersistence(
    auth,
    remember ? browserLocalPersistence : browserSessionPersistence
  );

  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });

  try {
    const credential = await signInWithPopup(auth, provider);
    trackEvent("login", { method: "google" });
    syncUserProfile(credential.user, "google");
    return { user: credential.user, redirected: false };
  } catch (error) {
    if (error?.code === "auth/popup-blocked") {
      await signInWithRedirect(auth, provider);
      return { user: null, redirected: true };
    }
    throw error;
  }
};

export const checkGoogleRedirectResult = async () => {
  try {
    const result = await getRedirectResult(auth);
    if (result?.user) {
      trackEvent("login", { method: "google_redirect" });
      syncUserProfile(result.user, "google");
      return result.user;
    }
    return null;
  } catch (error) {
    if (error?.code && error.code !== "auth/null-user") {
      throw error;
    }
    return null;
  }
};

export const resetPassword = async (email) => {
  const cleanEmail = String(email || "").trim();
  if (!validateEmail(cleanEmail)) {
    throw new Error("Enter a valid email address first.");
  }

  await sendPasswordResetEmail(auth, cleanEmail);
  trackEvent("password_reset_request", { method: "email" });
};

export const logoutUser = async () => {
  await signOut(auth);
  trackEvent("logout", {});
};

export const subscribeToAuthChanges = (callback) => onAuthStateChanged(auth, callback);
