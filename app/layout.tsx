import type { Metadata, Viewport } from "next"
import { Syne, Sora, JetBrains_Mono } from "next/font/google"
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

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | AI and Software Engineer`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.metaDescription,
  keywords: [
    "Sarah Eatherly",
    "AI engineer",
    "freelance software engineer",
    "voice AI",
    "RAG assistant",
    "AWS Bedrock",
    "Next.js developer",
    "full stack web applications",
    "AI automation",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: siteConfig.url,
  },
  icons: {
    icon: [
      { url: "/favicon.webp", sizes: "any" },
      { url: "/favicon.png", sizes: "any" },
    ],
    apple: [{ url: "/favicon.png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: `${siteConfig.name} | AI and Software Engineer`,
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
    title: `${siteConfig.name} | AI and Software Engineer`,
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
  themeColor: "#03010a",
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
      jobTitle: "AI and Software Engineer",
      description: siteConfig.metaDescription,
      image: `${siteConfig.url}/og-image.jpg`,
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteConfig.url}/#service`,
      name: `${siteConfig.name} Engineering`,
      url: siteConfig.url,
      image: `${siteConfig.url}/og-image.jpg`,
      description: siteConfig.metaDescription,
      provider: { "@id": `${siteConfig.url}/#person` },
      areaServed: "Worldwide",
      serviceType: [
        "Business website development",
        "Full-stack web application development",
        "AI assistants, RAG, and workflow automation",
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
    <html
      lang="en"
      className={`${syne.variable} ${sora.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#03010a] font-sans text-slate-100 antialiased selection:bg-cyan-400/30 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
