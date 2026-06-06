import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import PageReveal from "@/components/PageReveal";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pradyumna Shukla — Founder, Developer & Technology Builder",
  description:
    "Pradyumna Shukla is a founder, full-stack developer, and computer engineering student building AvasPlot, AI-powered solutions, and innovative digital products in Mumbai, India.",
  keywords: [
    "Pradyumna Shukla",
    "AvasPlot",
    "Full Stack Developer",
    "AI Enthusiast",
    "Computer Engineering",
    "Mumbai",
    "Startup Founder",
    "React Developer",
    "Next.js",
    "Python Developer",
  ],
  authors: [{ name: "Pradyumna Shukla" }],
  creator: "Pradyumna Shukla",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Pradyumna Shukla — Founder, Developer & Technology Builder",
    description:
      "Founder of AvasPlot | Full Stack Developer | AI Enthusiast | Building technology that solves real problems.",
    siteName: "Pradyumna Shukla",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pradyumna Shukla — Founder, Developer & Technology Builder",
    description:
      "Founder of AvasPlot | Full Stack Developer | AI Enthusiast | Building technology that solves real problems.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground overflow-x-hidden`} suppressHydrationWarning>
        <PageReveal />
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
