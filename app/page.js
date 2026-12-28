"use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { ChevronLeft, ChevronRight, ChevronDown, Heart, X } from "lucide-react";
import Header, { WhatsAppIcon, InstagramIcon, getWhatsAppUrl, getInstagramUrl } from "./Header";
import ProductModal from "./ProductModal";
import FilterModal from "./FilterModal";
import Footer from "./Footer";
import { useWishlist } from "./WishlistContext";
import { MAIN_GENRES, SUBGENRE_OPTIONS } from "./genres";
import { MAIN_CATEGORIES, SUBCATEGORY_OPTIONS } from "./categories";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

const SORTED_GENRES = [...MAIN_GENRES].sort((a, b) => a.localeCompare(b));
const SORTED_SUBGENRES = [...SUBGENRE_OPTIONS].sort((a, b) => a.value.localeCompare(b.value));
const FITS = ["Kids", "Men", "Unisex", "Women"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL", "5XL"];

export default function CatalogPage() {
  const { items: wishItems, addItem } = useWishlist();
  const [products, setProducts] = useState([]);
  const [bands, setBands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedBands, setSelectedBands] = useState([]);
  const [selectedCats, setSelectedCats] = useState([]);
  const [selectedSubcats, setSelectedSubcats] = useState([]);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedSubgenres, setSelectedSubgenres] = useState([]);
  const [selectedFits, setSelectedFits] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [openModal, setOpenModal] = useState(null);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [activeProduct, setActiveProduct] = useState(null);

  const [waQuick, setWaQuick] = useState(null);
  const [waSize, setWaSize] = useState("");
  const [waQty, setWaQty] = useState(1);

  const PER_PAGE = 48;

  useEffect(() => {
    supabase.rpc("get_band_counts").then(({ data }) => {
      if (data) setBands(data.map((d) => ({ value: d.artist, count: d.item_count, tier: d.band_tier || "UNDERGROUND" })));
    });
  }, []);

  useEffect(() => {
    setLoading(true);
    let q = supabase.from("public_products").select("*", { count: "exact" }).order("id", { ascending: false }).range(page * PER_PAGE, (page + 1) * PER_PAGE - 1);
    if (search.trim()) q = q.or(`artist.ilike.%${search}%,title.ilike.%${search}%`);
    if (selectedBands.length > 0) q = q.in("artist", selectedBands);
    if (selectedCats.length > 0) q = q.in("category", selectedCats);
    if (selectedSubcats.length > 0) q = q.in("subcategory", selectedSubcats);
    if (selectedGenres.length > 0) q = q.in("genre", selectedGenres);
    if (selectedSubgenres.length > 0) q = q.in("subgenre", selectedSubgenres);
    if (selectedFits.length > 0) q = q.in("gender", selectedFits);
    if (selectedSizes.length > 0) q = q.or(selectedSizes.map((s) => `sizes.ilike.%${s}%`).join(","));
    q.then(({ data, count }) => { setProducts(data || []); setTotal(count || 0); setLoading(false); });
  }, [search, selectedBands, selectedCats, selectedSubcats, selectedGenres, selectedSubgenres, selectedFits, selectedSizes, page]);

  const openQuickWa = (e, prod) => {
    e.stopPropagation();
    const list = prod.sizes ? String(prod.sizes).split(",").map((s) => s.trim()).filter(Boolean) : [];
    setWaQuick(prod);
    setWaSize(list[0] || "");
    setWaQty(1);
  };

  const hasActiveFilters = search || selectedBands.length > 0 || selectedCats.length > 0 || selectedSubcats.length > 0 || selectedGenres.length > 0 || selectedSubgenres.length > 0 || selectedFits.length > 0 || selectedSizes.length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header search={search} setSearch={setSearch} setPage={setPage} />

      <div className="sticky top-0 z-30 border-b border-zinc-200 bg-zinc-50/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-2.5">
          <button onClick={() => setOpenModal("bands")} className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold transition ${selectedBands.length > 0 ? "border-red-600 bg-red-50 text-red-700" : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-400"}`}>
            Bands {selectedBands.length > 0 ? `(${selectedBands.length})` : `(${bands.length})`} <ChevronDown className="h-4 w-4 opacity-60" />
          </button>
          <button onClick={() => setOpenModal("categories")} className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold transition ${selectedCats.length > 0 ? "border-red-600 bg-red-50 text-red-700" : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-400"}`}>
            Categories {selectedCats.length > 0 && `(${selectedCats.length})`} <ChevronDown className="h-4 w-4 opacity-60" />
          </button>
          <button onClick={() => setOpenModal("subcategories")} className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold transition ${selectedSubcats.length > 0 ? "border-red-600 bg-red-50 text-red-700" : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-400"}`}>
            Subcategories {selectedSubcats.length > 0 && `(${selectedSubcats.length})`} <ChevronDown className="h-4 w-4 opacity-60" />
          </button>
          <button onClick={() => setOpenModal("genres")} className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold transition ${selectedGenres.length > 0 ? "border-red-600 bg-red-50 text-red-700" : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-400"}`}>
            Genres {selectedGenres.length > 0 && `(${selectedGenres.length})`} <ChevronDown className="h-4 w-4 opacity-60" />
          </button>
          <button onClick={() => setOpenModal("subgenres")} className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold transition ${selectedSubgenres.length > 0 ? "border-red-600 bg-red-50 text-red-700" : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-400"}`}>
            Subgenres {selectedSubgenres.length > 0 && `(${selectedSubgenres.length})`} <ChevronDown className="h-4 w-4 opacity-60" />
          </button>
          <button onClick={() => setOpenModal("fits")} className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold transition ${selectedFits.length > 0 ? "border-red-600 bg-red-50 text-red-700" : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-400"}`}>
            Fit {selectedFits.length > 0 && `(${selectedFits.length})`} <ChevronDown className="h-4 w-4 opacity-60" />
          </button>
          <button onClick={() => setOpenModal("sizes")} className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold transition ${selectedSizes.length > 0 ? "border-red-600 bg-red-50 text-red-700" : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-400"}`}>
            Size {selectedSizes.length > 0 && `(${selectedSizes.length})`} <ChevronDown className="h-4 w-4 opacity-60" />
          </button>
          {hasActiveFilters && (
            <button onClick={() => { setSearch(""); setSelectedBands([]); setSelectedCats([]); setSelectedSubcats([]); setSelectedGenres([]); setSelectedSubgenres([]); setSelectedFits([]); setSelectedSizes([]); setPage(0); }} className="text-xs font-semibold text-red-600 hover:underline">Reset all</button>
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
            {products.map((p) => {
              const inWish = wishItems.some((w) => w.id === p.id);
              return (
                <div key={p.id} onClick={() => setActiveProduct(p)} className="group flex cursor-pointer flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-3.5 transition-all hover:-translate-y-1 hover:border-zinc-400 hover:shadow-lg">
                  <div>
                    <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-white">
                      {p.image_1 ? <img referrerPolicy="no-referrer" src={p.image_1} alt={p.title} loading="lazy" className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105" /> : <div className="flex h-full w-full items-center justify-center bg-zinc-50 text-xs text-zinc-400">No Image</div>}
                      {(p.subcategory || p.category) && <span className="absolute left-2 top-2 rounded bg-zinc-900/90 px-2 py-0.5 text-[10px] font-bold uppercase text-white">{p.subcategory || p.category}</span>}
                      <button onClick={(e) => { e.stopPropagation(); addItem(p); }} title="Add to Wishlist" className={`absolute right-2 top-2 rounded-full border p-1.5 shadow-sm transition ${inWish ? "border-red-600 bg-red-600 text-white" : "border-zinc-200 bg-white/90 text-zinc-600 hover:border-red-500 hover:text-red-600"}`}>
                        <Heart className={`h-3.5 w-3.5 ${inWish ? "fill-white" : ""}`} />
                      </button>
                    </div>
                    <div className="mt-3">
                      <p className="truncate text-base font-black uppercase tracking-wide text-red-600 sm:text-lg">{p.artist || "Official Merch"}</p>
            {products.map((p) => {
              const inWish = wishItems.some((w) => w.id === p.id);
              return (
                <div key={p.id} onClick={() => setActiveProduct(p)} className="group flex cursor-pointer flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-3.5 transition-all hover:-translate-y-1 hover:border-zinc-400 hover:shadow-lg">
                  <div>
                    <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-white">
                      {p.image_1 ? <img referrerPolicy="no-referrer" src={p.image_1} alt={p.title} loading="lazy" className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105" /> : <div className="flex h-full w-full items-center justify-center bg-zinc-50 text-xs text-zinc-400">No Image</div>}
                      {(p.subcategory || p.category) && <span className="absolute left-2 top-2 rounded bg-zinc-900/90 px-2 py-0.5 text-[10px] font-bold uppercase text-white">{p.subcategory || p.category}</span>}
                      <button onClick={(e) => { e.stopPropagation(); addItem(p); }} title="Add to Wishlist" className={`absolute right-2 top-2 rounded-full border p-1.5 shadow-sm transition ${inWish ? "border-red-600 bg-red-600 text-white" : "border-zinc-200 bg-white/90 text-zinc-600 hover:border-red-500 hover:text-red-600"}`}>
                        <Heart className={`h-3.5 w-3.5 ${inWish ? "fill-white" : ""}`} />
                      </button>
                    </div>
                    <div className="mt-3">
                      <p className="truncate text-base font-black uppercase tracking-wide text-red-600 sm:text-lg">{p.artist || "Official Merch"}</p>
                      <h2 className="mt-0.5 line-clamp-2 text-sm font-medium text-zinc-800">{p.title}</h2>
                    </div>
                  </div>
                  <div className="mt-3 border-t border-zinc-100 pt-2.5">
                    {p.price ? (
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-base font-black text-zinc-950">{Number(p.price).toFixed(2)} €</span>
                        <button onClick={(e) => openQuickWa(e, p)} title="Order via WhatsApp" className="rounded-full bg-emerald-50 p-1.5 text-emerald-600 transition hover:bg-emerald-600 hover:text-white"><WhatsAppIcon className="h-3.5 w-3.5" /></button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-zinc-500">Price on request</span>
                        <div className="flex items-center gap-1.5">
                          <button onClick={(e) => openQuickWa(e, p)} title="Order via WhatsApp" className="rounded-full bg-emerald-50 p-1.5 text-emerald-600 transition hover:bg-emerald-600 hover:text-white"><WhatsAppIcon className="h-3.5 w-3.5" /></button>
                          <a href={getInstagramUrl()} onClick={(e) => e.stopPropagation()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-pink-50 p-1.5 text-pink-600 transition hover:bg-pink-600 hover:text-white"><InstagramIcon className="h-3.5 w-3.5" /></a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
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

      {waQuick && (() => {
        const qSizes = waQuick.sizes ? String(waQuick.sizes).split(",").map((s) => s.trim()).filter(Boolean) : [];
        const msg = `Hi Moroccan Metal Shop, I'm interested in:\n${waQty}x ${waQuick.artist} - ${waQuick.title}${waSize ? ` - Size: ${waSize}` : ""}${waQuick.product_code ? ` (${waQuick.product_code})` : ""}`;
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" onClick={() => setWaQuick(null)}>
            <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setWaQuick(null)} className="absolute right-4 top-4 rounded-full bg-zinc-100 p-1.5 text-zinc-600"><X className="h-4 w-4" /></button>
              <p className="text-lg font-black uppercase text-red-600">{waQuick.artist}</p>
              <p className="text-sm font-bold text-zinc-900">{waQuick.title}</p>
              {qSizes.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-bold uppercase text-zinc-500">Available Size</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {qSizes.map((sz) => (
                      <button key={sz} onClick={() => setWaSize(sz)} className={`rounded-md border px-3 py-1 text-xs font-bold ${waSize === sz ? "border-red-600 bg-red-600 text-white" : "border-zinc-300 bg-white text-zinc-800"}`}>{sz}</button>
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-4">
                <p className="text-xs font-bold uppercase text-zinc-500">Quantity</p>
                <div className="mt-1.5 inline-flex items-center rounded-lg border border-zinc-300">
                  <button onClick={() => setWaQty((q) => Math.max(1, q - 1))} className="px-3.5 py-1 text-sm font-bold">−</button>
                  <span className="px-4 text-sm font-black">{waQty}</span>
                  <button onClick={() => setWaQty((q) => q + 1)} className="px-3.5 py-1 text-sm font-bold">+</button>
                </div>
              </div>
              <a href={getWhatsAppUrl(msg)} target="_blank" rel="noopener noreferrer" onClick={() => setWaQuick(null)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700">
                <WhatsAppIcon /> Send via WhatsApp
              </a>
            </div>
          </div>
        );
      })()}

      <FilterModal isOpen={openModal === "bands"} title="Bands" options={bands} selected={selectedBands} searchable={true} showAlphabet={true} showTiers={true} onConfirm={(vals) => { setSelectedBands(vals); setPage(0); }} onClose={() => setOpenModal(null)} />
      <FilterModal isOpen={openModal === "categories"} title="Categories" options={MAIN_CATEGORIES} selected={selectedCats} searchable={false} onConfirm={(vals) => { setSelectedCats(vals); setPage(0); }} onClose={() => setOpenModal(null)} />
      <FilterModal isOpen={openModal === "subcategories"} title="Subcategories" options={SUBCATEGORY_OPTIONS} selected={selectedSubcats} searchable={true} tabs={["ALL", ...MAIN_CATEGORIES]} onConfirm={(vals) => { setSelectedSubcats(vals); setPage(0); }} onClose={() => setOpenModal(null)} />
      <FilterModal isOpen={openModal === "genres"} title="Genres" options={SORTED_GENRES} selected={selectedGenres} searchable={false} onConfirm={(vals) => { setSelectedGenres(vals); setPage(0); }} onClose={() => setOpenModal(null)} />
      <FilterModal isOpen={openModal === "subgenres"} title="Subgenres" options={SORTED_SUBGENRES} selected={selectedSubgenres} searchable={true} tabs={["ALL", ...SORTED_GENRES]} onConfirm={(vals) => { setSelectedSubgenres(vals); setPage(0); }} onClose={() => setOpenModal(null)} />
      <FilterModal isOpen={openModal === "fits"} title="Fit" options={FITS} selected={selectedFits} searchable={false} onConfirm={(vals) => { setSelectedFits(vals); setPage(0); }} onClose={() => setOpenModal(null)} />
      <FilterModal isOpen={openModal === "sizes"} title="Size" options={SIZES} selected={selectedSizes} searchable={false} onConfirm={(vals) => { setSelectedSizes(vals); setPage(0); }} onClose={() => setOpenModal(null)} />
    </div>
  );
}
