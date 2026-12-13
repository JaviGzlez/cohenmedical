import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/cart";
import MobileActionBar from "@/components/whatsapp-bar";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Cohen Medical · Depósito dental y servicio técnico",
    template: "%s · Cohen Medical",
  },
  description:
    "Aparatología dental de las mejores marcas, servicio técnico propio y consumibles para tu clínica. Stern Weber, Ray Medical, Dexis, Dürr Dental y Cattani.",
  icons: { icon: "/icon.png" },
  openGraph: { siteName: "Cohen Medical", locale: "es_ES", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <MobileActionBar />
          <Reveal />
          <JsonLd />
        </CartProvider>
      </body>
    </html>
  );
}
