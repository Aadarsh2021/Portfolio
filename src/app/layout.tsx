import type { Metadata } from "next";
import { Inter, Archivo_Black } from "next/font/google";
import "./globals.css";
import { config } from "@/data/config";

import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import Script from "next/script";
import AppOverlays from "@/components/app-overlays";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  metadataBase: new URL(config.site),
  title: {
    default: config.title,
    template: "%s | Aadarsh Thakur",
  },
  description: config.description.long,
  keywords: config.keywords,
  authors: [{ name: config.author, url: config.site }],
  creator: config.author,
  publisher: config.author,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: config.title,
    description: config.description.short,
    url: config.site,
    siteName: "Aadarsh Thakur Portfolio",
    locale: "en_IN",
    images: [
      {
        url: config.ogImg,
        width: 1200,
        height: 630,
        alt: "Aadarsh Thakur — Full Stack Developer & M.Tech AI @ IIT Patna",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: config.title,
    description: config.description.short,
    creator: "@AADARSH30206818",
    images: [config.ogImg],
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

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-display",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${config.site}/#person`,
        name: config.author,
        alternateName: ["Aadarsh", "Aadarsh Thakur IIT Patna"],
        url: config.site,
        image: `${config.site}/assets/profile.webp`,
        email: config.email,
        telephone: config.phone,
        jobTitle: "Full Stack Developer & Cloud Systems Architect",
        description: config.description.long,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Delhi",
          addressCountry: "IN",
        },
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Indian Institute of Technology Patna",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "G.L. Bajaj Group of Institutions",
          },
        ],
        worksFor: {
          "@type": "Organization",
          name: "Ash-Tech Solutions",
        },
        knowsAbout: [
          "Full-Stack Web Development",
          "React",
          "TypeScript",
          "Next.js",
          "Node.js",
          "PostgreSQL",
          "Supabase",
          "Firebase",
          "Artificial Intelligence",
          "Machine Learning",
          "SaaS Architecture",
        ],
        sameAs: [
          config.social.github,
          config.social.linkedin,
          config.social.twitter,
          config.social.instagram,
          "https://medium.com/@thakuraadarsh1",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${config.site}/#website`,
        url: config.site,
        name: "Aadarsh Thakur Portfolio",
        description: config.description.short,
        publisher: { "@id": `${config.site}/#person` },
      },
    ],
  };

  return (
    <html lang="en" className={[inter.variable, archivoBlack.variable, "font-display"].join(" ")} suppressHydrationWarning>
      <head>
        {process.env.UMAMI_DOMAIN && process.env.UMAMI_SITE_ID && (
          <Script
            defer
            src={process.env.UMAMI_DOMAIN}
            data-website-id={process.env.UMAMI_SITE_ID}
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Providers>
          <Header />
          {children}
          <Footer />
          <AppOverlays />
        </Providers>
      </body>
    </html>
  );
}
