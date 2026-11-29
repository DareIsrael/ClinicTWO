// layout.js - Completely redesigned with red Theme
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
// import { Poppins } from "next/font/google";
import { Roboto_Condensed } from "next/font/google";
import SessionProvider from "@/components/SessionProvider";
import { LanguageProvider } from "@/contexts/LanguageContext";


// Import Poppins font
// const poppins = Poppins({
//   subsets: ["latin"],
//   weight: ["300", "400", "500", "600", "700"],
//   display: "swap",
//   adjustFontFallback: true,
//   variable: "--font-poppins",
// });


const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  variable: "--font-roboto-condensed",
  display: "swap",
});

// Metadata
export const metadata = {
  title: "Trim medical centre - Your Health Partner",
  description: "Book appointments with healthcare professionals easily",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={robotoCondensed.variable}>
      <head>
        {/* Favicon */}
        <link rel="icon" href="/TrimLOGO11.svg" />
        {/* Preconnect to Cloudinary CDN for faster Hero LCP image delivery */}
        <link
          rel="preconnect"
          href="https://res.cloudinary.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        {/* IMPORTANT: Viewport meta tag for proper mobile scaling */}
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=yes, viewport-fit=cover"
        />
        {/* Prevent layout shifts on mobile */}
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className={`${robotoCondensed.className} antialiased`}>
        <SessionProvider>
          <LanguageProvider>
            <Navbar />
            <main className="min-h-screen bg-white overflow-x-hidden">
              {children}
            </main>
            <Footer />
          </LanguageProvider>

        </SessionProvider>
      </body>
    </html>
  );
}

