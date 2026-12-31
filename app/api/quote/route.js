import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

// 👇 HIER WIEDER DEIN PASSWORT EINTRAGEN:
const MEIN_PASSWORT = "DEIN_PASSWORT_HIER";

export async function POST(req) {
  try {
    const body = await req.json();
    const { action = "lookup", password, codes, items, shippingCost } = body;

    if (!password || String(password).trim() !== MEIN_PASSWORT.trim()) {
      return NextResponse.json({ error: "Wrong password." }, { status: 401 });
    }

    // 1. Abgelaufene Angebote (> 30 Tage) nebenbei automatisch aus der Datenbank löschen
    await supabase.from("quotes").delete().lt("expires_at", new Date().toISOString());

    // 2. Kunden-Angebot speichern & 30-Tage-Link erstellen
    if (action === "create_quote") {
      const slug = crypto.randomBytes(5).toString("hex"); // z.B. a4f9c210e8 (neutral, kein Hinweis auf Admin)
      const shipNum = parseFloat(String(shippingCost || "0").replace(",", ".")) || 0;

      const cleanItems = (items || []).map((it) => {
        const unitPrice = parseFloat(String(it.sellPrice || "0").replace(",", ".")) || 0;
        const qtyNum = parseInt(it.qty || "1", 10) || 1;
        return {
          code: it.code,
          artist: it.product.artist,
          title: it.product.title,
          subcategory: it.product.subcategory || it.product.category || "",
          image_1: it.product.image_1 || "",
          size: it.size || "",
          qty: qtyNum,
          unitPrice,
          lineTotal: it.outOfStock ? 0 : unitPrice * qtyNum,
          outOfStock: Boolean(it.outOfStock)
        };
      });

      const itemsSum = cleanItems.reduce((sum, x) => sum + (x.outOfStock ? 0 : x.lineTotal), 0);
      const totalAmount = itemsSum + shipNum;

      const { error } = await supabase.from("quotes").insert({
        id: slug,
        items: cleanItems,
        shipping_cost: shipNum,
        total_amount: totalAmount
      });

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json({ slug });
    }

    // 3. Produkte für deine interne Kalkulation abrufen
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
