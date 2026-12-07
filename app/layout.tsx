import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/footer/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import { Analytics } from "@vercel/analytics/next";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.elevate05.com";

export const metadata: Metadata = {
  title: {
    default: "ELEVATE05 | Digital Marketing Agency & Website Development in Pune & Mumbai",
    template: "%s | ELEVATE05",
  },
  description:
    "ELEVATE05 is a results-driven digital marketing agency and website development company in Pune and Mumbai, Maharashtra. We specialize in Meta Ads, Google Ads, social media marketing, custom websites, mobile apps, and local SEO.",
  keywords: [
    "digital marketing agency in Pune",
    "digital marketing agency in Mumbai",
    "digital marketing agency Maharashtra",
    "website development company in Pune",
    "website development company in Mumbai",
    "Meta ads agency Pune",
    "Google ads agency Mumbai",
    "social media marketing agency Pune",
    "local SEO Google Business Profile Pune",
    "app development company Pune",
    "ELEVATE05",
    "Parth Patil",
  ],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "ELEVATE05 | Digital Marketing & Website Development in Pune & Mumbai",
    description:
      "Grow your business online with ELEVATE05. High-converting websites, Meta Ads, Google Ads, social media marketing, and local SEO in Pune, Mumbai & across India.",
    url: siteUrl,
    siteName: "ELEVATE05",
    locale: "en_IN",
    type: "website",
    images: [{ url: `${siteUrl}/logo.png`, width: 1080, height: 1080, alt: "ELEVATE05 Digital Marketing Agency" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ELEVATE05 | Digital Marketing & Website Development in Pune & Mumbai",
    description:
      "Grow your business online with ELEVATE05. High-converting websites, Meta Ads, Google Ads, social media marketing, and local SEO.",
    images: [`${siteUrl}/logo.png`],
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
    icon: [
      { url: "/logo.png", type: "image/png" },
    ],
    apple: [
      { url: "/logo.png", type: "image/png" },
    ],
    shortcut: ["/logo.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "ELEVATE05",
  "url": siteUrl,
  "logo": `${siteUrl}/logo.png`,
  "image": `${siteUrl}/logo.png`,
  "description": "ELEVATE05 is a full-service digital marketing agency and website development company serving Pune, Mumbai, Maharashtra, and businesses across India.",
  "telephone": "+91-7030265985",
  "email": "elevate0005@gmail.com",
  "founder": {
    "@type": "Person",
    "name": "Parth Patil",
    "jobTitle": "Founder & CEO",
  },
  "areaServed": [
    { "@type": "City", "name": "Mumbai" },
    { "@type": "City", "name": "Pune" },
    { "@type": "City", "name": "Satara" },
    { "@type": "City", "name": "Kolhapur" },
    { "@type": "City", "name": "Nashik" },
    { "@type": "City", "name": "Nagpur" },
    { "@type": "City", "name": "Thane" },
    { "@type": "City", "name": "Navi Mumbai" },
    { "@type": "City", "name": "Sangli" },
    { "@type": "City", "name": "Solapur" },
    { "@type": "City", "name": "Chhatrapati Sambhajinagar" },
    { "@type": "State", "name": "Maharashtra" },
    { "@type": "Country", "name": "India" },
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Pune & Mumbai",
    "addressRegion": "Maharashtra",
    "addressCountry": "IN",
  },
  "sameAs": [
    "https://www.instagram.com/elevate05_/",
    "https://www.facebook.com/profile.php?id=61596303621992",
    "https://wa.me/917030265985",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased overflow-x-hidden dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const t = localStorage.getItem('leadspire-theme');
                if (t === 'light') {
                  document.documentElement.classList.add('light');
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.classList.add('dark');
                  document.documentElement.classList.remove('light');
                }
              } catch (e) {}
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable} font-sans bg-[#07080C] text-[#F3F5F9] selection:bg-[#F59E0B] selection:text-[#07080C] overflow-x-hidden flex flex-col min-h-screen`}>
        <ThemeProvider>
          <SmoothScrollProvider>
            <Navbar />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
            <WhatsAppFloat />
          </SmoothScrollProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
