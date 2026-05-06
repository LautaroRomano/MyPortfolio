import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { site } from "@/content/portfolio";

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  description:
    "Fullstack developer && mobile developer. I primarily work in TypeScript, Java, JavaScript.",
  url: site.url,
  image: site.avatar,
  sameAs: [site.url],
  knowsAbout: ["TypeScript", "Java", "JavaScript"],
};

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  authors: [{ name: site.name }],
  robots: "index, follow",
  icons: {
    icon: [{ url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%2338bdf8'/><text y='.9em' x='50' text-anchor='middle' font-size='70' fill='white'>L</text></svg>", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    title: site.title,
    description: site.description,
    images: [{ url: site.avatar }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.avatar],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jetBrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#38bdf8" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://api.github.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="relative min-h-full">{children}</body>
    </html>
  );
}
