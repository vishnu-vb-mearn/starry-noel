
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {Sparkles,ArrowUp} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".footer-content", {
        y: 35,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#02140F] px-6 pt-20 pb-8 md:px-16"
    >
      <div className="absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-[#D6B76C]/10 blur-3xl"></div>

      <div className="relative mx-auto max-w-6xl">

        {/* Main Footer */}
        <div className="grid gap-12 border-b border-[#D6B76C]/20 pb-14 md:grid-cols-3">

          {/* Brand */}
          <div className="footer-content">
            <div className="mb-5 flex items-center gap-2 text-[#D6B76C]">
              <Sparkles size={22} />
              <h2 className="font-serif text-3xl">
                Starry Noel
              </h2>
            </div>

            <p className="max-w-xs text-sm leading-7 text-[#D8D8C9]/60">
              Where Christmas Dreams Come Alive.
              A magical Christmas experience filled
              with warmth, wonder and beautiful memories.
            </p>
          </div>

          {/* Navigation */}
          <div className="footer-content">
            <h3 className="mb-6 font-serif text-xl text-[#F5EBD0]">
              Explore
            </h3>

            <div className="flex flex-col gap-4 text-sm text-[#D8D8C9]/60">
              <a href="#home" className="transition hover:text-[#D6B76C]">
                Home
              </a>

              <a href="#village" className="transition hover:text-[#D6B76C]">
                Christmas Village
              </a>

              <a href="#moments" className="transition hover:text-[#D6B76C]">
                Christmas Moments
              </a>

              <a href="#stories" className="transition hover:text-[#D6B76C]">
                Stories
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="footer-content">
            <h3 className="mb-6 font-serif text-xl text-[#F5EBD0]">
              Stay Connected
            </h3>

            <p className="mb-5 text-sm leading-7 text-[#D8D8C9]/60">
              Keep the Christmas spirit alive
              wherever you go.
            </p>

            
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="footer-content flex flex-col items-center justify-between gap-5 pt-8 text-center md:flex-row">

          <p className="text-xs text-[#D8D8C9]/50">
            © 2026 Starry Noel
          </p>

          <p className="font-serif text-sm italic text-[#D6B76C]">
            Made with Christmas Magic ✨
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D8D8C9]/60 transition hover:text-[#D6B76C]"
          >
            Back to Top
            <ArrowUp size={16} />
          </button>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
