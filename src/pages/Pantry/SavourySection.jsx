import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductBottle from "../../components/ProductShowcase/ProductBottle";
import ProductLabel from "../../components/ProductShowcase/ProductLabel";

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGE =
  "https://images.prismic.io/agrumea-site/aiPUVweQX7-eW77T_fondo_salati_result.webp?auto=format%2Ccompress&w=1920";

const SAVOURY_TEXT =
  "Here, the freshness of Sicilian citrus fruits meets the richness of the vegetable garden: from marmalades made with our finest fruits to pestos and pâtés prepared with selected vegetables, sun-dried tomatoes and fleshy olives. Each jar contains a recipe designed to preserve the integrity of the raw ingredients, bringing to the table the scent and warmth of a day in the countryside. Ideal as pasta sauces, aperitif snacks and toppings for gourmet bruschetta.";

const WEIGHTS = ["190g", "1kg", "3kg"];

const savouries = [
  {
    name: "Smeraldo",
    slug: "smeraldo",
    fruits: ["/images/preloader/fruit-04.svg"],
    base: "#FDE8D2",
    tint: "#D5E3AE",
  },
  {
    name: "Sinfonia Barocca",
    slug: "sinfonia",

    // Only ONE fruit for Sinfonia's card fruit rain.
    fruits: ["/images/preloader/fruit-07.svg"],

    base: "#FDE6DA",
    tint: "#F4C6DA",
  },
  {
    name: "Pesto Rosso",
    slug: "pesto",
    fruits: ["/images/preloader/fruit-05.svg"],
    base: "#FDE5DC",
    tint: "#F8C9CF",
  },
  {
    name: "Cipolla in Agrodolce",
    slug: "cipolla",
    fruits: ["/images/preloader/fruit-03.svg"],
    base: "#FDE8D6",
    tint: "#F3CBB0",
  },
];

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

const SavouryCard = ({ product }) => {
  const [hovered, setHovered] = useState(false);

  const cardRef = useRef(null);
  const visualRef = useRef(null);
  const bottleRef = useRef(null);
  const actions = useRef({ play: () => {}, reset: () => {} });
  const isOn = useRef(false);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const fruits = gsap.utils.toArray(".savoury-fruit", cardRef.current);
      const isTouchDevice = window.matchMedia("(hover: none)").matches;

      gsap.set(fruits, { autoAlpha: 0 });

      const play = () => {
        if (isOn.current) return;

        isOn.current = true;
        gsap.killTweensOf(fruits);

        gsap.fromTo(
          fruits,
          {
            y: (index, element) =>
              -(element.offsetTop + element.offsetHeight + 40),
            rotation: (index) =>
              FRUIT_SLOTS[index].r + (index % 2 ? 50 : -50),
            autoAlpha: 1,
          },
          {
            y: 0,
            rotation: (index) => FRUIT_SLOTS[index].r,
            autoAlpha: 1,
            duration: (index) => 0.95 + (index % 4) * 0.12,
            delay: (index) =>
              (1 - FRUIT_SLOTS[index].t / 100) * 0.35,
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
        if (!isOn.current) return;

        isOn.current = false;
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

      actions.current = { play, reset };

      if (isTouchDevice) {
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
      isOn.current = false;
      actions.current = { play: () => {}, reset: () => {} };
    };
  }, [product]);

  const handleEnter = (event) => {
    if (event.pointerType === "touch") return;

    setHovered(true);
    actions.current.play();
  };

  const handleLeave = (event) => {
    if (event.pointerType === "touch") return;

    setHovered(false);
    actions.current.reset();
  };

  const handleTap = (event) => {
    if (event.pointerType !== "touch") return;

    if (isOn.current) {
      actions.current.reset();
    } else {
      actions.current.play();
    }
  };

  return (
    <li>
      <article
        ref={cardRef}
        className="savoury-card group flex flex-col gap-4"
      >
        <div
          ref={visualRef}
          style={{ backgroundColor: product.base }}
          className="relative isolate aspect-[4/5] w-full overflow-hidden rounded-[10px]"
          onPointerEnter={handleEnter}
          onPointerLeave={handleLeave}
          onPointerDown={handleTap}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            {FRUIT_SLOTS.map((slot, index) => (
              <img
                key={index}
                src={product.fruits[0]}
                alt=""
                draggable="false"
                className="savoury-fruit absolute h-auto select-none opacity-0"
                style={{
                  left: `${slot.x}%`,
                  top: `${slot.t}%`,
                  width: `${slot.s}%`,
                  transform: `rotate(${slot.r}deg)`,
                }}
              />
            ))}
          </div>

          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <div
              ref={bottleRef}
              className="relative aspect-[260/418] w-[50%]"
            >
              <ProductBottle slug={product.slug} name={product.name} />
              <ProductLabel slug={product.slug} isHovered={hovered} />
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-[6%] left-1/2 z-20 -translate-x-1/2 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white/95 px-3.5 py-1.5 font-['IvyStyle'] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E94E1B] md:text-[11px]">
              <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#E94E1B]" />
              Discover the product
            </span>
          </div>
        </div>

        <h3 className="text-center font-['IvyMode'] text-lg leading-tight tracking-[0.03em] text-[#762530] uppercase md:text-xl lg:text-2xl">
          {product.name}
        </h3>
      </article>
    </li>
  );
};

