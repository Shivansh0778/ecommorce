import React from "react";
import HeroPage from "../Components/HeroPage";
import Navbar from "../Components/Navbar";
import AboutPage from "../Components/AboutPage";
import Footer from "../Components/Footer";

const HomePage = () => {
  return (
    <div className="">
      <Navbar />
      <div id="home">
        <HeroPage />
      </div>
      <div id="about">
        <AboutPage />
      </div>

      <div id="contact">
        <Footer />
      </div>
      
    </div>
  );
};

export default HomePage;
