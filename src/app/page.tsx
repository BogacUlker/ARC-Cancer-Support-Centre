import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { QuickAccess } from "@/components/sections/QuickAccess";
import { Mission } from "@/components/sections/Mission";
import { Testimonials } from "@/components/sections/Testimonials";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { Newsletter } from "@/components/sections/Newsletter";
import { WaveDivider } from "@/components/sections/SectionHeader";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <QuickAccess />
        <WaveDivider color="var(--color-background)" />
        <Mission />
        <Testimonials />
        <ImpactStats />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
