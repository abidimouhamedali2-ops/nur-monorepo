import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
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
  title: {
    default: "Nūr - Assistant spirituel numérique",
    template: "%s | Nūr"
  },
  description: "Accédez au Saint Coran, aux hadiths authentiques, aux adhkar quotidiens et aux horaires de prière. Votre compagnon spirituel numérique.",
  keywords: ["Coran", "Quran", "Islam", "Hadith", "Adhkar", "Prière", "Muslim", "Spiritualité"],
  authors: [{ name: "Nūr Team" }],
  creator: "Nūr",
  publisher: "Nūr",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://nur.app",
    title: "Nūr - Assistant spirituel numérique",
    description: "Accédez au Saint Coran, aux hadiths authentiques, aux adhkar quotidiens et aux horaires de prière.",
    siteName: "Nūr",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nūr - Assistant spirituel numérique",
    description: "Votre compagnon spirituel numérique pour le Coran, Hadith, Adhkar et Prières.",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f59e0b" },
    { media: "(prefers-color-scheme: dark)", color: "#18181b" },
  ],
};

// Script to handle theme before hydration
const themeScript = `
  (function() {
    try {
      const theme = localStorage.getItem('nur-theme');
      if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Preload Arabic fonts for better performance */}
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="https://fonts.gstatic.com/s/amiri/v27/J7aRnpd8CGxBHqUp.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        {/* Skip to content for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-amber-500 focus:text-white focus:rounded-lg"
        >
          Aller au contenu principal
        </a>

        <Navbar />

        <main id="main-content" className="flex-1 pt-16 md:pt-20">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
