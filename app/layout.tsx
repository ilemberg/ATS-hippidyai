import type { Metadata } from "next"
import "@/styles/theme.css"
import "./globals.css"

export const metadata: Metadata = {
  title: "hippidy.ai — simple.smart.hiring",
  description: "Simple. Smart. Hiring. Lightweight ATS for small teams",
  metadataBase: new URL("https://hippidy.ai"),
  openGraph: {
    title: "hippidy.ai — simple.smart.hiring",
    description: "Simple. Smart. Hiring.",
    url: "https://hippidy.ai",
    siteName: "hippidy.ai",
  },
  twitter: {
    card: "summary",
    title: "hippidy.ai — simple.smart.hiring",
    description: "Simple. Smart. Hiring.",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className="bg-[hsl(var(--bg))] text-[hsl(var(--fg))] antialiased min-h-screen">
        {children}
      </body>
    </html>
  )
}


