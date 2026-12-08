"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CoinLogo } from "@/components/coin-logo";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { BlockStat, OrderRow, PackageRow, RecentBlock, UserRow } from "@/lib/db";
import { btc, eur } from "@/lib/money";
import { cn } from "cn";

const themes: Record<string, string> = {
  silver: "linear-gradient(180deg, #f4f4f4 0%, #e4e4e4 46%, #f7f7f7 46%, #ffffff 100%)",
  gold: "linear-gradient(180deg, #fbf6ea 0%, #f3e7c8 46%, #fffdf8 46%, #ffffff 100%)",
  titanium: "linear-gradient(180deg, #e7f7f5 0%, #d5efec 46%, #f7fffe 46%, #ffffff 100%)",
  bronze: "linear-gradient(180deg, #f8efe6 0%, #ead8c4 46%, #fffaf5 46%, #ffffff 100%)",
  palladium: "linear-gradient(180deg, #f8f3e6 0%, #efe3c4 46%, #fffdf7 46%, #ffffff 100%)",
  lithium: "linear-gradient(180deg, #eef2f8 0%, #dde4f0 46%, #f8fafc 46%, #ffffff 100%)",
  iron: "linear-gradient(180deg, #ececef 0%, #d9d9e0 46%, #f7f7f8 46%, #ffffff 100%)",
};

