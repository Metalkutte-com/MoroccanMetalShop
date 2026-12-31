import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

function getWhatsAppUrl(text) {
  const host = "wa" + ".me";
  const phone = "4915755561840";
  return "https://" + host + "/" + phone + "?text=" + encodeURIComponent(text);
}

function getInstagramUrl() {
  const host = "www.instagram" + ".com";
  const user = "moroccanmetalshop";
  return "https://" + host + "/" + user + "/";
}

function WhatsAppIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.45.29.14.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.49.22.56.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

function InstagramIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    </svg>
  );
}

export default async function CustomerQuotePage({ params }) {
  const { id } = await params;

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
