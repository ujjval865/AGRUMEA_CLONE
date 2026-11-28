
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { pantryContent } from "./pantryData";

const PantryHero = ({ preloaderComplete }) => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    if (!preloaderComplete || !titleRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 80,
        autoAlpha: 0,
        duration: 1.2,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [preloaderComplete]);

  return (
    <section
      ref={sectionRef}
      style={{
        paddingTop: "clamp(220px, 19.2vw, 345px)",
        paddingBottom: "clamp(70px, 6.9vw, 124px)",
      }}
      className="w-full bg-[#F6EAE2] px-[1.5%]"
    >
      <div className="overflow-hidden">
        <h1
          ref={titleRef}
          className="
            text-center
            font-['IvyMode']
            text-[clamp(100px,14vw,270px)]
            leading-[0.82]
            tracking-[-0.055em]
            text-[#E94E1B]
          "
        >
          {pantryContent.title}
        </h1>
      </div>
    </section>
  );
};

export default PantryHero;
