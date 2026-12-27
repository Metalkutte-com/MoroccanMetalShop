import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

export async function POST(req) {
  try {
    const { password, rows } = await req.json();
    if (!password || password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Falsches Admin-Passwort" }, { status: 401 });
    }

    const mapped = (rows || [])
      .filter((r) => (r.Artist || r.artist || r.Title || r.title))
      .map((r) => {
        const rawPrice = String(r.Price || r.price || "").replace("€", "").replace(",", ".").trim();
        const parsedPrice = rawPrice && !isNaN(Number(rawPrice)) ? Number(rawPrice) : null;

        return {
          product_code: String(r["Product ID"] || r.product_id || r.product_code || "").trim() || null,
          sku: String(r.SKU || r.sku || "").trim() || null,
          artist: String(r.Artist || r.artist || r.Band || "").trim(),
          title: String(r.Title || r.title || r.Titel || "").trim(),
          category: String(r.Category || r.category || "").trim() || null,
          genre: String(r.Genre || r.genre || "").trim() || null,
          subgenre: String(r.Subgenre || r.subgenre || "").trim() || null,
          gender: String(r.Gender || r.gender || "").trim() || null,
          color: String(r.Color || r.color || "").trim() || null,
          sizes: String(r.Sizes || r.sizes || "").trim() || null,
          price: parsedPrice,
          description: String(r.Description || r.description || "").trim() || null,
          image_1: String(r.Image_1 || r.image_1 || r["Bild 1"] || "").trim() || null,
          image_2: String(r.Image_2 || r.image_2 || r["Bild 2"] || "").trim() || null,
          image_3: String(r.Image_3 || r.image_3 || r["Bild 3"] || "").trim() || null,
          image_4: String(r.Image_4 || r.image_4 || r["Bild 4"] || "").trim() || null,
        };
      });

    if (mapped.length === 0) {
      return NextResponse.json({ error: "Keine gültigen Zeilen gefunden" }, { status: 400 });
    }

    const { error } = await supabase
      .from("products")
      .upsert(mapped, { onConflict: "sku" });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ inserted: mapped.length });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
