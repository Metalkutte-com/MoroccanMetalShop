import { WhatsAppIcon, InstagramIcon, getWhatsAppUrl, getInstagramUrl } from "./Header";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-400">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 md:grid-cols-2 md:items-center">
        <div>
          <p
            style={{ fontFamily: "var(--font-metal), impact, sans-serif" }}
            className="inline-block -skew-x-6 whitespace-nowrap border-y-2 border-yellow-400/70 px-1.5 py-0.5 text-2xl uppercase tracking-widest text-yellow-400 sm:text-3xl"
          >
            MOROCCAN METAL SHOP
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
            Official Rock & Metal merchandise, band shirts, hoodies, patches, vinyl records and CDs. Contact us directly via WhatsApp or Instagram for orders and availability.
          </p>
        </div>

        <div className="flex flex-col md:items-end md:text-right">
          <h4 className="text-xs font-bold uppercase tracking-wider text-yellow-400">
            Direct Order & Contact
          </h4>
          <div className="mt-3 flex flex-wrap gap-2.5 md:justify-end">
            <a
              href={getWhatsAppUrl("Hi Moroccan Metal Shop, I have a question about an item.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-500"
            >
              <WhatsAppIcon /> WhatsApp (+49 157 55561840)
            </a>
            <a
              href={getInstagramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2.5 text-xs font-bold text-white transition hover:opacity-90"
            >
              <InstagramIcon /> @moroccanmetalshop
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-900 py-4 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Moroccan Metal Shop. All rights reserved.
      </div>
    </footer>
  );
}
