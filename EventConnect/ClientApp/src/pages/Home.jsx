import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import InfoSection from "../components/InfoSection";

import { imagesImports } from "../utilities/imagesImports";
import Baner from "../components/Baner";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import FAQ from "../components/FAQ";
// import InstructionSection from "../components/InstructionSection";
const Home = () => {
  return (
    <>
      <div
        style={{ backgroundImage: `url(${imagesImports.HeroImage})` }}
        className="bg-cover bg-center h-screen w-full"
      >
        <Navbar />
        <Hero />
      </div>
      <div className=" w-full bg-black py-12 px-4 ">
        <InfoSection />
      </div>
      {/* 
      <div className="w-full bg-black py-12 px-4">
        <InstructionSection />
      </div> */}
      <div className="w-full bg-black py-12 px-4">
        <Baner />
      </div>
      <div className="w-full bg-black py-12 px-4 ">
        <ContactForm />
      </div>
      <div className="w-full bg-black py-12 px-4 ">
        <Footer />
      </div>
      <div className="w-full bg-black py-12 px-4 ">
        <FAQ />
      </div>
    </>
  );
};

export default Home;
