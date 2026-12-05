import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext({
  user: null,
  authLoading: true,
  logout: async () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    let active = true;
    let unsubscribe = null;

    const initAuthListener = async () => {
      try {
        const { subscribeToAuthChanges } = await import("../services/authService");
        if (!active) return;
        unsubscribe = subscribeToAuthChanges((currentUser) => {
          if (!active) return;
          setUser(currentUser || null);
          setAuthLoading(false);
        });
      } catch {
        if (active) setAuthLoading(false);
      }
    };

    initAuthListener();

    return () => {
      active = false;
      if (typeof unsubscribe === "function") unsubscribe();
    };
  }, []);

  const logout = async () => {
    const { logoutUser } = await import("../services/authService");
    await logoutUser();
  };

  return (
    <AuthContext.Provider value={{ user, authLoading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
