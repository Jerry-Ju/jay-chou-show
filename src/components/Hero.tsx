import Vinyl from "./Vinyl";
import ScrambleText from "./ScrambleText";
import Reveal from "./Reveal";
import { tickerSongs } from "../data/albums";

export const INK_IMG =
  "https://image.qwenlm.ai/generated-images/9aa8c31e-5e05-44f7-8d33-62fa6e3ac7de/_result.png";

function Ticker() {
  return (
    <div className="relative overflow-hidden border-y border-ivory/10 bg-ink-2/70 py-3.5">
      <div className="animate-marquee flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className="flex items-center">
            {tickerSongs.map((s, i) => (
              <span key={i} className="flex items-center">
                <span className="whitespace-nowrap px-6 font-serif-sc text-sm tracking-[0.25em] text-ivory-dim">
                  {s}
                </span>
                <span className={`h-1.5 w-1.5 rotate-45 ${i % 2 === 0 ? "bg-cin" : "bg-fen"}`} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Stat({ n, unit, label }: { n: string; unit: string; label: string }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline gap-1">
        <span className="font-serif-sc text-3xl font-bold text-gold tabular-nums md:text-4xl">{n}</span>
        <span className="text-xs text-ivory-dim">{unit}</span>
      </div>
      <span className="text-[11px] tracking-[0.2em] text-ivory-dim">{label}</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* ambient image, masked into the ink background */}
      <div
        className="hero-ink pointer-events-none absolute inset-y-0 right-0 w-full opacity-70 lg:w-[78%]"
        style={{
          maskImage: "linear-gradient(to left, rgba(0,0,0,0.9) 30%, transparent 96%)",
          WebkitMaskImage: "linear-gradient(to left, rgba(0,0,0,0.9) 30%, transparent 96%)",
        }}
      >
        <img src={INK_IMG} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
      </div>
      {/* warm glow */}
      <div
        className="pointer-events-none absolute -left-40 top-10 h-[560px] w-[560px] rounded-full opacity-[0.14]"
        style={{ background: "radial-gradient(circle, #c9a25e 0%, transparent 65%)" }}
      />
      {/* fan-color glow 应援色 */}
      <div
        className="pointer-events-none absolute -right-28 bottom-14 h-[500px] w-[500px] rounded-full opacity-[0.11]"
        style={{ background: "radial-gradient(circle, #ee8fa8 0%, transparent 65%)" }}
      />

      <div className="relative mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-14 px-6 pb-16 pt-28 md:pt-32 lg:grid-cols-12 lg:gap-6 lg:px-10">
        {/* left: identity */}
        <div className="relative z-10 lg:col-span-6">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold/70" />
              <span className="text-[11px] tracking-[0.4em] text-gold">EST. 2000 · 台北 TAIPEI</span>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-6 flex items-start gap-4">
              <span className="duo-text font-brush text-[5.2rem] leading-[0.95] text-ivory sm:text-8xl lg:text-9xl">
                周杰倫
              </span>
              <span
                className="animate-seal mt-3 flex h-14 w-14 items-center justify-center border-2 border-cin bg-cin/10 sm:mt-6 sm:h-16 sm:w-16"
                aria-hidden="true"
              >
                <span className="font-brush text-3xl text-cin sm:text-4xl">印</span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={170}>
            <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-serif-sc text-2xl font-semibold tracking-[0.3em] text-ivory/90">
                专 辑 志
              </span>
              <ScrambleText
                text="THE DISCOGRAPHY · 2000 — 2026"
                className="text-xs tracking-[0.3em] text-gold"
              />
            </div>
          </Reveal>

          <Reveal delay={250}>
            <p className="mt-7 max-w-xl text-sm leading-7 text-ivory-dim md:text-[15px]">
              从二〇〇〇年那张同名专辑《Jay》,到二〇二六年以十三首歌致敬三十幅名画的《太阳之子》——
              十六张录音室专辑、一百七十五首曲目,构成华语流行乐最辽阔的一座「范特西」。
              这一页,替你把它重新摆上唱机。
            </p>
          </Reveal>

          <Reveal delay={330}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#discography"
                className="group inline-flex items-center gap-3 border border-cin bg-cin px-7 py-3.5 text-sm font-medium tracking-widest text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:bg-cin-deep hover:shadow-[0_14px_36px_-12px_rgba(201,80,46,0.55)]"
              >
                进入专辑图鉴
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-y-0.5">
                  <path d="M7 1v11M2.5 7.5 7 12l4.5-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#timeline"
                className="inline-flex items-center gap-3 border border-ivory/20 px-7 py-3.5 text-sm tracking-widest text-ivory-dim transition-all duration-300 hover:border-gold/60 hover:text-gold"
              >
                回望编年
              </a>
            </div>
          </Reveal>

          <Reveal delay={420}>
            <div className="mt-12 flex max-w-md items-center justify-between gap-6 border-t border-ivory/10 pt-7">
              <Stat n="16" unit="张" label="录音室专辑" />
              <span className="h-10 w-px bg-ivory/10" />
              <Stat n="175" unit="首" label="专辑曲目" />
              <span className="h-10 w-px bg-ivory/10" />
              <Stat n="15" unit="座" label="金曲奖" />
            </div>
          </Reveal>
        </div>

        {/* right: spinning vinyl over ink wash */}
        <div className="relative z-10 lg:col-span-6">
          <Reveal delay={200} className="relative mx-auto flex max-w-md items-center justify-center lg:max-w-none">
            <div className="relative w-[290px] sm:w-[380px] lg:w-[460px]">
              <Vinyl className="w-full" />
              {/* seal stamp · 应援色 */}
              <div
                className="animate-drift absolute -right-3 top-2 flex h-16 w-16 -rotate-6 items-center justify-center border border-fen/70 bg-fen/15 backdrop-blur-[2px] sm:-right-6"
                aria-hidden="true"
              >
                <span className="font-brush text-4xl text-fen">杰</span>
              </div>
              {/* era card */}
              <div className="absolute -bottom-5 -left-2 border border-gold/30 bg-ink/85 px-5 py-3 backdrop-blur-sm sm:-left-8">
                <div className="text-[10px] tracking-[0.3em] text-gold">LATEST PRESSING</div>
                <div className="mt-1 font-serif-sc text-sm text-ivory">
                  第十六张《太阳之子》· 2026
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative z-10">
        <Ticker />
      </div>
    </section>
  );
}
