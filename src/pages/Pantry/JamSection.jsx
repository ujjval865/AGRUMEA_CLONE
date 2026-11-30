import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductBottle from "../../components/ProductShowcase/ProductBottle";
import ProductLabel from "../../components/ProductShowcase/ProductLabel";

gsap.registerPlugin(ScrollTrigger);

const INTRO_IMAGE =
  "https://images.prismic.io/agrumea-site/aiHvzQeQX7-eWwLN_picnic2_result.webp?auto=format%2Ccompress&w=1280";

const INTRO_TEXT =
  "Sicilian artisanal marmalades and jams prepared the traditional way: pulp, peel and sugar slowly cook together to preserve their original colours and aromas, with a touch of innovation. Enjoy them at breakfast with warm bread, or pair them with aged cheeses and white meats.";

/**
 * No weight data exists in the project's code. The only verifiable value is
 * the "240g" printed on every jam label asset (arance, fragole, pere,
 * gelsineri). Add more values here when they are confirmed.
 */
const WEIGHTS = ["240g","1.2kg"];

/**
 * Jam products only. Verified from the label artwork in
 * /public/images/products:
 *  - arance / fragole / pere / gelsineri  -> "Marmellata / Confettura extra"
 *  - mennulata & semeralda -> almond / pistachio spreadable creams
 *  - pesto (pistachio) & cipolla & sinfonia (caponata) -> savoury
 * Fruit assets are the existing preloader SVGs:
 *  01 orange · 02 strawberry · 04 pear · 06 lemon · 08 blackberry · 10 orange
 */
const jams = [
  {
    name: "Arance",
    slug: "arance",
    fruits: ["/images/preloader/fruit-01.svg", "/images/preloader/fruit-10.svg"],
    base: "#FDE3CF",
    tint: "#FBCB9E",
  },
  {
    name: "Fragole",
    slug: "fragole",
    fruits: ["/images/preloader/fruit-02.svg"],
    base: "#FDE5DC",
    tint: "#F7BDB9",
  },
  {
    name: "Gelsineri",
    slug: "gelsineri",
    fruits: ["/images/preloader/fruit-08.svg"],
    base: "#FDE8DC",
    tint: "#CDD1F2",
  },
  {
    name: "Pere",
    slug: "pere",
    fruits: ["/images/preloader/fruit-04.svg"],
    base: "#FDE8D2",
    tint: "#D8DCA0",
  },
];

/*
 * Resting layout of the fruit pile inside a card.
 * x / t = left / top in % of the card, s = width in % of card width, r = rotation.
 * Some fruits are intentionally cropped by the card edge (pattern feel).
 */
const FRUIT_SLOTS = [
  { x: -12, t: -8, s: 46, r: -14 },
  { x: 52, t: -6, s: 44, r: 18 },
  { x: 18, t: 20, s: 40, r: 8 },
  { x: 62, t: 28, s: 46, r: -20 },
  { x: -10, t: 46, s: 48, r: 22 },
  { x: 50, t: 56, s: 42, r: -8 },
  { x: 14, t: 74, s: 44, r: 14 },
  { x: 66, t: 78, s: 40, r: -16 },
];

