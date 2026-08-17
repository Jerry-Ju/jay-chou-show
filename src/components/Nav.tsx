import { useEffect, useState } from "react";
import ThemeToggle, { type Theme } from "./ThemeToggle";

const links = [
  { href: "#discography", label: "图鉴" },
  { href: "#quotes", label: "词话" },
  { href: "#timeline", label: "编年" },
  { href: "#about", label: "关于" },
];

export default function Nav({ theme, onSelect }: { theme: Theme; onSelect: (t: Theme) => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-ivory/10 bg-ink/85 py-3 backdrop-blur-md"
          : "border-b border-transparent bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#top" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center border border-cin/70 bg-cin/10 transition-colors duration-300 group-hover:bg-cin/25">
            <span className="font-brush text-xl leading-none text-cin">杰</span>
          </span>
          <span className="flex items-baseline gap-2">
            <span className="font-brush text-2xl leading-none text-ivory">周杰倫</span>
            <span className="hidden text-[10px] tracking-[0.3em] text-ivory-dim sm:inline">专辑志 · DISCOGRAPHY</span>
          </span>
        </a>

        <nav className="flex items-center gap-6 sm:gap-8" aria-label="页面导航">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative py-1 text-[13px] tracking-[0.2em] text-ivory-dim transition-colors duration-300 hover:text-ivory"
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <ThemeToggle theme={theme} onSelect={onSelect} />
          <span className="hidden items-center gap-2 border border-ivory/15 px-3 py-1.5 text-[10px] tracking-[0.25em] text-gold md:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-fen" />
            2000 — 2026
          </span>
        </nav>
      </div>
    </header>
  );
}
