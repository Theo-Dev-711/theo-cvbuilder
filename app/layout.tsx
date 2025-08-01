import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NODE_ENV === "production"
      ? "https://theo-cvbuilder.vercel.app" // URL de production sur Vercel
      : "http://localhost:3000"             // URL locale
  ),
  title: "Theo CV Builder | Créez votre CV professionnel",
  description:
    "Générez et téléchargez facilement votre CV moderne et professionnel grâce à Theo CV Builder.",
  keywords: [
    "CV",
    "Création de CV",
    "CV Builder",
    "Emploi",
    "Theo CV Builder",
    "Curriculum Vitae",
    "Générateur de CV",
    "Recrutement"
  ],
  openGraph: {
    title: "Theo CV Builder | Créez votre CV professionnel",
    description: "Un générateur de CV simple et rapide pour décrocher votre prochain job.",
    url: "https://theo-cvbuilder.vercel.app",
    siteName: "Theo CV Builder",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Theo CV Builder - Créez votre CV professionnel",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Theo CV Builder | Créez votre CV professionnel",
    description: "Générez facilement un CV moderne et élégant.",
    images: ["/og-image.png"],
    creator: "@theo_dev",
  },
  icons: {
    icon: "/favicon.png",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-theme="halloween">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
