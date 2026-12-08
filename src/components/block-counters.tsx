"use client";

import { useEffect, useRef, useState } from "react";
import { CoinLogo } from "@/components/coin-logo";

export function BlockCounters({ stats }: { stats: { coin: string; blocksFound: number }[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    let frame = 0;
    let started = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const run = () => {
      if (started) return;
      started = true;
      if (reduced) {
        setProgress(1);
        return;
      }
      const start = performance.now();
      const duration = 2400;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        setProgress(1 - (1 - t) ** 3);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) run();
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const lead = stats.slice(0, -1);
  const last = stats[stats.length - 1];

  return (
    <div ref={root}>
      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
        {lead.map((stat) => (
          <Stat key={stat.coin} coin={stat.coin} value={stat.blocksFound} progress={progress} />
        ))}
      </div>
      {last ? (
        <div className="mt-10 flex justify-center">
          <Stat coin={last.coin} value={last.blocksFound} progress={progress} large />
        </div>
      ) : null}
    </div>
  );
}

function Stat({ coin, value, progress, large }: { coin: string; value: number; progress: number; large?: boolean }) {
  const shown = Math.max(1, Math.round(1 + (value - 1) * progress));
  return (
    <div>
      <p className={large ? "text-5xl font-extrabold tracking-tight sm:text-7xl" : "text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-[52px]"}>
        <span className="relative inline-grid">
          <span className="invisible col-start-1 row-start-1">{value}</span>
          <span className="col-start-1 row-start-1">{shown}</span>
        </span>
      </p>
      <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-white/80">
        <CoinLogo coin={coin} className="size-4" />
        {coin}
      </p>
    </div>
  );
}
