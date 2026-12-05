import { useEffect, useState } from "react";
import { LazyMotion, domAnimation, m, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  UserRound,
  Chrome,
  Sparkles,
  ShieldCheck,
  LoaderCircle,
  LogOut,
} from "lucide-react";
import {
  registerWithEmail,
  loginWithEmail,
  loginWithGoogle,
  checkGoogleRedirectResult,
  resetPassword,
  getAuthErrorMessage,
} from "../services/authService";
import { useAuth } from "../context/AuthContext";

export default function LoginPage({ onNavigate }) {
  const { user, authLoading, logout } = useAuth();
  const [mode, setMode] = useState(
    window.location.pathname.replace(/\/+$/, "") === "/register" ? "register" : "login"
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const goTo = (path) => {
    if (typeof onNavigate === "function") {
      onNavigate(path);
    } else {
      window.location.assign(path);
    }
  };

  useEffect(() => {
    let active = true;
    checkGoogleRedirectResult()
      .then((redirectUser) => {
        if (active && redirectUser) {
          goTo("/");
        }
      })
      .catch((err) => {
        if (active) setError(getAuthErrorMessage(err));
      });
    return () => {
      active = false;
    };
  }, []);

  const clearMessages = () => {
    setError("");
    setMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    clearMessages();
    setLoading(true);

    try {
      if (mode === "register") {
        await registerWithEmail({ name, email, password, remember });
      } else {
        await loginWithEmail({ email, password, remember });
      }
      goTo("/");
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    if (loading) return;
    clearMessages();
    setLoading(true);

    try {
      const result = await loginWithGoogle(remember);
      if (!result.redirected && result.user) {
        goTo("/");
      }
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (loading) return;
    clearMessages();
    setLoading(true);

    try {
      await resetPassword(email);
      setMessage("Password reset link sent. Please check your inbox or spam folder.");
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    if (loading) return;
    clearMessages();
    setLoading(true);
    try {
      await logout();
      setMessage("You have been signed out.");
    } catch (err) {
      setError(getAuthErrorMessage(err));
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
          <a
            href="/"
            className="cv-auth-brand"
            onClick={(e) => {
              e.preventDefault();
              goTo("/");
            }}
          >
            <span className="cv-auth-brand-icon"><Sparkles size={21} /></span>
            <span>CODEVERA<span className="cv-auth-brand-dot">.</span></span>
          </a>
          <a
            href="/"
            className="cv-auth-back"
            onClick={(e) => {
              e.preventDefault();
              goTo("/");
            }}
          >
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

            {!authLoading && user ? (
              <div>
                <p className="cv-auth-eyebrow">ACTIVE SESSION</p>
                <h1>You're signed in.</h1>
                <p className="cv-auth-subtitle">
                  Signed in as <strong>{user.displayName || user.email}</strong>
                  {user.displayName && user.email ? ` (${user.email})` : ""}.
                </p>

                {error && <div className="cv-auth-alert cv-auth-error">{error}</div>}
                {message && <div className="cv-auth-alert cv-auth-success">{message}</div>}

                <div className="cv-auth-form">
                  <button
                    type="button"
                    className="cv-auth-submit"
                    onClick={() => goTo("/")}
                    disabled={loading}
                  >
                    Continue to Website <ArrowRight size={18} />
                  </button>
                  <button
                    type="button"
                    className="cv-auth-google"
                    onClick={handleLogout}
                    disabled={loading}
                  >
                    {loading ? (
                      <><LoaderCircle className="cv-auth-spinner" size={18} /> Signing out...</>
                    ) : (
                      <><LogOut size={18} /> Sign out</>
                    )}
                  </button>
                </div>
              </div>
            ) : (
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

                  <form onSubmit={handleSubmit} className="cv-auth-form" noValidate>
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
                            required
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
                          required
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
                          required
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
            )}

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
