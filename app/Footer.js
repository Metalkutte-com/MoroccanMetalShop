import { WhatsAppIcon, InstagramIcon, getWhatsAppUrl, getInstagramUrl } from "./Header";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-800 bg-zinc-950 text-zinc-400">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p
            style={{ fontFamily: "var(--font-misfits), cursive", textShadow: "0 0 10px rgba(234, 179, 8, 0.45)" }}
            className="text-2xl uppercase tracking-widest text-yellow-400"
          >
            MOROCCAN METAL SHOP
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            Your dedicated source for licensed rock &amp; metal band merchandise. T-shirts, longsleeves, hoodies, zippers, patches, vinyl and collectibles.
          </p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">Categories</h3>
          <p className="mt-3 text-sm leading-relaxed">
            T-Shirts • Longsleeves • Hoodies &amp; Zippers • Jackets • Battle Jacket Patches • Vinyl LPs &amp; CDs • Accessories
          </p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">Contact &amp; Direct Orders</h3>
          <div className="mt-3 flex flex-col gap-2.5 text-sm">
            <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-emerald-400 hover:underline">
              <WhatsAppIcon /> WhatsApp: +49 157 55561840
            </a>
            <a href={getInstagramUrl()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-pink-400 hover:underline">
              <InstagramIcon /> Instagram: @moroccanmetalshop
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-zinc-900 py-4 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Moroccan Metal Shop
      </div>
    </footer>
  );
}
