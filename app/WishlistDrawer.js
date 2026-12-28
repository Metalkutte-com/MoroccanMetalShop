"use client";
import { useState } from "react";
import { X, Trash2, Copy, Check } from "lucide-react";
import { useWishlist } from "./WishlistContext";
import { WhatsAppIcon, InstagramIcon, getWhatsAppUrl, getInstagramUrl } from "./Header";

export default function WishlistDrawer() {
  const { items, drawerOpen, setDrawerOpen, updateItem, removeItem, buildOrderMessage } = useWishlist();
  const [copied, setCopied] = useState(false);

  if (!drawerOpen) return null;

  const fullMessage = buildOrderMessage(items);
  const waUrl = getWhatsAppUrl(fullMessage);

  const handleCopyForInsta = async () => {
    try {
      await navigator.clipboard.writeText(fullMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {}
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm" onClick={() => setDrawerOpen(false)}>
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
          <h3 className="text-lg font-black uppercase tracking-wide text-zinc-900">
            Wishlist ({items.reduce((sum, i) => sum + i.quantity, 0)})
          </h3>
          <button onClick={() => setDrawerOpen(false)} className="rounded-full bg-zinc-100 p-2 text-zinc-600 hover:bg-zinc-200">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="py-16 text-center text-sm text-zinc-500">
              Your wishlist is empty. Add items from the catalog to inquire about them together.
            </div>
          ) : (
            items.map((item) => (
              <div key={item.key} className="flex gap-3.5 rounded-xl border border-zinc-200 p-3">
                <img
                  referrerPolicy="no-referrer"
                  src={item.image_1 || "/placeholder.png"}
                  alt={item.title}
                  className="h-20 w-20 shrink-0 rounded-lg border border-zinc-100 object-contain p-1"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="truncate text-xs font-black uppercase text-red-600">{item.artist}</p>
                      <p className="line-clamp-2 text-sm font-bold text-zinc-900">{item.title}</p>
                    </div>
                    <button onClick={() => removeItem(item.key)} title="Remove" className="text-zinc-400 hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <div className="flex items-center rounded-lg border border-zinc-300">
                      <button
                        onClick={() => updateItem(item.key, { quantity: Math.max(1, item.quantity - 1) })}
                        className="px-2.5 py-1 text-xs font-bold text-zinc-700 hover:bg-zinc-100"
                      >
                        −
                      </button>
                      <span className="px-2 text-xs font-bold text-zinc-900">{item.quantity}</span>
                      <button
                        onClick={() => updateItem(item.key, { quantity: item.quantity + 1 })}
                        className="px-2.5 py-1 text-xs font-bold text-zinc-700 hover:bg-zinc-100"
                      >
                        +
                      </button>
                    </div>

                    {item.availableSizes && item.availableSizes.length > 0 && (
                      <select
                        value={item.size}
                        onChange={(e) => updateItem(item.key, { size: e.target.value })}
                        className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1 text-xs font-bold text-zinc-800"
                      >
                        {item.availableSizes.map((sz) => (
                          <option key={sz} value={sz}>Size: {sz}</option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-2.5 border-t border-zinc-200 bg-zinc-50 p-5">
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
            >
              <WhatsAppIcon /> Send Wishlist via WhatsApp
            </a>

            <div className="flex gap-2">
              <button
                onClick={handleCopyForInsta}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-xs font-bold text-zinc-800 hover:bg-zinc-100"
              >
                {copied ? <><Check className="h-4 w-4 text-emerald-600" /> Copied!</> : <><Copy className="h-4 w-4" /> Copy Message</>}
              </button>
              <a
                href={getInstagramUrl()}
                target="_blank"
                rel="noreferrer"
                onClick={handleCopyForInsta}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-3 py-2.5 text-xs font-bold text-white hover:opacity-90"
              >
                <InstagramIcon /> Open Instagram
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
