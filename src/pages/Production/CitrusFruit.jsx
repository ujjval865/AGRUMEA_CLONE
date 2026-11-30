
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CitrusGallery from "./CitrusGallery";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    product: "Navel Oranges for Fresh Consumption",
    availability: "November 20 — January 15",
  },
  {
    product: "Navel Oranges for Juicing",
    availability: "November 20 — January 15",
  },
  {
    product: "Moro Oranges for Fresh Consumption",
    availability: "January 15 — February 28",
  },
  {
    product: "Moro Oranges for Juicing",
    availability: "January 15 — February 28",
  },
  {
    product: "Siracusa Femminello Lemon for Fresh Consumption",
    availability: "November 15 — April 15",
  },
  {
    product: "Late Ciaculli Mandarin for Fresh Consumption",
    availability: "January 15 — February 28",
  },
  {
    product: "Pomegranate var. Wonderful and var. Dente di Cavallo",
    availability: "October 01 — November 31",
  },
];

const galleryImages = [
  {
    src: "https://images.prismic.io/agrumea-site/aj06EVbRV8_Qf4Yp_Frame86_result.webp?auto=format%2Ccompress&w=1600",
    alt: "Citrus plant branch",
  },
  {
    src: "https://images.prismic.io/agrumea-site/aj06EVbRV8_Qf4Yq_Frame87_result.webp?auto=format%2Ccompress&w=1600",
    alt: "Green citrus fruit",
  },
  {
    src: "https://images.prismic.io/agrumea-site/GJcS5EfIPn_hXgmJ_piantaagrumi_result.webp?auto=format%2Ccompress&w=1600",
    alt: "Citrus flowers and leaves",
  },
];

const CitrusFruit = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Main Heading Animation
      gsap.from(".citrus-heading", {
        y: 100,
        autoAlpha: 0,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".citrus-heading",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Description Animation
      gsap.from(".citrus-description", {
        y: 45,
        autoAlpha: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".citrus-description",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Crates Text Animation
      gsap.from(".citrus-crates", {
        y: 35,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".citrus-crates",
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });

      // Table Heading Animation
      gsap.from(".citrus-table-heading", {
        y: 25,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".citrus-table",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Table Rows Stagger Animation
      gsap.from(".citrus-table-row", {
        y: 35,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".citrus-table",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-7xl bg-[#F6EAE2] px-5 py-20"
      id="citrus-fruit"
    >
      {/* Main Heading */}
      <div className="overflow-hidden">
        <h1 className="citrus-heading text-center font-['IvyMode'] text-[9vw] uppercase leading-[0.82] tracking-widest text-[#E94E1B]">
          CITRUS FRUIT
        </h1>
      </div>

      {/* Description */}
      <div className="citrus-description mx-auto max-w-2xl pt-12 text-center font-['IvyStyle'] text-lg leading-[1.2] text-[#762530] md:text-xl lg:text-[22px]">
        <p>
          Fragrant and juicy, our Sicilian citrus fruits are the heart of
          Agrumea
          <br />
          Farm.
          <br />
          We cultivate: blonde oranges, red oranges of the Moro variety and
          lemons of the Femminello Siracusano variety. Each fruit has its own
          season, its own character and its own story. We care for our plants
          with respect and harvest only when the fruit is ready, honouring the
          rhythms of nature and the traditions of those who came before us.
          Because a true Sicilian citrus fruit needs nothing else, only time and
          <br />
          care.
        </p>
      </div>

      {/* Crates / Box */}
      <div className="citrus-crates">
        <p className="py-16 text-center font-['IvyStyle'] text-2xl font-bold uppercase text-[#762530]">
          Crates / Box da: 10Kg
        </p>
      </div>

      {/* Products Table */}
      <div className="citrus-table w-full bg-[#F6EAE2] px-2 py-10 sm:px-5 md:py-16 lg:px-10">
        <div className="mx-auto w-full max-w-[1520px]">
          <table className="w-full table-fixed border-collapse font-['IvyStyle'] text-[#762530]">
            <colgroup>
              <col className="w-[62%] sm:w-[68%]" />
              <col className="w-[38%] sm:w-[32%]" />
            </colgroup>

            <thead>
              <tr className="citrus-table-heading border-b border-[#762530]">
                <th className="pb-4 text-left text-xs font-semibold uppercase tracking-wide text-[#F4511E] sm:pb-6 sm:text-base">
                  Product
                </th>

                <th className="pb-4 text-right text-xs font-semibold uppercase tracking-wide text-[#F4511E] sm:pb-6 sm:text-base">
                  Availability
                </th>
              </tr>
            </thead>

            <tbody>
              {products.map((item) => (
                <tr
                  key={item.product}
                  className="citrus-table-row border-b border-[#762530]/20 transition-colors duration-300 hover:bg-[#F4511E]/5"
                >
                  <td className="break-words py-5 pr-4 text-lg leading-[1.25] sm:py-7 sm:pr-8 sm:text-[clamp(20px,1.7vw,30px)]">
                    {item.product}
                  </td>

                  <td className="break-words py-5 text-right text-base leading-[1.25] sm:py-7 sm:text-[clamp(17px,1.55vw,28px)]">
                    {item.availability}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Drag Gallery */}
      <CitrusGallery galleryImages={galleryImages} />
    </section>
  );
};

export default CitrusFruit;
