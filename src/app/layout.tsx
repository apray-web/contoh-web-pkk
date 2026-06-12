import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PKK Desa Babat - Kabupaten Tangerang",
  description: "Website Resmi Tim Penggerak PKK Desa Babat, Kabupaten Tangerang - Terwujudnya Masyarakat Kabupaten Tangerang yang Sejahtera dan Berdaya Saing",
  keywords: ["PKK", "Desa Babat", "Kabupaten Tangerang", "Pemberdayaan Kesejahteraan Keluarga"],
  authors: [{ name: "PKK Desa Babat" }],
  icons: {
    icon: "/images/pkk-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
