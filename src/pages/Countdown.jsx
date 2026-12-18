
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Countdown = () => {
  const countdownRef = useRef(null);

  // Calculate time until Christmas
  const calculateTime = () => {
    const now = new Date();

    let christmas = new Date(
      now.getFullYear(),
      11,
      25,
      0,
      0,
      0
    );

    if (now >= christmas) {
      christmas = new Date(
        now.getFullYear() + 1,
        11,
        25,
        0,
        0,
        0
      );
    }

    const difference = christmas.getTime() - now.getTime();

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTime);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // GSAP heading animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".countdown-content", {
        y: 40,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: countdownRef.current,
          start: "top 75%",
        },
      });
    }, countdownRef);

    return () => ctx.revert();
  }, []);

  const countdownItems = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section
      ref={countdownRef}
      className="relative bg-[#031B16] py-28 px-6 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#D6B76C]/10 rounded-full blur-3xl" />

      <div className="relative w-full max-w-7xl mx-auto text-center">

        {/* Heading */}
        <div className="countdown-content">

          <Sparkles
            size={26}
            className="text-[#D6B76C] mx-auto mb-6"
          />

          <span className="text-[#D6B76C] uppercase tracking-[0.4em] text-xs">
            The Most Wonderful Time of the Year
          </span>

          <h2 className="font-serif text-4xl md:text-6xl text-[#F5EBD0] mt-6">
            The Magic Begins{" "}
            <span className="italic text-[#D6B76C]">
              In...
            </span>
          </h2>

          <p className="text-white/60 mt-6 leading-8">
            Every second brings us closer to the most magical
            day of the year.
          </p>

        </div>

        {/* Countdown boxes */}
        <div className="countdown-grid grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-7 mt-16">

          {countdownItems.map((item) => (
            <div
              key={item.label}
              className="countdown-box border border-[#D6B76C]/30 bg-[#0A2921]/60 py-10 px-4"
            >
              <h3 className="font-serif text-5xl md:text-6xl text-[#D6B76C]">
                {String(item.value).padStart(2, "0")}
              </h3>

              <p className="text-white/50 uppercase tracking-[0.3em] text-xs mt-5">
                {item.label}
              </p>
            </div>
          ))}

        </div>

        {/* Bottom text */}
        <div className="mt-16">
          <div className="h-px w-20 bg-[#D6B76C]/50 mx-auto mb-6" />

          <p className="font-serif italic text-xl text-[#F5EBD0]/80">
            "The magic of Christmas lives in every moment."
          </p>

          <span className="block text-[#D6B76C] text-xs uppercase tracking-[0.3em] mt-5">
            Starry Noel
          </span>
        </div>

      </div>
    </section>
  );
};

export default Countdown;
