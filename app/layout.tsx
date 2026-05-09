import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import { Sponsor } from "../components/Sponsor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TrenFotball",
  description: "TrenFotball",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="no" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#040202]">
        <Navbar />
        {children}
        <Sponsor name="Din Sponsor" websiteUrl="https://example.com" />
      </body>
    </html>
  );
}