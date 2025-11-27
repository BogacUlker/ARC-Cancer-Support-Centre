import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SupportGroupsContent } from "./SupportGroupsContent";

export const metadata: Metadata = {
  title: "Support Groups",
  description:
    "Find a support group that's right for you. ARC offers specialized groups for cancer patients, caregivers, young adults, survivors, and more.",
};

export default function SupportGroupsPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <SupportGroupsContent />
      </main>
      <Footer />
    </>
  );
}
