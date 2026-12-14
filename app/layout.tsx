import type { Metadata, Viewport } from "next"
import { Syne, Sora } from "next/font/google"
import "./globals.css"
import { siteConfig } from "@/lib/content"

const syne = Syne({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
})

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — AI-focused freelance engineer`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.metaDescription,
  keywords: [
    "Sarah Eatherly",
    "freelance AI engineer",
    "RAG assistant",
    "Next.js developer",
    "web apps",
    "AI automation",
    "full stack developer",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: siteConfig.url,
  },
  icons: {
    icon: [{ url: "/favicon.webp", sizes: "any" }, { url: "/favicon.png", sizes: "any" }],
    apple: [{ url: "/favicon.png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: `${siteConfig.name} — AI-focused freelance engineer`,
    description: siteConfig.metaDescription,
    siteName: siteConfig.name,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — AI-focused freelance engineer`,
    description: siteConfig.metaDescription,
    creator: siteConfig.twitter,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05010d",
  colorScheme: "dark",
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.name,
      url: siteConfig.url,
      email: siteConfig.email,
      address: {
        "@type": "PostalAddress",
        addressRegion: "TN",
        addressCountry: "US",
      },
      sameAs: [siteConfig.github, siteConfig.linkedin],
      jobTitle: "Freelance Software Engineer",
      description: siteConfig.metaDescription,
      image: `${siteConfig.url}/og-image.jpg`,
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteConfig.url}/#service`,
      name: `${siteConfig.name} — Freelance Engineering`,
      url: siteConfig.url,
      image: `${siteConfig.url}/og-image.jpg`,
      description: siteConfig.metaDescription,
      provider: { "@id": `${siteConfig.url}/#person` },
      areaServed: "Worldwide",
      serviceType: [
        "Website development",
        "Web application development",
        "AI assistants and automation",
      ],
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${sora.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
