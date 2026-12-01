
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sections = [
  { id: "pantry-jams", label: "Jams" },
  { id: "pantry-creams", label: "Creams" },
  { id: "pantry-savoury", label: "Savoury" },
  { id: "pantry-monopack", label: "Mono Pack" },
];

const PantrySectionNav = () => {
  const navRef = useRef(null);
  const [activeSection, setActiveSection] = useState("pantry-jams");

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(navRef.current, {
        y: 120,
        autoAlpha: 0,
      });

      // Bottom navigation reveal and hide
      ScrollTrigger.create({
        trigger: "#pantry-jams",
        start: "top 85%",
        endTrigger: "#pantry-monopack",
        end: "bottom top",

        onEnter: () => {
          gsap.to(navRef.current, {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            ease: "power3.out",
            overwrite: true,
          });
        },

        onLeave: () => {
          gsap.to(navRef.current, {
            y: 120,
            autoAlpha: 0,
            duration: 0.6,
            ease: "power3.in",
            overwrite: true,
          });
        },

        onEnterBack: () => {
          gsap.to(navRef.current, {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            ease: "power3.out",
            overwrite: true,
          });
        },

        onLeaveBack: () => {
          gsap.to(navRef.current, {
            y: 120,
            autoAlpha: 0,
            duration: 0.6,
            ease: "power3.in",
            overwrite: true,
          });
        },
      });

      // Active tab according to current section
      sections.forEach((section) => {
        ScrollTrigger.create({
          trigger: `#${section.id}`,
          start: "top center",
          end: "bottom center",

          onEnter: () => setActiveSection(section.id),
          onEnterBack: () => setActiveSection(section.id),
        });
      });
    });

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);

    target?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <nav
      ref={navRef}
      className="
        fixed bottom-6 left-1/2 z-[100]
        flex w-[calc(100%-32px)] max-w-[720px]
        -translate-x-1/2
        items-center justify-between
        gap-1 rounded-full
        border border-white/50
        bg-white/85 p-2
        shadow-[0_10px_40px_rgba(80,35,25,0.12)]
        backdrop-blur-xl
      "
    >
      {sections.map((section) => {
        const isActive = activeSection === section.id;

        return (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className={`
              flex-1 rounded-full
              px-3 py-4
              text-sm font-semibold
              transition-all duration-500
              sm:px-5 sm:text-base
              ${
                isActive
                  ? "bg-[#E94E1B] text-white"
                  : "bg-transparent text-[#762530] hover:bg-[#E94E1B]/10"
              }
            `}
          >
            {section.label}
          </button>
        );
      })}
    </nav>
  );
};

export default PantrySectionNav;
