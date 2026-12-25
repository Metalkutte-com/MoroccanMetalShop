import "./globals.css";

export const metadata = {
  title: "MOROCCANMETALSHOP | Official Rock & Metal Merch Catalog",
  description: "Over 50,000 official band t-shirts, patches, vinyl, CDs & merch.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-zinc-900 antialiased">{children}</body>
    </html>
  );
}
