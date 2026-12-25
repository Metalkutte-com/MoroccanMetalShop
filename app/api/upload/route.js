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
