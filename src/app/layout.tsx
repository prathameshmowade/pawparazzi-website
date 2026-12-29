import type { Metadata } from "next";
import { Inter, Kumbh_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { getSiteUrl, SITE_INFO } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const kumbhSans = Kumbh_Sans({
  subsets: ["latin"],
  variable: "--font-kumbh",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Trusted Pet Supplies Store and Grooming Spa in Hyderabad - Pawparazzi",
    template: "%s - Pawparazzi",
  },
  description:
    "Pawparazzi pet supplies store and grooming spa in Hyderabad offers expert dog haircut, clean coat, trimmed nails, fresh breath care, dog food, pet food and toys.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_INFO.brandName,
    title: "Trusted Pet Supplies Store and Grooming Spa in Hyderabad - Pawparazzi",
    description:
      "Pawparazzi pet supplies store and grooming spa in Hyderabad offers expert dog haircut, clean coat, trimmed nails, fresh breath care, dog food, pet food and toys.",
    images: [{ url: SITE_INFO.ogImage, alt: "Pawparazzi Pet Supplies Store & Grooming Spa" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trusted Pet Supplies Store and Grooming Spa in Hyderabad - Pawparazzi",
    description:
      "Pawparazzi pet supplies store and grooming spa in Hyderabad offers expert dog haircut, clean coat, trimmed nails, fresh breath care, dog food, pet food and toys.",
    images: [SITE_INFO.ogImage],
  },
  icons: {
    icon: SITE_INFO.favicon,
    apple: "/wp-content/uploads/2026/03/cropped-Untitled-design-180x180.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${kumbhSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-[#86898C]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
