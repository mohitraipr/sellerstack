import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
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
  title: "SellerStack - Your Complete E-Commerce Technology Partner",
  description:
    "145+ e-commerce services from onboarding to analytics. AI-powered catalog management, marketplace automation, and custom SaaS solutions for sellers.",
  keywords: [
    "e-commerce",
    "marketplace integration",
    "Shopify",
    "Myntra",
    "Flipkart",
    "catalog management",
    "AI catalog",
    "seller tools",
  ],
  authors: [{ name: "Mohit Rai" }],
  openGraph: {
    title: "SellerStack - E-Commerce Technology Partner",
    description: "145+ services to scale your e-commerce business",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
