import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import CoreEcosystems from "@/components/CoreEcosystems";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import RoiCalculator from "@/components/RoiCalculator";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutMe />
        <CoreEcosystems />
        <Services />
        <Portfolio />
        <RoiCalculator />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
