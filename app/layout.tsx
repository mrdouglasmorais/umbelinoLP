import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MetaClicks } from "@/components/MetaClicks";
import { MetaPageViews } from "@/components/MetaPageViews";
import { PrivacyNotice } from "@/components/PrivacyNotice";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const title = "Imóveis de alto padrão em Itapema e região";

export const metadata: Metadata = {
  title: {
    default: `${title} | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Umbelino Imóveis apresenta imóveis de alto padrão em Itapema, Meia Praia e no litoral norte de Santa Catarina. Atendimento direto com Anderson Umbelino, CRECI 10292-J.",
  applicationName: site.name,
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: {
    title: `${title} | ${site.name}`,
    description:
      "Alto padrão em Itapema e região, com atendimento em Meia Praia.",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/media/curve.jpg" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#07090b",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: site.name,
  url: site.official,
  image: "/logo.png",
  telephone: `+${site.phoneE164}`,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua 238, 165, Sala 04",
    addressLocality: "Itapema",
    addressRegion: "SC",
    addressCountry: "BR",
  },
  areaServed: placesServed(),
};

function placesServed() {
  return ["Itapema", "Meia Praia", "Porto Belo", "Bombinhas", "Balneário Camboriú"];
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={sans.variable}>
      <body>
        <Script id="scroll-restoration" strategy="beforeInteractive">
          {`try{if('scrollRestoration' in history)history.scrollRestoration='manual';}catch(e){}`}
        </Script>
        <Script id="meta-pixel" strategy="beforeInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${site.pixelId}');fbq('track','PageView');`}
        </Script>
        <noscript>
          <img
            height={1}
            width={1}
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${site.pixelId}&ev=PageView&noscript=1`}
            alt=""
            draggable={false}
          />
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MetaPageViews />
        <MetaClicks />
        <Header />
        {children}
        <Footer />
        <PrivacyNotice />
      </body>
    </html>
  );
}
