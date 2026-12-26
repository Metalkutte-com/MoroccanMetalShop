"use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { Filter, ChevronLeft, ChevronRight } from "lucide-react";
import Header, { WhatsAppIcon, InstagramIcon, getWhatsAppUrl, getInstagramUrl } from "./Header";
import ProductModal from "./ProductModal";
import Footer from "./Footer";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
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
  const [catalogTotal, setCatalogTotal] = useState(0);
  const [activeProduct, setActiveProduct] = useState(null);
  const PER_PAGE = 48;

  useEffect(() => {
    supabase
      .from("public_products")
      .select("artist")
      .not("artist", "is", null)
      .neq("artist", "")
      .limit(5000)
      .then(({ data }) => {
        if (data) {
          setBands([...new Set(data.map((d) => d.artist.trim()))].sort((a, b) => a.localeCompare(b)));
        }
      });

    supabase
      .from("public_products")
      .select("*", { count: "exact", head: true })
      .then(({ count }) => {
        if (count) setCatalogTotal(count);
      });
  }, []);

  useEffect(() => {
    setLoading(true);
    let q = supabase
      .from("public_products")
      .select("*", { count: "exact" })
      .order("id", { ascending: false })
      .range(page * PER_PAGE, (page + 1) * PER_PAGE - 1);

    if (search.trim()) q = q.or(`artist.ilike.%${search}%,title.ilike.%${search}%`);
    if (band) q = q.eq("artist", band);
    if (category) q = q.eq("category", category);
    if (genre) q = q.ilike("genre", `%${genre}%`);

    q.then(({ data, count }) => {
      setProducts(data || []);
      setTotal(count || 0);
      setLoading(false);
    });
  }, [search, band, category, genre, page]);

    return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header search={search} setSearch={setSearch} catalogTotal={catalogTotal} setPage={setPage} />

      <div className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500">
            <Filter className="h-4 w-4" /> Filters:
          </div>
          <select value={band} onChange={(e) => { setBand(e.target.value); setPage(0); }} className="max-w-[220px] rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-800">
            <option value="">All Bands ({bands.length})</option>
            {bands.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(0); }} className="rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-800">
            <option value="">All Categories</option>
            <option value="T-Shirt">T-Shirt</option>
            <option value="Longsleeve">Longsleeve</option>
            <option value="Hoodie">Hoodie</option>
            <option value="Zipper">Zipper</option>
            <option value="Sweatshirt">Sweatshirt</option>
            <option value="Jacket">Jacket</option>
            <option value="Patch">Patch</option>
            <option value="Backpatch">Backpatch</option>
            <option value="Pin">Pin</option>
            <option value="Cap">Cap</option>
            <option value="Beanie">Beanie</option>
            <option value="Mug">Mug</option>
            <option value="Socks">Socks</option>
            <option value="Bag">Bag</option>
            <option value="Keychain">Keychain</option>
            <option value="Jewelry">Jewelry</option>
            <option value="Flag">Flag</option>
            <option value="Vinyl">Vinyl</option>
            <option value="CD">CD</option>
            <option value="Cassette">Cassette</option>
            <option value="Collectible">Collectible</option>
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

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
        {loading ? (
          <div className="py-20 text-center text-sm font-semibold text-zinc-400">Loading official merch catalog...</div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 py-20 text-center"><p className="text-lg font-bold text-zinc-800">No products found</p></div>
        ) : (
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <div key={p.id} onClick={() => setActiveProduct(p)} className="group flex cursor-pointer flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-3.5 transition-all hover:-translate-y-1 hover:border-zinc-400 hover:shadow-lg">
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
                        <a href={getWhatsAppUrl(`Hi Moroccan Metal Shop, I'm interested in: ${p.artist} - ${p.title}`)} target="_blank" rel="noreferrer" className="rounded-full bg-emerald-50 p-1.5 text-emerald-600 transition hover:bg-emerald-600 hover:text-white"><WhatsAppIcon className="h-3.5 w-3.5" /></a>
                        <a href={getInstagramUrl()} target="_blank" rel="noreferrer" className="rounded-full bg-pink-50 p-1.5 text-pink-600 transition hover:bg-pink-600 hover:text-white"><InstagramIcon className="h-3.5 w-3.5" /></a>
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

      <Footer />
      <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </div>
  );
}
