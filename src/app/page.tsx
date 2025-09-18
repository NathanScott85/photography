"use client";
import Image from "next/image";
import NavBar from "./components/navbar";
import woodsWithLake from "./components/img/woods-with-lake.jpg"; // This line is already correct
import forestSkyView from "./components/img/forest-sky-view.jpg";
import HeroSection from "./HeroSection";
import AboutCard from "./AboutCard";
import ServicesOverview from "./ServicesOverview";
import TestimonialsSection from "./TestimonialsSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";

export default function Home() {
  return (
    <>
  <main className="bg-white text-gray-900 relative pt-24 pb-0 min-h-screen">
        <NavBar />
        <HeroSection />
        <AboutCard />
        <section className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden">
          <Image src={woodsWithLake} alt="Gallery background" fill className="object-cover object-center z-0" />
          <div className="absolute inset-0 bg-black/60 z-10" />
          <div className="relative z-20 flex flex-col md:flex-row items-center justify-center w-full h-full">
            <div className="flex-1 flex flex-col items-center md:items-start justify-center px-8 md:px-24">
              <h2 className="text-3xl md:text-5xl font-semibold text-white mb-6 italic max-w-xl text-left">Photography that tells your story.</h2>
              <div className="text-white text-lg mb-2">Jane Doe</div>
              <div className="text-indigo-300 text-base font-semibold">— Photographer</div>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <div className="relative w-96 h-96 max-w-full max-h-[60vh] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <Image src={forestSkyView} alt="Gallery feature" fill className="object-cover" />
                <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />
              </div>
            </div>
          </div>
        </section>
        <ServicesOverview />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
