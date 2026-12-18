
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Village = () => {
  const villageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".village-heading", {
        y: 50,
        opacity: 0,
        duration: 1.2,
        scrollTrigger: {
          trigger: villageRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".village-card", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".village-grid",
          start: "top 80%",
        },
      });
    }, villageRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
    id="village"
      
      ref={villageRef}
      className="relative w-full bg-[#031B16] py-24 md:py-32 px-6 md:px-12 lg:px-16 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-[#D6B76C]/5 rounded-full blur-3xl" />

      <div className="relative w-full max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="village-heading text-center mb-12 md:mb-16">

          <span className="text-[#D6B76C] uppercase tracking-[0.4em] text-xs">
            A World Of Wonder
          </span>

          <h2 className="font-serif text-4xl md:text-6xl text-[#F5EBD0] mt-5">
            Welcome to the{" "}
            <span className="italic text-[#D6B76C]">
              Christmas Village
            </span>
          </h2>

          <p className="text-white/60 max-w-xl mx-auto mt-6 leading-8">
            A little world filled with wonder, warmth and Christmas
            magic. Every corner holds a story waiting to unfold.
          </p>

        </div>

        {/* Village Cards */}
        <div className="village-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

          {/* Card 1 */}
          <div className="village-card group relative h-[420px] overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=85"
              alt="Snowy Christmas cottage"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-linear-to-t from-[#031B16] via-[#031B16]/20 to-transparent" />

            <div className="absolute bottom-8 left-7 right-5">
              <span className="text-[#D6B76C] text-xs uppercase tracking-[0.3em]">
                01 / The Beginning
              </span>

              <h3 className="text-[#F5EBD0] font-serif text-3xl mt-3">
                Snowy Village
              </h3>

              <p className="text-white/60 text-sm mt-3">
                Where every little home glows with warmth.
              </p>
            </div>

          </div>

          {/* Card 2 */}
          <div className="village-card group relative h-[420px] overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=900&q=85"
              alt="Christmas decorations and lights"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-linear-to-t from-[#031B16] via-[#031B16]/20 to-transparent" />

            <div className="absolute bottom-8 left-7 right-5">
              <span className="text-[#D6B76C] text-xs uppercase tracking-[0.3em]">
                02 / The Celebration
              </span>

              <h3 className="text-[#F5EBD0] font-serif text-3xl mt-3">
                Christmas Lights
              </h3>

              <p className="text-white/60 text-sm mt-3">
                A thousand little lights, one beautiful feeling.
              </p>
            </div>

          </div>

          {/* Card 3 */}
          <div className="village-card group relative h-[420px] overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1482517967863-00e15c9b44be?auto=format&fit=crop&w=900&q=85"
              alt="Magical Christmas tree"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-linear-to-t from-[#031B16] via-[#031B16]/20 to-transparent" />

            <div className="absolute bottom-8 left-7 right-5">
              <span className="text-[#D6B76C] text-xs uppercase tracking-[0.3em]">
                03 / The Wonder
              </span>

              <h3 className="text-[#F5EBD0] font-serif text-3xl mt-3">
                Winter Wonders
              </h3>

              <p className="text-white/60 text-sm mt-3">
                Where childhood dreams come alive.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Village;
