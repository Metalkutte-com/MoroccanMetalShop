import "./globals.css";
import { Freckle_Face, Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
export const logoFont = Freckle_Face({ weight: "400", subsets: ["latin"] });

export const metadata = {
  title: "MOROCCAN METAL SHOP | Official Band Merchandise",
  description: "Official Licensed Rock & Metal Band Merchandise.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-zinc-900 antialiased`}>{children}</body>
    </html>
  );
}
