import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

// 👇 HIER DEIN GEWÜNSCHTES PASSWORT EINTRAGEN:
const MEIN_PASSWORT = "Illusion0123456+";

export async function POST(req) {
  try {
    const { password, codes } = await req.json();

    if (!password || String(password).trim() !== MEIN_PASSWORT.trim()) {
      return NextResponse.json({ error: "Wrong password." }, { status: 401 });
    }

    const cleanCodes = Array.isArray(codes)
      ? [...new Set(codes.map((c) => String(c).trim().toUpperCase()).filter(Boolean))]
      : [];

    if (cleanCodes.length === 0) {
      return NextResponse.json({ items: [] });
    }

    const { data, error } = await supabase
      .from("products")
      .select("product_code, sku, artist, title, subcategory, category, sizes, image_1, supplier, cost_price")
      .in("product_code", cleanCodes);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ items: data || [] });
  } catch (err) {
    return NextResponse.json({ error: err.message || "Server error" }, { status: 500 });
  }
}
