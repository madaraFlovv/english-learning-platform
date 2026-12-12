import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "modern-normalize/modern-normalize.css";
import "./styles/globals.css";
import App from "./App.tsx";

try {
  if (localStorage.getItem("englishly-theme") === "dark") document.documentElement.dataset.theme = "dark";
} catch {
  // Default to light theme when storage is unavailable.
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);