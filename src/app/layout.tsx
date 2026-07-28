import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const playfair = Playfair_Display({
  variable: "--font-serif-heading",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kenangan Coffee India | Premium Modern Coffee",
  description: "Experience world-class, premium coffee with Kenangan Coffee India.",
  openGraph: {
    title: "Kenangan Coffee India",
    description: "Experience world-class, premium coffee with Kenangan Coffee India.",
    url: "https://kenangancoffee.in",
    siteName: "Kenangan Coffee India",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} antialiased h-full`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[var(--bg-color)] text-[var(--fg-color)]">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
