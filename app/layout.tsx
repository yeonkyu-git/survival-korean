import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/site";
import { GoogleAnalytics } from "@next/third-parties/google";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Survival Korean",
    template: "%s | Survival Korean",
  },
  description:
    "Learn Korean for real travel situations, one conversation at a time — simple, situation-based phrases for absolute beginners.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
      <GoogleAnalytics gaId="G-2WTFBXBYQX" />
    </html>
  );
}
