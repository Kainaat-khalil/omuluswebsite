import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollAnimator from "@/components/ScrollAnimator";

export const metadata: Metadata = {
  title: "Marketing Agency For Healthcare | Medical Marketing | Omulus.AI",
  description:
    "Omulus AI is a specialized marketing agency for healthcare providers offering digital marketing, SEO, paid ads, and practice management software that drives qualified leads and expands office capacity.",
  keywords:
    "healthcare marketing, medical marketing, practice management software, SEO for doctors, paid ads healthcare, Omulus AI",
  openGraph: {
    title: "Marketing Agency For Healthcare | Medical Marketing | Omulus.AI",
    description:
      "Marketing services + practice management software that drive qualified leads and expand office capacity.",
    url: "https://omulus.ai",
    siteName: "Omulus.AI",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <ScrollAnimator />
      </body>
    </html>
  );
}
