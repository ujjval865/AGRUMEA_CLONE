
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pantryContent } from "./pantryData";

gsap.registerPlugin(ScrollTrigger);

const PantryStory = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      // Horizontal Image Expansion
      gsap.fromTo(
        ".pantry-image-layer",
        {
          scaleX: 0.8,
        },
        {
          scaleX: 1.08,
          ease: "none",
          transformOrigin: "center center",
          scrollTrigger: {
            trigger: ".pantry-story-image",
            start: "top 85%",
            end: "top 30%",
            scrub: 1,
          },
        }
      );

      // Image Heading Animation
      gsap.from(".pantry-story-title", {
        y: 200,
        autoAlpha: 0,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".pantry-story-image",
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
      });

      // Description Animation
      gsap.from(".pantry-description-content", {
        y: 35,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".pantry-description-content",
          start: "top 85%",
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#F6EAE2] px-[1.5%] pt-0"
    >
      {/* Main Image Container */}
      <div className="
  pantry-story-image
  relative
  h-screen min-h-screen
  w-full
">

        {/* Image Layer */}
        <div className="
          pantry-image-layer
          absolute inset-0
          rounded-[5px]
          will-change-transform
        ">
          <img
            src={pantryContent.heroImage}
            alt="Agrumea pantry collection"
            className="
              pantry-image
              absolute inset-0
              h-full w-full
              rounded-[5px]
              object-cover object-center
            "
          />

          <div className="
            absolute inset-0
            rounded-[5px]
            bg-black/10
          " />
        </div>

        {/* Image Heading */}
        <h2 className="
          pantry-story-title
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
        ">
          <span>OUR LAND, ONE</span>
          <span>JAR AT A TIME.</span>
        </h2>

      </div>

      {/* Description Section */}
      <div className="
        pantry-description-content
        w-full min-h-[70vh]
        flex flex-col justify-center items-center
        px-5 text-center text-[#762530]
      ">
        <span className="mb-7 text-lg">◆</span>

        <p className="
          w-full max-w-[650px]
          font-['IvyStyle']
          text-xl md:text-2xl
          leading-[1.8]
        ">
          {pantryContent.description}
        </p>

        <span className="mt-7 text-lg">◆</span>
      </div>

    </section>
  );
};

export default PantryStory;
