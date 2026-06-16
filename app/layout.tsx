import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Geotech Industries",
  description: "Sous-traitance industrielle et usinage de précision en France.",

  openGraph: {
    title: "",
    description: "",
    url: "https://geotech-test.vercel.app",
    siteName: "",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "site de geotech industries",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Geotech Industries",
    description: "Sous-traitance industrielle et usinage de précision en France.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} antialiased`} data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}