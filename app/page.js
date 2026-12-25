"use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { Search, Filter, X, ChevronLeft, ChevronRight, Disc } from "lucide-react";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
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

  const PER_PAGE = 48;

  useEffect(() => {
    loadBands();
  }, []);

  useEffect(() => {
    loadProducts();
  }, [search, band, category, genre, page]);

  async function loadBands() {
    const { data } = await supabase
      .from("public_products")
      .select("artist")
      .not("artist", "is", null)
      .neq("artist", "")
      .limit(5000);
    if (data) {
      const unique = [...new Set(data.map((d) => d.artist.trim()))].sort((a, b) => a.localeCompare(b));
      setBands(unique);
    }
  }

  async function loadProducts() {
    setLoading(true);
    let query = supabase
      .from("public_products")
      .select("*", { count: "exact" })
      .order("id", { ascending: false })
      .range(page * PER_PAGE, (page + 1) * PER_PAGE - 1);

    if (search.trim()) {
      query = query.or(`artist.ilike.%${search}%,title.ilike.%${search}%,sku.ilike.%${search}%`);
    }
    if (band) query = query.eq("artist", band);
    if (category) query = query.eq("category", category);
    if (genre) query = query.ilike("genre", `%${genre}%`);

    const { data, count } = await query;
    setProducts(data || []);
    setTotal(count || 0);
    setLoading(false);
  }

  const getImages = (p) =>
    [p?.image_1, p?.image_2, p?.image_3, p?.image_4].filter((u) => u && u.startsWith("http"));

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-40 bg-zinc-950 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center justify-between">
            <a href="/" className="flex items-center gap-2.5 text-xl font-black uppercase tracking-wider sm:text-2xl">
              <Disc className="h-7 w-7 shrink-0 text-red-600" />
              <span>MOROCCANMETALSHOP</span>
            </a>
            <span className="rounded bg-zinc-800 px-2.5 py-1 text-xs font-semibold text-zinc-300 md:hidden">
              {total.toLocaleString("en-US")} Items
            </span>
          </div>

          <div className="relative max-w-2xl flex-1">
            <Search className="absolute left-3.5 top-3 h-5 w-5 text-zinc-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(0); }}
              placeholder="Search band, album, design or SKU..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 py-2.5 pl-11 pr-10 text-sm text-white placeholder-zinc-400 focus:border-red-600 focus:outline-none"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-2.5 text-zinc-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <span className="rounded-full bg-zinc-800 px-3.5 py-1.5 text-xs font-semibold text-zinc-200">
              {total.toLocaleString("en-US")} Products
            </span>
          </div>
        </div>
      </header>

      <div className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500">
            <Filter className="h-4 w-4" /> Filters:
          </div>

          <select value={band} onChange={(e) => { setBand(e.target.value); setPage(0); }} className="max-w-[220px] rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-800">
            <option value="">All Bands ({bands.length})</option>
            {bands.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>

          <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(0); }} className="rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-800">
            <option value="">All Categories</option>
            <option value="T-Shirt">T-Shirts</option>
            <option value="Hoodie">Hoodies & Sweatshirts</option>
            <option value="Patch">Patches & Pins</option>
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

          {(search || band || category || genre) && (
            <button onClick={() => { setSearch(""); setBand(""); setCategory(""); setGenre(""); setPage(0); }} className="text-xs font-semibold text-red-600 hover:underline">
              Reset filters
            </button>
          )}
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 py-8">
        {loading ? (
          <div className="py-20 text-center text-sm font-semibold text-zinc-400">Loading catalog...</div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 py-20 text-center">
            <p className="text-lg font-bold text-zinc-800">No products found</p>
            <p className="mt-1 text-sm text-zinc-500">Adjust your search or upload your catalog under /admin.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <div key={p.id} onClick={() => { setActiveProduct(p); setActiveImgIdx(0); }} className="group cursor-pointer rounded-xl border border-zinc-200 bg-white p-3.5 transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-white">
                  {p.image_1 ? <img src={p.image_1} alt={p.title} loading="lazy" className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105" /> : <div className="flex h-full w-full items-center justify-center bg-zinc-50 text-xs text-zinc-400">No Image</div>}
                  {p.category && <span className="absolute left-2 top-2 rounded bg-zinc-900/90 px-2 py-0.5 text-[10px] font-bold uppercase text-white">{p.category}</span>}
                </div>
                <div className="mt-3">
                  <p className="truncate text-xs font-extrabold uppercase text-red-600">{p.artist || "Official Merch"}</p>
                  <h2 className="mt-0.5 line-clamp-2 text-sm font-semibold text-zinc-900">{p.title}</h2>
                  <div className="mt-2.5 flex items-center justify-between border-t border-zinc-100 pt-2">
                    <span className="text-base font-black text-zinc-950">{p.price ? `${Number(p.price).toFixed(2)} €` : "Price on request"}</span>
                    <span className="text-[11px] text-zinc-400">{p.sku}</span>
                  </div>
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

      {activeProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setActiveProduct(null)}>
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setActiveProduct(null)} className="absolute right-4 top-4 rounded-full bg-zinc-100 p-2 text-zinc-600 hover:bg-zinc-200"><X className="h-5 w-5" /></button>
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <div className="aspect-square w-full overflow-hidden rounded-xl border border-zinc-100 bg-white p-4">
                  <img src={getImages(activeProduct)[activeImgIdx] || activeProduct.image_1} alt={activeProduct.title} className="h-full w-full object-contain" />
                </div>
                {getImages(activeProduct).length > 1 && (
                  <div className="mt-3 flex gap-2">
                    {getImages(activeProduct).map((img, i) => (
                      <button key={i} onClick={() => setActiveImgIdx(i)} className={`h-16 w-16 overflow-hidden rounded-lg border-2 bg-white p-1 ${activeImgIdx === i ? "border-red-600" : "border-zinc-200"}`}><img src={img} alt="" className="h-full w-full object-contain" /></button>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm font-extrabold uppercase text-red-600">{activeProduct.artist}</p>
                <h2 className="mt-1 text-2xl font-black text-zinc-950">{activeProduct.title}</h2>
                <p className="mt-4 text-3xl font-black text-zinc-950">{activeProduct.price ? `${Number(activeProduct.price).toFixed(2)} €` : "Price on request"}</p>
                <div className="mt-6 space-y-2 border-y border-zinc-200 py-4 text-sm">
                  <div className="flex justify-between"><span className="text-zinc-500">SKU:</span><span className="font-bold">{activeProduct.sku}</span></div>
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
