import "./globals.css";

export const metadata = {
  title: "MOROCCANMETALSHOP | Official Rock & Metal Merch Katalog",
  description: "Über 50.000 offizielle Band-Shirts, Patches, Vinyls, CDs & Merch.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body className="bg-white text-zinc-900 antialiased">{children}</body>
    </html>
  );
}
