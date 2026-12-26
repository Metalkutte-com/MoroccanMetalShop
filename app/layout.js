import "./globals.css";
import { Freckle_Face, Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const boneFont = Freckle_Face({ weight: "400", subsets: ["latin"], variable: "--font-logo" });

export const metadata = {
  title: "MOROCCAN METAL SHOP | Official Band Merchandise",
  description: "Official Licensed Rock & Metal Band Merchandise.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={boneFont.variable}>
      <body className={`${inter.className} bg-white text-zinc-900 antialiased`}>{children}</body>
    </html>
  );
}
