import { useEffect, useState } from "react";

const CHARS = "JAYCHOU范特西·—2019";

export default function ScrambleText({
  text,
  className = "",
  speed = 26,
}: {
  text: string;
  className?: string;
  speed?: number;
}) {
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOut(text);
      return;
    }
    let raf = 0;
    let last = 0;
    let frame = 0;
    const tick = (t: number) => {
      if (t - last >= speed) {
        last = t;
        frame += 1;
        const fixed = Math.floor(frame / 2);
        if (fixed >= text.length) {
          setOut(text);
          return;
        }
        setOut(
          text
            .split("")
            .map((c, i) =>
              c === " " ? " " : i < fixed ? c : CHARS[Math.floor(Math.random() * CHARS.length)]
            )
            .join("")
        );
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, speed]);

  return <span className={className}>{out}</span>;
}
