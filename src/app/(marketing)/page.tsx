import Link from "next/link";
import { BlockCounters } from "@/components/block-counters";
import { RollingLine } from "@/components/rolling-line";
import { listStats } from "@/lib/db";

const questions = [
  ["What is this catalog?", "Kiln is a platform for miners. Each package shows its price, speed, duration, and supply."],
  ["What do the numbers mean?", "Speeds, probabilities, and block counts are the figures stored for each package."],
  ["Does a package pay a reward?", "No. Every card says no payout. Nothing is added to a wallet."],
  ["What does save do?", "It stores an order on the account when MySQL is connected. The order does not start a machine."],
  ["Is there a limit?", "A package can be saved while it still has supply. Supply is a column in the database."],
  ["How do I see a saved package?", "It is listed under Your packages after you sign in and MySQL accepts the order."],
  ["Can I change the block counters?", "Yes. Update mined_blocks in MySQL."],
  ["Why would a package be unavailable?", "Supply is zero, or active is turned off. Raise supply in the packages table to show it again."],
  ["Can an order be removed?", "Not from the page. Delete or update the orders row in MySQL."],
  ["Is any balance real money?", "No. Account credit is a catalog number. Kiln does not hold or send cryptocurrency."],
];

export default async function HomePage() {
  const stats = await listStats().catch(() => []);
  const shown = stats.length > 0 ? stats : [
    { coin: "BTC", blocksFound: 206 },
    { coin: "LTC", blocksFound: 5666 },
    { coin: "ZEC", blocksFound: 13981 },
    { coin: "DOGE", blocksFound: 14426 },
    { coin: "BCH", blocksFound: 19691 },
    { coin: "RVN", blocksFound: 174744 },
    { coin: "KAS", blocksFound: 1402489 },
  ];
  return (
    <div>
      <section className="relative overflow-hidden bg-[#100e0c] text-white">
        <HeroMesh />
        <div className="relative mx-auto max-w-6xl px-4 pt-28 pb-16 sm:px-6 lg:min-h-[520px]">
          <div className="relative">
            <h1 className="max-w-xl text-5xl leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-7xl">Easy Mining</h1>
            <p className="mt-5 font-display text-2xl text-[#f6e3b4] italic sm:text-3xl">Open a card. Read the figures.</p>
            <svg className="pointer-events-none mt-6 hidden h-16 w-full max-w-lg text-[#e8c27a] lg:block" viewBox="0 0 520 70" fill="none" aria-hidden="true">
              <path d="M0 58 C 140 58 180 10 320 18 S 470 8 520 4" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/packages" className="inline-flex h-12 items-center rounded-full bg-[#e8b84a] px-8 text-[15px] font-semibold text-[#1a140c]">
                Start Now
              </Link>
              <Link href="/signup" className="inline-flex h-12 items-center rounded-full border border-white/25 px-7 text-[15px] font-semibold text-white">
                Register
              </Link>
            </div>
          </div>
        </div>
        <RollingLine stats={shown} />
      </section>

      <section id="mine" className="bg-[#f6f1e8]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="text-center">
            <Kicker>How to give it a try?</Kicker>
            <h2 className="mt-4 text-4xl text-[#1c1915] sm:text-6xl">One mining catalog</h2>
          </div>
          <article id="team" className="mx-auto mt-12 max-w-3xl rounded-[28px] border border-[#e6dcc8] bg-[#fffdf8] p-8 shadow-[0_16px_40px_rgba(80,50,10,0.06)]">
            <h3 className="text-3xl text-[#1c1915]">Open a package</h3>
            <p className="mt-4 text-base leading-7 text-[#4a433b]">
              Open the catalog, pick a package, and save it on an account.
            </p>
            <ol className="mt-6 grid gap-3 text-sm text-[#3f3932]">
              <li className="flex gap-3 rounded-2xl bg-[#f6f1e8] px-4 py-3"><span className="font-extrabold text-[#c8963e]">01</span> Choose a coin and a tier.</li>
              <li className="flex gap-3 rounded-2xl bg-[#f6f1e8] px-4 py-3"><span className="font-extrabold text-[#c8963e]">02</span> Read the speed, duration, and supply.</li>
              <li className="flex gap-3 rounded-2xl bg-[#f6f1e8] px-4 py-3"><span className="font-extrabold text-[#c8963e]">03</span> Save the package on your account.</li>
            </ol>
            <Link href="/packages" className="mt-8 inline-flex h-12 items-center rounded-full bg-[#e8b84a] px-7 text-sm font-semibold text-[#1a140c]">
              Open mining
            </Link>
          </article>
        </div>
      </section>

      <section id="blocks" className="relative overflow-hidden bg-[#100e0c] text-white">
        <Starfield />
        <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:py-20">
          <h2 className="text-4xl text-white sm:text-6xl">Blocks found</h2>
          <BlockCounters stats={shown} />
        </div>
      </section>

      <section id="rounds" className="bg-[#fbf8f3]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <div className="rounded-[28px] bg-[#100e0c] px-8 py-10 text-white">
            <p className="font-display text-2xl italic text-[#f6e3b4]">A platform for miners</p>
            <div className="mt-4 h-[3px] w-16 bg-[#e8b84a]" />
            <p className="mt-6 text-sm leading-6 text-white/70">Kiln is built so a miner can take a block with their own computing power, instead of waiting on a large pool.</p>
          </div>
          <div>
            <h2 className="text-4xl text-[#1c1915] sm:text-6xl">What is Easy Mining</h2>
            <div className="mt-6 space-y-5 text-lg leading-8 text-[#3f3932]">
              <p>
                Easy Mining is the original concept of mining. You validate blocks of cryptocurrency transactions with your own computing power and get a reward for that work.
              </p>
              <p>
                Mining has evolved so much that very large pools, groups of computing power, make it much harder for miners to mine a block on their own. You are competing against much larger operations, and they split the rewards among all their miners.
              </p>
            </div>
            <p className="mt-6 text-lg font-semibold text-[#8d5a1c]">
              Open the packages and choose the computing power you want to put to work.
            </p>
          </div>
        </div>
      </section>

      <section id="why" className="bg-[#f3eee4]">
        <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:py-24">
          <Kicker>Mine your own block</Kicker>
          <h2 className="mt-4 text-4xl text-[#1c1915] sm:text-6xl">Why Easy Mining</h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#3f3932]">
            Pool mining shares one block across many miners. Easy Mining is the other path: your own computing power on the block.
          </p>
          <div className="relative mt-12">
            <div className="grid gap-5 md:grid-cols-2">
              <article className="overflow-hidden rounded-[28px] border border-[#e6dcc8] bg-[#fffdf8]">
                <div className="px-8 pt-10 text-center">
                  <p className="font-display text-[28px] italic">Pool mining</p>
                  <div className="mx-auto mt-3 h-[3px] w-16 bg-[#e8b84a]" />
                </div>
                <img src="/illustrations/pool-share.jpg" alt="Three people sharing coins that rise from one platform" className="w-full" />
              </article>
              <article className="overflow-hidden rounded-[28px] border border-[#e6dcc8] bg-[#fffdf8]">
                <div className="px-8 pt-10 text-center">
                  <p className="font-display text-[28px] italic">Easy Mining</p>
                  <div className="mx-auto mt-3 h-[3px] w-16 bg-[#e8b84a]" />
                </div>
                <img src="/illustrations/solo-reward.jpg" alt="One person with a laptop beside a large gold coin" className="w-full" />
              </article>
            </div>
            <div className="absolute top-[58%] left-1/2 z-10 hidden size-[92px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#1c1915] text-xl font-semibold text-[#e8b84a] shadow-lg ring-2 ring-[#e8b84a] md:grid">
              vs.
            </div>
            <div className="mt-8">
              <Link href="/packages" className="inline-flex h-12 items-center rounded-full bg-[#e8b84a] px-7 text-sm font-semibold text-[#1a140c]">
                Start Easy Mining Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[#fbf8f3]">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:py-24">
          <div className="text-center">
            <Kicker>Before you buy</Kicker>
            <h2 className="mt-4 text-4xl sm:text-5xl">Questions</h2>
          </div>
          <div className="mt-10 grid gap-3 md:grid-cols-2">
            {questions.map(([title, copy], index) => (
              <details key={title} className="rounded-2xl border border-[#e6dcc8] bg-[#fffdf8] px-5 py-4">
                <summary className="cursor-pointer text-lg font-semibold text-[#1c1915]">
                  <span className="mr-2 text-sm text-[#c8963e]">{String(index + 1).padStart(2, "0")}</span>
                  {title}
                </summary>
                <p className="mt-2 text-sm leading-6 text-[#6f675e]">{copy}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Kicker({ children }: { children: string }) {
  return (
    <>
      <p className="font-display text-[26px] text-[#1c1915] italic sm:text-[32px]">{children}</p>
      <div className="mx-auto mt-3 h-[3px] w-16 bg-[#e8b84a]" />
    </>
  );
}

function HeroMesh() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="glow" cx="18%" cy="42%" r="52%">
          <stop offset="0%" stopColor="#c47a2c" stopOpacity="0.85" />
          <stop offset="42%" stopColor="#5c3a12" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#100e0c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1440" height="760" fill="#100e0c" />
      <rect width="1440" height="760" fill="url(#glow)" />
      <g stroke="#e8c27a" strokeOpacity="0.38" fill="none">
        <path d="M40 620 C180 540 260 700 420 610 S700 470 860 590 1180 520 1400 640" strokeWidth="1.2" />
        <path d="M0 690 C200 600 340 760 560 680 S900 560 1100 700 1320 640 1440 720" strokeWidth="1" />
        <path d="M80 540 C240 480 300 600 480 520 S760 400 980 500 1280 430 1440 510" strokeWidth="0.8" />
      </g>
      {dots.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#f6e3b4" fillOpacity={r > 2.2 ? 0.9 : 0.4} />
      ))}
    </svg>
  );
}

const dots: Array<[number, number, number]> = [
  [120, 180, 1.4], [260, 90, 1.2], [410, 150, 2.4], [560, 70, 1.3], [700, 140, 1.6], [860, 80, 2.2], [1020, 160, 1.2], [1180, 100, 1.8], [1320, 190, 1.3],
  [180, 320, 1.5], [340, 280, 2.6], [520, 340, 1.2], [690, 260, 1.8], [840, 310, 2.8], [990, 250, 1.4], [1140, 330, 1.6], [1300, 280, 2.2],
  [90, 480, 1.8], [240, 560, 2.4], [400, 500, 1.3], [560, 590, 2.8], [730, 520, 1.5], [900, 610, 3], [1060, 540, 1.4], [1220, 600, 2.2], [1380, 500, 1.6],
  [160, 680, 1.4], [320, 720, 2], [500, 690, 1.2], [680, 730, 1.8], [860, 680, 2.4], [1040, 720, 1.3], [1240, 690, 2],
];

function Starfield() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            "radial-gradient(1.2px 1.2px at 12% 22%, #f6e3b4, transparent), radial-gradient(1px 1px at 28% 68%, #fff, transparent), radial-gradient(1.4px 1.4px at 46% 30%, #e8b84a, transparent), radial-gradient(1px 1px at 63% 74%, #fff, transparent), radial-gradient(1.6px 1.6px at 78% 24%, #f6e3b4, transparent), radial-gradient(1px 1px at 88% 58%, #fff, transparent), radial-gradient(1.2px 1.2px at 18% 84%, #e8c27a, transparent), radial-gradient(1px 1px at 54% 88%, #ddd, transparent)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#1a140c] to-transparent" />
    </div>
  );
}

