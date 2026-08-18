import { useEffect, useRef, useState } from "react";

export type Theme = "ink" | "pink" | "blue" | "green" | "red" | "dusk";

const THEMES: {
  key: Theme;
  char: string;
  name: string;
  dot: string;
  activeBg: string;
  activeText: string;
}[] = [
  { key: "ink", char: "墨", name: "墨色主题", dot: "#3a2c1e", activeBg: "#241b13", activeText: "#ede3cc" },
  { key: "pink", char: "粉", name: "粉色应援主题", dot: "#ef6d99", activeBg: "#f07ba0", activeText: "#47202f" },
  { key: "blue", char: "蓝", name: "夜曲蓝主题", dot: "#6fa3e8", activeBg: "#4a8ad8", activeText: "#0e1626" },
  { key: "green", char: "绿", name: "七里香绿主题", dot: "#57b87f", activeBg: "#3fa36f", activeText: "#0f1f18" },
  { key: "red", char: "红", name: "满城金甲红主题", dot: "#e8563f", activeBg: "#e8563f", activeText: "#2a0f12" },
  { key: "dusk", char: "暮", name: "暮色粉蓝主题", dot: "linear-gradient(135deg, #f07ba0 50%, #6fa3e8 50%)", activeBg: "#f07ba0", activeText: "#131c31" },
];

const ORDER: Theme[] = ["ink", "pink", "blue", "green", "red", "dusk"];

export function nextTheme(t: Theme): Theme {
  return ORDER[(ORDER.indexOf(t) + 1) % ORDER.length];
}

/**
 * 主题下拉选择器(自定义 Select):
 * 点击触发按钮展开六项主题,支持点击外部 / Esc 关闭。
 */
export default function ThemeToggle({
  theme,
  onSelect,
}: {
  theme: Theme;
  onSelect: (t: Theme) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const current = THEMES.find((t) => t.key === theme)!;

  // 点击外部关闭
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      {/* 触发按钮 */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`当前${current.name},点击切换`}
        className={`flex items-center gap-2 border px-3 py-1.5 text-[12px] tracking-[0.12em] transition-all duration-300 ${
          open
            ? "border-gold/60 bg-ink-2 text-ivory"
            : "border-ivory/25 text-ivory-dim hover:border-gold/50 hover:text-ivory"
        }`}
      >
        <span
          className="h-2.5 w-2.5 rounded-full ring-1 ring-ivory/30"
          style={{ background: current.dot }}
          aria-hidden="true"
        />
        <span className="hidden sm:inline">{current.name.replace("主题", "")}</span>
        <span className="sm:hidden">{current.char}</span>
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          <path d="M1.5 3.5 5 7l3.5-3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* 下拉菜单 */}
      <div
        role="listbox"
        aria-label="选择页面主题"
        className={`absolute right-0 top-full z-50 mt-2 w-48 origin-top-right border border-ivory/20 bg-ink-2 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.55)] transition-all duration-200 ${
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-1 scale-[0.98] opacity-0"
        }`}
      >
        <div className="border-b border-ivory/10 px-3 py-2 text-[10px] tracking-[0.25em] text-ivory-dim">
          切换主题 THEME
        </div>
        <ul>
          {THEMES.map((t) => {
            const active = t.key === theme;
            return (
              <li key={t.key}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    onSelect(t.key);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-[12px] tracking-[0.08em] transition-colors duration-200 ${
                    active ? "bg-ink-3 text-ivory" : "text-ivory-dim hover:bg-ink-3/60 hover:text-ivory"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-ivory/30"
                    style={{ background: t.dot }}
                    aria-hidden="true"
                  />
                  <span className="flex-1">{t.name}</span>
                  {active && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-gold" aria-hidden="true">
                      <path d="m2 6.5 2.5 2.5L10 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
