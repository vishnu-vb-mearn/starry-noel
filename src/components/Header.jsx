import React from "react";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

const Header = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <header className="absolute top-0 left-0 w-full z-50 px-8 py-6 bg-[#031B16]/80 backdrop-blur-sm">
      <nav className="w-full max-w-7xl mx-auto flex items-center justify-between">
        <Link
          to="/"
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-2"
        >
          <Sparkles className="text-[#D6B76C]" size={20} />
          <span className="text-xl tracking-[0.25em] font-serif text-[#F5EBD0]">
            STARRY NOEL
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-9">
          

          <Link
            to="/"
            onClick={() => scrollToSection("santas-journey")}
            className="text-sm text-white/75 hover:text-[#D6B76C]"
          >
            Santa's Journey
          </Link>

          <Link
            to="/"
            onClick={() => scrollToSection("stories")}
            className="text-sm text-white/75 hover:text-[#D6B76C]"
          >
            Stories
          </Link>

          <Link
            to="/"
            onClick={() => scrollToSection("village")}
            className="text-sm text-white/75 hover:text-[#D6B76C]"
          >
            Village
          </Link>
        </div>

        <Link
          to="/"
          onClick={() => scrollToSection("village")}
          className="hidden md:block border border-[#D6B76C]/60 px-6 py-2 text-sm text-[#D6B76C] hover:bg-[#D6B76C] hover:text-[#031B16] transition-all duration-300"
        >
          Explore
        </Link>
      </nav>
    </header>
  );
};

export default Header;
