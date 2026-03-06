import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import HowItWorks from "@/components/sections/HowItWorks";
import Services from "@/components/sections/Services";
import CreatorSpotlight from "@/components/sections/CreatorSpotlight";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <HowItWorks />
        <Services />
        <CreatorSpotlight />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
