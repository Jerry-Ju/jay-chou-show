import Vinyl from "./Vinyl";

const credits = [
  { role: "词", names: ["方文山", "黄俊郎", "周杰伦"] },
  { role: "曲 · 制作", names: ["周杰伦"] },
  { role: "编曲", names: ["洪敬尧", "钟兴民", "林迈可", "黄雨勋"] },
  { role: "弦乐 · 和声", names: ["中国爱乐", "南拳妈妈", "杨瑞代"] },
];

export default function Footer() {
  return (
    <footer id="about" className="relative border-t border-ivory/10 bg-ink-2/50">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
          {/* closing words */}
          <div>
            <div className="flex items-center gap-4">
              <Vinyl className="w-16 shrink-0" />
              <div>
                <h2 className="duo-text font-brush text-4xl leading-tight text-ivory md:text-5xl">音乐,依然在。</h2>
                <p className="mt-1 text-[11px] tracking-[0.3em] text-gold">STILL ON THE TURNTABLE</p>
              </div>
            </div>
            <p className="mt-7 max-w-xl text-sm leading-8 text-ivory-dim">
              这是一页由歌迷整理的非官方致敬页面:十六张专辑、一句句歌词、一个个年份,
              资料均整理自公开报道与唱片信息。若有疏漏,请以官方发行资料为准——
              但那份第一次听到《简单爱》时的心跳,是每个人自己的版本。
            </p>
            <a
              href="#top"
              className="group mt-8 inline-flex items-center gap-3 border border-ivory/15 px-6 py-3 text-xs tracking-[0.25em] text-ivory-dim transition-all duration-300 hover:border-gold/60 hover:text-gold"
            >
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="transition-transform duration-300 group-hover:-translate-y-0.5">
                <path d="M6.5 12V1.5M2.5 5.5 6.5 1.5l4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              回到开头,再听一遍
            </a>
          </div>

          {/* credits */}
          <div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] tracking-[0.35em] text-gold">CREDITS · 幕后班底</span>
              <span className="h-px flex-1 bg-ivory/10" />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-7">
              {credits.map((c) => (
                <div key={c.role}>
                  <div className="font-serif-sc text-sm font-semibold text-ivory">{c.role}</div>
                  <ul className="mt-2.5 space-y-1.5">
                    {c.names.map((n) => (
                      <li key={n} className="flex items-center gap-2.5 text-[13px] text-ivory-dim">
                        <span className="h-1 w-1 rotate-45 bg-gold/70" />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-7 text-[11px] tracking-wider text-ivory-dim/70 sm:flex-row sm:items-center">
          <span>周杰倫 · 专辑志 — 歌迷致敬作品,与杰威尔音乐 / 官方渠道无关</span>
          <span className="tabular-nums">
            © 2000 – 2026 · 范特西仍在运转 <span className="text-fen">♪</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
