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

const ALL_GENRES = [...MAIN_GENRES].sort((a, b) => a.localeCompare(b));
const ALL_SUBGENRES = [...SUBGENRE_OPTIONS].sort((a, b) => a.value.localeCompare(b.value));
const ALL_FITS = ["Kids", "Men", "Unisex", "Women"];

export default function CatalogPage() {
  const { items: wishItems, toggleItem } = useWishlist();
  const [products, setProducts] = useState([]);
  const [bands, setBands] = useState([]);
  const [availCats, setAvailCats] = useState(MAIN_CATEGORIES);
  const [availSubcats, setAvailSubcats] = useState(SUBCATEGORY_OPTIONS);
  const [availGenres, setAvailGenres] = useState(ALL_GENRES);
  const [availSubgenres, setAvailSubgenres] = useState(ALL_SUBGENRES);
  const [availFits, setAvailFits] = useState(ALL_FITS);

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedBands, setSelectedBands] = useState([]);
  const [selectedCats, setSelectedCats] = useState([]);
  const [selectedSubcats, setSelectedSubcats] = useState([]);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedSubgenres, setSelectedSubgenres] = useState([]);
  const [selectedFits, setSelectedFits] = useState([]);
  const [openModal, setOpenModal] = useState(null);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [activeProduct, setActiveProduct] = useState(null);

  const [waQuick, setWaQuick] = useState(null);
  const [waSize, setWaSize] = useState("");
  const [waQty, setWaQty] = useState(1);

  const [igQuick, setIgQuick] = useState(null);
  const [igSize, setIgSize] = useState("");
  const [igQty, setIgQty] = useState(1);
  const [igCopied, setIgCopied] = useState(false);

  const PER_PAGE = 48;

  useEffect(() => {
    let active = true;
    supabase
      .rpc("get_filter_facets", {
        p_search: String(search || "").trim(),
        p_bands: selectedBands.length > 0 ? selectedBands : null,
        p_cats: selectedCats.length > 0 ? selectedCats : null,
        p_subcats: selectedSubcats.length > 0 ? selectedSubcats : null,
        p_genres: selectedGenres.length > 0 ? selectedGenres : null,
        p_subgenres: selectedSubgenres.length > 0 ? selectedSubgenres : null,
        p_fits: selectedFits.length > 0 ? selectedFits : null
      })
      .then(({ data }) => {
        if (!active || !data) return;
        if (Array.isArray(data.bands)) setBands(data.bands);

        const cSet = new Set(data.categories || []);
        setAvailCats(MAIN_CATEGORIES.filter((c) => cSet.has(c) || selectedCats.includes(c)));

        const scSet = new Set(data.subcategories || []);
        setAvailSubcats(
          SUBCATEGORY_OPTIONS.filter((s) => {
            const parentCat = s.tab || s.category || s.parent;
            const catMatch = selectedCats.length === 0 || (parentCat && selectedCats.includes(parentCat));
            return (scSet.has(s.value) && catMatch) || selectedSubcats.includes(s.value);
          })
        );

        const gSet = new Set(data.genres || []);
        setAvailGenres(ALL_GENRES.filter((g) => gSet.has(g) || selectedGenres.includes(g)));

        const sgSet = new Set(data.subgenres || []);
        setAvailSubgenres(
          ALL_SUBGENRES.filter((sg) => {
            const parentGenre = sg.tab || sg.genre || sg.parent;
            const genreMatch = selectedGenres.length === 0 || (parentGenre && selectedGenres.includes(parentGenre));
            return (sgSet.has(sg.value) && genreMatch) || selectedSubgenres.includes(sg.value);
          })
        );

        const fRaw = data.fits || [];
        const fSet = new Set(fRaw);
        if (fRaw.includes("Men, Unisex")) {
          fSet.add("Men");
          fSet.add("Unisex");
        }
        setAvailFits(ALL_FITS.filter((f) => fSet.has(f) || selectedFits.includes(f)));
      });
    return () => { active = false; };
  }, [search, selectedBands, selectedCats, selectedSubcats, selectedGenres, selectedSubgenres, selectedFits]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    supabase
      .rpc("search_products", {
        p_search: String(search || "").trim(),
        p_bands: selectedBands.length > 0 ? selectedBands : null,
        p_cats: selectedCats.length > 0 ? selectedCats : null,
        p_subcats: selectedSubcats.length > 0 ? selectedSubcats : null,
        p_genres: selectedGenres.length > 0 ? selectedGenres : null,
        p_subgenres: selectedSubgenres.length > 0 ? selectedSubgenres : null,
        p_fits: selectedFits.length > 0 ? selectedFits : null,
        p_sizes: null,
        p_limit: PER_PAGE,
        p_offset: page * PER_PAGE
      })
      .then(({ data }) => {
        if (!active) return;
        const rows = Array.isArray(data) ? data : [];
        setProducts(rows);
        setTotal(rows.length > 0 ? Number(rows[0].total_count || rows.length) : 0);
        setLoading(false);
      });
    return () => { active = false; };
  }, [search, selectedBands, selectedCats, selectedSubcats, selectedGenres, selectedSubgenres, selectedFits, page]);

  const openQuickWa = (e, prod) => {
    e.stopPropagation();
    const list = prod.sizes ? String(prod.sizes).split(",").map((s) => s.trim()).filter(Boolean) : [];
    setWaQuick(prod);
    setWaSize(list[0] || "");
    setWaQty(1);
  };

  const openQuickIg = (e, prod) => {
    e.stopPropagation();
    const list = prod.sizes ? String(prod.sizes).split(",").map((s) => s.trim()).filter(Boolean) : [];
    setIgQuick(prod);
    setIgSize(list[0] || "");
    setIgQty(1);
    setIgCopied(false);
  };

  const hasActiveFilters = search || selectedBands.length > 0 || selectedCats.length > 0 || selectedSubcats.length > 0 || selectedGenres.length > 0 || selectedSubgenres.length > 0 || selectedFits.length > 0;
  const fBtn = (active) => `flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-bold transition ${active ? "border-zinc-950 bg-zinc-950 text-yellow-400" : "border-zinc-300 bg-white text-zinc-900 hover:border-zinc-950"}`;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header search={search} setSearch={setSearch} setPage={setPage} />

      <div className="sticky top-0 z-30 border-b border-zinc-200 bg-zinc-100/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-2.5">
          <button onClick={() => setOpenModal("bands")} className={fBtn(selectedBands.length > 0)}>Bands {selectedBands.length > 0 ? `(${selectedBands.length})` : `(${bands.length})`} <ChevronDown className="h-4 w-4 opacity-70" /></button>
          <button onClick={() => setOpenModal("categories")} className={fBtn(selectedCats.length > 0)}>Categories {selectedCats.length > 0 && `(${selectedCats.length})`} <ChevronDown className="h-4 w-4 opacity-70" /></button>
          <button onClick={() => setOpenModal("subcategories")} className={fBtn(selectedSubcats.length > 0)}>Subcategories {selectedSubcats.length > 0 && `(${selectedSubcats.length})`} <ChevronDown className="h-4 w-4 opacity-70" /></button>
          <button onClick={() => setOpenModal("genres")} className={fBtn(selectedGenres.length > 0)}>Genres {selectedGenres.length > 0 && `(${selectedGenres.length})`} <ChevronDown className="h-4 w-4 opacity-70" /></button>
          <button onClick={() => setOpenModal("subgenres")} className={fBtn(selectedSubgenres.length > 0)}>Subgenres {selectedSubgenres.length > 0 && `(${selectedSubgenres.length})`} <ChevronDown className="h-4 w-4 opacity-70" /></button>
          <button onClick={() => setOpenModal("fits")} className={fBtn(selectedFits.length > 0)}>Fit {selectedFits.length > 0 && `(${selectedFits.length})`} <ChevronDown className="h-4 w-4 opacity-70" /></button>
          {hasActiveFilters && (
            <button onClick={() => { setSearch(""); setSelectedBands([]); setSelectedCats([]); setSelectedSubcats([]); setSelectedGenres([]); setSelectedSubgenres([]); setSelectedFits([]); setPage(0); }} className="rounded-lg bg-yellow-400 px-2.5 py-1 text-xs font-black text-zinc-950 hover:bg-yellow-300">Reset all</button>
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
                <div key={p.id} onClick={() => setActiveProduct(p)} className="group flex cursor-pointer flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-3.5 transition-all hover:-translate-y-1 hover:border-zinc-950 hover:shadow-lg">
                  <div>
                    <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-white">
                      {p.image_1 ? <img referrerPolicy="no-referrer" src={p.image_1} alt={p.title} loading="lazy" className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105" /> : <div className="flex h-full w-full items-center justify-center bg-zinc-50 text-xs text-zinc-400">No Image</div>}
                      {(p.subcategory || p.category) && <span className="absolute left-2 top-2 rounded bg-zinc-900/90 px-2 py-0.5 text-[10px] font-bold uppercase text-white">{p.subcategory || p.category}</span>}
                      <button onClick={(e) => { e.stopPropagation(); toggleItem(p); }} title={inWish ? "Remove from Wishlist" : "Add to Wishlist"} className={`absolute right-2 top-2 rounded-full border p-1.5 shadow-sm transition ${inWish ? "border-zinc-950 bg-zinc-950 text-yellow-400" : "border-zinc-300 bg-white/95 text-zinc-950 hover:border-zinc-950"}`}>
                        <Heart className={`h-3.5 w-3.5 ${inWish ? "fill-yellow-400 text-yellow-400" : "fill-zinc-950 text-zinc-950"}`} />
                      </button>
                    </div>
                    <div className="mt-3">
                      <p className="truncate text-base font-black uppercase tracking-wide text-red-600 sm:text-lg">{p.artist || "Official Merch"}</p>
                      <h2 className="mt-0.5 line-clamp-2 text-sm font-medium text-zinc-700">{p.title}</h2>
                    </div>
                  </div>
                  <div className="mt-3 border-t border-zinc-100 pt-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-zinc-500">Order / Inquiry</span>
                      <div className="flex items-center gap-1.5">
                        <button onClick={(e) => openQuickWa(e, p)} title="Order via WhatsApp" className="rounded-full bg-emerald-50 p-1.5 text-emerald-600 transition hover:bg-emerald-600 hover:text-white"><WhatsAppIcon className="h-3.5 w-3.5" /></button>
                        <button onClick={(e) => openQuickIg(e, p)} title="Order via Instagram" className="rounded-full bg-pink-50 p-1.5 text-pink-600 transition hover:bg-pink-600 hover:text-white"><InstagramIcon className="h-3.5 w-3.5" /></button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {total > PER_PAGE && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button disabled={page === 0} onClick={() => { setPage((s) => Math.max(0, s - 1)); window.scrollTo(0, 0); }} className="flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-bold text-zinc-900 disabled:opacity-40"><ChevronLeft className="h-4 w-4" /> Previous</button>
            <span className="text-sm font-semibold text-zinc-600">Page {page + 1} of {Math.ceil(total / PER_PAGE)}</span>
            <button disabled={(page + 1) * PER_PAGE >= total} onClick={() => { setPage((s) => s + 1); window.scrollTo(0, 0); }} className="flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-bold text-zinc-900 disabled:opacity-40">Next <ChevronRight className="h-4 w-4" /></button>
          </div>
        )}
      </main>

      <Footer />
      <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />

      {waQuick && (() => {
        const qSizes = waQuick.sizes ? String(waQuick.sizes).split(",").map((s) => s.trim()).filter(Boolean) : [];
        const subText = (waQuick.subcategory || waQuick.category) ? ` [${waQuick.subcategory || waQuick.category}]` : "";
        const msg = `Hi Moroccan Metal Shop, I'm interested in:\n${waQty}x ${waQuick.artist} - ${waQuick.title}${subText}${waSize ? ` - Size: ${waSize}` : ""}${waQuick.product_code ? ` (${waQuick.product_code})` : ""}`;
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" onClick={() => setWaQuick(null)}>
            <div className="relative w-full max-w-md rounded-2xl border border-zinc-800 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setWaQuick(null)} className="absolute right-4 top-4 rounded-full bg-zinc-950 p-1.5 text-yellow-400"><X className="h-4 w-4" /></button>
              <p className="text-lg font-black uppercase text-red-600">{waQuick.artist}</p>
              <p className="text-sm font-bold text-zinc-700">{waQuick.title}</p>
              {qSizes.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-bold uppercase text-zinc-500">Available Size</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {qSizes.map((sz) => (
                      <button key={sz} onClick={() => setWaSize(sz)} className={`rounded-md border px-3 py-1 text-xs font-bold ${waSize === sz ? "border-zinc-950 bg-zinc-950 text-yellow-400" : "border-zinc-300 bg-white text-zinc-800"}`}>{sz}</button>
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
              <a href={getWhatsAppUrl(msg)} target="_blank" rel="noopener noreferrer" onClick={() => setWaQuick(null)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700"><WhatsAppIcon /> Send via WhatsApp</a>
            </div>
          </div>
        );
      })()}

      {igQuick && (() => {
        const qSizes = igQuick.sizes ? String(igQuick.sizes).split(",").map((s) => s.trim()).filter(Boolean) : [];
        const subText = (igQuick.subcategory || igQuick.category) ? ` [${igQuick.subcategory || igQuick.category}]` : "";
        const msg = `Hi Moroccan Metal Shop, I'm interested in:\n${igQty}x ${igQuick.artist} - ${igQuick.title}${subText}${igSize ? ` - Size: ${igSize}` : ""}${igQuick.product_code ? ` (${igQuick.product_code})` : ""}`;
        const handleIgCopy = async () => {
          try {
            await navigator.clipboard.writeText(msg);
            setIgCopied(true);
            setTimeout(() => { setIgCopied(false); setIgQuick(null); }, 1200);
          } catch {}
        };
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" onClick={() => setIgQuick(null)}>
            <div className="relative w-full max-w-md rounded-2xl border border-zinc-800 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setIgQuick(null)} className="absolute right-4 top-4 rounded-full bg-zinc-950 p-1.5 text-yellow-400">
                <X className="h-4 w-4" />
              </button>
              <p className="text-lg font-black uppercase text-red-600">{igQuick.artist}</p>
              <p className="text-sm font-bold text-zinc-700">{igQuick.title}</p>
              {qSizes.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-bold uppercase text-zinc-500">Available Size</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {qSizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setIgSize(sz)}
                        className={`rounded-md border px-3 py-1 text-xs font-bold ${igSize === sz ? "border-zinc-950 bg-zinc-950 text-yellow-400" : "border-zinc-300 bg-white text-zinc-800"}`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-4">
                <p className="text-xs font-bold uppercase text-zinc-500">Quantity</p>
                <div className="mt-1.5 inline-flex items-center rounded-lg border border-zinc-300">
                  <button onClick={() => setIgQty((q) => Math.max(1, q - 1))} className="px-3.5 py-1 text-sm font-bold">−</button>
                  <span className="px-4 text-sm font-black">{igQty}</span>
                  <button onClick={() => setIgQty((q) => q + 1)} className="px-3.5 py-1 text-sm font-bold">+</button>
                </div>
              </div>
              <a
                href={getInstagramUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleIgCopy}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-3 text-sm font-bold text-white hover:opacity-90"
              >
                <InstagramIcon /> {igCopied ? "Copied! Opening Instagram..." : "Copy Message & Open Instagram"}
              </a>
              <p className="mt-2 text-center text-[11px] text-zinc-500">
                Order text is copied automatically — just paste it in our Instagram DM.
              </p>
            </div>
          </div>
        );
      })()}

      <FilterModal isOpen={openModal === "bands"} title="Bands" options={bands} selected={selectedBands} searchable={true} showAlphabet={true} showTiers={true} onConfirm={(vals) => { setSelectedBands(vals); setPage(0); }} onClose={() => setOpenModal(null)} />
      <FilterModal isOpen={openModal === "categories"} title="Categories" options={availCats} selected={selectedCats} searchable={false} onConfirm={(vals) => { setSelectedCats(vals); setSelectedSubcats([]); setPage(0); }} onClose={() => setOpenModal(null)} />
      <FilterModal isOpen={openModal === "subcategories"} title="Subcategories" options={availSubcats} selected={selectedSubcats} searchable={true} tabs={["ALL", ...availCats]} onConfirm={(vals) => { setSelectedSubcats(vals); setPage(0); }} onClose={() => setOpenModal(null)} />
      <FilterModal isOpen={openModal === "genres"} title="Genres" options={availGenres} selected={selectedGenres} searchable={false} onConfirm={(vals) => { setSelectedGenres(vals); setSelectedSubgenres([]); setPage(0); }} onClose={() => setOpenModal(null)} />
      <FilterModal isOpen={openModal === "subgenres"} title="Subgenres" options={availSubgenres} selected={selectedSubgenres} searchable={true} tabs={["ALL", ...availGenres]} onConfirm={(vals) => { setSelectedSubgenres(vals); setPage(0); }} onClose={() => setOpenModal(null)} />
      <FilterModal isOpen={openModal === "fits"} title="Fit" options={availFits} selected={selectedFits} searchable={false} onConfirm={(vals) => { setSelectedFits(vals); setPage(0); }} onClose={() => setOpenModal(null)} />
    </div>
  );
}
