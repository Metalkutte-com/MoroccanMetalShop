"use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { Search, Filter, X, ChevronLeft, ChevronRight, Disc } from "lucide-react";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function KatalogPage() {
  const [produkte, setProdukte] = useState([]);
  const [laden, setLaden] = useState(true);
  const [suche, setSuche] = useState("");
  const [kategorie, setKategorie] = useState("");
  const [genre, setGenre] = useState("");
  const [seite, setSeite] = useState(0);
  const [gesamt, setGesamt] = useState(0);
  const [aktivProdukt, setAktivProdukt] = useState(null);
  const [aktivBildIdx, setAktivBildIdx] = useState(0);

  const PRO_SEITE = 48;

  useEffect(() => {
    ladeProdukte();
  }, [suche, kategorie, genre, seite]);

  async function ladeProdukte() {
    setLaden(true);
    let query = supabase
      .from("public_products")
      .select("*", { count: "exact" })
      .order("id", { ascending: false })
      .range(seite * PRO_SEITE, (seite + 1) * PRO_SEITE - 1);

    if (suche.trim()) {
      query = query.or(`artist.ilike.%${suche}%,title.ilike.%${suche}%,sku.ilike.%${suche}%`);
    }
    if (kategorie) query = query.eq("category", kategorie);
    if (genre) query = query.ilike("genre", `%${genre}%`);

    const { data, count } = await query;
    setProdukte(data || []);
    setGesamt(count || 0);
    setLaden(false);
  }

  const getBilder = (p) =>
    [p?.image_1, p?.image_2, p?.image_3, p?.image_4].filter((u) => u && u.startsWith("http"));

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-40 bg-zinc-950 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center justify-between">
            <a href="/" className="flex items-center gap-2.5 text-2xl font-black uppercase tracking-wider">
              <Disc className="h-7 w-7 text-red-600" />
              <span>METALKUTTE</span>
            </a>
            <span className="rounded bg-zinc-800 px-2.5 py-1 text-xs font-semibold text-zinc-300 md:hidden">
              {gesamt.toLocaleString("de-DE")} Artikel
            </span>
          </div>

          <div className="relative max-w-2xl flex-1">
            <Search className="absolute left-3.5 top-3 h-5 w-5 text-zinc-400" />
            <input
              type="text"
              value={suche}
              onChange={(e) => { setSuche(e.target.value); setSeite(0); }}
              placeholder="Band, Album, Motiv oder SKU suchen..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 py-2.5 pl-11 pr-10 text-sm text-white placeholder-zinc-400 focus:border-red-600 focus:outline-none"
            />
            {suche && (
              <button onClick={() => setSuche("")} className="absolute right-3 top-2.5 text-zinc-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <span className="rounded-full bg-zinc-800 px-3.5 py-1.5 text-xs font-semibold text-zinc-200">
              {gesamt.toLocaleString("de-DE")} Produkte
            </span>
          </div>
        </div>
      </header>

      <div className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500">
            <Filter className="h-4 w-4" /> Filter:
          </div>
          <select value={kategorie} onChange={(e) => { setKategorie(e.target.value); setSeite(0); }} className="rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-800">
            <option value="">Alle Kategorien</option>
            <option value="T-Shirt">T-Shirts</option>
            <option value="Hoodie">Hoodies & Sweater</option>
            <option value="Patch">Patches & Pins</option>
            <option value="Vinyl">Vinyl / LP</option>
            <option value="CD">CDs</option>
            <option value="Music Cassette">Cassettes</option>
            <option value="Accessories">Accessoires</option>
          </select>
          <select value={genre} onChange={(e) => { setGenre(e.target.value); setSeite(0); }} className="rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-800">
            <option value="">Alle Genres</option>
            <option value="Heavy Metal">Heavy Metal</option>
            <option value="Thrash">Thrash Metal</option>
            <option value="Death">Death Metal</option>
            <option value="Black">Black Metal</option>
            <option value="Rock">Hard Rock / Classic Rock</option>
            <option value="Punk">Punk / Hardcore</option>
          </select>
          {(suche || kategorie || genre) && (
            <button onClick={() => { setSuche(""); setKategorie(""); setGenre(""); setSeite(0); }} className="text-xs font-semibold text-red-600 hover:underline">
              Filter zurücksetzen
            </button>
          )}
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 py-8">
        {laden ? (
          <div className="py-20 text-center text-sm font-semibold text-zinc-400">Lade Katalog...</div>
        ) : produkte.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 py-20 text-center">
            <p className="text-lg font-bold text-zinc-800">Keine Produkte gefunden</p>
            <p className="mt-1 text-sm text-zinc-500">Passe deine Suche an oder lade deinen Katalog unter /admin hoch.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {produkte.map((p) => (
              <div key={p.id} onClick={() => { setAktivProdukt(p); setAktivBildIdx(0); }} className="group cursor-pointer rounded-xl border border-zinc-200 bg-white p-3.5 transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-white">
                  {p.image_1 ? <img src={p.image_1} alt={p.title} loading="lazy" className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105" /> : <div className="flex h-full w-full items-center justify-center bg-zinc-50 text-xs text-zinc-400">Kein Bild</div>}
                  {p.category && <span className="absolute left-2 top-2 rounded bg-zinc-900/90 px-2 py-0.5 text-[10px] font-bold uppercase text-white">{p.category}</span>}
                </div>
                <div className="mt-3">
                  <p className="truncate text-xs font-extrabold uppercase text-red-600">{p.artist || "Official Merch"}</p>
                  <h2 className="mt-0.5 line-clamp-2 text-sm font-semibold text-zinc-900">{p.title}</h2>
                  <div className="mt-2.5 flex items-center justify-between border-t border-zinc-100 pt-2">
                    <span className="text-base font-black text-zinc-950">{p.price ? `${Number(p.price).toFixed(2)} €` : "Preis auf Anfrage"}</span>
                    <span className="text-[11px] text-zinc-400">{p.sku}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {gesamt > PRO_SEITE && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button disabled={seite === 0} onClick={() => { setSeite((s) => Math.max(0, s - 1)); window.scrollTo(0, 0); }} className="flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 disabled:opacity-40"><ChevronLeft className="h-4 w-4" /> Zurück</button>
            <span className="text-sm font-semibold text-zinc-600">Seite {seite + 1} von {Math.ceil(gesamt / PRO_SEITE)}</span>
            <button disabled={(seite + 1) * PRO_SEITE >= gesamt} onClick={() => { setSeite((s) => s + 1); window.scrollTo(0, 0); }} className="flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 disabled:opacity-40">Weiter <ChevronRight className="h-4 w-4" /></button>
          </div>
        )}
      </main>

      {aktivProdukt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setAktivProdukt(null)}>
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setAktivProdukt(null)} className="absolute right-4 top-4 rounded-full bg-zinc-100 p-2 text-zinc-600 hover:bg-zinc-200"><X className="h-5 w-5" /></button>
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <div className="aspect-square w-full overflow-hidden rounded-xl border border-zinc-100 bg-white p-4">
                  <img src={getBilder(aktivProdukt)[aktivBildIdx] || aktivProdukt.image_1} alt={aktivProdukt.title} className="h-full w-full object-contain" />
                </div>
                {getBilder(aktivProdukt).length > 1 && (
                  <div className="mt-3 flex gap-2">
                    {getBilder(aktivProdukt).map((img, i) => (
                      <button key={i} onClick={() => setAktivBildIdx(i)} className={`h-16 w-16 overflow-hidden rounded-lg border-2 bg-white p-1 ${aktivBildIdx === i ? "border-red-600" : "border-zinc-200"}`}><img src={img} alt="" className="h-full w-full object-contain" /></button>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm font-extrabold uppercase text-red-600">{aktivProdukt.artist}</p>
                <h2 className="mt-1 text-2xl font-black text-zinc-950">{aktivProdukt.title}</h2>
                <p className="mt-4 text-3xl font-black text-zinc-950">{aktivProdukt.price ? `${Number(aktivProdukt.price).toFixed(2)} €` : "Preis auf Anfrage"}</p>
                <div className="mt-6 space-y-2 border-y border-zinc-200 py-4 text-sm">
                  <div className="flex justify-between"><span className="text-zinc-500">Artikelnummer:</span><span className="font-bold">{aktivProdukt.sku}</span></div>
                  {aktivProdukt.category && <div className="flex justify-between"><span className="text-zinc-500">Kategorie:</span><span className="font-bold">{aktivProdukt.category}</span></div>}
                  {aktivProdukt.genre && <div className="flex justify-between"><span className="text-zinc-500">Genre:</span><span className="font-bold">{aktivProdukt.genre}</span></div>}
                  {aktivProdukt.color && <div className="flex justify-between"><span className="text-zinc-500">Farbe:</span><span className="font-bold">{aktivProdukt.color}</span></div>}
                  {aktivProdukt.sizes && <div className="flex justify-between"><span className="text-zinc-500">Größen:</span><span className="font-bold">{aktivProdukt.sizes}</span></div>}
                </div>
                {aktivProdukt.description && <div className="mt-4"><p className="text-xs font-bold uppercase text-zinc-400">Beschreibung</p><p className="mt-1 whitespace-pre-line text-sm text-zinc-700">{aktivProdukt.description}</p></div>}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
