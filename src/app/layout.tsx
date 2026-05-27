import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AutoSeleccion Pro | Coches Seleccionados e Importados",
  description:
    "Vehiculos seleccionados, revisados e importados con garantia y asesoramiento personalizado. Importacion profesional desde Alemania.",
  keywords: [
    "coches importados",
    "coches Alemania",
    "vehiculos premium",
    "coches revisados",
    "comprar coche importado",
    "coches segunda mano premium",
    "AutoSeleccion Pro",
    "Volkswagen Golf GTD",
    "Citroen DS3",
    "concesionario online",
  ],
  authors: [{ name: "AutoSeleccion Pro" }],
  openGraph: {
    title: "AutoSeleccion Pro | Coches Seleccionados e Importados",
    description:
      "Vehiculos seleccionados, revisados e importados con garantia y asesoramiento personalizado.",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoSeleccion Pro | Coches Seleccionados e Importados",
    description: "Vehiculos seleccionados, revisados e importados con garantia.",
  },
  icons: { icon: "/autoseleccion-pro-logo.png" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${playfair.variable} ${inter.variable} antialiased`} style={{ fontFamily: "var(--font-inter), sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
