
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutLastImage = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        {
          scale: 0.85,
        },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 85%",
            end: "top 30%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden px-4 py-16 md:px-8"
    >
      <div className="mx-auto w-full overflow-hidden rounded-3xl">
        <img
          ref={imageRef}
          src="https://images.prismic.io/agrumea-site/aivfU6lQnVZVESDc_barattolisalati2_result.webp?auto=format%2Ccompress&w=1600"
          alt="Agrumea artisanal preserves"
          className="
            block
            h-[350px] w-full
            object-cover object-center
            will-change-transform
            sm:h-[450px]
            md:h-[550px]
            lg:h-[650px]
          "
        />
      </div>
    </section>
  );
};

export default AboutLastImage;
