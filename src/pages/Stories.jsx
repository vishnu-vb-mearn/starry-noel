
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, Snowflake, Heart, Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Stories = () => {
  const sectionRef = useRef(null);

  const stories = [
    {
      number: "01",
      title: "The First Snow",
      description:
        "The world turns white, rooftops sparkle, and every snowflake brings a little wonder. Winter has its own beautiful way of welcoming Christmas.",
      icon: Snowflake,
    },
    {
      number: "02",
      title: "A Season of Giving",
      description:
        "Behind every wrapped gift is a thoughtful gesture. Christmas reminds us that even the smallest act of kindness can make someone's day brighter.",
      icon: Heart,
    },
    {
      number: "03",
      title: "The Magic of Togetherness",
      description:
        "Warm lights, familiar laughter and moments around the table. The most beautiful Christmas memories are the ones we create together.",
      icon: Star,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".stories-heading", {
        y: 40,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".story-item", {
        x: -40,
        opacity: 0,
        duration: 1,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stories-list",
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
    id="stories"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#031B16] px-6 py-24 md:px-16"
    >
      {/* Background decoration */}
      <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#D6B76C]/10 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="stories-heading mb-16 text-center">
          <div className="mb-5 flex items-center justify-center gap-2 text-[#D6B76C]">
            <BookOpen size={18} />
            <span className="text-xs uppercase tracking-[4px]">
              Tales of Christmas
            </span>
          </div>

          <h2 className="font-serif text-4xl text-[#F5EBD0] md:text-6xl">
            Every Christmas
            <span className="mt-2 block italic text-[#D6B76C]">
              Has a Story
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#D8D8C9]/70 md:text-base">
            Some stories are not found in books.
            They live in little moments, kind hearts
            and memories that stay with us forever.
          </p>
        </div>

        {/* Stories */}
        <div className="stories-list mx-auto max-w-4xl">

          {stories.map((story, index) => {
            const Icon = story.icon;

            return (
              <div
                key={story.number}
                className="story-item grid gap-6 border-t border-[#D6B76C]/20 py-10 md:grid-cols-[100px_1fr_2fr] md:items-center"
              >
                {/* Number */}
                <p className="font-serif text-3xl italic text-[#D6B76C]/60">
                  {story.number}
                </p>

                {/* Title and icon */}
                <div>
                  <Icon
                    size={25}
                    strokeWidth={1.3}
                    className="mb-4 text-[#D6B76C]"
                  />

                  <h3 className="font-serif text-2xl text-[#F5EBD0]">
                    {story.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="max-w-lg text-sm leading-8 text-[#D8D8C9]/65">
                  {story.description}
                </p>
              </div>
            );
          })}

        </div>

        {/* Closing text */}
        <div className="mt-12 border-t border-[#D6B76C]/20 pt-10 text-center">
          <p className="font-serif text-xl italic text-[#D6B76C] md:text-2xl">
            The magic is in the moments.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Stories;
