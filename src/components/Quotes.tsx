import { useEffect, useState } from "react";
import { quotes } from "../data/albums";
import Reveal from "./Reveal";
import { INK_IMG } from "./Hero";

export default function Quotes() {
  const [i, setI] = useState(0);
  const q = quotes[i];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % quotes.length), 6000);
    return () => clearInterval(t);
  }, [i]);

  return (
    <section id="quotes" className="relative overflow-hidden border-y border-ivory/10">
      {/* layered backdrop */}
      <div className="quote-ink absolute inset-0 opacity-25">
        <img src={INK_IMG} alt="" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/88 to-ink" />
      <span
        className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none font-brush text-[24rem] leading-none text-ivory/[0.035]"
        aria-hidden="true"
      >
        词
      </span>

      <div className="relative mx-auto max-w-4xl px-6 py-24 text-center md:py-32 lg:px-10">
        <Reveal>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold/70" />
            <span className="text-[11px] tracking-[0.4em] text-gold">LYRICS · 歌词里的中国</span>
            <span className="h-px w-10 bg-gold/70" />
          </div>
        </Reveal>

        <div className="mt-12 min-h-[190px] md:min-h-[170px]">
          <blockquote key={i} className="animate-quote">
            <p className="duo-text font-brush text-3xl leading-snug text-ivory sm:text-4xl md:text-[2.9rem]">
              「{q.text}」
            </p>
            <footer className="mt-7 flex items-center justify-center gap-3 text-sm text-ivory-dim">
              <span className="h-px w-8 bg-ivory/20" />
              <span className="font-serif-sc tracking-widest text-gold">{q.from}</span>
              <span className="text-xs tracking-wider">{q.year}</span>
              <span className="h-px w-8 bg-ivory/20" />
            </footer>
          </blockquote>
        </div>

        {/* brush swash · 朱砂落粉 */}
        <div className="mt-4 flex justify-center" aria-hidden="true">
          <svg viewBox="0 0 320 24" className="h-5 w-64">
            <defs>
              <linearGradient id="swash-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" style={{ stopColor: "var(--swash-a)" }} />
                <stop offset="100%" style={{ stopColor: "var(--swash-b)" }} />
              </linearGradient>
            </defs>
            <path
              d="M6 16 C 90 5, 210 22, 314 9"
              stroke="url(#swash-grad)"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            onClick={() => setI((i - 1 + quotes.length) % quotes.length)}
            aria-label="上一句"
            className="border border-ivory/15 p-3 text-ivory-dim transition-all duration-300 hover:border-gold/60 hover:text-gold"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M9.5 2.5 4.5 7.5l5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div className="flex items-center gap-2.5">
            {quotes.map((_, d) => (
              <button
                key={d}
                onClick={() => setI(d)}
                aria-label={`第 ${d + 1} 句`}
                className={`h-2 w-2 rotate-45 transition-all duration-300 ${
                  d === i ? "scale-125 bg-gold" : "bg-ivory/25 hover:bg-ivory/50"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setI((i + 1) % quotes.length)}
            aria-label="下一句"
            className="border border-ivory/15 p-3 text-ivory-dim transition-all duration-300 hover:border-gold/60 hover:text-gold"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="m5.5 2.5 5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <p className="mx-auto mt-10 max-w-md text-xs leading-6 text-ivory-dim/70">
          方文山的词,周杰伦的曲——一对黄金搭档把敦煌、江南、战争与初恋,
          一并装进了流行音乐的韵脚里。
        </p>
      </div>
    </section>
  );
}
