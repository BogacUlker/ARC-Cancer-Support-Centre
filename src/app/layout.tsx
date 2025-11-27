import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "ARC Cancer Support Centre",
    template: "%s | ARC Cancer Support Centre",
  },
  description:
    "ARC Cancer Support Centre provides compassionate support, resources, and community for cancer patients and their families. Find support groups, educational resources, events, and ways to get involved.",
  keywords: [
    "cancer support",
    "cancer resources",
    "support groups",
    "cancer community",
    "caregivers",
    "cancer patients",
    "ARC",
  ],
  authors: [{ name: "ARC Cancer Support Centre" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ARC Cancer Support Centre",
    title: "ARC Cancer Support Centre",
    description:
      "Compassionate support, resources, and community for cancer patients and their families.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ARC Cancer Support Centre",
    description:
      "Compassionate support, resources, and community for cancer patients and their families.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
