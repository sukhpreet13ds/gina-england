import { Suspense } from "react";
import { connection } from "next/server";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MarqueeGallery from "./components/MarqueeGallery";
import SessionsAccordion from "./components/SessionsAccordion";
import ExperienceSection from "./components/ExperienceSection";
import MeetPhotographer from "./components/MeetPhotographer";
import CtaTestimonials from "./components/CtaTestimonials";
import Footer from "./components/Footer";
import ScrollRevealInit from "./components/ScrollRevealInit";
import ContactModal from "./components/ContactModal";
import { getSiteContent } from "@/lib/db";

async function HomeContent() {
  await connection();
  const content = await getSiteContent();

  return (
    <>
      <ScrollRevealInit />
      <ContactModal />
      <Navbar />
      <main>
        <HeroSection content={content.hero} />
        <MarqueeGallery content={content.gallery} />
        <SessionsAccordion content={content.sessions} />
        <ExperienceSection content={content.experience} />
        <MeetPhotographer content={content.photographer} />
        <CtaTestimonials content={content.ctaTestimonials} />
      </main>
      <Footer content={content.footer} />
    </>
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <HomeContent />
    </Suspense>
  );
}
