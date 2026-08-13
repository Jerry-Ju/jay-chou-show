import { milestones } from "../data/albums";
import Reveal from "./Reveal";

export default function Milestones() {
  return (
    <section id="timeline" className="relative mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold/70" />
              <span className="text-[11px] tracking-[0.4em] text-gold">MILESTONES</span>
            </div>
            <h2 className="mt-4 font-brush text-5xl leading-tight text-ivory md:text-7xl">音乐编年</h2>
            <p className="mt-3 max-w-lg text-sm leading-7 text-ivory-dim">
              二十余年里的八个坐标。从录音室到卢浮宫,每一步都踩在时代的拍子上。
            </p>
          </div>
          <div className="flex items-center gap-2 text-[11px] tracking-[0.25em] text-ivory-dim">
            <span>横向滑动</span>
            <svg width="26" height="10" viewBox="0 0 26 10" fill="none" aria-hidden="true">
              <path d="M0 5h22M18 1l4 4-4 4" stroke="#c9a25e" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="rail-scroll -mx-6 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 lg:-mx-10 lg:px-10">
          {milestones.map((m, i) => (
            <article
              key={m.year + m.title}
              className="group relative w-[280px] shrink-0 snap-start border border-ivory/10 bg-ink-2/70 p-7 transition-all duration-400 hover:-translate-y-1.5 hover:border-gold/40 hover:bg-ink-2 sm:w-[320px]"
            >
              <div className="absolute left-0 top-0 h-10 w-px bg-gold/60 transition-all duration-400 group-hover:h-16" />
              <div className="flex items-baseline justify-between">
                <span className="font-brush text-5xl leading-none text-gold">{m.year}</span>
                <span className="font-serif-sc text-xs tabular-nums text-ivory-dim">
                  {String(i + 1).padStart(2, "0")} / {String(milestones.length).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 font-serif-sc text-lg font-bold text-ivory">{m.title}</h3>
              <p className="mt-3 text-[13px] leading-7 text-ivory-dim">{m.note}</p>
              <div className="mt-6 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rotate-45 bg-fen opacity-80 transition-transform duration-400 group-hover:scale-150" />
                <span className="h-px flex-1 bg-ivory/10" />
              </div>
            </article>
          ))}

          {/* closing card */}
          <article className="flex w-[240px] shrink-0 snap-start flex-col items-start justify-center border border-dashed border-ivory/15 p-7">
            <span className="font-brush text-3xl text-ivory-dim">未完待续</span>
            <p className="mt-3 text-xs leading-6 text-ivory-dim/70">
              第十七张专辑仍在路上——太阳之子的心里,太阳一直都在。
            </p>
          </article>
        </div>
      </Reveal>
    </section>
  );
}
