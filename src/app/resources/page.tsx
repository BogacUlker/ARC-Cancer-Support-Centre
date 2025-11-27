import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ResourcesContent } from "./ResourcesContent";

export const metadata: Metadata = {
  title: "Resources Library",
  description:
    "Access comprehensive cancer resources including articles, guides, videos, and podcasts to help you understand your diagnosis and navigate treatment.",
};

export default function ResourcesPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <ResourcesContent />
      </main>
      <Footer />
    </>
  );
}
