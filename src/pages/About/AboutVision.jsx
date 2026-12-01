
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutVision = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const titleLetters =
        titleRef.current.querySelectorAll(".vision-letter");

      const fruitImages = gsap.utils.toArray(".vision-fruit");

      // Floating fruit animations
      fruitImages.forEach((fruit, index) => {
        gsap.to(fruit, {
          y: index % 2 === 0 ? -14 : 14,
          rotation: index % 2 === 0 ? 5 : -5,
          duration: 2.5 + index * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      // VISION entrance animation
      gsap.from(titleLetters, {
        yPercent: 120,
        rotationX: -65,
        opacity: 0,
        stagger: 0.12,
        duration: 1.4,
        ease: "power4.out",
        delay: 0.2,
      });

      // Subtitle entrance
      gsap.from(subtitleRef.current, {
        opacity: 0,
        y: 25,
        duration: 1,
        delay: 0.9,
        ease: "power3.out",
      });

      // Scroll animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=130%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Background image zoom
      tl.to(
        imageRef.current,
        {
          scale: 1.12,
          backgroundPosition: "center 75%",
          duration: 1,
          ease: "power2.inOut",
        },
        0
      );

      // VISION letters exit
      tl.to(
        titleLetters,
        {
          yPercent: -120,
          rotationX: 35,
          opacity: 0,
          stagger: 0.045,
          duration: 0.7,
          ease: "power3.in",
        },
        0
      );

      // Subtitle exit
      tl.to(
        subtitleRef.current,
        {
          y: -35,
          opacity: 0,
          duration: 0.45,
        },
        0
      );

      // Fruits move outward and disappear
      tl.to(
        fruitImages,
        {
          y: (index) => index < 2 ? -65 : 65,
          x: (index) => index % 2 === 0 ? -45 : 45,
          scale: 0.75,
          opacity: 0,
          stagger: 0.06,
          duration: 0.7,
          ease: "power2.inOut",
        },
        0
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#F6EAE2]"
    >
      {/* Background Image */}
      <div
        ref={imageRef}
        className="absolute inset-0 z-[1] h-full w-full"
        style={{
          backgroundImage:
            "url('https://images.prismic.io/agrumea-site/aivXv6lQnVZVER1t_fondo_result.webp?auto=format&compress&w=1920')",
          backgroundSize: "cover",
          backgroundPosition: "center 65%",
        }}
      >
        <div className="absolute inset-0 bg-black/15" />

        {/* Top Label */}
        <div className="absolute left-6 top-7 z-10 text-[10px] tracking-[0.25em] text-white md:left-12 md:top-10">
          AGRUMEA — OUR PHILOSOPHY
        </div>

        {/* Floating Fruits */}
        <img
          src="/images/preloader/fruit-04.svg"
          alt=""
          className="vision-fruit absolute left-[9%] top-[27%] z-10 w-[clamp(45px,7vw,90px)] opacity-45"
        />

        <img
          src="/images/preloader/fruit-05.svg"
          alt=""
          className="vision-fruit absolute right-[13%] top-[17%] z-10 w-[clamp(45px,6vw,80px)] opacity-45"
        />

        <img
          src="/images/preloader/fruit-07.svg"
          alt=""
          className="vision-fruit absolute bottom-[17%] left-[19%] z-10 w-[clamp(45px,7vw,90px)] opacity-45"
        />

        <img
          src="/images/preloader/fruit-08.svg"
          alt=""
          className="vision-fruit absolute bottom-[22%] right-[9%] z-10 w-[clamp(40px,5vw,65px)] opacity-45"
        />

        {/* VISION Typography */}
        <div className="absolute inset-0 z-[5] flex items-center justify-center px-3">
          <h1
            ref={titleRef}
            className="
              flex overflow-hidden
              font-['IvyMode']
              text-[clamp(65px,17vw,245px)]
              leading-[0.85]
              tracking-[-0.065em]
              text-[#FFF8EF]
              [perspective:800px]
            "
          >
            {"VISION".split("").map((letter, index) => (
              <span
                key={index}
                className="vision-letter inline-block"
              >
                {letter}
              </span>
            ))}
          </h1>
        </div>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="
            absolute bottom-[12%] left-1/2 z-10
            w-[190px] -translate-x-1/2
            text-center
            font-['IvyStyle']
            text-sm leading-relaxed
            text-white
            md:bottom-[15%]
          "
        >
          Growing the future,
          <br />
          starting from the earth.
        </p>
      </div>
    </section>
  );
};

export default AboutVision;
