"use client";
import { useState, useEffect } from "react";
import { Search, Copy, Check, Lock, XCircle, Link2, ExternalLink } from "lucide-react";

export default function QuoteToolPage() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [rawInput, setRawInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [creatingLink, setCreatingLink] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [items, setItems] = useState([]);
  const [shippingCost, setShippingCost] = useState("0");
  const [generatedUrl, setGeneratedUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const parseCustomerLines = (text) => {
    const lines = String(text || "")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const parsed = [];
    for (const line of lines) {
      const codeMatch = line.toUpperCase().match(/\(([A-Z]{1,4}\d{1,8})\)|\b([A-Z]{1,4}\d{1,8})\b/);
      if (!codeMatch) continue;
      const code = codeMatch[1] || codeMatch[2];
      const qtyMatch = line.match(/(\d+)\s*x\b/i);
      const sizeMatch = line.match(/Size:\s*([A-Za-z0-9]+)/i);

      parsed.push({
        code,
        qty: qtyMatch ? qtyMatch[1] : "1",
        size: sizeMatch ? sizeMatch[1].toUpperCase() : ""
      });
    }
    return parsed;
  };

  const loadFromText = async (textToParse, pwd = password) => {
    setErrorMsg("");
    setGeneratedUrl("");
    setCopied(false);

    const entries = parseCustomerLines(textToParse);
    if (entries.length === 0) {
      setItems([]);
      return;
    }

    if (!pwd.trim()) {
      setErrorMsg("Please enter your password first, then paste the message.");
      return;
    }

    const uniqueCodes = [...new Set(entries.map((e) => e.code))];
    setLoading(true);

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "lookup", password: pwd, codes: uniqueCodes })
      });
      const json = await res.json();

      if (!res.ok) {
        setErrorMsg(json.error || "Wrong password.");
        setLoading(false);
        return;
      }

      setUnlocked(true);
      const foundMap = new Map((json.items || []).map((d) => [String(d.product_code).toUpperCase(), d]));

      const built = entries.map((entry) => {
        const prod = foundMap.get(entry.code);
        return {
          code: entry.code,
          found: Boolean(prod),
          product: prod || {
            artist: "Not Found",
            title: entry.code,
            subcategory: "",
            image_1: "",
            supplier: "-",
            cost_price: "-"
          },
          qty: entry.qty,
          size: entry.size,
          sellPrice: "",
          outOfStock: false
        };
      });

      setItems(built);
    } catch (err) {
      setErrorMsg(err.message || "Connection error");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!rawInput.trim() || !password.trim()) return;
    const timer = setTimeout(() => {
      loadFromText(rawInput, password);
    }, 350);
    return () => clearTimeout(timer);
  }, [rawInput, password]);

  const handleFetch = (e) => {
    e.preventDefault();
    loadFromText(rawInput, password);
  };

  const updateRow = (idx, changes) => {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, ...changes } : it)));
    setGeneratedUrl("");
    setCopied(false);
  };

  const itemsSubtotal = items.reduce((sum, it) => {
    if (it.outOfStock) return sum;
    const p = parseFloat(String(it.sellPrice || "0").replace(",", ".")) || 0;
    const q = parseInt(it.qty || "1", 10) || 1;
    return sum + p * q;
  }, 0);

  const shipNum = parseFloat(String(shippingCost || "0").replace(",", ".")) || 0;
  const grandTotal = itemsSubtotal + shipNum;

  const handleCreateLink = async () => {
    setCreatingLink(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_quote",
          password,
          items,
          shippingCost: shipNum
        })
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || "Error creating quote link.");
      } else {
        const url = `${window.location.origin}/q/${json.slug}`;
        setGeneratedUrl(url);
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      }
    } catch (err) {
      setErrorMsg(err.message || "Connection error");
    }
    setCreatingLink(false);
  };
  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-8 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between border-b border-zinc-800 pb-4">
          <div>
            <h1 className="text-xl font-black uppercase tracking-wider text-yellow-400">
              Moroccan Metal Shop — Quote Builder
            </h1>
            <p className="text-xs text-zinc-400">
              Paste customer order message, set prices in DHs, and generate a 30-day customer offer link.
            </p>
          </div>
          <a href="/" className="rounded-lg border border-zinc-700 px-3 py-1.5 text-xs font-bold text-zinc-300 hover:border-yellow-400">
            ← Back to Shop
          </a>
        </div>

        <form onSubmit={handleFetch} className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
          {!unlocked && (
            <div>
              <label className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase text-zinc-400">
                <Lock className="h-3.5 w-3.5 text-yellow-400" /> Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
                className="w-full max-w-xs rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2 text-sm text-white focus:border-yellow-400 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-zinc-400">
              Paste Customer Message or Product IDs
            </label>
            <textarea
              rows={4}
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              placeholder="Paste the full WhatsApp/Instagram message here..."
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 p-3 text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
            />
          </div>

          {errorMsg && <p className="text-xs font-bold text-red-400">{errorMsg}</p>}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-5 py-2.5 text-sm font-black uppercase text-zinc-950 transition hover:bg-yellow-300 disabled:opacity-50"
          >
            <Search className="h-4 w-4" /> {loading ? "Loading..." : "Load Products"}
          </button>
        </form>

        {items.length > 0 && (
          <div className="mt-8 space-y-4">
            {items.map((it, idx) => (
              <div key={it.code + idx} className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-950 px-4 py-2 text-xs">
                  <span className="font-bold uppercase text-zinc-400">
                    Supplier: <span className="text-yellow-400">{it.product.supplier || "N/A"}</span>
                  </span>
                  <span className="font-bold uppercase text-zinc-400">
                    Cost Price (EK): <span className="text-emerald-400">{it.product.cost_price ? `${it.product.cost_price} €` : "N/A"}</span>
                  </span>
                  <span className="font-mono text-zinc-500">{it.code}</span>
                </div>

                <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                  <img
                    src={it.product.image_1 || "/placeholder.png"}
                    alt={it.product.title}
                    className="h-24 w-24 shrink-0 rounded-xl border border-zinc-700 bg-white object-contain p-1"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-base font-black uppercase text-red-500">{it.product.artist}</p>
                    <p className="text-sm font-bold text-white">{it.product.title}</p>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      {it.product.subcategory || it.product.category}
                      {it.size ? ` • Size: ${it.size}` : ""}
                      {it.qty ? ` • Qty: ${it.qty}` : ""}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 sm:w-56">
                    <div className="relative">
                      <input
                        type="number"
                        step="any"
                        disabled={it.outOfStock}
                        value={it.sellPrice}
                        onChange={(e) => updateRow(idx, { sellPrice: e.target.value })}
                        placeholder="Unit price"
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-950 py-2 pl-3 pr-12 text-sm font-bold text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none disabled:opacity-40"
                      />
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-black text-yellow-400">
                        DHs
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => updateRow(idx, { outOfStock: !it.outOfStock })}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                        it.outOfStock
                          ? "border-red-500 bg-red-600 text-white"
                          : "border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-red-500"
                      }`}
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      {it.outOfStock ? "Out of stock (active)" : "Mark Out of Stock"}
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Shipping Cost, Total & 30-Tage-Link generieren */}
            <div className="rounded-2xl border border-yellow-400/40 bg-zinc-900 p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="w-full sm:w-56">
                  <label className="mb-1 block text-xs font-bold uppercase text-zinc-400">
                    Shipping Cost (DHs)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="any"
                      value={shippingCost}
                      onChange={(e) => {
                        setShippingCost(e.target.value);
                        setGeneratedUrl("");
                      }}
                      className="w-full rounded-xl border border-zinc-700 bg-zinc-950 py-2 pl-3 pr-12 text-sm font-bold text-white focus:border-yellow-400 focus:outline-none"
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-black text-yellow-400">
                      DHs
                    </span>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-xs uppercase text-zinc-400">Total Offer Amount</p>
                  <p className="text-2xl font-black text-yellow-400">{grandTotal.toFixed(0)} DHs</p>
                </div>
              </div>

              <button
                type="button"
                disabled={creatingLink}
                onClick={handleCreateLink}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-black uppercase text-white transition hover:bg-emerald-500 disabled:opacity-50"
              >
                <Link2 className="h-4 w-4" />
                {creatingLink ? "Creating 30-Day Quote Link..." : "Generate 30-Day Customer Link & Copy"}
              </button>

              {generatedUrl && (
                <div className="mt-4 flex flex-col gap-2 rounded-xl border border-emerald-500/40 bg-zinc-950 p-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <span className="truncate font-mono text-xs text-emerald-400">{generatedUrl}</span>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={async () => {
                        await navigator.clipboard.writeText(generatedUrl);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2500);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-zinc-700"
                    >
                      {copied ? <><Check className="h-3.5 w-3.5 text-emerald-400" /> Copied!</> : <><Copy className="h-3.5 w-3.5" /> Copy</>}
                    </button>
                    <a
                      href={generatedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-yellow-400 px-3 py-1.5 text-xs font-bold text-zinc-950 hover:bg-yellow-300"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Open
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
