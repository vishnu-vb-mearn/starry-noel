
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Moments = () => {
  const momentsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".moments-heading", {
        y: 40,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: momentsRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".moment-item", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".moments-grid",
          start: "top 80%",
        },
      });
    }, momentsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={momentsRef}
      className="relative bg-[#031B16] py-28 px-6 overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto">

        {/* Heading */}
        <div className="moments-heading text-center mb-16">

          <Sparkles className="text-[#D6B76C] mx-auto mb-5" size={24} />

          <span className="text-[#D6B76C] uppercase tracking-[0.4em] text-xs">
            Little Things, Lasting Memories
          </span>

          <h2 className="font-serif text-4xl md:text-6xl text-[#F5EBD0] mt-5">
            Moments of{" "}
            <span className="italic text-[#D6B76C]">
              Christmas
            </span>
          </h2>

          <p className="text-white/60 max-w-xl mx-auto mt-6 leading-8">
            It's the little moments that make Christmas magical.
            Discover the warmth, joy and wonder of the season.
          </p>

        </div>

        {/* Moments Grid */}
        <div className="moments-grid grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Gift Room */}
          <div className="moment-item group relative h-125 overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1513883049090-d0b7439799bf?auto=format&fit=crop&w=1200&q=85"
              alt="Christmas presents"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-linear-to-t from-[#031B16] via-[#031B16]/20 to-transparent" />

            <div className="absolute bottom-10 left-9 right-9">

              <span className="text-[#D6B76C] uppercase tracking-[0.3em] text-xs">
                The Art of Giving
              </span>

              <div className="flex items-end justify-between mt-4">

                <div>
                  <h3 className="font-serif text-4xl text-[#F5EBD0]">
                    The Gift Room
                  </h3>

                  <p className="text-white/70 text-sm mt-3">
                    Wrapped with love, given with joy.
                  </p>
                </div>

                <ArrowUpRight
                  className="text-[#D6B76C] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  size={28}
                />

              </div>
            </div>
          </div>

          {/* Christmas Bakery */}
          <div className="moment-item group relative h-125 overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=1200&q=85"
              alt="Christmas bakery treats"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-linear-to-t from-[#031B16] via-[#031B16]/20 to-transparent" />

            <div className="absolute bottom-10 left-9 right-9">

              <span className="text-[#D6B76C] uppercase tracking-[0.3em] text-xs">
                A Taste of Christmas
              </span>

              <div className="flex items-end justify-between mt-4">

                <div>
                  <h3 className="font-serif text-4xl text-[#F5EBD0]">
                    Christmas Bakery
                  </h3>

                  <p className="text-white/70 text-sm mt-3">
                    Sweet little treats made for winter days.
                  </p>
                </div>

                <ArrowUpRight
                  className="text-[#D6B76C] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  size={28}
                />

              </div>
            </div>
          </div>

          {/* Cozy Fireplace */}
          <div className="moment-item group relative h-100 md:col-span-2 overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=85"
              alt="Cozy winter evening"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-linear-to-r from-[#031B16]/90 via-[#031B16]/40 to-transparent" />

            <div className="absolute top-1/2 -translate-y-1/2 left-8 md:left-16 max-w-lg">

              <span className="text-[#D6B76C] uppercase tracking-[0.3em] text-xs">
                The Warmth of Togetherness
              </span>

              <h3 className="font-serif text-4xl md:text-5xl text-[#F5EBD0] mt-5">
                The Cozy Fireplace
              </h3>

              <p className="text-white/70 leading-7 mt-5">
                Where stories are shared, memories are made
                and the world feels a little warmer.
              </p>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Moments;
