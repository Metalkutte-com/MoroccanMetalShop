import { Search, X, ShieldCheck } from "lucide-react";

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

export default function Header({ search, setSearch, total, setPage }) {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-red-800 bg-zinc-950 text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between">
          <a href="/" className="inline-block">
            <span style={{ fontFamily: "var(--font-zombie), cursive", textShadow: "0 3px 10px rgba(220,38,38,0.85)" }} className="text-2xl tracking-widest text-red-600 sm:text-4xl">
              MOROCCAN <span className="text-white">METAL</span> SHOP
            </span>
            <svg viewBox="0 0 220 14" className="mt-0.5 h-3 w-48 fill-red-700 opacity-90">
              <path d="M0,0 L220,0 L220,2 C205,2 203,11 199,11 C195,11 194,2 180,2 C160,2 158,14 154,14 C150,14 148,2 125,2 C105,2 103,9 100,9 C97,9 95,2 70,2 C52,2 49,13 45,13 C41,13 39,2 20,2 C10,2 8,8 5,8 C2,8 0,2 0,2 Z" />
            </svg>
          </a>
          <span className="rounded bg-zinc-800 px-2.5 py-1 text-xs font-semibold text-zinc-300 md:hidden">{total.toLocaleString("en-US")} Items</span>
        </div>

        <div className="relative max-w-xl flex-1">
          <Search className="absolute left-3.5 top-3 h-5 w-5 text-zinc-400" />
          <input type="text" value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }} placeholder="Search band, album or design..." className="w-full rounded-lg border border-zinc-800 bg-zinc-900 py-2.5 pl-11 pr-10 text-sm text-white placeholder-zinc-400 focus:border-red-600 focus:outline-none" />
          {search && <button onClick={() => setSearch("")} className="absolute right-3 top-2.5 text-zinc-400 hover:text-white"><X className="h-5 w-5" /></button>}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a href="https://wa.me" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-lg bg-emerald-600/20 px-3 py-1.5 text-xs font-bold text-emerald-400 transition hover:bg-emerald-600/30"><WhatsAppIcon /> WhatsApp</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-lg bg-pink-600/20 px-3 py-1.5 text-xs font-bold text-pink-400 transition hover:bg-pink-600/30"><InstagramIcon /> Instagram</a>
        </div>
      </div>

      <div className="border-t border-zinc-900 bg-zinc-900/90 px-4 py-1.5 text-center text-[11px] font-medium uppercase tracking-wider text-zinc-300">
        <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-red-500" /> 100% Official Licensed Band Merchandise</span>
        <span className="mx-3 text-zinc-600">•</span>
        <span>Over {total > 0 ? total.toLocaleString("en-US") : "50,000+"} Underground & Classic Metal Items</span>
      </div>
    </header>
  );
}
