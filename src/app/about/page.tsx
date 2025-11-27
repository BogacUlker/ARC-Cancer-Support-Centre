import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AboutContent } from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about ARC Cancer Support Centre's mission, our dedicated team, and how we've been supporting cancer patients and families since 1995.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <AboutContent />
      </main>
      <Footer />
    </>
  );
}
