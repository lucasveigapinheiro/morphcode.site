import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Schibsted_Grotesk, JetBrains_Mono, Unbounded, Doto } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import ConversionTracking from "@/components/ConversionTracking";
import MetaPixel from "@/components/MetaPixel";
import TikTokPixel from "@/components/TikTokPixel";
import { Analytics } from "@vercel/analytics/next";
import { jsonLd, siteUrl } from "@/lib/site";
import { PHONE } from "@/lib/whatsapp";

const sans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const display = Schibsted_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

// Y2K / cibercore: letra larga cromada no hero e matriz de pontos (visor LCD) nos rótulos
const y2k = Unbounded({
  variable: "--font-y2k",
  subsets: ["latin"],
  weight: ["500", "800"],
});

const lcd = Doto({
  variable: "--font-lcd",
  subsets: ["latin"],
  weight: ["600", "800"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const title = "Criação de Sites em São Bernardo do Campo | Morph Code";
const description =
  "Criação de sites sob medida para o seu negócio aparecer no Google e receber orçamentos pelo WhatsApp. No ar em cerca de 7 dias. Atendemos todo o Brasil.";

// Dados da empresa para o Google e para assistentes de IA: quem é, o que faz, onde atende e como falar.
const empresa = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#empresa`,
      name: "Morph Code",
      description,
      url: siteUrl,
      logo: `${siteUrl}/logo.jpeg`,
      image: `${siteUrl}/logo.jpeg`,
      telephone: `+${PHONE}`,
      email: "morphcode.dev@gmail.com",
      address: { "@type": "PostalAddress", addressLocality: "São Bernardo do Campo", addressRegion: "SP", addressCountry: "BR" },
      sameAs: ["https://www.instagram.com/morphcode.dev"],
      areaServed: { "@type": "Country", name: "Brasil" },
      priceRange: "$$",
      knowsAbout: ["Criação de sites", "Landing pages", "SEO local", "Sistemas web sob medida", "Integração com WhatsApp"],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: `+${PHONE}`,
        contactType: "sales",
        availableLanguage: "Portuguese",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços",
        itemListElement: [
          "Site institucional sob medida",
          "Landing page para receber orçamentos pelo WhatsApp",
          "SEO local para aparecer no Google",
          "Sistemas web sob medida (agenda, ordens de serviço, painel de gestão)",
          "Morph Clínica, sistema para clínicas de estética",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#site`,
      url: siteUrl,
      name: "Morph Code",
      inLanguage: "pt-BR",
      publisher: { "@id": `${siteUrl}/#empresa` },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Morph Code",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  twitter: { card: "summary_large_image", title, description },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Morph Code",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${sans.variable} ${display.variable} ${mono.variable} ${y2k.variable} ${lcd.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-lima focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-tinta"
        >
          Ir para o conteúdo
        </a>
        <MotionProvider>{children}</MotionProvider>
        <ConversionTracking />
        <MetaPixel />
        <TikTokPixel />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(empresa)} />
      </body>
    </html>
  );
}
