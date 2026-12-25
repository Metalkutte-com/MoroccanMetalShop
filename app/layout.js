import "./globals.css";
import { Metal_Mania, Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const misfitsFont = Metal_Mania({ weight: "400", subsets: ["latin"], variable: "--font-misfits" });

export const metadata = {
  title: "MOROCCAN METAL SHOP | Official Band Merchandise",
  description: "Official Licensed Rock & Metal Band Merchandise.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={misfitsFont.variable}>
      <body className={`${inter.className} bg-white text-zinc-900 antialiased`}>{children}</body>
    </html>
  );
}
