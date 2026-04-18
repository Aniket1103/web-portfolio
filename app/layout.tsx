import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aniket Bagayatkar — Backend-heavy Full Stack Engineer",
  description:
    "Backend-heavy Full Stack Engineer specializing in distributed systems, high-throughput architectures, and real-time platforms. Targeting SDE-2 roles at top product companies.",
  keywords: [
    "Aniket Bagayatkar",
    "Backend Engineer",
    "Full Stack Engineer",
    "Distributed Systems",
    "Software Engineer",
    "SDE-2",
  ],
  authors: [{ name: "Aniket Bagayatkar" }],
  creator: "Aniket Bagayatkar",
  openGraph: {
    type: "website",
    title: "Aniket Bagayatkar — Backend-heavy Full Stack Engineer",
    description:
      "Building scalable distributed systems and high-performance real-time architectures.",
    siteName: "Aniket Bagayatkar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aniket Bagayatkar — Backend-heavy Full Stack Engineer",
    description:
      "Building scalable distributed systems and high-performance real-time architectures.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
