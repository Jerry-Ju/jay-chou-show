import { useEffect, useRef, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Discography from "./components/Discography";
import Quotes from "./components/Quotes";
import Milestones from "./components/Milestones";
import Footer from "./components/Footer";
import DuskAmbient from "./components/DuskAmbient";
import type { Theme } from "./components/ThemeToggle";

function readTheme(): Theme {
  try {
    const v = localStorage.getItem("jay-theme");
    return v === "pink" || v === "blue" || v === "green" || v === "red" || v === "dusk" ? v : "ink";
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

  const selectTheme = (t: Theme) => setTheme(t);

  return (
    /* 注意:根节点不铺背景色,让 body 底色承接,暮色主题的星野与光晕(z-index:-1)才能透出 */
    <div className="relative min-h-screen font-body text-ivory">
      <DuskAmbient />
      <div className="noise-overlay" aria-hidden="true" />
      <Nav theme={theme} onSelect={selectTheme} />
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