export function PackageDashboard({
  packages,
  stats,
  minedEur,
  recent,
  user,
  orders,
  initialPackageId,
}: {
  packages: PackageRow[];
  stats: BlockStat[];
  minedEur: number;
  recent: RecentBlock[];
  user: UserRow | null;
  orders: OrderRow[];
  initialPackageId?: string;
}) {
  const router = useRouter();
  const [pay, setPay] = useState<"usdt" | "btc">("usdt");
  const [help, setHelp] = useState(false);
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  const [seeAll, setSeeAll] = useState(false);
  const [mass, setMass] = useState(false);
  const [qty, setQty] = useState(2);
  const [selectedId, setSelectedId] = useState<number | null>(initialPackageId ? Number(initialPackageId) : null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [bought, setBought] = useState(false);

  const groups = useMemo(() => {
    const map = new Map<string, PackageRow[]>();
    for (const item of packages) {
      const list = map.get(item.tier) ?? [];
      list.push(item);
      map.set(item.tier, list);
    }
    return [...map.values()];
  }, [packages]);
  const selected = packages.find((item) => item.id === selectedId) ?? null;
  const shownRecent = seeAll ? recent : recent.slice(0, 6);

  function openPackage(item: PackageRow) {
    setError(null);
    setBought(false);
    setSelectedId(item.id);
  }

  async function buy(id: number, count = 1) {
    setPending(true);
    setError(null);
    for (let i = 0; i < count; i += 1) {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ packageId: id }),
      });
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        setPending(false);
        setError(data?.error ?? "The package could not be bought.");
        return;
      }
    }
    setPending(false);
    setBought(true);
    setMass(false);
    router.refresh();
  }

  return (
    <div className="bg-[#f4efe6] text-[#2a2622]">
      <section
        className="text-white"
        style={{
          backgroundColor: "#100e0c",
          backgroundImage:
            "radial-gradient(1px 1px at 8% 40%, rgba(246,227,180,.9), transparent), radial-gradient(1px 1px at 18% 70%, rgba(232,184,74,.75), transparent), radial-gradient(1px 1px at 28% 30%, rgba(255,255,255,.6), transparent), radial-gradient(1.5px 1.5px at 46% 55%, rgba(246,227,180,.8), transparent), radial-gradient(1px 1px at 63% 25%, rgba(232,184,74,.7), transparent), radial-gradient(1px 1px at 78% 60%, rgba(255,255,255,.75), transparent), radial-gradient(1px 1px at 90% 35%, rgba(246,227,180,.55), transparent), linear-gradient(90deg, #16130f, #2a2118 50%, #100e0c)",
        }}
      >
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center">
          <p className="shrink-0 text-xs text-[#cfcfcf]">
            Blocks found <span className="ml-1 inline-flex size-4 items-center justify-center rounded-full border border-white/40 text-[10px]">i</span>
          </p>
          <div className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-2">
            {stats.map((stat) => (
              <div key={stat.coin} className="flex items-center gap-2">
                <CoinLogo coin={stat.coin} />
                <span className="text-lg font-bold tabular-nums">{stat.blocksFound.toLocaleString("en-US")}</span>
                <span className="text-xs text-[#d0d0d0]">{stat.coin}</span>
              </div>
            ))}
          </div>
          <p className="text-lg font-semibold tabular-nums lg:text-right">≈ {eur(minedEur)}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-8 sm:px-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <section className="rounded-[28px] border border-[#e6dcc8] bg-[#fffdf8] p-6 sm:p-8">
          <p className="font-display text-[26px] leading-tight italic sm:text-[32px]">Easy Mining</p>
          <div className="mt-3 h-[3px] w-14 bg-[#c8963e]" />
          <h1 className="mt-4 max-w-3xl text-4xl tracking-[-0.04em] text-[#1a1a1a] sm:text-6xl">Your one-click crypto mining solution</h1>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#f6f1e8] px-4 py-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8d5a1c] uppercase">01</p>
              <p className="mt-1 text-sm font-semibold">Pick a package</p>
            </div>
            <div className="rounded-2xl bg-[#f6f1e8] px-4 py-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8d5a1c] uppercase">02</p>
              <p className="mt-1 text-sm font-semibold">Read the price and speed</p>
            </div>
            <div className="rounded-2xl bg-[#f6f1e8] px-4 py-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8d5a1c] uppercase">03</p>
              <p className="mt-1 text-sm font-semibold">Save the package</p>
            </div>
          </div>

          <h2 className="mt-8 text-2xl font-bold tracking-normal">Mining</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[#8d8d8d]">
            Each card shows price, speed, and probability.
          </p>
          <button type="button" className="mt-3 text-sm font-semibold text-[#8d5a1c]" onClick={() => setHelp((open) => !open)}>
            How does it work
          </button>
          {help ? (
            <p className="mt-3 max-w-xl rounded-2xl bg-white p-4 text-sm leading-6 text-[#6b6b6b] shadow-sm">
              Buy package only opens the card. Kiln does not take a payment and does not pay a coin.
            </p>
          ) : null}

          <p className="mt-6 text-sm text-[#8d8d8d]">Show the price as</p>
          <div className="mt-2 inline-flex rounded-full bg-[#e7dfd2] p-1">
            <button type="button" onClick={() => setPay("usdt")} className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold", pay === "usdt" ? "bg-white shadow" : "text-[#8a8a8a]")}>
              <CoinLogo coin="USDT" />
              USDT
              <span className="rounded-full border border-[#c8963e] px-1.5 text-[10px] font-bold text-[#c8963e]">NEW</span>
            </button>
            <button type="button" onClick={() => setPay("btc")} className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold", pay === "btc" ? "bg-white shadow" : "text-[#8a8a8a]")}>
              <CoinLogo coin="BTC" />
              BTC
            </button>
          </div>
          </section>

          <div className="mt-8 grid gap-10">
            {groups.map((group) => {
              const head = group[0];
              const open = !closed[head.tier];
              return (
                <section key={head.tier} className="rounded-[28px] border border-[#e6dcc8] bg-[#fffdf8] p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold tracking-normal">
                        <CoinLogo coin={head.coin} className="mr-2" />
                        {head.tierTitle}
                        <span className="ml-2 text-sm font-medium text-[#9a9a9a]">{head.tierBlurb}</span>
                      </h3>
                    </div>
                    <button type="button" aria-label={open ? "Collapse" : "Expand"} className="text-[#9a9a9a]" onClick={() => setClosed((state) => ({ ...state, [head.tier]: open }))}>
                      {open ? "▴" : "▾"}
                    </button>
                  </div>
                  {open ? (
                    <>
                      <div className="mt-3 flex flex-wrap items-center gap-6 rounded-2xl bg-[#1c1915] px-4 py-3 text-sm text-white">
                        <div className="max-w-[180px]">
                          <p className="font-bold text-[#e8b84a]">Payout</p>
                          <p className="text-xs leading-4 text-white/70">{head.tierBlurb}</p>
                        </div>
                        <div>
                          <p className="text-xs text-white/55">Card text</p>
                          <p className="font-semibold">{head.rewardOne}</p>
                        </div>
                        <div>
                          <p className="text-xs text-white/55">2 blocks</p>
                          <p className="font-semibold">{head.rewardTwo}</p>
                        </div>
                      </div>
                      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {group.map((item, index) => (
                          <article key={item.id} className="relative overflow-hidden rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.05)]" style={{ background: shade(item.theme, index) }}>
                            <div className="flex items-start justify-between gap-3 px-4 pt-4">
                              <div className="flex items-center gap-2">
                                <CoinLogo coin={item.coin} />
                                <h4 className="text-lg font-bold tracking-normal">{item.name}</h4>
                              </div>
                              <div className="text-right">
                                <p className="text-xl font-extrabold tracking-tight">{pay === "usdt" ? `${trim(item.priceUsdt)} USDT` : btc(item.priceBtc)}</p>
                                <p className="text-xs text-[#8d8d8d]">≈ {eur(item.priceEur)}</p>
                              </div>
                            </div>
                            <div className="relative mt-4 px-4 pb-4 text-[13px] leading-6 text-[#6d6d6d]">
                              <CoinLogo coin={item.coin} className="pointer-events-none absolute top-0 right-2 size-24 opacity-15" />
                              <p>Speed = <span className="font-semibold text-[#3a3939]">{item.miningSpeed}</span></p>
                              <p>Est. global speed = <span className="font-semibold text-[#3a3939]">{item.globalSpeed}</span></p>
                              <p>Duration <span className="font-semibold text-[#3a3939]">{item.durationLabel}</span></p>
                              <p>Probability* = <span className="font-semibold text-[#3a3939]">{item.probability}</span></p>
                              <button type="button" disabled={item.supply < 1} onClick={() => openPackage(item)} className="relative mt-3 h-10 w-full rounded-full bg-[#161616] text-sm font-semibold text-white disabled:opacity-40">
                                {item.supply < 1 ? "Sold out" : "Buy package"}
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    </>
                  ) : null}
                </section>
              );
            })}
          </div>
        </div>

        <aside className="grid content-start gap-6">
          <section>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-normal">Mass Buy</h2>
              <button type="button" className="text-sm font-semibold text-[#8d5a1c]" onClick={() => setMass(true)}>
                See all
              </button>
            </div>
            <div className="mt-3 overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="relative bg-gradient-to-br from-[#1c1915] via-[#3a2a16] to-[#c8963e] p-4 text-white">
                <p className="text-lg font-bold">Want More? Try our new MASS BUY.</p>
                <p className="mt-1 max-w-[180px] text-sm text-white/90">Buy multiple packages with this new feature</p>
                <button type="button" onClick={() => setMass(true)} className="mt-4 h-9 rounded-full bg-[#e8b84a] px-4 text-sm font-semibold text-[#1a140c]">
                  Get Started
                </button>
                <div className="absolute right-3 bottom-3 flex gap-1">
                  <span className="h-8 w-6 rounded bg-[#f6e3b4]/80" />
                  <span className="h-10 w-6 rounded bg-[#e8b84a]/70" />
                  <span className="h-7 w-6 rounded bg-white/70" />
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-normal">Recent blocks</h2>
              <button type="button" className="text-sm font-semibold text-[#8d5a1c]" onClick={() => setSeeAll((value) => !value)}>
                {seeAll ? "Show less" : "See all"}
              </button>
            </div>
            <div className="mt-3 grid gap-3">
              {shownRecent.map((block) => (
                <article key={block.id} className="relative rounded-2xl bg-white px-4 py-3 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <CoinLogo coin={block.coin} />
                        <p className="font-bold">{block.packageName}</p>
                      </div>
                      <p className="mt-2 text-lg font-extrabold tracking-tight">
                        {eur(block.amountEur)} <span className="text-sm font-bold text-[#8d8d8d]">{block.coin}</span>
                      </p>
                      <p className="text-xs text-[#8d8d8d]">≈ {eur(block.amountEur)}</p>
                    </div>
                    <div className="text-right text-xs text-[#8d8d8d]">
                      <p>Block</p>
                      <p className="font-semibold text-[#3a3939]">{block.blockTag}</p>
                      <p className="mt-1">{block.caughtAgo}</p>
                    </div>
                  </div>
                  {block.extraCount > 0 ? (
                    <p className="mx-auto mt-2 w-fit rounded-full bg-[#e8f8e4] px-2 py-0.5 text-xs font-bold text-[#3d9a32]">+ {block.extraCount} more</p>
                  ) : null}
                </article>
              ))}
            </div>
          </section>

          {user ? (
            <section>
              <h2 className="text-xl font-bold tracking-normal">Your packages</h2>
              <div className="mt-3 grid gap-2">
                {orders.length === 0 ? <p className="rounded-2xl bg-white p-4 text-sm text-[#8d8d8d] shadow-sm">Nothing bought yet.</p> : null}
                {orders.map((order) => (
                  <article key={order.id} className="rounded-2xl bg-white p-4 text-sm shadow-sm">
                    <p className="text-xs font-bold tracking-wide text-[#68b641] uppercase">{order.status}</p>
                    <p className="mt-1 font-bold">{order.packageName}</p>
                    <p className="text-[#8d8d8d]">{order.coinName} · {btc(order.priceBtc)}</p>
                  </article>
                ))}
              </div>
            </section>
          ) : null}
        </aside>
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) { setSelectedId(null); setError(null); setBought(false); } }}>
        <DialogContent className="bg-white sm:max-w-md">
          {selected ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selected.name}</DialogTitle>
                <DialogDescription>{selected.coinName} · {selected.durationLabel}</DialogDescription>
              </DialogHeader>
              <dl className="grid grid-cols-2 gap-y-2 text-sm">
                <dt className="text-[#8d8d8d]">Speed</dt><dd className="text-right font-semibold">{selected.miningSpeed}</dd>
                <dt className="text-[#8d8d8d]">Est. global speed</dt><dd className="text-right font-semibold">{selected.globalSpeed}</dd>
                <dt className="text-[#8d8d8d]">Probability</dt><dd className="text-right font-semibold">{selected.probability}</dd>
                <dt className="text-[#8d8d8d]">Payout</dt><dd className="text-right font-semibold">{selected.rewardOne}</dd>
                <dt className="text-[#8d8d8d]">Second line</dt><dd className="text-right font-semibold">{selected.rewardTwo}</dd>
                <dt className="text-[#8d8d8d]">Supply left</dt><dd className="text-right font-semibold">{selected.supply}</dd>
              </dl>
              <div className="rounded-2xl bg-[#f6f6f6] px-4 py-3">
                <p className="text-xs text-[#8d8d8d]">Price</p>
                <p className="text-2xl font-extrabold">{pay === "usdt" ? `${trim(selected.priceUsdt)} USDT` : btc(selected.priceBtc)}</p>
                <p className="text-sm text-[#8d8d8d]">≈ {eur(selected.priceEur)} · charged at {btc(selected.priceBtc)}</p>
              </div>
              {error ? <p className="text-sm text-[#e92424]">{error}</p> : null}
              {bought ? <p className="text-sm font-semibold text-[#3d9a32]">Package bought. It is listed under Your packages.</p> : null}
              {user ? (
                <button type="button" disabled={pending || bought || selected.supply < 1} onClick={() => buy(selected.id)} className="h-11 rounded-full bg-[#161616] text-sm font-semibold text-white disabled:opacity-40">
                  {pending ? "Buying…" : "Buy package"}
                </button>
              ) : (
                <Link href={`/signup?package=${selected.id}`} className="inline-flex h-11 items-center justify-center rounded-full bg-[#161616] text-sm font-semibold text-white">
                  Sign up to buy
                </Link>
              )}
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      <Dialog open={mass} onOpenChange={setMass}>
        <DialogContent className="bg-white sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl">Mass Buy</DialogTitle>
            <DialogDescription>Buy the same package more than once. Each copy takes catalog credit and one unit of supply.</DialogDescription>
          </DialogHeader>
          <div className="grid max-h-72 gap-2 overflow-auto">
            {packages.map((item) => (
              <button key={item.id} type="button" onClick={() => { setMass(false); openPackage(item); }} className="flex items-center justify-between rounded-xl bg-[#f6f6f6] px-3 py-2 text-left text-sm">
                <span className="font-semibold">{item.name}</span>
                <span>{trim(item.priceUsdt)} USDT</span>
              </button>
            ))}
          </div>
          {selected && user ? (
            <div className="flex items-center gap-3">
              <label className="text-sm">
                Copies
                <input type="number" min={1} max={10} value={qty} onChange={(event) => setQty(Number(event.target.value))} className="ml-2 h-9 w-16 rounded-lg border border-[#ddd] px-2" />
              </label>
              <button type="button" disabled={pending} onClick={() => buy(selected.id, Math.min(10, Math.max(1, qty)))} className="h-10 rounded-full bg-[#161616] px-4 text-sm font-semibold text-white">
                Buy {qty} × {selected.name}
              </button>
            </div>
          ) : (
            <Link href="/signup" className="inline-flex h-11 items-center justify-center rounded-full bg-[#161616] text-sm font-semibold text-white">
              Sign up to buy
            </Link>
          )}
          {error ? <p className="text-sm text-[#e92424]">{error}</p> : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function shade(theme: string, index: number) {
  const base = themes[theme] ?? themes.silver;
  if (index === 0) return base;
  if (index === 1) return base.replace("#f4f4f4", "#ececec").replace("#fbf6ea", "#f6edd8").replace("#e7f7f5", "#dcefec");
  return base.replace("#f4f4f4", "#e3e3e3").replace("#fbf6ea", "#f0e2c2").replace("#e7f7f5", "#d2e8e4");
}

function trim(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

