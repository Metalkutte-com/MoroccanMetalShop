"use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { Search, X } from "lucide-react";
export const getWhatsAppUrl = (text = "") => {
  const s = String.fromCharCode(47);
  const base = `https:${s}${s}wa.me${s}4915755561840`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
};

export const getInstagramUrl = () => {
  const s = String.fromCharCode(47);
  return `https:${s}${s}https://instagram.com${s}moroccanmetalshop${s}`;
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

export const WhatsAppIcon = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.459 3.473 1.332 4.988L2 22l5.184-1.359a9.927 9.927 0 0 0 4.847 1.258h.004c5.515 0 9.969-4.454 9.969-9.969A9.93 9.93 0 0 0 19.08 4.92 9.903 9.903 0 0 0 12.031 2zm5.82 14.129c-.246.692-1.43 1.324-1.984 1.406-.508.075-1.15.107-1.855-.117-.428-.136-.977-.318-1.682-.622-2.961-1.277-4.895-4.258-5.043-4.455-.148-.197-1.205-1.602-1.205-3.056 0-1.454.762-2.169 1.033-2.465.271-.296.591-.37.788-.37.197 0 .394.002.566.01.181.009.424-.069.664.506.246.591.837 2.045.911 2.193.074.148.123.32.025.517-.099.197-.148.32-.296.493-.148.173-.311.386-.444.518-.148.148-.302.309-.13.605.173.296.767 1.265 1.646 2.049 1.131 1.008 2.084 1.32 2.38 1.468.296.148.468.123.641-.074.173-.197.739-.862.936-1.158.197-.296.394-.246.665-.148.271.099 1.725.813 2.021.961.296.148.493.222.567.345.074.123.074.714-.172 1.406z" />
  </svg>
);

export const InstagramIcon = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

export const getWhatsAppUrl = (text = "") => {
  const base = ["https:/", "wa.me", "4915755561840"].join("/");
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
};

export const getInstagramUrl = () =>
  ["https:/", "instagram.com", "moroccanmetalshop", ""].join("/");

export default function Header({ search, setSearch, setPage }) {
  const [realTotal, setRealTotal] = useState(null);

  useEffect(() => {
    supabase
      .from("public_products")
      .select("*", { count: "exact", head: true })
      .then(({ count }) => {
        if (typeof count === "number") setRealTotal(count);
      });
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950 text-white shadow-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between">
          <a
            href="/"
            style={{ fontFamily: "var(--font-logo), cursive", textShadow: "0 0 12px rgba(234, 179, 8, 0.55)" }}
            className="text-3xl uppercase tracking-widest text-yellow-400 sm:text-4xl"
          >
            MOROCCAN METAL SHOP
          </a>
        </div>

        <div className="relative max-w-xl flex-1">
          <Search className="absolute left-3.5 top-3 h-5 w-5 text-zinc-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            placeholder="Search band, album or design..."
            className="w-full rounded-lg border border-zinc-800 bg-zinc-900 py-2.5 pl-11 pr-10 text-sm text-white placeholder-zinc-400 focus:border-red-600 focus:outline-none"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3 top-2.5 text-zinc-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      <div className="border-t border-zinc-900 bg-zinc-900/90 px-4 py-1.5 text-center text-[11px] font-bold uppercase tracking-widest text-zinc-300">
        OFFICIAL LICENSED BAND MERCHANDISE
        {realTotal !== null && (
          <>
            <span className="mx-2 text-red-600">•</span>
            OVER {realTotal.toLocaleString("en-US")} ITEMS
          </>
        )}
      </div>
    </header>
  );
}
