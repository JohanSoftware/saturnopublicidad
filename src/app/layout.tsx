import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { site } from "@/data/site";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.saturnopublicidad.com"),
  title: {
    default: site.seo.titleDefault,
    template: site.seo.titleTemplate,
  },
  description: site.description,
  keywords: [...site.seo.keywords],
  applicationName: site.name,
  authors: [{ name: site.name }],
  icons: {
    icon: "/images/brand/icon-32.png",
    apple: "/images/brand/icon-512.png",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "https://www.saturnopublicidad.com",
    siteName: site.name,
    title: site.seo.titleDefault,
    description: site.description,
    images: [{ url: site.seo.ogImage, width: 1400, height: 1050 }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.titleDefault,
    description: site.description,
    images: [site.seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${inter.variable}`}
      // El script de abajo agrega la clase "js" al <html> apenas el
      // navegador ejecuta JavaScript (ver globals.css). Eso hace que el
      // className del cliente difiera intencionalmente del que se generó
      // en el servidor; suppressHydrationWarning evita que React reporte
      // ese desajuste esperado como un error de hidratación.
      suppressHydrationWarning
    >
      <head>
        {/*
          Marca el <html> con la clase "js" tan pronto el navegador ejecuta
          JavaScript. Mientras esta clase no exista (JS deshabilitado o
          fallo de carga), las reglas de globals.css fuerzan la visibilidad
          total de cualquier elemento animado con Framer Motion.
        */}
        <Script id="enable-js" strategy="beforeInteractive">
          {`document.documentElement.classList.add('js');`}
        </Script>
      </head>
      <body className="flex min-h-screen flex-col bg-brand-black text-brand-white antialiased">
        <Header />
        <main className="flex-1" style={{ paddingTop: "var(--header-height)" }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
