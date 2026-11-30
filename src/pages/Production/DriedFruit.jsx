import React from "react";
import CitrusGallery from "./CitrusGallery";

const products = [
  {
    product: "Shelled Almonds",
    weight: "500g",
    pcsPerCarton: "12",
  },
  {
    product: "Shelled Pistachios",
    weight: "500g",
    pcsPerCarton: "12",
  },
  {
    product: "Shelled Almonds",
    weight: "1kg",
    pcsPerCarton: "8",
  },
  {
    product: "Shelled Pistachios",
    weight: "1kg",
    pcsPerCarton: "8",
  },
];

const galleryImages = [
  {
    src: "https://images.prismic.io/agrumea-site/aj06E1bRV8_Qf4Ys_Frame90_result.webp?auto=format%2Ccompress&w=1600",
    alt: "Citrus plant branch",
  },
  {
    src: "https://images.prismic.io/agrumea-site/lleh6MQ6zt474MMc_mandorla_result.webp?auto=format%2Ccompress&w=1600",
    alt: "Green citrus fruit",
  },
  {
    src: "https://images.prismic.io/agrumea-site/aj06ElbRV8_Qf4Yr_Frame88_result.webp?auto=format%2Ccompress&w=1600",
    alt: "Citrus flowers and leaves",
  },
  {
    src: "https://images.prismic.io/agrumea-site/liKtQXWakwhAh1BC_pistacchio_result.webp?auto=format%2Ccompress&w=1600",
    alt: "Citrus plant branch",
  },
]
const DriedFruit = () => {
  return (
    <section
      id="dried-fruit"
      className="mx-auto w-full max-w-7xl bg-[#F6EAE2] px-5 py-20 sm:px-10 lg:px-16"
    >
      {/* Main Heading */}
      <div className="overflow-hidden">
        <h1 className="text-center font-['IvyMode'] text-[clamp(48px,9vw,150px)] leading-[0.85] tracking-[-0.03em] text-[#E94E1B] uppercase">
          Pistachios & Almonds
        </h1>
      </div>

      {/* Description */}
      <div className="mx-auto max-w-2xl pt-12 text-center font-['IvyStyle'] text-lg leading-[1.4] text-[#762530] md:text-xl lg:text-[22px]">
        <p>
          Our dried fruits consist of almonds and pistachios. Among our almonds,
          we offer the Tuono variety: sweet, fragrant and versatile, telling the
          story of authentic Sicily. Our Sicilian pistachio, grown on volcanic
          soils rich in minerals, is harvested following the natural rhythms of
          the plant.
        </p>
      </div>

      {/* Crates / Box */}
      <p className="py-16 text-center font-['IvyStyle'] text-lg font-bold text-[#762530] uppercase sm:text-xl md:text-2xl">
        Vacuum-packed / Available all year round
      </p>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[520px] table-fixed border-collapse font-['IvyStyle'] text-[#762530]">
          <colgroup>
            <col className="w-[60%]" />
            <col className="w-[20%]" />
            <col className="w-[20%]" />
          </colgroup>

          <thead>
            <tr className="border-b border-[#762530]">
              <th className="pb-4 text-left text-xs font-semibold uppercase tracking-wide text-[#E94E1B] sm:pb-6 sm:text-base">
                Product
              </th>

              <th className="pb-4 text-center text-xs font-semibold uppercase tracking-wide text-[#E94E1B] sm:pb-6 sm:text-base">
                Weight
              </th>

              <th className="pb-4 text-right text-xs font-semibold uppercase tracking-wide text-[#E94E1B] sm:pb-6 sm:text-base">
                Pcs x Ctn
              </th>
            </tr>
          </thead>

          <tbody>
            {products.map((item) => (
              <tr
                key={`${item.product}-${item.weight}`}
                className="border-b border-[#762530]/20 transition-colors duration-300 hover:bg-[#E94E1B]/5"
              >
                <td className="py-5 pr-4 text-base leading-[1.25] sm:py-7 sm:pr-8 sm:text-[clamp(20px,1.7vw,30px)]">
                  {item.product}
                </td>

                <td className="py-5 text-center text-sm leading-[1.25] sm:py-7 sm:text-[clamp(17px,1.55vw,28px)]">
                  {item.weight}
                </td>

                <td className="py-5 text-right text-sm leading-[1.25] sm:py-7 sm:text-[clamp(17px,1.55vw,28px)]">
                  {item.pcsPerCarton}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Drag images section */}

      <CitrusGallery galleryImages={galleryImages} />
    </section>
  );
};

export default DriedFruit;