const JamCard = ({ product }) => {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);
  const visualRef = useRef(null);
  const bottleRef = useRef(null);
  const apiRef = useRef({ play: () => {}, reset: () => {} });
  const activeRef = useRef(false);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const fruits = gsap.utils.toArray(".jam-fruit", cardRef.current);
      const noHover = window.matchMedia("(hover: none)").matches;

      gsap.set(fruits, { autoAlpha: 0 });

      const play = () => {
        if (activeRef.current) return;
        activeRef.current = true;

        gsap.killTweensOf(fruits);

        // fruits start above the card (clipped) and fall to their resting spot
        gsap.fromTo(
          fruits,
          {
            y: (i, el) => -(el.offsetTop + el.offsetHeight + 40),
            rotation: (i) => FRUIT_SLOTS[i].r + (i % 2 ? 50 : -50),
            autoAlpha: 1,
          },
          {
            y: 0,
            rotation: (i) => FRUIT_SLOTS[i].r,
            autoAlpha: 1,
            duration: (i) => 0.95 + (i % 4) * 0.12 + Math.random() * 0.2,
            delay: (i) =>
              (1 - FRUIT_SLOTS[i].t / 100) * 0.35 + Math.random() * 0.18,
            ease: "bounce.out",
            overwrite: "auto",
          }
        );

        gsap.to(bottleRef.current, {
          y: -12,
          scale: 1.07,
          duration: 0.8,
          ease: "power3.out",
          overwrite: "auto",
        });

        gsap.to(visualRef.current, {
          backgroundColor: product.tint,
          rotation: 1.2,
          duration: 0.6,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      const reset = () => {
        if (!activeRef.current) return;
        activeRef.current = false;

        gsap.killTweensOf(fruits);

        gsap.to(fruits, {
          autoAlpha: 0,
          duration: 0.25,
          ease: "power1.out",
          overwrite: "auto",
          onComplete: () => gsap.set(fruits, { y: 0 }),
        });

        gsap.to(bottleRef.current, {
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "power3.out",
          overwrite: "auto",
        });

        gsap.to(visualRef.current, {
          backgroundColor: product.base,
          rotation: 0,
          duration: 0.6,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      apiRef.current = { play, reset };

      // Touch devices: no hover, so the rain plays once when the card scrolls
      // into view, and a tap toggles it.
      if (noHover) {
        ScrollTrigger.create({
          trigger: cardRef.current,
          start: "top 70%",
          once: true,
          onEnter: play,
        });
      }
    }, cardRef);

    return () => {
      ctx.revert();
      activeRef.current = false;
      apiRef.current = { play: () => {}, reset: () => {} };
    };
  }, [product]);

  const handleEnter = (e) => {
    if (e.pointerType === "touch") return;
    setHovered(true);
    apiRef.current.play();
  };

  const handleLeave = (e) => {
    if (e.pointerType === "touch") return;
    setHovered(false);
    apiRef.current.reset();
  };

  const handleTap = (e) => {
    if (e.pointerType !== "touch") return;
    if (activeRef.current) apiRef.current.reset();
    else apiRef.current.play();
  };

  return (
    <li>
      <article ref={cardRef} className="jam-card group">
        <div
          ref={visualRef}
          style={{ backgroundColor: product.base }}
          className="relative isolate aspect-[4/5] w-full overflow-hidden rounded-[10px] will-change-transform"
          onPointerEnter={handleEnter}
          onPointerLeave={handleLeave}
          onPointerDown={handleTap}
        >
          {/* Fruit rain layer (behind the bottle, clipped by the card) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            {FRUIT_SLOTS.map((slot, i) => (
              <img
                key={i}
                src={product.fruits[i % product.fruits.length]}
                alt=""
                draggable="false"
                className="jam-fruit absolute h-auto select-none opacity-0"
                style={{
                  left: `${slot.x}%`,
                  top: `${slot.t}%`,
                  width: `${slot.s}%`,
                  transform: `rotate(${slot.r}deg)`,
                }}
              />
            ))}
          </div>

          {/* Bottle */}
          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <div
              ref={bottleRef}
              className="relative aspect-[260/418] w-[50%] will-change-transform"
            >
              <ProductBottle slug={product.slug} name={product.name} />
              <ProductLabel slug={product.slug} isHovered={hovered} />
            </div>
          </div>

          {/* Discover pill */}
          <div className="pointer-events-none absolute bottom-[6%] left-1/2 z-20 -translate-x-1/2 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white/95 px-3.5 py-1.5 font-['IvyStyle'] text-[10px] font-semibold tracking-[0.12em] text-[#E94E1B] uppercase sm:text-[11px]">
              <span
                className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#E94E1B]"
                aria-hidden="true"
              />
              Discover the product
            </span>
          </div>
        </div>

        <h3 className="mt-4 text-center font-['IvyMode'] text-[clamp(20px,1.9vw,32px)] leading-none tracking-[0.03em] text-[#762530] uppercase">
          {product.name}
        </h3>
      </article>
    </li>
  );
};

const JamSection = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      // Heading reveal (line by line)
      gsap.from(".jam-title-line", {
        yPercent: 110,
        duration: 1.3,
        ease: "power4.out",
        stagger: 0.14,
        scrollTrigger: {
          trigger: ".jam-title",
          start: "top 88%",
          once: true,
        },
      });

      // Image reveal
      gsap.fromTo(
        ".jam-image-wrap",
        { clipPath: "inset(0% 0% 100% 0% round 10px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 10px)",
          duration: 1.4,
          ease: "power3.inOut",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: ".jam-image-wrap",
            start: "top 85%",
            once: true,
          },
        }
      );
      gsap.from(".jam-image", {
        scale: 1.25,
        duration: 1.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".jam-image-wrap",
          start: "top 85%",
          once: true,
        },
      });

      // Description
      gsap.from(".jam-text", {
        y: 30,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".jam-text",
          start: "top 88%",
          once: true,
        },
      });

      // Weights
      gsap.from(".jam-weights-label", {
        y: 14,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".jam-weights",
          start: "top 92%",
          once: true,
        },
      });
      gsap.from(".jam-weight", {
        scale: 0.6,
        autoAlpha: 0,
        duration: 0.7,
        ease: "back.out(1.6)",
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".jam-weights",
          start: "top 92%",
          once: true,
        },
      });

      // Product cards: staggered entrance
      gsap.set(".jam-card", { y: 60, autoAlpha: 0 });
      ScrollTrigger.batch(".jam-card", {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "power3.out",
            stagger: 0.12,
            overwrite: true,
          }),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="jams"
      aria-labelledby="jam-section-title"
      className="w-full  bg-[#F6EAE2] px-[1.5%] pt-[clamp(110px,13vw,240px)] pb-[clamp(120px,12vw,220px)]"
    >
      {/* Heading */}
      <h2
        id="jam-section-title"
        className="jam-title mx-auto text-center font-['IvyMode'] text-[clamp(38px,11.5vw,220px)] leading-none tracking-[-0.035em] text-[#E94E1B] "
      >
        <span className="block overflow-hidden pb-[0.08em]">
          <span className="jam-title-line block">MARMELADE &amp;</span>
        </span>
        <span className="block overflow-hidden pb-[0.08em]">
          <span className="jam-title-line block">JAMS</span>
        </span>
      </h2>

      {/* Image + description */}
    <div className="mt-[200px] grid grid-cols-1 gap-10 lg:grid-cols-[59%_1fr] lg:gap-[clamp(40px,6vw,110px)]">
        <div className="jam-image-wrap overflow-hidden rounded-[10px]">
          <img
            src={INTRO_IMAGE}
            alt="Breakfast picnic with bread and Agrumea jams"
            className="jam-image aspect-[4/3] h-full w-full object-cover"
            onLoad={() => ScrollTrigger.refresh()}
          />
        </div>

        <div className="flex flex-col items-center justify-between gap-12 text-center text-[#762530] lg:items-start lg:text-left">
          <p className="jam-text max-w-[620px] font-['IvyStyle'] text-[clamp(17px,1.45vw,26px)] leading-[1.6]">
            {INTRO_TEXT}
          </p>

          {WEIGHTS.length > 0 && (
            <div className="jam-weights flex flex-col items-center lg:items-start">
              <h3 className="jam-weights-label font-['IvyStyle'] text-[12px] font-semibold tracking-[0.08em] text-[#E94E1B] uppercase">
                Available weights
              </h3>
              <ul className="mt-4 flex flex-wrap justify-center gap-3 lg:justify-start">
                {WEIGHTS.map((weight) => (
                  <li
                    key={weight}
                    className="jam-weight flex h-[clamp(52px,4.2vw,68px)] w-[clamp(52px,4.2vw,68px)] cursor-default items-center justify-center rounded-full border border-[#762530] font-['IvyStyle'] text-[13px] font-semibold text-[#762530] transition-colors duration-300 hover:border-[#E94E1B] hover:bg-[#E94E1B] hover:text-[#F8F5EF]"
                  >
                    {weight}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Space reserved for the future floating category navigation */}
      <div
        aria-hidden="true"
        data-category-nav-slot
        className="h-[clamp(70px,8vw,130px)]"
      />

      {/* Product cards */}
      <ul className="grid grid-cols-1 gap-x-3 gap-y-10 min-[420px]:grid-cols-2 lg:grid-cols-4 lg:gap-x-4">
        {jams.map((product) => (
          <JamCard key={product.slug} product={product} />
        ))}
      </ul>
    </section>
  );
};

export default JamSection;
