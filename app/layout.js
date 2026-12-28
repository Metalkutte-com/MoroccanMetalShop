import "./globals.css";
import { WishlistProvider } from "./WishlistContext";
import WishlistDrawer from "./WishlistDrawer";

export const metadata = {
  title: "Moroccan Metal Shop | Official Metal & Rock Merch",
  description: "Official Band T-Shirts, Hoodies, Patches, Vinyl & CDs in Morocco."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-zinc-900 antialiased">
        <WishlistProvider>
          {children}
          <WishlistDrawer />
        </WishlistProvider>
      </body>
    </html>
  );
}
