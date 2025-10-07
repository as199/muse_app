import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Musée des Civilisations Noires",
  description: "Découvrez la richesse et la diversité des civilisations africaines à travers notre collection exceptionnelle d'œuvres d'art et d'objets historiques.",
  keywords: "musée, civilisations noires, art africain, culture, histoire, collections",
  authors: [{ name: "Musée des Civilisations Noires" }],
  robots: "index, follow",
  openGraph: {
    title: "Musée des Civilisations Noires",
    description: "Découvrez la richesse et la diversité des civilisations africaines",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
