import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { experienceData } from "./experienceData";
import CardSlice from "./CardSlice";

gsap.registerPlugin(ScrollTrigger);

const DiscoverExperience = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const stackRef = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        yPercent: 105,
        autoAlpha: 0,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 85%",
          once: true,
        },
      });

      /*
        Pin animation only on tablet/desktop.
        Mobile uses normal stacked cards, so it remains smooth.
      */
      media.add("(min-width: 768px)", () => {
        const cards = gsap.utils.toArray(
          stackRef.current.querySelectorAll(".experience-card")
        );

        if (cards.length !== 3) return;

        /*
          First card starts visible.
          This removes the large empty space after the heading.
        */
        gsap.set(cards[0], {
          yPercent: 0,
          scale: 1,
          rotation: 0,
        });

        gsap.set([cards[1], cards[2]], {
          yPercent: 110,
          scale: 1,
          rotation: 0,
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stackRef.current,
            start: "top top+=80",
            end: () => `+=${window.innerHeight * 2.2}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Card 2 enters; Card 1 moves backward.
        timeline.to(
          cards[0],
          {
            scale: 0.94,
            y: -22,
            rotation: -1.2,
            duration: 1,
            ease: "none",
          },
          "card-two"
        );

        timeline.to(
          cards[1],
          {
            yPercent: 0,
            duration: 1,
            ease: "none",
          },
          "card-two"
        );

        // Card 3 enters; Card 2 moves backward.
        timeline.to(
          cards[1],
          {
            scale: 0.94,
            y: -22,
            rotation: -1.2,
            duration: 1,
            ease: "none",
          },
          "card-three"
        );

        timeline.to(
          cards[2],
          {
            yPercent: 0,
            duration: 1,
            ease: "none",
          },
          "card-three"
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      media.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="overflow-x-clip bg-[#F39200] px-4 pb-20 pt-28 sm:px-6 md:px-8 md:pt-36 lg:px-10 lg:pt-40"
    >
      {/* Heading */}
      <div className="relative mx-auto mb-8 max-w-[1400px] md:mb-10">
        <div className="overflow-hidden">
          <h1
            ref={headingRef}
            className="
              text-center font-['IvyMode']
              text-[clamp(58px,11vw,180px)]
              leading-[0.82] tracking-[-0.03em]
              text-[#762530] uppercase
            "
          >
            <span className="block">Discover</span>
            <span className="block">our</span>
            <span className="block">experience</span>
          </h1>
        </div>

        <span className="absolute left-0 top-1/2 hidden -translate-y-1/2 text-xs font-bold uppercase leading-tight text-white md:block">
          Harvesting &<br />
          Tasting
        </span>

        <span className="absolute right-0 top-1/2 hidden -translate-y-1/2 text-right text-xs font-bold uppercase leading-tight text-white md:block">
          Flavours &<br />
          Tasting
        </span>
      </div>

      {/* Card stack */}
      <div
        ref={stackRef}
        className="
          relative mx-auto mt-6 w-full max-w-[1080px]
          md:h-[clamp(560px,68vh,720px)]
        "
      >
        {experienceData.map((experience) => (
          <CardSlice key={experience.id} experience={experience} />
        ))}
      </div>
    </section>
  );
};

export default DiscoverExperience;