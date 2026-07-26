import type { Metadata, Viewport } from "next"
import { DM_Sans, Geist_Mono, Syne } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { siteConfig } from "@/lib/site"

import "./globals.css"

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
})

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://rsbtechlabs.com"),
  title: {
    default: `${siteConfig.name} | AI Automations, Agents & Custom Web Apps`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "RSB Tech Labs helps SMEs and growing businesses cut costs and scale with AI Agents, automations, Micro-SaaS, and custom Next.js web applications.",
  keywords: [
    "AI automation agency",
    "AI agents for business",
    "WhatsApp booking bot",
    "custom web applications",
    "Micro-SaaS development",
    "Next.js agency",
    "SME digital transformation",
    "RSB Tech Labs",
  ],
  authors: [{ name: siteConfig.name, url: "https://rsbtechlabs.com" }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rsbtechlabs.com",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | AI-Powered Revenue Engines`,
    description:
      "Custom Web Apps, AI Agents, and automated workflows that help SMEs cut operational costs and convert more leads.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | AI-Powered Revenue Engines`,
    description:
      "We don't just build websites. We build AI-powered revenue engines for growing businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0f1a" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${dmSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
