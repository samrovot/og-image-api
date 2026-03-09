import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "OG Image Generator API - Beautiful Social Media Previews",
  description: "Generate stunning Open Graph images for your website with a simple API. Perfect for blogs, landing pages, and social media.",
  openGraph: {
    title: "OG Image Generator API",
    description: "Generate stunning Open Graph images with a simple API",
    images: [
      {
        url: "/api/generate?title=OG%20Image%20Generator%20API&subtitle=Beautiful%20social%20previews%20in%20seconds&template=startup",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OG Image Generator API",
    description: "Generate stunning Open Graph images with a simple API",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
