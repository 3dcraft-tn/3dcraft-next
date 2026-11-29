import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "3D Craft Tunisie - Impression 3D & Modélisation CAD",
  description: "Atelier professionnel d'impression 3D FDM & résine, prototypage rapide et fabrication sur mesure en Tunisie. Livraison rapide dans tous les gouvernorats.",
  icons: {
    icon: "/assets/icon.png",
    apple: "/assets/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="icon" href="/assets/icon.png" />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-emerald-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
