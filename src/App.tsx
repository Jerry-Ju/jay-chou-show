import { useEffect, useRef, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Discography from "./components/Discography";
import Quotes from "./components/Quotes";
import Milestones from "./components/Milestones";
import Footer from "./components/Footer";
import type { Theme } from "./components/ThemeToggle";

function readTheme(): Theme {
  try {
    return localStorage.getItem("jay-theme") === "pink" ? "pink" : "ink";
  } catch {
    return "ink";
  }
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const firstRun = useRef(true);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    try {
      localStorage.setItem("jay-theme", theme);
    } catch {
      /* ignore */
    }
    // 首帧不做过渡动画,避免进页闪烁
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    root.classList.add("theme-anim");
    const t = setTimeout(() => root.classList.remove("theme-anim"), 620);
    return () => clearTimeout(t);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "ink" ? "pink" : "ink"));

  return (
    <div className="relative min-h-screen bg-ink font-body text-ivory">
      <div className="noise-overlay" aria-hidden="true" />
      <Nav theme={theme} onToggle={toggleTheme} />
      <main>
        <Hero />
        <Discography />
        <Quotes />
        <Milestones />
      </main>
      <Footer />
    </div>
  );
}
