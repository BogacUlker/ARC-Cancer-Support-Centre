import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DonateContent } from "./DonateContent";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support cancer patients and families in your community. Your donation to ARC Cancer Support Centre provides free support services, resources, and programs.",
};

export default function DonatePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <DonateContent />
      </main>
      <Footer />
    </>
  );
}
