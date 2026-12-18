import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Sparkles, ArrowDown } from "lucide-react";
import Village from "./Village";
import Moments from "../components/Moments";
import Countdown from "./Countdown";
import ChristmasTree from "./ChristmasTree";
import SantasJourney from "./SantasJourney";
import Stories from "./Stories";


const Home = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".hero-tag", {
        y: 25,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })
        .from(
          ".hero-title",
          {
            y: 70,
            opacity: 0,
            duration: 1.3,
            ease: "power4.out",
          },
          "-=0.5",
        )
        .from(
          ".hero-description",
          {
            y: 25,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.6",
        )
        .from(
          ".hero-button",
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5",
        )
        .from(
          ".scroll-indicator",
          {
            opacity: 0,
            duration: 1,
          },
          "-=0.3",
        );

      gsap.to(".hero-star", {
        opacity: 0.3,
        scale: 0.6,
        duration: 2,
        repeat: -1,
        yoyo: true,
        stagger: 0.3,
        ease: "sine.inOut",
      });

      gsap.to(".snowflake", {
        y: "110vh",
        x: "random(-40, 40)",
        rotation: 360,
        duration: "random(9, 17)",
        repeat: -1,
        ease: "none",
        stagger: {
          each: 0.15,
          from: "random",
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const snowflakes = Array.from({ length: 45 }, (_, i) => ({
    id: i,
    left: `${(i * 37 + 13) % 100}%`,
    delay: `${(i % 12) * -1.2}s`,
    size: `${2 + (i % 4)}px`,
    opacity: 0.3 + (i % 5) * 0.12,
  }));

  const stars = [
    { top: "15%", left: "12%" },
    { top: "28%", left: "82%" },
    { top: "12%", left: "68%" },
    { top: "42%", left: "92%" },
    { top: "35%", left: "8%" },
    { top: "20%", left: "45%" },
    { top: "55%", left: "75%" },
    { top: "10%", left: "90%" },
  ];

  return (
    <>
      <section
        id="home"
        ref={heroRef}
        className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=2400&q=90')`,
          }}
        />

        {/* Dark emerald overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-[#031B16]/65 via-[#031B16]/55 to-[#031B16]" />

        <div className="absolute inset-0 bg-linear-to-r from-[#031B16]/40 via-transparent to-[#031B16]/40" />

        {/* Snowfall */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {snowflakes.map((snow) => (
            <span
              key={snow.id}
              className="snowflake absolute rounded-full bg-white"
              style={{
                left: snow.left,
                top: "-10px",
                width: snow.size,
                height: snow.size,
                opacity: snow.opacity,
                animationDelay: snow.delay,
              }}
            />
          ))}
        </div>

        {/* Twinkling stars */}
        {stars.map((star, index) => (
          <Sparkles
            key={index}
            className="hero-star absolute text-[#D6B76C]"
            style={{
              top: star.top,
              left: star.left,
            }}
            size={index % 2 === 0 ? 18 : 12}
          />
        ))}

        {/* Hero content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
          <div className="hero-tag flex items-center justify-center gap-3 mb-8">
            <span className="h-px w-10 bg-[#D6B76C]/70" />
            <span className="uppercase tracking-[0.4em] text-xs text-[#D6B76C]">
              A Magical Christmas Experience
            </span>
            <span className="h-px w-10 bg-[#D6B76C]/70" />
          </div>

          <h1 className="hero-title font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[110px] leading-[1.05] tracking-wide text-[#F5EBD0]">
            Where Christmas
            <br />
            <span className="italic text-[#D6B76C]">Dreams Come Alive</span>
          </h1>

          <p className="hero-description max-w-2xl mx-auto mt-8 text-white/70 text-base md:text-lg leading-8 font-light">
            Beneath a thousand stars, where snowflakes dance and every little
            light tells a story, discover the magic that makes Christmas
            unforgettable.
          </p>

          <div className="hero-button mt-12">
            <a
              href="#village"
              className="inline-flex items-center gap-3 px-9 py-4 border border-[#D6B76C] text-[#D6B76C] uppercase tracking-[0.2em] text-xs hover:bg-[#D6B76C] hover:text-[#031B16] transition-all duration-500"
            >
              Discover the Magic
              <Sparkles size={16} />
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/50">
          <span className="text-[10px] uppercase tracking-[0.35em]">
            Scroll to Explore
          </span>
          <ArrowDown className="animate-bounce text-[#D6B76C]" size={18} />
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-[#031B16] to-transparent pointer-events-none" />
      </section>
      <Village />
      <Moments />
      <Countdown />
      <ChristmasTree />
      <SantasJourney />
      <Stories />
      
    </>
  );
};

export default Home;