const SavourySection = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".savoury-title-line", {
        yPercent: 110,
        duration: 1.3,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".savoury-hero",
          start: "top 70%",
          once: true,
        },
      });

      gsap.from(".savoury-product-scene", {
        y: 100,
        autoAlpha: 0,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".savoury-hero",
          start: "top 55%",
          once: true,
        },
      });

      gsap.from(".savoury-text", {
        y: 30,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".savoury-text",
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(".savoury-card", {
        y: 60,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: ".savoury-grid",
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="savoury"
      className="relative w-full bg-[#F6EAE2]"
    >
      <div
        className="savoury-hero relative w-full overflow-hidden rounded-t-[10px] bg-[#2a0a2c]"
        style={{ height: "clamp(900px, 72vw, 1380px)" }}
      >
        <img
          src={HERO_IMAGE}
          alt="Eggplant, tomatoes and a jar of Agrumea caponata"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20"
        />

        <h2 className="absolute inset-x-0 top-6 z-10 text-center font-['IvyMode'] text-[21.5vw] leading-[0.95] tracking-[-0.02em] text-[#F8F5EF] sm:top-8 md:top-10 lg:top-12">
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="savoury-title-line block">SAVOURY</span>
          </span>
        </h2>

        {/*
          Everything inside this one scene moves together:
          eggplant + bottle + tomato.

          top value creates the required empty space under SAVOURY.
        */}
        <div
          aria-hidden="true"
          className="savoury-product-scene absolute left-1/2 z-[5] aspect-[260/418] w-[clamp(320px,32vw,620px)] -translate-x-1/2"
          style={{ top: "clamp(390px, 24vw, 500px)" }}
        >
          {/* Eggplant: attached to left side of bottle */}
          <img
            src="/images/preloader/fruit-07.svg"
            alt=""
            draggable="false"
            className="absolute bottom-[-2%] -left-[82%] z-0 w-[108%] -rotate-[18deg] drop-shadow-2xl"
          />

          {/* Tomato: attached to right side of bottle */}
          <img
            src="/images/preloader/fruit-05.svg"
            alt=""
            draggable="false"
            className="absolute bottom-[-2%] -right-[82%] z-0 w-[108%] rotate-[8deg] drop-shadow-2xl"
          />

          {/* Bottle stays in front of eggplant and tomato */}
          <div className="relative z-10 h-full w-full">
            <ProductBottle slug="sinfonia" name="Sinfonia Barocca" />
            <ProductLabel slug="sinfonia" isHovered={false} />
          </div>
        </div>
      </div>

    {/* Space between the hero image and description */}
<div
  aria-hidden="true"
  style={{ height: "clamp(64px, 7vw, 140px)" }}
/>

<div className="mx-auto flex w-full max-w-[1500px] flex-col items-center px-6 pb-20 sm:px-10 md:pb-28 lg:px-14 lg:pb-36">
  <p className="savoury-text max-w-3xl text-center font-['IvyStyle'] text-base leading-[1.7] text-[#762530] sm:text-lg md:text-xl">
    {SAVOURY_TEXT}
  </p>

  <div className="h-12 md:h-16 lg:h-20" />

  <div className="savoury-weights flex flex-col items-center gap-4">
    <h3 className="font-['IvyStyle'] text-xs font-semibold uppercase tracking-[0.08em] text-[#E94E1B]">
      Available weights
    </h3>

    <ul className="flex flex-wrap justify-center gap-3">
      {WEIGHTS.map((weight) => (
        <li
          key={weight}
          className="flex h-14 w-14 cursor-default items-center justify-center rounded-full border border-[#762530] font-['IvyStyle'] text-xs font-semibold text-[#762530] transition-colors duration-300 hover:border-[#E94E1B] hover:bg-[#E94E1B] hover:text-[#F8F5EF] md:h-16 md:w-16 md:text-sm"
        >
          {weight}
        </li>
      ))}
    </ul>
  </div>

  <div className="h-16 sm:h-20 md:h-24 lg:h-28" />

  <ul className="savoury-grid grid w-full grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
    {savouries.map((product) => (
      <SavouryCard key={product.slug} product={product} />
    ))}
  </ul>
</div>
    </section>
  );
};

export default SavourySection;