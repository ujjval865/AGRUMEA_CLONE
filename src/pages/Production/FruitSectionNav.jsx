
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FruitSectionNav = () => {
  const navRef = useRef(null);
  const [activeSection, setActiveSection] = useState("citrus-fruit");

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const nav = navRef.current;

      // Initially hidden
      gsap.set(nav, {
        y: 100,
        autoAlpha: 0,
      });

      // Show navigation when Citrus section approaches
      ScrollTrigger.create({
        trigger: "#citrus-fruit",
        start: "top 80%",
        endTrigger: "#dried-fruit",
        end: "bottom 20%",

        onEnter: () => {
          gsap.to(nav, {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power3.out",
            overwrite: true,
          });
        },

        onEnterBack: () => {
          gsap.to(nav, {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power3.out",
            overwrite: true,
          });
        },

        onLeave: () => {
          gsap.to(nav, {
            y: 100,
            autoAlpha: 0,
            duration: 0.6,
            ease: "power3.in",
            overwrite: true,
          });
        },

        onLeaveBack: () => {
          gsap.to(nav, {
            y: 100,
            autoAlpha: 0,
            duration: 0.6,
            ease: "power3.in",
            overwrite: true,
          });
        },
      });

      // Active Citrus Fruits tab
      ScrollTrigger.create({
        trigger: "#citrus-fruit",
        start: "top 55%",
        end: "bottom 55%",
        onEnter: () => setActiveSection("citrus-fruit"),
        onEnterBack: () => setActiveSection("citrus-fruit"),
      });

      // Active Dried Fruits tab
      ScrollTrigger.create({
        trigger: "#dried-fruit",
        start: "top 55%",
        end: "bottom 55%",
        onEnter: () => setActiveSection("dried-fruit"),
        onEnterBack: () => setActiveSection("dried-fruit"),
      });
    });

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);

    if (!target) return;

    const top =
      target.getBoundingClientRect().top +
      window.scrollY -
      100;

    window.scrollTo({
      top,
      behavior: "smooth",
    });
  };

  return (
    <div
      ref={navRef}
      className="
        fixed bottom-8 left-1/2 z-[100]
        -translate-x-1/2
        invisible opacity-0
      "
    >
      <div className="
        flex items-center gap-1
        rounded-full
        bg-[#F8F5EF]/95
        p-2
        shadow-[0_8px_35px_rgba(80,35,0,0.12)]
        backdrop-blur-md
      ">
        <button
          onClick={() => scrollToSection("citrus-fruit")}
          className={`
            whitespace-nowrap rounded-full
            px-6 py-4 sm:px-8
            font-['IvyStyle'] text-base sm:text-lg font-semibold
            transition-colors duration-500
            ${
              activeSection === "citrus-fruit"
                ? "bg-[#E94E1B] text-white"
                : "text-[#762530] hover:bg-[#E94E1B]/10"
            }
          `}
        >
          Citrus Fruits
        </button>

        <button
          onClick={() => scrollToSection("dried-fruit")}
          className={`
            whitespace-nowrap rounded-full
            px-6 py-4 sm:px-8
            font-['IvyStyle'] text-base sm:text-lg font-semibold
            transition-colors duration-500
            ${
              activeSection === "dried-fruit"
                ? "bg-[#E94E1B] text-white"
                : "text-[#762530] hover:bg-[#E94E1B]/10"
            }
          `}
        >
          Dried Fruits
        </button>
      </div>
    </div>
  );
};

export default FruitSectionNav;
