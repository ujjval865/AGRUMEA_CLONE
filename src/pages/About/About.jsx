import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AboutFruitStory from "./AboutFruitStory";
import AboutStory from "./AboutStory";
import AboutVision from "./AboutVision";
import VisionStory from "./VisionStory";
import AboutLastImage from "./AboutLastImage";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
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
        },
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
    <>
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
            About
          </h1>
        </div>

        {/* Main Image Container */}
        <div className="production-hero-image relative h-screen w-full mt-20">
          {/* Image Layer */}
          <div className="production-image-layer absolute inset-0 overflow-hidden rounded-3xl will-change-transform">
            <img
              src="https://images.prismic.io/agrumea-site/aivGNKlQnVZVERR7_chisiamo_result.webp?auto=format%2Ccompress&rect=0%2C0%2C1920%2C1440&w=1920"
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
              <span>A TREASURE</span>
              <span>GUARDED SINCE</span>
              <span>1968</span>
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
            w-full max-w-[950px]
            font-['IvyStyle']
            text-xl md:text-3xl
            leading-[1.8]
          "
          >
            Our story is rooted in Floridia (Syracuse), just a few kilometers
            from the town center, where our grandfather purchased his first
            citrus grove 50 years ago, recognizing in those trees a priceless
            heritage of aromas and flavors. A story that spans generations, all
            the way to the
            <br />
            <br />
            present day. Today, this "treasure" is in our hands, and we protect
            it with the same love as always, tending to each individual plant to
            harvest the finest fruit, respecting nature's rhythms and caring for
            the land.
          </p>

          <span className="mt-7 text-lg">◆</span>
        </div>
      </section>
      <AboutFruitStory />
      <AboutStory />
      <AboutVision />
      <VisionStory />
      <AboutLastImage />
    </>
  );
};

export default About;
