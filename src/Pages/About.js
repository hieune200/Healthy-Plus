import React from "react";
import Navbar from "../Components/Navbar";
import About from "../Components/About";
import AboutHero from "../Components/AboutHero";
import AboutMission from "../Components/AboutMission";
import AboutStats from "../Components/AboutStats";
import AboutTeam from "../Components/AboutTeam";
import '../Styles/About.css';
import Footer from "../Components/Footer";

function AboutPage() {
  return (
    <div className="about-page">
    <Navbar />
  <About />
  <AboutHero />
  <AboutMission />
  <AboutStats />
  <AboutTeam />
  <Footer />
    </div>
  );
}

export default AboutPage;
