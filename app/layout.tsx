import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Toby's Analytics — SaaS Intelligence Platform",
  description:
    "Monitor your product performance, track revenue growth, and understand user behavior with Toby's Analytics.",
  keywords: ["analytics", "SaaS", "dashboard", "metrics", "revenue", "growth"],
  authors: [{ name: "Toby's Analytics" }],
  openGraph: {
    title: "Toby's Analytics — SaaS Intelligence Platform",
    description: "Real-time analytics and insights for modern SaaS teams.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#0f172a] text-slate-100 antialiased font-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
