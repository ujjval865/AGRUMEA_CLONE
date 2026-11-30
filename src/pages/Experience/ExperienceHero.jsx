import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ExperienceHero = () => {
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
        ".experience-image-layer",
        {
          scaleX: 0.8,
        },
        {
          scaleX: 1.08,
          ease: "none",
          transformOrigin: "center center",
          scrollTrigger: {
            trigger: ".experience-hero-image",
            start: "top 85%",
            end: "top 30%",
            scrub: 1,
          },
        }
      );

      // Image Heading Animation
      gsap.from(".experience-story-title", {
        y: 200,
        autoAlpha: 0,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".experience-hero-image",
          start: "top 40%",
          toggleActions: "play none none reverse",
        },
      });

      // Description Animation
      gsap.from(".experience-description-content", {
        y: 35,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".experience-description-content",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen overflow-x-clip bg-[#F6EAE2] pt-52"
    >
      {/* Main Heading */}
      <div className="overflow-hidden">
        <h1
          ref={titleRef}
          className="text-[13vw] text-[#E94E1B] uppercase font-['IvyMode'] leading-[0.82] tracking-widest text-center"
        >
          Experience
        </h1>
      </div>

      {/* Main Image Container */}
      <div className="experience-hero-image relative h-screen w-full mt-20">
        {/* Image Layer */}
        <div className="experience-image-layer absolute inset-0 overflow-hidden rounded-3xl will-change-transform">
          <img
            src="https://images.prismic.io/agrumea-site/aiq0MqlQnVZVENrK_experience_result.webp?auto=format%2Ccompress&rect=0%2C0%2C1920%2C1440&w=1920"
            alt="Agrumea experience"
            className="absolute inset-0 h-full w-full rounded-3xl object-cover object-center"
          />

          {/* Image Heading */}
          <h2
            className="
              experience-story-title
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
            <span>AN EXPERIENCE</span>
            <span>OF PLACES</span>
            <span>AND FLAVOURS</span>
          </h2>
        </div>
      </div>

      {/* Description Section */}
      <div
        className="
          experience-description-content
          w-full min-h-[70vh]
          flex flex-col justify-center items-center
          px-5 text-center text-[#762530] py-10
        "
      >
        <span className="mb-7 text-lg">◆</span>

        <p
          className="
            w-full max-w-96
            font-['IvyStyle']
            text-xl md:text-3xl
            leading-[1.4]
            
          "
        >
          We believe that to truly understand the flavour of an orange or
          the intensity of a jam, you need to sink your feet into the soil
          where they were born. We invite you to discover our citrus grove
          not as spectators, but as protagonists. Among the scents of
          blossoming flowers and the gold of fruits ready for harvest, we
          have created paths designed for those who seek authenticity, the
          silence of nature and the pleasure of sharing.
        </p>

        <span className="mt-7 text-lg">◆</span>
      </div>
    </section>
  );
};

export default ExperienceHero;
