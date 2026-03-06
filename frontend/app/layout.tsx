import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://brahmiraj.dev";

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Brahmiraj Tharmapalan | Full Stack Software Engineer",
    template: "%s | Brahmiraj Tharmapalan",
  },
  description:
    "Full Stack Software Engineer specializing in Next.js, React, Node.js, Django & Microservices. Building scalable, cloud-native web applications with AI-powered experiences.",
  keywords: [
    "Brahmiraj Tharmapalan",
    "Full Stack Developer",
    "Software Engineer",
    "Next.js Developer",
    "React Developer",
    "Node.js",
    "Django",
    "Python",
    "Microservices",
    "AWS",
    "Sri Lanka",
    "Portfolio",
  ],
  authors: [{ name: "Brahmiraj Tharmapalan", url: siteUrl }],
  creator: "Brahmiraj Tharmapalan",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Brahmiraj Tharmapalan",
    title: "Brahmiraj Tharmapalan | Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer specializing in Next.js, React, Node.js, Django & Microservices. Building scalable, cloud-native web applications.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Brahmiraj Tharmapalan — Full Stack Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brahmiraj Tharmapalan | Full Stack Software Engineer",
    description:
      "Full Stack Engineer → Next.js, React, Node.js, Django & Microservices. Building scalable cloud-native apps with AI.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/assets/logo.png",
    apple: "/assets/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} antialiased grain-overlay`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

