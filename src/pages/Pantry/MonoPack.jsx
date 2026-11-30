
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const products = [
  { name: "Orange Marmalade", shelfLife: "36 months", weight: "30g" },
  { name: "Mandarin Marmalade", shelfLife: "36 months", weight: "30g" },
  { name: "Extra Strawberry Jam", shelfLife: "36 months", weight: "30g" },
  { name: "Extra Cherry Jam", shelfLife: "36 months", weight: "30g" },
  { name: "Extra Apricot Jam", shelfLife: "36 months", weight: "30g" },
  { name: "Extra Fig Jam", shelfLife: "36 months", weight: "30g" },
  { name: "Zagara Honey", shelfLife: "36 months", weight: "30g" },
  { name: "Pistachio Spread", shelfLife: "18 months", weight: "30g" },
  { name: "Almond Spread", shelfLife: "18 months", weight: "30g" },
  { name: "Hazelnut Spread", shelfLife: "18 months", weight: "30g" },
];

const MonoPack = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Heading Animation
      gsap.from(".monopack-title", {
        y: 100,
        autoAlpha: 0,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".monopack-title",
          start: "top 85%",
        },
      });

      // Description Animation
      gsap.from(".monopack-description", {
        y: 50,
        autoAlpha: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".monopack-description",
          start: "top 85%",
        },
      });

      // Intro Image Zoom Animation
      gsap.fromTo(
        ".monopack-intro-image",
        {
          scale: 0.85,
        },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".monopack-intro-image",
            start: "top 85%",
            end: "top 30%",
            scrub: 1,
          },
        }
      );

      // Table Rows Animation
      gsap.from(".monopack-table-row", {
        y: 35,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".monopack-table",
          start: "top 80%",
        },
      });

      // Last Image Horizontal Expansion
      gsap.fromTo(
        ".monopack-image-layer",
        {
          scaleX: 0.8,
          scaleY: 0.92,
        },
        {
          scaleX: 1.08,
          scaleY: 1,
          ease: "none",
          transformOrigin: "center center",
          scrollTrigger: {
            trigger: ".monopack-last-image",
            start: "top 85%",
            end: "top 30%",
            scrub: 1,
          },
        }
      );

      // Last Image Reveal
      gsap.from(".monopack-last-image", {
        autoAlpha: 0,
        y: 80,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".monopack-last-image",
          start: "top 85%",
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="flex w-full flex-col items-center justify-center"
    >
      <h1 className="monopack-title text-center font-['IvyMode'] text-[#E94E1B] text-[10vw] uppercase sm:text-[4vw] md:text-[8vw] lg:text-[10vw]">
        Mono Pack
      </h1>

      <p className="monopack-description savoury-text max-w-2xl text-center font-['IvyStyle'] text-base leading-[1.7] text-[#762530] sm:text-lg md:text-xl">
        We know that breakfast is one of the most memorable moments of a guest’s
        stay. That is why we have captured the freshness of our fruits in an
        elegant and refined single-serve format. An Agrumea line dedicated to
        high-end hospitality, where the artisanal quality of our Sicilian jams
        and marmalades meets the practicality required by professional service.
        Bring the sunshine of our citrus grove directly to your guests’ table,
        ensuring hygiene, freshness and an unforgettable flavour from the very
        first taste.
      </p>

      {/* Intro Image */}
      <div
        className="mx-auto w-full max-w-3xl overflow-hidden rounded-3xl"
        style={{ marginTop: "64px", marginBottom: "64px" }}
      >
        <img
          src="https://images.prismic.io/agrumea-site/aiSJmgeQX7-eW8Qx_monodose.webp?auto=format%2Ccompress&w=1600"
          alt=""
          className="monopack-intro-image h-80 w-full object-cover object-center sm:h-[450px] md:h-[520px] lg:h-[580px]"
        />
      </div>

      {/* Product Table */}
      <div className="monopack-table w-full overflow-x-auto">
        <table className="w-full border-collapse text-left font-['IvyStyle'] text-[#762530] sm:min-w-[600px] md:min-w-[800px] lg:min-w-[1000px]">
          <thead>
            <tr className="border-b-2 border-[#762530]">
              <th
                className="px-5 py-20 text-sm font-semibold uppercase tracking-wider sm:text-base"
                style={{ padding: "0 0 22px 0" }}
              >
                Product
              </th>

              <th
                className="px-5 py-20 text-sm font-semibold uppercase tracking-wider sm:text-base"
                style={{ padding: "0 0 22px 0" }}
              >
                Shelf life
              </th>

              <th
                className="px-5 py-20 text-sm font-semibold uppercase tracking-wider sm:text-base"
                style={{ padding: "0 0 22px 0" }}
              >
                Weight
              </th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr
                key={product.name}
                className="monopack-table-row border-b border-[#762530]/20 transition-colors duration-300 hover:bg-[#E94E1B]/5"
              >
                <td
                  className="px-5 py-20 text-base sm:text-lg"
                  style={{ padding: "26px 0" }}
                >
                  {product.name}
                </td>

                <td
                  className="px-5 py-20 text-sm sm:text-base"
                  style={{ padding: "26px 0" }}
                >
                  {product.shelfLife}
                </td>

                <td
                  className="px-5 py-20 text-sm sm:text-base"
                  style={{ padding: "26px 0" }}
                >
                  {product.weight}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Last Image with Scroll Animation */}
      <div
        className="monopack-last-image relative mt-20 w-full"
        style={{ marginTop: "64px", marginBottom: "64px" }}
      >
        <div className="monopack-image-layer w-full will-change-transform">
          <img
            src="https://images.prismic.io/agrumea-site/aiUYyAeQX7-eW8UX_immaginefinale_result.webp?auto=format%2Ccompress&rect=0%2C0%2C1920%2C1080&w=1920"
            alt=""
            className="block w-full rounded-3xl object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
};

export default MonoPack;
