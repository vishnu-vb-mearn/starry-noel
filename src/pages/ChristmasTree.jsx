
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ChristmasTree = () => {
  const sectionRef = useRef(null);

  const lights = [
    { top: "25%", left: "48%" },
    { top: "35%", left: "35%" },
    { top: "38%", left: "60%" },
    { top: "48%", left: "27%" },
    { top: "50%", left: "70%" },
    { top: "60%", left: "20%" },
    { top: "62%", left: "78%" },
    { top: "72%", left: "30%" },
    { top: "74%", left: "65%" },
    { top: "83%", left: "42%" },
    { top: "85%", left: "55%" },
  ];

  const snowflakes = Array.from({ length: 30 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".tree-content", {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      gsap.from(".christmas-tree", {
        scale: 0.7,
        opacity: 0,
        duration: 1.5,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      gsap.to(".tree-light", {
        opacity: 0.3,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
      });

      gsap.to(".snowflake", {
        y: 500,
        duration: 7,
        repeat: -1,
        ease: "none",
        stagger: {
          each: 0.3,
          repeat: -1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#031B16] px-6 py-24 md:px-16"
    >
      {/* Background glow */}
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D6B76C]/10 blur-3xl"></div>

      {/* Snowfall */}
      {snowflakes.map((_, index) => (
        <span
          key={index}
          className="snowflake absolute top-0 text-white/60"
          style={{
            left: `${(index * 17) % 100}%`,
            fontSize: `${Math.random() * 8 + 5}px`,
            animationDelay: `${index * 0.2}s`,
          }}
        >
          ❄
        </span>
      ))}

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">

        {/* Christmas Tree */}
        <div className="christmas-tree relative flex justify-center">
          <div className="relative flex h-[430px] w-[320px] items-end justify-center">

            {/* Tree glow */}
            <div className="absolute bottom-12 h-72 w-72 rounded-full bg-green-500/10 blur-3xl"></div>

            {/* Star */}
            <div className="absolute top-0 z-20 text-5xl text-[#F5D78E] drop-shadow-[0_0_15px_#F5D78E]">
              ★
            </div>

            {/* Tree layers */}
            <div
              className="absolute top-12 h-40 w-36 bg-[#176447]"
              style={{
                clipPath: "polygon(50% 0, 0 100%, 100% 100%)",
              }}
            ></div>

            <div
              className="absolute top-28 h-48 w-52 bg-[#10553B]"
              style={{
                clipPath: "polygon(50% 0, 0 100%, 100% 100%)",
              }}
            ></div>

            <div
              className="absolute top-48 h-52 w-72 bg-[#0B422F]"
              style={{
                clipPath: "polygon(50% 0, 0 100%, 100% 100%)",
              }}
            ></div>

            {/* Tree lights */}
            {lights.map((light, index) => (
              <span
                key={index}
                className="tree-light absolute z-10 h-3 w-3 rounded-full bg-[#F5D78E] shadow-[0_0_12px_#F5D78E]"
                style={{
                  top: light.top,
                  left: light.left,
                }}
              ></span>
            ))}

            {/* Tree trunk */}
            <div className="absolute bottom-0 h-16 w-12 bg-[#70452B]"></div>

            {/* Gifts */}
            <div className="absolute -bottom-1 left-0 h-14 w-16 rounded-sm bg-[#8C2938]">
              <div className="absolute left-1/2 h-full w-3 -translate-x-1/2 bg-[#E5C477]"></div>
            </div>

            <div className="absolute -bottom-1 right-0 h-12 w-14 rounded-sm bg-[#D6B76C]">
              <div className="absolute left-1/2 h-full w-3 -translate-x-1/2 bg-[#8C2938]"></div>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="relative text-center md:text-left">

          <div className="tree-content mb-5 flex items-center justify-center gap-2 text-[#D6B76C] md:justify-start">
            <Sparkles size={18} />
            <span className="text-sm uppercase tracking-[4px]">
              The Christmas Spirit
            </span>
          </div>

          <h2 className="tree-content font-serif text-4xl leading-tight text-[#F5EBD0] md:text-6xl">
            A Little More
            <span className="mt-2 block italic text-[#D6B76C]">
              Christmas Magic
            </span>
          </h2>

          <p className="tree-content mx-auto mt-6 max-w-md text-base leading-8 text-[#D8D8C9]/70 md:mx-0">
            Beneath the glowing lights and sparkling stars,
            every little moment becomes a beautiful memory.
            Let the magic of Christmas fill your heart with
            warmth, joy and wonder.
          </p>

          <div className="tree-content mt-8 flex items-center justify-center gap-3 md:justify-start">
            <span className="h-px w-12 bg-[#D6B76C]"></span>
            <span className="font-serif italic text-[#D6B76C]">
              Merry Christmas
            </span>
            <span className="h-px w-12 bg-[#D6B76C]"></span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ChristmasTree;
