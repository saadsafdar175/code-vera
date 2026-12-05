import { Suspense, lazy } from "react";
import { AuthProvider } from "./context/AuthContext";
import { useRouter } from "./hooks";

const HomePage = lazy(() => import("./pages/HomePage.jsx"));
const LoginPage = lazy(() => import("./pages/LoginPage.jsx"));

export default function App() {
  const { currentPath, navigate } = useRouter();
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
