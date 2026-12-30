import type { Metadata } from "next";
import { Lexend, Open_Sans } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LanguageProvider } from "@/context/LanguageContext";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://visuara.com.mx"),
  title: "Visuara | Email marketing para marcas que quieren crecer",
  description:
    "Estrategia, automatización y análisis de email marketing para conectar marcas con sus clientes e impulsar su crecimiento.",
  icons: {
    icon: "/visuara-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${lexend.variable} ${openSans.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/visuara-logo.svg" type="image/svg+xml" />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <LanguageProvider>
          <ClientBody>
            <SiteHeader />
            {children}
            <SiteFooter />
          </ClientBody>
        </LanguageProvider>
      </body>
    </html>
  );
}