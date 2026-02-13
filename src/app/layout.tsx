import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Accesorios Mary — Joyería Premium",
  description:
    "Descubre nuestra colección exclusiva de joyas y accesorios de alta calidad. Anillos, collares, pulseras y aretes con acabados premium.",
  keywords: ["joyería", "accesorios", "anillos", "collares", "pulseras", "aretes", "premium"],
  openGraph: {
    title: "Accesorios Mary — Joyería Premium",
    description: "Colección exclusiva de joyas y accesorios de alta calidad",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
        <Toaster
          position="top-right"
          richColors
          toastOptions={{
            style: {
              fontFamily: "var(--font-body)",
            },
          }}
        />
      </body>
    </html>
  );
}
