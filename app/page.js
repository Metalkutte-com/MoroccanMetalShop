"use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { Search, Filter, X, ChevronLeft, ChevronRight, ShieldCheck, ZoomIn } from "lucide-react";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const WhatsAppIcon = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.459 3.473 1.332 4.988L2 22l5.184-1.359a9.927 9.927 0 0 0 4.847 1.258h.004c5.515 0 9.969-4.454 9.969-9.969A9.93 9.93 0 0 0 19.08 4.92 9.903 9.903 0 0 0 12.031 2zm5.82 14.129c-.246.692-1.43 1.324-1.984 1.406-.508.075-1.15.107-1.855-.117-.428-.136-.977-.318-1.682-.622-2.961-1.277-4.895-4.258-5.043-4.455-.148-.197-1.205-1.602-1.205-3.056 0-1.454.762-2.169 1.033-2.465.271-.296.591-.37.788-.37.197 0 .394.002.566.01.181.009.424-.069.664.506.246.591.837 2.045.911 2.193.074.148.123.32.025.517-.099.197-.148.32-.296.493-.148.173-.311.386-.444.518-.148.148-.302.309-.13.605.173.296.767 1.265 1.646 2.049 1.131 1.008 2.084 1.32 2.38 1.468.296.148.468.123.641-.074.173-.197.739-.862.936-1.158.197-.296.394-.246.665-.148.271.099 1.725.813 2.021.961.296.148.493.222.567.345.074.123.074.714-.172 1.406z" />
  </svg>
);

const InstagramIcon = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

