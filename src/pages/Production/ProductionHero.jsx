
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ProductionHero = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Main Heading Animation
      gsap.from(titleRef.current, {
        y: 80,
        autoAlpha: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.1,
      });

      // Horizontal Image Expansion
      gsap.fromTo(
        ".production-image-layer",
        {
          scaleX: 0.8,
        },
        {
          scaleX: 1.08,
          ease: "none",
          transformOrigin: "center center",
          scrollTrigger: {
            trigger: ".production-hero-image",
            start: "top 85%",
            end: "top 30%",
            scrub: 1,
          },
        }
      );

      // Image Heading Animation
      gsap.from(".production-story-title", {
        y: 200,
        autoAlpha: 0,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".production-hero-image",
          start: "top 40%",
          toggleActions: "play none none reverse",
        },
      });

      // Description Animation (Same as PantryStory)
      gsap.from(".production-description-content", {
        y: 35,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".production-description-content",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen overflow-x-clip  bg-[#F6EAE2] pt-52"
    >
      {/* Main Heading */}
      <div className="overflow-hidden">
        <h1
          ref={titleRef}
          className="text-[13vw] text-[#E94E1B] uppercase font-['IvyMode'] leading-[0.82] tracking-widest text-center"
        >
          Production
        </h1>
      </div>

      {/* Main Image Container */}
      <div className="production-hero-image relative h-screen w-full mt-20">
        {/* Image Layer */}
        <div className="production-image-layer absolute inset-0 overflow-hidden rounded-3xl will-change-transform">
          <img
            src="https://images.prismic.io/agrumea-site/aiwEEalQnVZVESdk_limoni_result.webp?auto=format%2Ccompress&rect=0%2C0%2C1920%2C1440&w=1920"
            alt=""
            className="absolute inset-0 h-full w-full rounded-3xl object-cover object-center"
          />

          {/* Image Heading */}
          <h2
            className="
              production-story-title
              absolute inset-0 z-10
              flex flex-col items-center justify-center
              w-full px-4 md:px-12
              text-center
              font-['IvyMode']
              text-3xl md:text-5xl lg:text-8xl
              font-normal
              leading-[0.95]
              tracking-wider
              text-white
            "
          >
            <span>THE BOUNTY</span>
            <span>OF OUR LAND</span>
          </h2>
        </div>
      </div>

      {/* Description Section */}
      <div
        className="
          production-description-content
          w-full min-h-[70vh]
          flex flex-col justify-center items-center
          px-5 text-center text-[#762530]
        "
      >
        <span className="mb-7 text-lg">◆</span>

        <p
          className="
            w-full max-w-[650px]
            font-['IvyStyle']
            text-xl md:text-2xl
            leading-[1.8]
          "
        >
          Our daily life is made of fragrant citrus fruits, freshly
          harvested almonds and emerald green pistachios, we respect our
          land and its rhythms. We cultivate, transform and preserve with
          the same care, generation after generation. This is Agrumea Farm.
        </p>

        <span className="mt-7 text-lg">◆</span>
      </div>
    </section>
  );
};

export default ProductionHero;
