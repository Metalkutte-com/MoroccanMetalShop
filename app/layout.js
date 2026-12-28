import "./globals.css";
import { New_Rocker } from "next/font/google";
import { WishlistProvider } from "./WishlistContext";
import WishlistDrawer from "./WishlistDrawer";

const newRocker = New_Rocker({ weight: "400", subsets: ["latin"] });

export const metadata = {
  title: "Moroccan Metal Shop | Official Metal & Rock Merch",
  description: "Official Band T-Shirts, Hoodies, Patches, Vinyl & CDs in Morocco."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-zinc-900 antialiased" style={{ "--font-metal": newRocker.style.fontFamily }}>
        <WishlistProvider>
          {children}
          <WishlistDrawer />
        </WishlistProvider>
      </body>
    </html>
  );
}
