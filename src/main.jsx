import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import "./styles.css";

const App = lazy(() => import("./App.jsx"));
const LoginPage = lazy(() => import("./LoginPage.jsx"));

const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
const RootPage = ["/login", "/register"].includes(currentPath) ? LoginPage : App;

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Suspense fallback={null}>
      <RootPage />
    </Suspense>
  </React.StrictMode>
);
