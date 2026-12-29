"use client";
import { Search, X, Heart } from "lucide-react";
import { useWishlist } from "./WishlistContext";

export function getWhatsAppUrl(text) {
  const host = "wa" + ".me";
  const phone = "4915755561840";
  return "https://" + host + "/" + phone + "?text=" + encodeURIComponent(text);
}

export function getInstagramUrl() {
  const host = "www.instagram" + ".com";
  const user = "moroccanmetalshop";
  return "https://" + host + "/" + user + "/";
}

export function WhatsAppIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.45.29.14.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.49.22.56.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    </svg>
  );
}

export default function Header({ search, setSearch, setPage }) {
  const { items, setDrawerOpen } = useWishlist();
  const totalWish = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <header className="border-b border-zinc-800 bg-zinc-950 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 md:flex-row">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setSearch("");
            setPage(0);
          }}
          className="group flex shrink-0 flex-col items-center md:items-start"
        >
          <span
            style={{ fontFamily: "var(--font-metal), impact, sans-serif" }}
            className="inline-block -skew-x-6 whitespace-nowrap text-3xl uppercase tracking-wider text-yellow-400 drop-shadow-[0_2px_10px_rgba(250,204,21,0.25)] transition group-hover:text-yellow-300 sm:text-4xl"
          >
            MOROCCAN METAL SHOP
          </span>

          <div className="mt-1 flex flex-wrap items-center justify-center gap-2 md:justify-start">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-300">
              Spin It. Wear It. Live It.
            </span>
            <span className="rounded bg-yellow-400/15 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-yellow-400 ring-1 ring-inset ring-yellow-400/40">
              100% Official Band Merchandise
            </span>
          </div>
        </a>

        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={search || ""}
            onChange={(e) => {
              if (typeof setSearch === "function") setSearch(e.target.value);
              if (typeof setPage === "function") setPage(0);
            }}
            placeholder="Search band, album, shirt, patch..."
            className="w-full rounded-full border border-zinc-700 bg-zinc-900 py-2 pl-10 pr-9 text-sm text-white placeholder-zinc-400 focus:border-yellow-400 focus:outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => {
                if (typeof setSearch === "function") setSearch("");
                if (typeof setPage === "function") setPage(0);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            onClick={() => setDrawerOpen(true)}
            className="relative inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-bold text-white transition hover:border-yellow-400"
          >
            <Heart className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span>Wishlist</span>
            {totalWish > 0 && (
              <span className="rounded-full bg-yellow-400 px-1.5 py-0.5 text-[10px] font-black text-zinc-950">
                {totalWish}
              </span>
            )}
          </button>

          <a
            href={getWhatsAppUrl("Hi Moroccan Metal Shop!")}
            target="_blank"
            rel="noopener noreferrer"
            title="WhatsApp"
            className="rounded-full bg-emerald-600 p-2.5 text-white transition hover:bg-emerald-500"
          >
            <WhatsAppIcon />
          </a>

          <a
            href={getInstagramUrl()}
            target="_blank"
            rel="noopener noreferrer"
            title="Instagram"
            className="rounded-full bg-gradient-to-tr from-purple-600 to-pink-600 p-2.5 text-white transition hover:opacity-90"
          >
            <InstagramIcon />
          </a>
        </div>
      </div>
    </header>
  );
}
