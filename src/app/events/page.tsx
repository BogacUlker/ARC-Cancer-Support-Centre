import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EventsContent } from "./EventsContent";

export const metadata: Metadata = {
  title: "Events Calendar",
  description:
    "Join us for workshops, wellness sessions, fundraisers, and community events. Check our calendar for upcoming activities at ARC Cancer Support Centre.",
};

export default function EventsPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <EventsContent />
      </main>
      <Footer />
    </>
  );
}
