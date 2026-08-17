export type Theme = "ink" | "pink";

/**
 * 墨 / 粉 双主题切换:
 * 桌面端为分段控件,移动端收成一枚小印章按钮。
 */
export default function ThemeToggle({
  theme,
  onToggle,
}: {
  theme: Theme;
  onToggle: () => void;
}) {
  return (
    <>
      {/* 桌面:分段控件 */}
      <div
        role="group"
        aria-label="切换页面主题"
        className="hidden items-center border border-ivory/25 p-[3px] sm:flex"
      >
        <button
          onClick={() => theme !== "ink" && onToggle()}
          aria-pressed={theme === "ink"}
          className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] tracking-[0.18em] transition-all duration-300 ${
            theme === "ink"
              ? "bg-[#241b13] text-[#ede3cc] shadow-[inset_0_0_0_1px_rgba(237,227,204,0.2)]"
              : "text-ivory-dim hover:text-ivory"
          }`}
        >
          <span
            className="h-2 w-2 rounded-full ring-1 ring-ivory/30"
            style={{ background: "#3a2c1e" }}
            aria-hidden="true"
          />
          墨
        </button>
        <button
          onClick={() => theme !== "pink" && onToggle()}
          aria-pressed={theme === "pink"}
          className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] tracking-[0.18em] transition-all duration-300 ${
            theme === "pink"
              ? "bg-[#f07ba0] text-[#47202f] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.35)]"
              : "text-ivory-dim hover:text-ivory"
          }`}
        >
          <span
            className="h-2 w-2 rounded-full ring-1 ring-ivory/30"
            style={{ background: "#ef6d99" }}
            aria-hidden="true"
          />
          粉
        </button>
      </div>

      {/* 移动端:单枚印章按钮,显示即将切换到的主题 */}
      <button
        onClick={onToggle}
        aria-label={theme === "ink" ? "切换到粉色应援主题" : "切换到墨色主题"}
        title={theme === "ink" ? "切换到粉色应援主题" : "切换到墨色主题"}
        className="flex h-9 w-9 items-center justify-center border border-ivory/25 transition-all duration-300 hover:-rotate-6 hover:border-fen sm:hidden"
      >
        <span
          className="font-brush text-lg leading-none"
          style={{ color: theme === "ink" ? "#ef6d99" : "#3a2c1e" }}
        >
          {theme === "ink" ? "粉" : "墨"}
        </span>
      </button>
    </>
  );
}
