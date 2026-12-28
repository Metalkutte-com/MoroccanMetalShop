"use client";
import { useState } from "react";
import { X, Trash2, Copy, Check, Plus } from "lucide-react";
import { useWishlist } from "./WishlistContext";
import { WhatsAppIcon, InstagramIcon, getWhatsAppUrl, getInstagramUrl } from "./Header";

export default function WishlistDrawer() {
  const { items, drawerOpen, setDrawerOpen, addAnotherSize, updateItem, removeItem, buildOrderMessage } = useWishlist();
  const [copied, setCopied] = useState(false);

  if (!drawerOpen) return null;

  const fullMessage = buildOrderMessage(items);
  const waUrl = getWhatsAppUrl(fullMessage);

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(fullMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {}
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm" onClick={() => setDrawerOpen(false)}>
      <div className="flex h-full w-full max-w-md flex-col border-l border-zinc-800 bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between bg-zinc-950 px-5 py-4 text-white">
          <h3 className="text-base font-black uppercase tracking-wide text-yellow-400">
            Wishlist ({items.reduce((sum, i) => sum + i.quantity, 0)})
          </h3>
          <button onClick={() => setDrawerOpen(false)} className="rounded-full bg-zinc-800 p-1.5 text-zinc-300 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="py-16 text-center text-sm text-zinc-500">
              Your wishlist is empty. Add items from the catalog to inquire about them together.
            </div>
          ) : (
            items.map((item) => (
              <div key={item.key} className="flex gap-3 rounded-xl border border-zinc-200 p-3">
                <img referrerPolicy="no-referrer" src={item.image_1 || "/placeholder.png"} alt={item.title} className="h-20 w-20 shrink-0 rounded-lg border border-zinc-100 object-contain p-1" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="truncate text-xs font-black uppercase text-zinc-950">{item.artist}</p>
                      <p className="line-clamp-2 text-sm font-semibold text-zinc-700">{item.title}</p>
                    </div>
                    <button onClick={() => removeItem(item.key)} title="Remove" className="text-zinc-400 hover:text-zinc-950">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <div className="flex items-center rounded-lg border border-zinc-300">
                      <button onClick={() => updateItem(item.key, { quantity: Math.max(1, item.quantity - 1) })} className="px-2.5 py-1 text-xs font-bold hover:bg-zinc-100">−</button>
                      <span className="px-2 text-xs font-black text-zinc-950">{item.quantity}</span>
                      <button onClick={() => updateItem(item.key, { quantity: item.quantity + 1 })} className="px-2.5 py-1 text-xs font-bold hover:bg-zinc-100">+</button>
                    </div>

                    {item.availableSizes && item.availableSizes.length > 0 && (
                      <>
                        <select value={item.size} onChange={(e) => updateItem(item.key, { size: e.target.value })} className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1 text-xs font-bold text-zinc-900">
                          {item.availableSizes.map((sz) => (
                            <option key={sz} value={sz}>Size: {sz}</option>
                          ))}
                        </select>
                        {item.availableSizes.length > 1 && (
                          <button onClick={() => addAnotherSize(item)} className="inline-flex items-center gap-0.5 rounded-lg border border-zinc-300 bg-zinc-50 px-2 py-1 text-[11px] font-bold text-zinc-800 hover:border-zinc-950">
                            <Plus className="h-3 w-3" /> Size
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-2.5 border-t border-zinc-200 bg-zinc-100 p-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
            >
              <WhatsAppIcon /> Order Wishlist via WhatsApp
            </a>

            <a
              href={getInstagramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCopyOrder}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-xs font-bold text-zinc-900 transition hover:border-zinc-950"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" /> Copied! Opening Instagram...
                </>
              ) : (
                <>
                  <InstagramIcon className="h-4 w-4 text-pink-600" /> Copy Wishlist &amp; Open Instagram
                </>
              )}
            </a>

            <p className="text-center text-[11px] text-zinc-500">
              For Instagram: wishlist text is copied automatically — just paste it in DM.
            </p>
          </div>
        )}


            <div className="grid grid-cols-2 gap-2">
              <button onClick={handleCopyOrder} className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-xs font-bold text-zinc-900 hover:border-zinc-950">
                {copied ? <><Check className="h-4 w-4 text-emerald-600" /> Copied!</> : <><Copy className="h-4 w-4" /> Copy Order Message</>}
              </button>
              <a href={getInstagramUrl()} target="_blank" rel="noopener noreferrer" onClick={handleCopyOrder} className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-3 py-2.5 text-xs font-bold text-white hover:opacity-90">
                <InstagramIcon /> Send via Instagram
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
