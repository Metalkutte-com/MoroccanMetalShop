"use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { Filter, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import Header, { WhatsAppIcon, InstagramIcon, getWhatsAppUrl, getInstagramUrl } from "./Header";
import ProductModal from "./ProductModal";
import FilterModal from "./FilterModal";
import Footer from "./Footer";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

const CATEGORIES = [
  "T-Shirt", "Longsleeve", "Hoodie", "Zipper", "Sweatshirt", "Jacket",
  "Patch", "Backpatch", "Pin", "Cap", "Beanie", "Mug", "Socks", "Bag",
  "Keychain", "Jewelry", "Flag", "Vinyl", "CD", "Cassette", "Collectible"
];

const GENRES = [
  "Heavy Metal", "Thrash Metal", "Death Metal", "Black Metal",
  "Hard Rock / Classic Rock", "Punk / Hardcore", "Doom / Sludge", "Power / Folk Metal"
];

export default function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [bands, setBands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedBands, setSelectedBands] = useState([]);
  const [selectedCats, setSelectedCats] = useState([]);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [openModal, setOpenModal] = useState(null);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [activeProduct, setActiveProduct] = useState(null);
  const PER_PAGE = 48;

  useEffect(() => {
    supabase
      .from("public_products")
      .select("artist")
      .not("artist", "is", null)
      .neq("artist", "")
      .limit(10000)
      .then(({ data }) => {
        if (data) {
          setBands([...new Set(data.map((d) => d.artist.trim()))].sort((a, b) => a.localeCompare(b)));
        }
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
    if (selectedBands.length > 0) q = q.in("artist", selectedBands);
    if (selectedCats.length > 0) q = q.in("category", selectedCats);
    if (selectedGenres.length > 0) {
      q = q.or(selectedGenres.map((g) => `genre.ilike.%${g.split(" ")[0]}%`).join(","));
    }

    q.then(({ data, count }) => {
      setProducts(data || []);
      setTotal(count || 0);
      setLoading(false);
    });
  }, [search, selectedBands, selectedCats, selectedGenres, page]);
