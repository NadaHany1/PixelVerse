"use client";
import React, { useState } from "react";
import { Search, X, Bell, Menu } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <nav className="w-full bg-black/60 backdrop-blur-lg absolute lg:sticky top-0 z-50 text-gray-300 px-4 py-3 shadow-lg">
      <div className="mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-[linear-gradient(120deg,rgba(125,0,255,1)_0%,rgba(235,0,255,1)_100%)] rounded flex items-center justify-center">
            <span className="text-white font-bold text-2xl">P</span>
          </div>
          <span className="text-xl text-white font-bold">
            Pixel<span className="gradient-text">Verse</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center font-semibold space-x-6">
          <a
            href={"/"}
            className="hover:bg-linear-to-r hover:from-[#7D00FF] hover:to-[#EB00FF] hover:bg-clip-text hover:text-transparent transition-colors duration-400"
          >
            Home
          </a>
          <a
            href={"/movie/1"}
            className="hover:bg-linear-to-r hover:from-[#7D00FF] hover:to-[#EB00FF] hover:bg-clip-text hover:text-transparent transition-colors duration-400"
          >
            Movies
          </a>
          <a
            href="#"
            className="hover:bg-linear-to-r hover:from-[#7D00FF] hover:to-[#EB00FF] hover:bg-clip-text hover:text-transparent transition-colors duration-400"
          >
            TV Shows
          </a>
          <a
            href="#"
            className="hover:bg-linear-to-r hover:from-[#7D00FF] hover:to-[#EB00FF] hover:bg-clip-text hover:text-transparent transition-colors duration-400"
          >
            New & Popular
          </a>
          <a
            href="#"
            className="hover:bg-linear-to-r hover:from-[#7D00FF] hover:to-[#EB00FF] hover:bg-clip-text hover:text-transparent transition-colors duration-400"
          >
            My List
          </a>
        </div>

        {/* Right side actions */}
        <div className="hidden lg:flex items-center space-x-4">
          {/* Search Bar */}
          <div
            className={`relative transition-all duration-300 ease-in-out ${isSearchOpen ? "w-64 opacity-100" : "w-0 opacity-0 overflow-hidden"}`}
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search movies, TV shows..."
              className="w-full px-4 py-2 bg-black/30 text-white rounded-full ring-1 ring-gray-300 focus:ring-0 focus:outline-none focus:shadow-[0_0_0_2px_#7D00FF] placeholder-gray-400"
              autoFocus
            />
            <button
              onClick={() => {
                setIsSearchOpen(false);
                setSearchQuery("");
              }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-700 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {/* Search Icon */}
          <button
            className="p-2 hover:bg-black/20 rounded-full transition-colors cursor-pointer"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-black/20 rounded-full transition-colors cursor-pointer">
            <Bell className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center cursor-pointer">
            <span className="text-sm font-medium">U</span>
          </div>
        </div>

        {/* Mobile Button */}
        <button
          className="lg:hidden p-2 hover:bg-black/20 rounded transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden mt-4 pt-4 font-medium border-t border-gray-400 space-y-3">
          <a
            href="#"
            className="block py-2 hover:text-[#EB00FF] transition-colors duration-400"
          >
            Home
          </a>
          <a
            href="#"
            className="block py-2 hover:text-[#EB00FF] transition-colors duration-400"
          >
            Movies
          </a>
          <a
            href="#"
            className="block py-2 hover:text-[#EB00FF] transition-colors duration-400"
          >
            TV Shows
          </a>
          <a
            href="#"
            className="block py-2 hover:text-[#EB00FF] transition-colors duration-400"
          >
            New & Popular
          </a>
          <a
            href="#"
            className="block py-2 hover:text-[#EB00FF] transition-colors duration-400"
          >
            My List
          </a>
          {/* Mobile Search */}
          <div className="pt-3 border-t border-gray-400">
            <div
              className={`relative transition-all duration-300 ease-in-out ${isSearchOpen ? "max-h-16 opacity-100 mb-3" : "max-h-0 opacity-0 overflow-hidden"}`}
            >
              <div className="focus-within:ring-0 focus-within:outline-none rounded-full p-0.5 bg-transparent focus-within:bg-linear-to-r focus-within:from-[#7D00FF] focus-within:to-[#EB00FF]">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search movies, TV shows..."
                  className="w-full px-4 py-2 bg-gray-700 text-white rounded-full focus:outline-none p-2"
                  autoFocus
                />
              </div>
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchQuery("");
                }}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-700 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              className="p-2 hover:bg-black/30 rounded-full cursor-pointer transition-colors"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-black/30 rounded-full cursor-pointer transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 bg-gray-600 rounded-full cursor-pointer flex items-center justify-center">
              <span className="text-sm font-medium">U</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
