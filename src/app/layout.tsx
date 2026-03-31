import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { generateWebsiteSchema } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Melhores Casinos Online Portugal 2026 | JogarCasinoOnline",
    template: "%s | JogarCasinoOnline",
  },
  description: "Os melhores casinos online em Portugal em 2026. Compare bónus exclusivos, rodadas grátis e encontre o casino perfeito. Depósitos via Multibanco e MB Way.",
  keywords: ["casinos online Portugal", "melhores casinos online", "bónus casino Portugal", "casino online Portugal 2026", "rodadas grátis", "casino com Multibanco", "casino MB Way"],
  authors: [{ name: "JogarCasinoOnline" }],
  creator: "JogarCasinoOnline",
  publisher: "JogarCasinoOnline",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.jogarcasinoonline.com",
    languages: { "pt-PT": "https://www.jogarcasinoonline.com" },
  },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "https://www.jogarcasinoonline.com",
    siteName: "JogarCasinoOnline",
    title: "Melhores Casinos Online Portugal 2026 | JogarCasinoOnline",
    description: "Os melhores casinos online em Portugal em 2026. Compare bónus exclusivos, rodadas grátis e encontre o casino perfeito.",
    images: [{ url: "https://www.jogarcasinoonline.com/images/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Melhores Casinos Online Portugal 2026",
    description: "Compare os melhores casinos online em Portugal. Bónus exclusivos e métodos de pagamento portugueses.",
  },
  other: {
    "google-site-verification": "YOUR_VERIFICATION_CODE",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0a0a1a" />
        {/* Google Ads (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-18020048927" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'AW-18020048927');`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateWebsiteSchema()) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
