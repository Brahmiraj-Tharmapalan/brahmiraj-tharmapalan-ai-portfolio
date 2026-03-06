import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Brahmiraj Tharmapalan | Full Stack Software Engineer",
  description:
    "Full Stack Software Engineer specializing in Next.js, React, Node.js, Django, Microservices & DevOps. Building scalable, cloud-native web applications with AI-powered experiences.",
  keywords: [
    "Brahmiraj Tharmapalan",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Node.js",
    "Django",
    "Software Engineer",
    "Sri Lanka",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased grain-overlay`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
