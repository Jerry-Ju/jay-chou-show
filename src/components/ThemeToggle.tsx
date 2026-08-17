export type Theme = "ink" | "pink" | "blue" | "green" | "red";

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
];

const ORDER: Theme[] = ["ink", "pink", "blue", "green", "red"];

export function nextTheme(t: Theme): Theme {
  return ORDER[(ORDER.indexOf(t) + 1) % ORDER.length];
}

/**
 * 墨 / 粉 / 蓝 三主题切换:
 * 桌面端为分段控件,移动端收成一枚小印章按钮(显示下一个主题)。
 */
export default function ThemeToggle({
  theme,
  onSelect,
}: {
  theme: Theme;
  onSelect: (t: Theme) => void;
}) {
  const next = nextTheme(theme);
  const nextMeta = THEMES.find((t) => t.key === next)!;

  return (
    <>
      {/* 桌面:三段控件 */}
      <div
        role="group"
        aria-label="切换页面主题"
        className="hidden items-center border border-ivory/25 p-[3px] sm:flex"
      >
        {THEMES.map((t) => (
          <button
            key={t.key}
            onClick={() => theme !== t.key && onSelect(t.key)}
            aria-pressed={theme === t.key}
            title={t.name}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] tracking-[0.18em] transition-all duration-300 ${
              theme === t.key
                ? "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]"
                : "text-ivory-dim hover:text-ivory"
            }`}
            style={theme === t.key ? { background: t.activeBg, color: t.activeText } : undefined}
          >
            <span
              className="h-2 w-2 rounded-full ring-1 ring-ivory/30"
              style={{ background: t.dot }}
              aria-hidden="true"
            />
            {t.char}
          </button>
        ))}
      </div>

      {/* 移动端:单枚印章按钮,显示即将切换到的主题 */}
      <button
        onClick={() => onSelect(next)}
        aria-label={`切换到${nextMeta.name}`}
        title={`切换到${nextMeta.name}`}
        className="flex h-9 w-9 items-center justify-center border border-ivory/25 transition-all duration-300 hover:-rotate-6 hover:border-fen sm:hidden"
      >
        <span className="font-brush text-lg leading-none" style={{ color: nextMeta.dot }}>
          {nextMeta.char}
        </span>
      </button>
    </>
  );
}
