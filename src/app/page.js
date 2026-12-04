import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MarqueeGallery from "./components/MarqueeGallery";
import SessionsAccordion from "./components/SessionsAccordion";
import ExperienceSection from "./components/ExperienceSection";
import MeetPhotographer from "./components/MeetPhotographer";
import CtaTestimonials from "./components/CtaTestimonials";
import Footer from "./components/Footer";
import ScrollRevealInit from "./components/ScrollRevealInit";

export default function Home() {
  return (
    <>
      <ScrollRevealInit />
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeGallery />
        <SessionsAccordion />
        <ExperienceSection />
        <MeetPhotographer />
        <CtaTestimonials />
      </main>
      <Footer />
    </>
  );
}
