import type { Metadata } from "next";
import { inter, jetbrainsMono, spaceGrotesk } from "@/lib/fonts";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sceniuslab.com"),
  title: {
    default: "Scenius Lab — Comunidad de Movimiento en CDMX",
    template: "%s | Scenius Lab",
  },
  description:
    "Scenius Lab es una comunidad de artes corporales y cultura del movimiento en la Ciudad de Mexico. Parkour, danza aerea, trampolin, breaking, yoga y mas.",
  keywords: [
    "parkour CDMX",
    "danza aerea ciudad de mexico",
    "clases de trampolin benito juarez",
    "yoga del valle",
    "breaking CDMX",
    "comunidad de movimiento",
    "artes corporales mexico",
    "Moon Spot",
    "Scenius Lab",
  ],
  authors: [{ name: "Scenius Lab AC" }],
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://sceniuslab.com",
    siteName: "Scenius Lab",
    title: "Scenius Lab — Comunidad de Movimiento en CDMX",
    description:
      "Comunidad de artes corporales y cultura del movimiento en la Ciudad de Mexico. Parkour, danza aerea, trampolin, breaking, yoga y mas.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scenius Lab — Comunidad de Movimiento en CDMX",
    description:
      "Comunidad de artes corporales y cultura del movimiento en la Ciudad de Mexico.",
  },
  other: {
    "geo.region": "MX-CMX",
    "geo.placename": "Benito Juarez, Ciudad de Mexico",
    "geo.position": "19.3712;-99.1568",
    ICBM: "19.3712, -99.1568",
  },
};

// JSON-LD structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "Scenius Lab AC",
  description:
    "Comunidad de artes corporales y cultura del movimiento en CDMX. Parkour, danza aerea, trampolin, breaking, yoga, pilates, salsa y cumbia.",
  url: "https://sceniuslab.com",
  telephone: "+525512345678",
  email: "contact@sceniuslab.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "General Manuel Rincon 103",
    addressLocality: "Ciudad de Mexico",
    addressRegion: "CDMX",
    postalCode: "03340",
    addressCountry: "MX",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.3712,
    longitude: -99.1568,
  },
  areaServed: [
    "Benito Juarez",
    "Del Valle",
    "Narvarte",
    "Portales",
    "Coyoacan",
    "Mixcoac",
    "Noche Buena",
  ],
  priceRange: "$150-375 MXN",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-MX"
      className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-scenius-950 text-white">
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
