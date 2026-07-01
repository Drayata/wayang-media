import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://wayangmedia.com"),
  title: {
    template: "%s | Wayang Media",
    default: "Wayang Media | Jasa Videografi, Fotografi & Drone Profesional",
  },
  description:
    "Abadikan Momen & Bisnis Anda dari Sudut Terbaik. Layanan videografi premium, fotografi profesional, dan sinematik udara / drone.",
  keywords: [
    "Production House Video",
    "Jasa Dokumentasi Drone",
    "Videografi Profesional",
    "Film Sinematik",
    "Sinematik Udara",
    "Fotografi Komersial",
  ],
  authors: [{ name: "Wayang Media" }],
  creator: "Wayang Media",
  openGraph: {
    title: "Wayang Media | Jasa Videografi, Fotografi & Drone Profesional",
    description: "Abadikan Momen & Bisnis Anda dari Sudut Terbaik. Layanan videografi premium, fotografi profesional, dan sinematik udara / drone.",
    url: "https://wayangmedia.com",
    siteName: "Wayang Media",
    images: [
      {
        url: "/images/og-image.jpg", // Placeholder for actual OG image
        width: 1200,
        height: 630,
        alt: "Wayang Media - Videografi Profesional",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wayang Media | Jasa Videografi, Fotografi & Drone Profesional",
    description: "Abadikan Momen & Bisnis Anda dari Sudut Terbaik. Layanan videografi premium, fotografi profesional, dan sinematik udara / drone.",
    images: ["/images/og-image.jpg"], // Placeholder
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  // JSON-LD structured data for local business / production company
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoProductionCompany",
    name: "Wayang Media",
    image: "https://wayangmedia.com/images/logo.png",
    description:
      "Layanan videografi premium, fotografi profesional, dan sinematik udara.",
    url: "https://wayangmedia.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Cinematic No. 1",
      addressLocality: "Jakarta",
      addressRegion: "DKI Jakarta",
      postalCode: "10000",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -6.2088,
      longitude: 106.8456,
    },
    telephone: "+6281234567890",
    priceRange: "$$",
    sameAs: [
      "https://instagram.com/wayangmedia",
      "https://youtube.com/wayangmedia",
    ],
  };

  return (
    <html lang="id" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <a href="#main-content" className="skip-to-content">
          Langsung ke konten utama
        </a>
        {children}
        {/* Inject JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
