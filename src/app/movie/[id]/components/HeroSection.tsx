import React from "react";
import Image from "next/image";
import Rating from "@/components/Rating";
import { ListPlus, Heart, Bookmark, Play } from "lucide-react";


const HeroSection = () => {
  return (
    <section
      className="min-h-fit h-screen lg:h-[80vh] lg:min-h-auto w-full flex flex-col lg:flex-row items-center justify-start gap-3 relative p-4"
      style={{
        backgroundImage: `url('/images/bg.jfif')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="flex-1 h-full flex items-center justify-center lg:justify-end py-5">
        {/* poster container */}
        <div className="relative w-[90vw] md:w-[60vw] lg:w-3/4 h-[80vh] lg:h-4/5 m-4 rounded-2xl z-10 overflow-hidden">
          <Image
            src="/images/bg.jfif"
            alt="Movie Poster"
            fill
            // sizes="(max-width: 768px) 256px, (max-width: 1024px) 50vw, 75vw"
            sizes="100"
            className="object-cover"
          />
        </div>
      </div>
      {/* right side */}
      <div className="flex-1 md:flex-3 h-full lg:pt-[10vh] z-10">
        {/* text container */}
        <div className="w-full lg:w-3/4 h-full px-4 flex flex-col gap-5">
          {/* movie name */}
          <h1 className="text-4xl font-bold text-white">Movie Name (2020)</h1>
          {/* movie genre */}
          <div className="flex gap-4">
            <span className="flex items-center gap-1">
              <span className="inline w-2.5 h-2.5 my-auto rounded-full gradient-bg"></span>
              <span className="text-white">Genre 1</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="inline w-2.5 h-2.5 my-auto rounded-full gradient-bg"></span>
              <span className="text-white">Genre 2</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="inline w-2.5 h-2.5 my-auto rounded-full gradient-bg"></span>
              <span className="text-white">Genre 3</span>
            </span>
          </div>
          {/* rating */}
          <div className="flex flex-col gap-2">
            <Rating rating={7.9} size="md" />
          </div>
          {/* actions buttons */}
          <div className="flex gap-3">
            <div className="relative group">
              <button className="gradient-border p-2 aspect-square rounded-full text-white cursor-pointer">
                <ListPlus />
              </button>
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                Add to list
              </div>
            </div>
            <div className="relative group">
              <button className="gradient-border p-2 aspect-square rounded-full text-white cursor-pointer">
                <Heart />
              </button>
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                Add to favorites
              </div>
            </div>
            <div className="relative group">
              <button className="gradient-border p-2 aspect-square rounded-full text-white cursor-pointer">
                <Bookmark />
              </button>
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                Add to watchlist
              </div>
            </div>
          </div>
          {/* overview */}
          <div>
            <p className="text-white font-semibold text-2xl">Overview</p>
            <p className="text-md md:text-lg lg:text-xl">
              Having found the safety of the Greenland bunker after the comet
              Clarke decimated the Earth, the Garrity family must now risk
              everything to embark on a perilous journey across the wasteland of
              Europe to find a new home.
            </p>
          </div>
          <div>
            <button className="gradient-border py-2 px-5 rounded-md text-white cursor-pointer">
              <Play className="inline pr-1" />
              <span>Play Trailer</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
