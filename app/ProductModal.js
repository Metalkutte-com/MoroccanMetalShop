"use client";
import { useState, useEffect } from "react";
import { X, ZoomIn, Heart, Check, Copy } from "lucide-react";
import { WhatsAppIcon, InstagramIcon, getWhatsAppUrl, getInstagramUrl } from "./Header";
import { useWishlist } from "./WishlistContext";

export default function ProductModal({ product, onClose }) {
  const { addItem } = useWishlist();
  const [imgIdx, setImgIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const sizeList = product?.sizes ? String(product.sizes).split(",").map((s) => s.trim()).filter(Boolean) : [];

  useEffect(() => {
    if (product) {
      setImgIdx(0);
      setZoomed(false);
      setQuantity(1);
      setAddedFeedback(false);
      setCopiedMsg(false);
      const list = product.sizes ? String(product.sizes).split(",").map((s) => s.trim()).filter(Boolean) : [];
      setSelectedSize(list[0] || "");
    }
  }, [product]);

  if (!product) return null;

  const images = [product.image_1, product.image_2, product.image_3, product.image_4].filter((u) => u && u.startsWith("http"));
  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  const sizeText = selectedSize ? ` - Size: ${selectedSize}` : "";
  const idText = product.product_code ? ` (${product.product_code})` : "";
  const orderMsg = `Hi Moroccan Metal Shop, I'm interested in:\n${quantity}x ${product.artist} - ${product.title}${sizeText}${idText}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(orderMsg);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 3000);
    } catch {}
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute right-4 top-4 z-10 rounded-full bg-zinc-100 p-2 text-zinc-600 hover:bg-zinc-200"><X className="h-5 w-5" /></button>

        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div onMouseEnter={() => setZoomed(true)} onMouseLeave={() => setZoomed(false)} onMouseMove={handleMove} onClick={() => setZoomed(!zoomed)} className="relative aspect-square w-full cursor-zoom-in overflow-hidden rounded-xl border border-zinc-200 bg-white p-2">
              <img referrerPolicy="no-referrer" src={images[imgIdx] || product.image_1} alt={product.title} style={zoomed ? { transformOrigin: `${pos.x}% ${pos.y}%`, transform: "scale(2.4)" } : {}} className="h-full w-full object-contain transition-transform duration-150 ease-out" />
              {!zoomed && <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-zinc-900/80 px-2.5 py-1 text-[11px] font-medium text-white"><ZoomIn className="h-3.5 w-3.5" /> Hover to zoom</span>}
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex gap-2">
                {images.map((img, i) => (
                  <button key={i} onClick={() => { setImgIdx(i); setZoomed(false); }} className={`h-16 w-16 overflow-hidden rounded-lg border-2 bg-white p-1 ${imgIdx === i ? "border-red-600" : "border-zinc-200"}`}>
                    <img referrerPolicy="no-referrer" src={img} alt="" className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <p className="text-2xl font-black uppercase tracking-wide text-red-600 sm:text-3xl">{product.artist}</p>
              <h2 className="mt-1 text-xl font-bold text-zinc-900">{product.title}</h2>
              {product.price && <p className="mt-2 text-2xl font-black text-zinc-950">{Number(product.price).toFixed(2)} €</p>}

              <div className="mt-5 space-y-4">
                {sizeList.length > 0 && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">Size</p>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {sizeList.map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setSelectedSize(sz)}
                          className={`min-w-[44px] rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                            selectedSize === sz
                              ? "border-zinc-950 bg-zinc-950 text-white"
                              : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-950"
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">Quantity</p>
                  <div className="mt-1.5 inline-flex items-center rounded-lg border border-zinc-300 bg-white">
                    <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="px-3.5 py-1.5 text-sm font-bold text-zinc-700 hover:bg-zinc-100">−</button>
                    <span className="px-4 text-sm font-black text-zinc-950">{quantity}</span>
                    <button onClick={() => setQuantity((q) => q + 1)} className="px-3.5 py-1.5 text-sm font-bold text-zinc-700 hover:bg-zinc-100">+</button>
                  </div>
                </div>

                <button
                  onClick={() => {
                    addItem(product, selectedSize, quantity);
                    setAddedFeedback(true);
                    setTimeout(() => setAddedFeedback(false), 2000);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-zinc-800"
                >
                  {addedFeedback ? (
                    <><Check className="h-4 w-4 text-emerald-400" /> Added to Wishlist</>
                  ) : (
                    <><Heart className="h-4 w-4 fill-white text-white" /> Add to Wishlist</>
                  )}
                </button>

                <div className="space-y-2.5 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                    Direct Order
                  </p>

                  <a
                    href={getWhatsAppUrl(orderMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700"
                  >
                    <WhatsAppIcon /> Order via WhatsApp
                  </a>

                  <a
                    href={getInstagramUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleCopyMessage}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-xs font-bold text-zinc-900 transition hover:border-zinc-950"
                  >
                    {copiedMsg ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600" /> Copied! Opening Instagram...
                      </>
                    ) : (
                      <>
                        <InstagramIcon className="h-4 w-4 text-pink-600" /> Copy Message &amp; Open Instagram
                      </>
                    )}
                  </a>

                  <p className="text-center text-[11px] text-zinc-500">
                    For Instagram: order text is copied automatically — just paste it in DM.
                  </p>
                </div>


                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    <a
                      href={getWhatsAppUrl(orderMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700"
                    >
                      <WhatsAppIcon /> WhatsApp
                    </a>
                    <a
                      href={getInstagramUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-xs font-bold text-zinc-900 transition hover:border-zinc-950"
                    >
                      <InstagramIcon className="h-4 w-4 text-pink-600" /> Instagram
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-1.5 border-y border-zinc-200 py-3.5 text-sm">
                {product.category && <div className="flex justify-between"><span className="text-zinc-500">Category:</span><span className="font-bold">{product.category}</span></div>}
                {product.subcategory && <div className="flex justify-between"><span className="text-zinc-500">Subcategory:</span><span className="font-bold">{product.subcategory}</span></div>}
                {product.gender && <div className="flex justify-between"><span className="text-zinc-500">Fit:</span><span className="font-bold">{product.gender}</span></div>}
                {product.genre && <div className="flex justify-between"><span className="text-zinc-500">Genre:</span><span className="font-bold">{product.genre}</span></div>}
                {product.subgenre && <div className="flex justify-between"><span className="text-zinc-500">Subgenre:</span><span className="font-bold">{product.subgenre}</span></div>}
                {product.color && <div className="flex justify-between"><span className="text-zinc-500">Color:</span><span className="font-bold">{product.color}</span></div>}
              </div>

              {product.description && (
                <div className="mt-4">
                  <p className="text-xs font-bold uppercase text-zinc-400">Description</p>
                  <p className="mt-1 whitespace-pre-line text-sm text-zinc-700">{product.description}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
