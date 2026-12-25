import { WhatsAppIcon, InstagramIcon } from "./Header";

const WA_LINK = "https://wa.me" + "4915755561840";
const IG_LINK = "https://instagram.com" + "moroccanmetalshop/";

export default function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-red-800 bg-zinc-950 text-zinc-400">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <span style={{ fontFamily: "var(--font-zombie), cursive" }} className="text-2xl tracking-wider text-red-600">
            MOROCCAN <span className="text-white">METAL</span> SHOP
          </span>
          <p className="mt-3 text-sm leading-relaxed">
            Your dedicated source for 100% official licensed band merchandise. Shirts, patches, vinyl and collectibles from Heavy &amp; Thrash to Underground Black &amp; Death Metal.
          </p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">Official Merchandise</h3>
          <p className="mt-3 text-sm leading-relaxed">
            T-Shirts • Longsleeves • Hoodies &amp; Zippers • Battle Jacket Patches • Vinyl LPs &amp; CDs • Accessories
          </p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">Contact &amp; Direct Orders</h3>
          <div className="mt-3 flex flex-col gap-2.5 text-sm">
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-emerald-400 hover:underline">
              <WhatsAppIcon /> WhatsApp: +49 157 55561840
            </a>
            <a href={IG_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-pink-400 hover:underline">
              <InstagramIcon /> Instagram: @moroccanmetalshop
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-zinc-900 py-4 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Moroccan Metal Shop • Official Licensed Band Merchandise
      </div>
    </footer>
  );
}
