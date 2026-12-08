import { CoinLogo } from "@/components/coin-logo";

export function RollingLine({ stats }: { stats: { coin: string; blocksFound: number }[] }) {
  const row = stats.length > 0 ? stats : [{ coin: "BTC", blocksFound: 206 }];
  const loop = [...row, ...row];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#0c0b09]" aria-label="Coin counters rolling across the page">
      <div className="kiln-roll flex w-max py-3">
        {loop.map((stat, index) => (
          <span key={`${stat.coin}-${index}`} className="inline-flex items-center gap-2 px-6 text-sm whitespace-nowrap">
            <CoinLogo coin={stat.coin} className="size-5" />
            <span className="font-semibold text-white">{stat.coin}</span>
            <span className="tabular-nums text-white/80">{stat.blocksFound.toLocaleString("en-US")}</span>
            <span className="text-[#3f8f6b]" aria-label="up">↑</span>
          </span>
        ))}
      </div>
    </div>
  );
}
