import { createClient } from "@supabase/supabase-js";
import { WhatsAppIcon, InstagramIcon, getWhatsAppUrl, getInstagramUrl } from "../../Header";

export const dynamic = "force-dynamic";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

export default async function CustomerQuotePage({ params }) {
  const { id } = params;

  const { data: quote } = await supabase
    .from("quotes")
    .select("*")
    .eq("id", id)
    .single();

  const isExpired = !quote || new Date(quote.expires_at) < new Date();

  if (isExpired) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-4 text-center text-white">
        <span
          style={{ fontFamily: "var(--font-metal), impact, sans-serif" }}
          className="inline-block -skew-x-6 border-y-2 border-yellow-400/70 px-2 py-0.5 text-2xl uppercase tracking-widest text-yellow-400"
        >
          MOROCCAN METAL SHOP
        </span>
        <h1 className="mt-6 text-xl font-black uppercase text-white">Offer Expired or Not Found</h1>
        <p className="mt-2 max-w-md text-sm text-zinc-400">
          This custom quote link is valid for 30 days and is no longer active. Please contact us again for updated availability and pricing.
        </p>
        <a
          href="/"
          className="mt-6 rounded-xl bg-yellow-400 px-5 py-2.5 text-xs font-black uppercase tracking-wider text-zinc-950 hover:bg-yellow-300"
        >
          Browse Catalog
        </a>
      </div>
    );
  }

  const items = Array.isArray(quote.items) ? quote.items : [];
  const shipping = Number(quote.shipping_cost || 0);
  const total = Number(quote.total_amount || 0);
  const validUntil = new Date(quote.expires_at).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

  const confirmMsg = `Hi Moroccan Metal Shop! I would like to confirm my order from quote #${quote.id.toUpperCase()} (Total: ${total.toFixed(0)} DHs).`;

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900">
      <header className="border-b border-zinc-800 bg-zinc-950 px-4 py-5 text-white">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-2 sm:flex-row">
          <a href="/" className="flex flex-col items-center sm:items-start">
            <span
              style={{ fontFamily: "var(--font-metal), impact, sans-serif" }}
              className="inline-block -skew-x-6 border-y-2 border-yellow-400/70 px-1.5 py-0.5 text-2xl uppercase tracking-widest text-yellow-400"
            >
              MOROCCAN METAL SHOP
            </span>
            <span className="mt-1 text-[11px] uppercase tracking-[0.2em] text-zinc-300">
              100% Official Band Merchandise
            </span>
          </a>
          <div className="text-center sm:text-right">
            <p className="text-xs font-black uppercase tracking-wider text-yellow-400">
              Offer #{quote.id.toUpperCase()}
            </p>
            <p className="text-[11px] text-zinc-400">Valid until {validUntil}</p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8">
        <div className="space-y-3">
          {items.map((it, idx) => (
            <div
              key={idx}
              className={`flex flex-col gap-4 rounded-2xl border bg-white p-4 shadow-sm sm:flex-row sm:items-center ${
                it.outOfStock ? "border-red-200 opacity-75" : "border-zinc-200"
              }`}
            >
              <img
                src={it.image_1 || "/placeholder.png"}
                alt={it.title}
                className="h-24 w-24 shrink-0 rounded-xl border border-zinc-200 bg-white object-contain p-1"
              />

              <div className="min-w-0 flex-1">
                <p className="text-base font-black uppercase text-red-600">{it.artist}</p>
                <p className="text-sm font-bold text-zinc-900">{it.title}</p>
                <div className="mt-1 flex flex-wrap gap-2 text-xs text-zinc-500">
                  {it.subcategory && (
                    <span className="rounded bg-zinc-100 px-2 py-0.5 font-semibold text-zinc-700">
                      {it.subcategory}
                    </span>
                  )}
                  {it.size && (
                    <span className="rounded bg-zinc-100 px-2 py-0.5 font-semibold text-zinc-700">
                      Size: {it.size}
                    </span>
                  )}
                  <span className="rounded bg-zinc-100 px-2 py-0.5 font-semibold text-zinc-700">
                    Qty: {it.qty}
                  </span>
                  <span className="font-mono text-zinc-400">({it.code})</span>
                </div>
              </div>

              <div className="text-left sm:text-right">
                {it.outOfStock ? (
                  <span className="inline-block rounded-lg bg-red-100 px-3 py-1.5 text-xs font-black uppercase text-red-700">
                    Out of stock unfortunately
                  </span>
                ) : (
                  <div>
                    <p className="text-lg font-black text-zinc-950">
                      {Number(it.lineTotal).toFixed(0)} DHs
                    </p>
                    {it.qty > 1 && (
                      <p className="text-[11px] text-zinc-500">
                        {it.qty} × {Number(it.unitPrice).toFixed(0)} DHs
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Zusammenfassung mit Shipping Cost & Total in DHs */}
        <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-zinc-600">
              <span>Shipping Cost</span>
              <span className="font-bold text-zinc-900">{shipping.toFixed(0)} DHs</span>
            </div>
            <div className="flex justify-between border-t border-zinc-200 pt-3 text-lg font-black text-zinc-950">
              <span>Total</span>
              <span>{total.toFixed(0)} DHs</span>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a
              href={getWhatsAppUrl(confirmMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
            >
              <WhatsAppIcon /> Confirm via WhatsApp
            </a>
            <a
              href={getInstagramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-bold text-zinc-900 transition hover:border-zinc-950"
            >
              <InstagramIcon className="h-4 w-4 text-pink-600" /> Message on Instagram
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
