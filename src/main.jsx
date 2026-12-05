import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import LoginPage from "./LoginPage.jsx";
import "./styles.css";
import "./firebase.js";

const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
const RootPage = ["/login", "/register"].includes(currentPath) ? LoginPage : App;

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RootPage />
  </React.StrictMode>
);
