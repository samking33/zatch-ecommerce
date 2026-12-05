import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";
import type { Bit } from "@/lib/types";

// Columns of the wall: phones show the first three, tablets five, desktops all seven.
const COLUMNS = 7;
const PER_COLUMN = 5;
const COLUMN_CLASS = ["flex", "flex", "flex", "hidden md:flex", "hidden md:flex", "hidden lg:flex", "hidden lg:flex"];

/** The home page opens on a wall of real seller videos, drifting past behind the promise and a search. */
export function HeroBanner({ bits, liveCount = 0 }: { bits: Bit[]; liveCount?: number }) {
  const covers = Array.from(new Set(bits.map((b) => b.thumbnail?.url).filter((u): u is string => !!u)));

  return (
    <section className="relative isolate text-white [&_a:focus-visible]:outline-white">
      <div className="absolute inset-0 overflow-hidden rounded-[2rem] bg-ink">
        {covers.length > 0 && <VideoWall covers={covers} />}
        <div aria-hidden className="hero-scrim absolute inset-0" />
      </div>
      {/* Phones and tablets, in season (globals.css): the tree and presents sit on the hero's bottom corners and
          scroll away with it. Lazy, so the rest of the year (hidden) they are never downloaded. */}
      <img src="/christmas/presents.webp" alt="" width={292} height={340} loading="lazy" className="hero-xmas pointer-events-none absolute -bottom-7 left-1 z-10 w-[64px]" />
      <img src="/christmas/tree.webp" alt="" width={560} height={580} loading="lazy" className="hero-xmas pointer-events-none absolute -bottom-8 right-0 z-10 w-[112px]" />

      <div className="relative flex min-h-[500px] flex-col items-center justify-center px-5 pb-16 pt-12 text-center sm:min-h-[600px] sm:py-16 lg:min-h-[640px]">
        <h1 className="text-balance text-[clamp(2.6rem,7vw,6.25rem)] font-semibold leading-[0.92] tracking-tight">
          Watch it. Want it.<br />Name your price.
        </h1>
        <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-white/80 sm:text-[18px]">
          Short videos and live shows from sellers across India. Every price is a starting point.
        </p>
        <form action="/search" role="search" className="mt-8 flex w-full max-w-xl items-center gap-2 rounded-full bg-white p-1.5 pl-5 text-ink">
          <Search aria-hidden className="h-[18px] w-[18px] shrink-0 text-muted" />
          <input
            name="q"
            aria-label="Search products"
            placeholder="Search sarees, sneakers, sellers…"
            className="h-10 min-w-0 flex-1 bg-transparent text-[15px] placeholder:text-muted"
          />
          <button type="submit" className="btn-ink shrink-0 rounded-full px-5 py-2.5 text-[15px] font-semibold">Search</button>
        </form>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Link href="/bits" className="pill-lime rounded-full px-6 py-3 text-[15px] font-semibold">Watch videos</Link>
          {liveCount > 0 ? (
            <Link href="/live" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-[15px] font-semibold hover:bg-white/10">
              <span className="live-dot h-2 w-2 rounded-full bg-live" />
              {liveCount} live now
            </Link>
          ) : (
            <Link href="/shop" className="rounded-full border border-white/30 px-5 py-3 text-[15px] font-semibold hover:bg-white/10">Browse products</Link>
          )}
        </div>
      </div>
    </section>
  );
}

/** Tilted columns of video covers drifting up and down. Each column lists its covers twice so the
 *  drift loops without a seam; with "reduce motion" on it stands still. Decoration only: the
 *  same videos are in the rails below, where they can be opened. */
function VideoWall({ covers }: { covers: string[] }) {
  return (
    <div aria-hidden className="absolute -inset-x-[8%] -inset-y-[30%] grid grid-cols-3 gap-3 [transform:rotate(-6deg)] md:grid-cols-5 lg:grid-cols-7">
      {Array.from({ length: COLUMNS }, (_, c) => {
        const list = Array.from({ length: PER_COLUMN }, (_, r) => covers[(c * PER_COLUMN + r) % covers.length]);
        return (
          <div key={c} className={`${COLUMN_CLASS[c]} flex-col`}>
            <div style={{ animation: `${c % 2 ? "marquee-down" : "marquee-up"} ${70 + (c % 3) * 12}s linear infinite` }}>
              {[...list, ...list].map((src, n) => (
                // Margin, not gap: the loop moves exactly half the column, so every tile carries its own space.
                <div key={n} className="relative mb-3 aspect-[9/16] overflow-hidden rounded-2xl bg-white/5">
                  <Image src={src} alt="" fill sizes="(min-width: 1024px) 200px, 34vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
