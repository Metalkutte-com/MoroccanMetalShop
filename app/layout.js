import "./globals.css";

export const metadata = {
  title: "MOROCCAN METAL SHOP | Official Band Merchandise",
  description: "Official Licensed Rock & Metal Band Merchandise.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://googleapis.com" />
        <link rel="preconnect" href="https://gstatic.com" crossOrigin="anonymous" />
        <link href="https://googleapis.com" rel="stylesheet" />
      </head>
      <body className="bg-white text-zinc-900 antialiased">{children}</body>
    </html>
  );
}
