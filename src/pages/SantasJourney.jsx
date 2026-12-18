
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Moon, Gift, House, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SantasJourney = () => {
  const sectionRef = useRef(null);

  const journey = [
    {
      number: "01",
      title: "The Journey Begins",
      description:
        "As the stars begin to shine, Santa prepares his sleigh for a magical night.",
      icon: Moon,
      time: "A Starry Evening",
    },
    {
      number: "02",
      title: "Across the Sky",
      description:
        "With reindeer leading the way, Santa travels across the beautiful winter sky.",
      icon: Sparkles,
      time: "Through the Night",
    },
    {
      number: "03",
      title: "Spreading Joy",
      description:
        "Every home receives a little Christmas magic, wrapped with love and happiness.",
      icon: House,
      time: "Christmas Eve",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".journey-heading", {
        y: 40,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".journey-item", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".journey-list",
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
    id="santas-journey"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#041F19] px-6 py-24 md:px-16"
    >
      {/* Background decoration */}
      <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#D6B76C]/10 blur-3xl"></div>
      <div className="absolute -left-32 bottom-10 h-72 w-72 rounded-full bg-green-700/10 blur-3xl"></div>

      <div className="relative mx-auto max-w-6xl">

        {/* Heading */}
        <div className="journey-heading mb-16 text-center">
          <div className="mb-5 flex items-center justify-center gap-2 text-[#D6B76C]">
            <Sparkles size={17} />
            <span className="text-xs uppercase tracking-[4px]">
              A Night to Remember
            </span>
          </div>

          <h2 className="font-serif text-4xl text-[#F5EBD0] md:text-6xl">
            Santa's Magical
            <span className="mt-2 block italic text-[#D6B76C]">
              Journey
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#D8D8C9]/70 md:text-base">
            One special night, countless happy moments.
            Follow Santa as he travels through the magical
            Christmas night.
          </p>
        </div>

        {/* Journey Timeline */}
        <div className="journey-list relative grid gap-12 md:grid-cols-3 md:gap-8">

          {/* Timeline line */}
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-[#D6B76C]/30 md:block"></div>

          {journey.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="journey-item relative text-center"
              >
                {/* Icon */}
                <div className="relative z-10 mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#D6B76C]/40 bg-[#082A20] text-[#D6B76C]">
                  <Icon size={30} strokeWidth={1.3} />
                </div>

                <p className="mb-3 text-xs tracking-[3px] text-[#D6B76C]">
                  {item.number} / 03
                </p>

                <h3 className="font-serif text-2xl text-[#F5EBD0]">
                  {item.title}
                </h3>

                <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-[#D8D8C9]/65">
                  {item.description}
                </p>

                <div className="mt-6 flex items-center justify-center gap-2 text-xs uppercase tracking-[2px] text-[#D6B76C]/80">
                  <span className="h-px w-6 bg-[#D6B76C]/50"></span>
                  {item.time}
                  <span className="h-px w-6 bg-[#D6B76C]/50"></span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing message */}
        <div className="mt-20 text-center">
          <Gift
            size={27}
            strokeWidth={1.3}
            className="mx-auto mb-5 text-[#D6B76C]"
          />

          <p className="font-serif text-xl italic text-[#F5EBD0]/80 md:text-2xl">
            "The best part of Christmas is the joy we share."
          </p>
        </div>

      </div>
    </section>
  );
};

export default SantasJourney;
