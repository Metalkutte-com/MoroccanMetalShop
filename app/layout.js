import "./globals.css";
import { Metal_Mania } from "next/font/google";
import { WishlistProvider } from "./WishlistContext";
import WishlistDrawer from "./WishlistDrawer";

const metalMania = Metal_Mania({ weight: "400", subsets: ["latin"] });

export const metadata = {
  title: "Moroccan Metal Shop | Official Metal & Rock Merch",
  description: "Official Band T-Shirts, Hoodies, Patches, Vinyl & CDs in Morocco."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-zinc-900 antialiased" style={{ "--font-metal": metalMania.style.fontFamily }}>
        <WishlistProvider>
          {children}
          <WishlistDrawer />
        </WishlistProvider>
      </body>
    </html>
  );
}
