import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutFruitStory = () => {
  const sectionRef = useRef(null);

  const tomatoRef = useRef(null);
  const papayaRef = useRef(null);
  const brinjalRef = useRef(null);
  const strawberryRef = useRef(null);

  const labelRef = useRef(null);
  const textRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const fruits = [
        tomatoRef.current,
        papayaRef.current,
        brinjalRef.current,
        strawberryRef.current,
      ];

      // Initial fruit positions
      gsap.set(fruits, {
        xPercent: -50,
        yPercent: -50,
        x: 0,
        y: 0,
        transformOrigin: "center center",
      });

      // Tomato stays in front initially
      gsap.set(tomatoRef.current, {
        scale: 1,
        opacity: 1,
        zIndex: 5,
      });

      // Other fruits remain hidden behind tomato
      gsap.set(papayaRef.current, {
        scale: 0.35,
        opacity: 0,
        zIndex: 4,
      });

      gsap.set(brinjalRef.current, {
        scale: 0.3,
        opacity: 0,
        zIndex: 3,
      });

      gsap.set(strawberryRef.current, {
        scale: 0.25,
        opacity: 0,
        zIndex: 2,
      });

      // Center text initial state
      gsap.set([labelRef.current, textRef.current], {
        opacity: 0,
        y: 35,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${Math.max(window.innerHeight * 1.8, 1400)}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Increased horizontal spacing
      const cornerX = () => Math.min(window.innerWidth * 0.34, 300);

      // Increased vertical spacing
      const cornerY = () => Math.min(window.innerHeight * 0.29, 220);

      // 01. Tomato - Top Right
      tl.to(
        tomatoRef.current,
        {
          x: cornerX,
          y: () => -cornerY(),
          scale: 1.15,
          duration: 1,
          ease: "power2.inOut",
        },
        0,
      );

      // 02. Papaya - Top Left
      tl.to(
        papayaRef.current,
        {
          x: () => -cornerX(),
          y: () => -cornerY(),
          scale: 1.15,
          opacity: 1,
          duration: 1,
          ease: "power2.inOut",
        },
        0,
      );

      // 03. Brinjal - Bottom Left
      tl.to(
        brinjalRef.current,
        {
          x: () => -cornerX(),
          y: cornerY,
          scale: 1.2,
          opacity: 1,
          duration: 1,
          ease: "power2.inOut",
        },
        0,
      );

      // 04. Strawberry - Bottom Right
      tl.to(
        strawberryRef.current,
        {
          x: cornerX,
          y: cornerY,
          scale: 1.2,
          opacity: 1,
          duration: 1,
          ease: "power2.inOut",
        },
        0,
      );

      // 05. Center label reveal
      tl.to(
        labelRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
        },
        0.55,
      );

      // 06. Center heading reveal
      tl.to(
        textRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
        },
        0.65,
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[#F6EAE2] text-[#762530]"
    >
      {/* Fruit Images */}

      {/* Papaya - Top Left */}
      <img
        ref={papayaRef}
        src="/images/preloader/fruit-04.svg"
        alt="Papaya"
        draggable="false"
        className="absolute left-1/2 top-1/2 z-[4] h-[clamp(120px,21vw,250px)]
w-[clamp(120px,21vw,250px)] object-contain will-change-transform"
      />

      {/* Brinjal - Bottom Left */}
      <img
        ref={brinjalRef}
        src="/images/preloader/fruit-07.svg"
        alt="Brinjal"
        draggable="false"
        className="absolute left-1/2 top-1/2 z-[3] h-[clamp(120px,21vw,250px)]
w-[clamp(120px,21vw,250px)] object-contain will-change-transform"
      />

      {/* Strawberry - Bottom Right */}
      <img
        ref={strawberryRef}
        src="/images/preloader/fruit-08.svg"
        alt="Strawberry"
        draggable="false"
        className="absolute left-1/2 top-1/2 z-[2] h-[clamp(120px,21vw,250px)]
w-[clamp(120px,21vw,250px)] object-contain will-change-transform"
      />

      {/* Tomato - Initially Front Center */}
      <img
        ref={tomatoRef}
        src="/images/preloader/fruit-05.svg"
        alt="Tomato"
        draggable="false"
        className="absolute left-1/2 top-1/2 z-[5] h-[clamp(120px,21vw,250px)]
w-[clamp(120px,21vw,250px)] object-contain will-change-transform"
      />

      {/* Center Content */}
      <div className="pointer-events-none absolute inset-0 z-[10] flex items-center justify-center px-6">
        <div className="mx-auto flex max-w-[480px] flex-col items-center text-center">
          <span
            ref={labelRef}
            className="mb-5 font-['IvyStyle'] text-[11px] uppercase tracking-[0.25em] text-[#762530]"
          >
            Our Story
          </span>

          <h2
            ref={textRef}
            className="font-['IvyMode'] text-[clamp(24px,3.2vw,42px)] leading-[1.15] text-[#762530]"
          >
            IT'S NOT JUST A BRAND,
            <br />
            BUT A PROMISE THAT
            <br />
            HAS BEEN KEPT
            <br />
            OVER TIME.
          </h2>

          <div className="mt-7 h-[7px] w-[7px] rotate-45 bg-[#762530]" />
        </div>
      </div>
    </section>
  );
};

export default AboutFruitStory;