export default function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [bands, setBands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [band, setBand] = useState("");
  const [category, setCategory] = useState("");
  const [genre, setGenre] = useState("");
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [activeProduct, setActiveProduct] = useState(null);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

  const PER_PAGE = 48;

  useEffect(() => { loadBands(); }, []);
  useEffect(() => { loadProducts(); }, [search, band, category, genre, page]);

  async function loadBands() {
    const { data } = await supabase.from("public_products").select("artist").not("artist", "is", null).neq("artist", "").limit(5000);
    if (data) setBands([...new Set(data.map((d) => d.artist.trim()))].sort((a, b) => a.localeCompare(b)));
  }

  async function loadProducts() {
    setLoading(true);
    let query = supabase.from("public_products").select("*", { count: "exact" }).order("id", { ascending: false }).range(page * PER_PAGE, (page + 1) * PER_PAGE - 1);
    if (search.trim()) query = query.or(`artist.ilike.%${search}%,title.ilike.%${search}%`);
    if (band) query = query.eq("artist", band);
    if (category) query = query.eq("category", category);
    if (genre) query = query.ilike("genre", `%${genre}%`);
    const { data, count } = await query;
    setProducts(data || []);
    setTotal(count || 0);
    setLoading(false);
  }

  const getImages = (p) => [p?.image_1, p?.image_2, p?.image_3, p?.image_4].filter((u) => u && u.startsWith("http"));
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomPos({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
  };

    return (
    <div className="flex min-h-screen flex-col bg-white">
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

      <div className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500"><Filter className="h-4 w-4" /> Filters:</div>
          <select value={band} onChange={(e) => { setBand(e.target.value); setPage(0); }} className="max-w-[220px] rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-800">
            <option value="">All Bands ({bands.length})</option>
            {bands.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(0); }} className="rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-800">
            <option value="">All Categories</option>
            <option value="T-Shirts">T-Shirts</option>
            <option value="Longsleeves">Longsleeves</option>
            <option value="Hoodies">Hoodies & Sweatshirts</option>
            <option value="Zipper">Zipper</option>
            <option value="Jackets">Jackets</option>
            <option value="Patches & Pins">Patches & Pins</option>
            <option value="Vinyl">Vinyl / LP</option>
            <option value="CD">CDs</option>
            <option value="Music Cassette">Cassettes</option>
            <option value="Accessories">Accessories</option>
          </select>
          <select value={genre} onChange={(e) => { setGenre(e.target.value); setPage(0); }} className="rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-800">
            <option value="">All Genres</option>
            <option value="Heavy Metal">Heavy Metal</option>
            <option value="Thrash">Thrash Metal</option>
            <option value="Death">Death Metal</option>
            <option value="Black">Black Metal</option>
            <option value="Rock">Hard Rock / Classic Rock</option>
            <option value="Punk">Punk / Hardcore</option>
          </select>
          {(search || band || category || genre) && <button onClick={() => { setSearch(""); setBand(""); setCategory(""); setGenre(""); setPage(0); }} className="text-xs font-semibold text-red-600 hover:underline">Reset filters</button>}
        </div>
      </div>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
        {loading ? (
          <div className="py-20 text-center text-sm font-semibold text-zinc-400">Loading official merch catalog...</div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 py-20 text-center">
            <p className="text-lg font-bold text-zinc-800">No products found</p>
            <p className="mt-1 text-sm text-zinc-500">Adjust your filter or search for another band.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <div key={p.id} onClick={() => { setActiveProduct(p); setActiveImgIdx(0); setZoomed(false); }} className="group flex cursor-pointer flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-3.5 transition-all hover:-translate-y-1 hover:border-zinc-400 hover:shadow-lg">
                <div>
                  <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-white">
                    {p.image_1 ? <img referrerPolicy="no-referrer" src={p.image_1} alt={p.title} loading="lazy" className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105" /> : <div className="flex h-full w-full items-center justify-center bg-zinc-50 text-xs text-zinc-400">No Image</div>}
                    {p.category && <span className="absolute left-2 top-2 rounded bg-zinc-900/90 px-2 py-0.5 text-[10px] font-bold uppercase text-white">{p.category}</span>}
                  </div>
                  <div className="mt-3">
                    <p className="truncate text-base font-black uppercase tracking-wide text-red-600 sm:text-lg">{p.artist || "Official Merch"}</p>
                    <h2 className="mt-0.5 line-clamp-2 text-sm font-medium text-zinc-800">{p.title}</h2>
                  </div>
                </div>

                <div className="mt-3 border-t border-zinc-100 pt-2.5">
                  {p.price ? (
                    <span className="text-base font-black text-zinc-950">{Number(p.price).toFixed(2)} €</span>
                  ) : (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-zinc-500">Price on request</span>
                      <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <a href={`https://wa.me{encodeURIComponent(`Hi Moroccan Metal Shop, I'm interested in: ${p.artist} - ${p.title}`)}`} target="_blank" rel="noreferrer" title="WhatsApp" className="rounded-full bg-emerald-50 p-1.5 text-emerald-600 transition hover:bg-emerald-600 hover:text-white"><WhatsAppIcon className="h-3.5 w-3.5" /></a>
                        <a href="https://instagram.com" target="_blank" rel="noreferrer" title="Instagram" className="rounded-full bg-pink-50 p-1.5 text-pink-600 transition hover:bg-pink-600 hover:text-white"><InstagramIcon className="h-3.5 w-3.5" /></a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {total > PER_PAGE && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button disabled={page === 0} onClick={() => { setPage((s) => Math.max(0, s - 1)); window.scrollTo(0, 0); }} className="flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 disabled:opacity-40"><ChevronLeft className="h-4 w-4" /> Previous</button>
            <span className="text-sm font-semibold text-zinc-600">Page {page + 1} of {Math.ceil(total / PER_PAGE)}</span>
            <button disabled={(page + 1) * PER_PAGE >= total} onClick={() => { setPage((s) => s + 1); window.scrollTo(0, 0); }} className="flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 disabled:opacity-40">Next <ChevronRight className="h-4 w-4" /></button>
          </div>
        )}
      </main>
      <footer className="mt-16 border-t-2 border-red-800 bg-zinc-950 text-zinc-400">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
          <div>
            <span style={{ fontFamily: "var(--font-zombie), cursive" }} className="text-2xl tracking-wider text-red-600">MOROCCAN <span className="text-white">METAL</span> SHOP</span>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">Your dedicated source for 100% official licensed band merchandise. Shirts, patches, vinyl and collectibles from Heavy & Thrash to Underground Black & Death Metal.</p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Official Merchandise</h3>
            <p className="mt-3 text-sm leading-relaxed">T-Shirts • Longsleeves • Hoodies & Zippers • Battle Jacket Patches • Vinyl LPs & CDs • Accessories</p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Contact & Direct Orders</h3>
            <div className="mt-3 flex flex-col gap-2.5 text-sm">
              <a href="https://wa.me" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-emerald-400 hover:underline"><WhatsAppIcon /> WhatsApp: +49 157 55561840</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-pink-400 hover:underline"><InstagramIcon /> Instagram: @moroccanmetalshop</a>
            </div>
          </div>
        </div>
        <div className="border-t border-zinc-900 py-4 text-center text-xs text-zinc-500">© {new Date().getFullYear()} Moroccan Metal Shop • Official Licensed Band Merchandise</div>
      </footer>

      {activeProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" onClick={() => setActiveProduct(null)}>
          <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setActiveProduct(null)} className="absolute right-4 top-4 z-10 rounded-full bg-zinc-100 p-2 text-zinc-600 hover:bg-zinc-200"><X className="h-5 w-5" /></button>
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <div onMouseEnter={() => setZoomed(true)} onMouseLeave={() => setZoomed(false)} onMouseMove={handleMouseMove} onClick={() => setZoomed(!zoomed)} className="relative aspect-square w-full cursor-zoom-in overflow-hidden rounded-xl border border-zinc-200 bg-white p-2">
                  <img referrerPolicy="no-referrer" src={getImages(activeProduct)[activeImgIdx] || activeProduct.image_1} alt={activeProduct.title} style={zoomed ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`, transform: "scale(2.4)" } : {}} className="h-full w-full object-contain transition-transform duration-150 ease-out" />
                  {!zoomed && <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-zinc-900/80 px-2.5 py-1 text-[11px] font-medium text-white"><ZoomIn className="h-3.5 w-3.5" /> Hover to zoom</span>}
                </div>
                {getImages(activeProduct).length > 1 && (
                  <div className="mt-3 flex gap-2">
                    {getImages(activeProduct).map((img, i) => (
                      <button key={i} onClick={() => { setActiveImgIdx(i); setZoomed(false); }} className={`h-16 w-16 overflow-hidden rounded-lg border-2 bg-white p-1 ${activeImgIdx === i ? "border-red-600" : "border-zinc-200"}`}><img referrerPolicy="no-referrer" src={img} alt="" className="h-full w-full object-contain" /></button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <span className="inline-flex items-center gap-1 rounded bg-zinc-100 px-2 py-0.5 text-[11px] font-bold uppercase text-zinc-700"><ShieldCheck className="h-3.5 w-3.5 text-red-600" /> Official Band Merchandise</span>
                <p className="mt-3 text-2xl font-black uppercase tracking-wide text-red-600 sm:text-3xl">{activeProduct.artist}</p>
                <h2 className="mt-1 text-xl font-bold text-zinc-900">{activeProduct.title}</h2>

                {activeProduct.price ? (
                  <p className="mt-4 text-3xl font-black text-zinc-950">{Number(activeProduct.price).toFixed(2)} €</p>
                ) : (
                  <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5">
                    <p className="text-xs font-semibold text-zinc-600">Price on request – contact us directly:</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <a href={`https://wa.me{encodeURIComponent(`Hi Moroccan Metal Shop, I would like to ask for the price of: ${activeProduct.artist} - ${activeProduct.title}`)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"><WhatsAppIcon /> WhatsApp (+49 157 55561840)</a>
                      <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-3.5 py-2 text-xs font-bold text-white transition hover:opacity-90"><InstagramIcon /> Instagram DM</a>
                    </div>
                  </div>
                )}

                <div className="mt-6 space-y-2 border-y border-zinc-200 py-4 text-sm">
                  {activeProduct.category && <div className="flex justify-between"><span className="text-zinc-500">Category:</span><span className="font-bold">{activeProduct.category}</span></div>}
                  {activeProduct.genre && <div className="flex justify-between"><span className="text-zinc-500">Genre:</span><span className="font-bold">{activeProduct.genre}</span></div>}
                  {activeProduct.color && <div className="flex justify-between"><span className="text-zinc-500">Color:</span><span className="font-bold">{activeProduct.color}</span></div>}
                  {activeProduct.sizes && <div className="flex justify-between"><span className="text-zinc-500">Sizes:</span><span className="font-bold">{activeProduct.sizes}</span></div>}
                </div>
                {activeProduct.description && <div className="mt-4"><p className="text-xs font-bold uppercase text-zinc-400">Description</p><p className="mt-1 whitespace-pre-line text-sm text-zinc-700">{activeProduct.description}</p></div>}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

