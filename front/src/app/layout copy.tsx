import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Footer } from "@/components/footer"
import { SkipToContent } from "@/components/skip-to-content"
import { Toaster } from "@/components/ui/toaster"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://momblog.com"),
  title: {
    default: "MomBlog - Supporting Mothers Through Every Journey",
    template: "%s | MomBlog",
  },
  description:
    "A comprehensive blogging platform for expecting mothers and new parents, featuring articles on pregnancy, postpartum care, newborn guidance, and maternal wellness.",
  generator: "Next.js",
  applicationName: "MomBlog",
  referrer: "origin-when-cross-origin",
  keywords: [
    "pregnancy",
    "motherhood",
    "parenting",
    "newborn",
    "postpartum",
    "maternal health",
    "baby care",
    "breastfeeding",
  ],
  authors: [{ name: "MomBlog Team", url: "https://momblog.com" }],
  creator: "MomBlog Team",
  publisher: "MomBlog",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://momblog.com",
    title: "MomBlog - Supporting Mothers Through Every Journey",
    description: "Expert advice and community support for mothers at every stage",
    siteName: "MomBlog",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MomBlog - Supporting Mothers Through Every Journey",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MomBlog - Supporting Mothers Through Every Journey",
    description: "Expert advice and community support for mothers at every stage",
    images: ["/og-image.png"],
    creator: "@momblog",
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
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  alternates: {
    canonical: "https://momblog.com",
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: "MomBlog RSS Feed" }],
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} min-h-screen flex flex-col`}>
        <SkipToContent />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <Header />
          <div className="flex flex-1">
            <Sidebar />
            <main id="main-content" className="flex-1 container px-6 py-8">
              <Suspense fallback={null}>{children}</Suspense>
            </main>
          </div>
          <Footer />
          <Toaster />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
