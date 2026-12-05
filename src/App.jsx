import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { AuthProvider } from "./context/AuthContext";

const HomePage = lazy(() => import("./pages/HomePage.jsx"));
const LoginPage = lazy(() => import("./pages/LoginPage.jsx"));

const normalizePath = (pathname) => pathname.replace(/\/+$/, "") || "/";

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback((path) => {
    const target = normalizePath(path);
    if (window.location.pathname !== target) {
      window.history.pushState({}, "", target);
    }
    setCurrentPath(target);
    window.scrollTo(0, 0);
  }, []);

  const isAuthRoute = currentPath === "/login" || currentPath === "/register";

  return (
    <AuthProvider>
      <Suspense fallback={null}>
        {isAuthRoute ? (
          <LoginPage onNavigate={navigate} />
        ) : (
          <HomePage onNavigate={navigate} />
        )}
      </Suspense>
    </AuthProvider>
  );
}
