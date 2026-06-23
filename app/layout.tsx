import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import content from "@/content.json";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// benji.org's serif accent face — used italic for the tagline.
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-newsreader",
});

const { meta, links } = content;

export const metadata: Metadata = {
  metadataBase: new URL(meta.url),
  title: meta.title,
  description: meta.description,
  keywords: [
    "Shashi Kumar",
    "Product Designer",
    "Design Engineer",
    "Amber",
    "Screenshots Club",
    "Icons Club",
    "AI design infrastructure",
    "design systems",
  ],
  authors: [{ name: meta.name, url: meta.url }],
  creator: meta.name,
  alternates: { canonical: meta.url },
  openGraph: {
    type: "website",
    url: meta.url,
    title: meta.title,
    description: meta.description,
    siteName: meta.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
    creator: "@shashpicious_",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: meta.name,
    jobTitle: "Senior Product Designer",
    description: meta.description,
    url: meta.url,
    address: { "@type": "PostalAddress", addressLocality: meta.location },
    email: `mailto:${links.email}`,
    sameAs: [links.x, links.linkedin, links.github].filter(Boolean),
  };

  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
