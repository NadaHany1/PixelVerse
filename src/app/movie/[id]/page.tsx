import React from "react";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "./components/HeroSection";
import CastSection from "./components/CastSection";
import ReviewsSection from "./components/ReviewsSection";
import SuggestionSection from "./components/SuggestionSection";
import Footer from "@/components/layout/Footer";

const MoviePage = () => {
  return (
    <div className="">
      <Navbar />
      <HeroSection />
          <CastSection />
          <ReviewsSection />
          <SuggestionSection />
          {/* <div className="h-screen w-screen bg-amber-200"></div> */}
          <Footer/>
    </div>
  );
};

export default MoviePage;
