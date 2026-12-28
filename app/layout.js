import "./globals.css";
import { Pirata_One } from "next/font/google";
import { WishlistProvider } from "./WishlistContext";
import WishlistDrawer from "./WishlistDrawer";

const pirataOne = Pirata_One({ weight: "400", subsets: ["latin"] });

export const metadata = {
  title: "Moroccan Metal Shop | Official Metal & Rock Merch",
  description: "Official Band T-Shirts, Hoodies, Patches, Vinyl & CDs in Morocco."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-zinc-900 antialiased">
        <WishlistProvider>
          <div style={{ "--font-pirata": pirataOne.style.fontFamily }}>
            {children}
          </div>
          <WishlistDrawer />
        </WishlistProvider>
      </body>
    </html>
  );
}
