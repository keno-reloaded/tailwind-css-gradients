import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./components/ThemeProvider";
import { ThemeToggle } from "./components/ThemeToggle";
import "./styles/globals.css";

const host = document.querySelector("[data-gradient-theme]");
if (host) createRoot(host).render(<ThemeProvider defaultTheme="system" storageKey="gradient-app-theme"><ThemeToggle /></ThemeProvider>);
import { ContrastChecker } from "./components/ContrastChecker";
const contrast = document.querySelector("[data-contrast]");
if (contrast) createRoot(contrast).render(<ContrastChecker />);
