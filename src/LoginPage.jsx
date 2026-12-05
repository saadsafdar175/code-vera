import { useState } from "react";
import { LazyMotion, domAnimation, m, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ArrowLeft, Eye, EyeOff, Mail, LockKeyhole,
  UserRound, Chrome, Sparkles, ShieldCheck, LoaderCircle
} from "lucide-react";

import {
  auth,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile
} from "./auth";

export default function LoginPage() {
  const [mode, setMode] = useState(
    window.location.pathname === "/register" ? "register" : "login"
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const clearMessages = () => {
    setError("");
    setMessage("");
  };

  const friendlyError = (code) => {
    const errors = {
      "auth/invalid-email": "Please enter a valid email address.",
      "auth/user-not-found": "No account found with this email.",
      "auth/wrong-password": "Incorrect password. Please try again.",
      "auth/invalid-credential": "Email or password is incorrect.",
      "auth/email-already-in-use": "This email is already registered. Please log in.",
      "auth/weak-password": "Password must contain at least 6 characters.",
      "auth/popup-closed-by-user": "Google sign-in was cancelled.",
      "auth/popup-blocked": "Your browser blocked the Google popup.",
      "auth/unauthorized-domain": "This domain is not authorized in Firebase.",
      "auth/operation-not-allowed": "This sign-in method is not enabled in Firebase.",
      "auth/network-request-failed": "Network error. Please check your internet connection.",
      "auth/too-many-requests": "Too many attempts. Please try again later."
    };

    return errors[code] || "Something went wrong. Please try again.";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    clearMessages();

    if (mode === "register" && !name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      await setPersistence(
        auth,
        remember ? browserLocalPersistence : browserSessionPersistence
      );

      if (mode === "register") {
        const result = await createUserWithEmailAndPassword(
          auth, email.trim(), password
        );
        await updateProfile(result.user, { displayName: name.trim() });
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }

      window.location.assign("/");
    } catch (err) {
      setError(friendlyError(err.code));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    clearMessages();
    setLoading(true);

    try {
      await setPersistence(auth, browserLocalPersistence);
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await signInWithPopup(auth, provider);
      window.location.assign("/");
    } catch (err) {
      setError(friendlyError(err.code));
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    clearMessages();

    if (!email.trim()) {
      setError("Enter your email address first.");
      return;
    }

    setLoading(true);

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setMessage("Password reset link sent. Please check your email.");
    } catch (err) {
      setError(friendlyError(err.code));
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (nextMode) => {
    clearMessages();
    setMode(nextMode);
    window.history.replaceState(
      {},
      "",
      nextMode === "register" ? "/register" : "/login"
    );
  };

  return (
    <LazyMotion features={domAnimation} strict>
    <main className="cv-auth">
      <div className="cv-auth-glow cv-auth-glow-one" />
      <div className="cv-auth-glow cv-auth-glow-two" />
      <div className="cv-auth-grid" />

      <header className="cv-auth-header">
        <a href="/" className="cv-auth-brand">
          <span className="cv-auth-brand-icon"><Sparkles size={21} /></span>
          <span>CODEVERA<span className="cv-auth-brand-dot">.</span></span>
        </a>
        <a href="/" className="cv-auth-back">
          <ArrowLeft size={16} /> Back to website
        </a>
      </header>

      <section className="cv-auth-main">
        <m.div
          className="cv-auth-card"
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div className="cv-auth-card-top">
            <div className="cv-auth-symbol"><ShieldCheck size={25} /></div>
            <span className="cv-auth-secure">SECURE ACCESS</span>
          </div>

          <AnimatePresence mode="wait">
            <m.div
              key={mode}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
            >
              <p className="cv-auth-eyebrow">
                {mode === "register" ? "JOIN THE EXPERIENCE" : "WELCOME BACK"}
              </p>
              <h1>
                {mode === "register" ? "Create your account." : "Good to see you."}
              </h1>
              <p className="cv-auth-subtitle">
                {mode === "register"
                  ? "Start your journey with CODEVERA."
                  : "Sign in to continue to your CODEVERA experience."}
              </p>

              <button
                type="button"
                className="cv-auth-google"
                onClick={handleGoogle}
                disabled={loading}
              >
                <Chrome size={19} />
                Continue with Google
              </button>

              <div className="cv-auth-divider"><span>OR CONTINUE WITH EMAIL</span></div>

              <form onSubmit={handleSubmit} className="cv-auth-form">
                {mode === "register" && (
                  <label className="cv-auth-field">
                    <span>Full name</span>
                    <div className="cv-auth-input-wrap">
                      <UserRound size={18} />
                      <input
                        type="text"
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                      />
                    </div>
                  </label>
                )}

                <label className="cv-auth-field">
                  <span>Email address</span>
                  <div className="cv-auth-input-wrap">
                    <Mail size={18} />
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                    />
                  </div>
                </label>

                <label className="cv-auth-field">
                  <span>Password</span>
                  <div className="cv-auth-input-wrap">
                    <LockKeyhole size={18} />
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete={mode === "register" ? "new-password" : "current-password"}
                    />
                    <button
                      type="button"
                      className="cv-auth-eye"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </label>

                {mode === "login" && (
                  <div className="cv-auth-options">
                    <label className="cv-auth-remember">
                      <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                      />
                      <span>Remember me</span>
                    </label>
                    <button
                      type="button"
                      className="cv-auth-link"
                      onClick={handleForgotPassword}
                      disabled={loading}
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                {error && <div className="cv-auth-alert cv-auth-error">{error}</div>}
                {message && <div className="cv-auth-alert cv-auth-success">{message}</div>}

                <button type="submit" className="cv-auth-submit" disabled={loading}>
                  {loading ? (
                    <><LoaderCircle className="cv-auth-spinner" size={19} /> Please wait...</>
                  ) : (
                    <>{mode === "register" ? "Create account" : "Sign in"} <ArrowRight size={18} /></>
                  )}
                </button>
              </form>

              <p className="cv-auth-switch">
                {mode === "register" ? "Already have an account?" : "New to CODEVERA?"}
                <button
                  type="button"
                  onClick={() => switchMode(mode === "register" ? "login" : "register")}
                >
                  {mode === "register" ? "Sign in" : "Create account"}
                </button>
              </p>
            </m.div>
          </AnimatePresence>

          <div className="cv-auth-footer">
            <LockKeyhole size={13} />
            Your connection is protected with secure authentication.
          </div>
        </m.div>

        <m.div
          className="cv-auth-side-note"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span className="cv-auth-side-line" />
          <span>BUILDING WHAT'S NEXT.</span>
          <span className="cv-auth-side-line" />
        </m.div>
      </section>

      <footer className="cv-auth-bottom">
        <span>© {new Date().getFullYear()} CODEVERA. All rights reserved.</span>
        <span>DESIGNED FOR WHAT'S NEXT</span>
      </footer>
    </main>
    </LazyMotion>
  );
}
