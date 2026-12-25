import "./globals.css";
import { Creepster } from "next/font/google";

const zombieFont = Creepster({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-zombie",
});

export const metadata = {
  title: "MOROCCAN METAL SHOP | Official Rock & Metal Merchandise",
  description: "100% Official Licensed Band Merchandise, T-Shirts, Patches, Vinyl & CDs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={zombieFont.variable}>
      <body className="bg-white text-zinc-900 antialiased">{children}</body>
    </html>
  );
}
