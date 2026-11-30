import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductBottle from "../../components/ProductShowcase/ProductBottle";
import ProductLabel from "../../components/ProductShowcase/ProductLabel";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------
   1. DATA  (change text / products / weights here, not in the JSX)
------------------------------------------------------------------- */

// Text shown on the right side
const CREAM_TEXT =
  "The art of transformation reaches its most indulgent expression. Our Sicilian artisanal creams are made through a slow process that enhances the finest qualities of pistachio and almond, blending them with creamy bases of the highest quality.";

// Weights shown in the circles.
// "240g" is printed on both cream labels (Smeralda + Mennulata).
// Add more values here when you have real ones, for example ["240g", "1kg"].
const WEIGHTS = ["190g","1kg","3kg"];

// The two cream products. Bottle + label images come from /public/images/products
//   fruits = images (from /public/images/preloader) that fall on hover
//   base   = normal card colour,  tint = card colour while hovering
// Mennulata = almond cream -> fruit-09 is the almond.
// Smeralda  = pistachio cream -> there is no pistachio image, so the green
//             fruit-04 is used as the closest match.
const creams = [
  {
    name: "Smeralda",
    slug: "semeralda", // the file names use this spelling
    fruits: ["/images/preloader/fruit-04.svg"],
    base: "#FDE8D2",
    tint: "#D5E3AE",
  },
  {
    name: "Mennulata",
    slug: "mennulata",
    fruits: ["/images/preloader/fruit-09.svg"],
    base: "#FDE6DA",
    tint: "#EBC9AE",
  },
];

// Where each falling fruit lands inside the card.
//   x = left (% of card), t = top (% of card), s = width (% of card), r = rotation
// Some fruits are cut by the card edge on purpose (pattern look).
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

/* ------------------------------------------------------------------
   2. ONE PRODUCT CARD  (bottle + fruit rain on hover)
------------------------------------------------------------------- */

const CreamCard = ({ product }) => {
  // true while the mouse is over the card (used to rotate the label)
  const [hovered, setHovered] = useState(false);

  // refs = direct access to HTML elements, so GSAP can animate them
  const cardRef = useRef(null); // whole <article>
  const visualRef = useRef(null); // the coloured card box
  const bottleRef = useRef(null); // bottle wrapper

  // play() starts the fruit rain, reset() stops it. They are filled in below.
  const actions = useRef({ play: () => {}, reset: () => {} });
  // remembers if the rain is currently on
  const isOn = useRef(false);

  useLayoutEffect(() => {
    // Respect users who turned off animations in their system settings
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return undefined;

    // gsap.context keeps every animation of this card together,
    // so ctx.revert() can clean them all up when the component is removed
    const ctx = gsap.context(() => {
      const fruits = gsap.utils.toArray(".cream-fruit", cardRef.current);
      const isTouchDevice = window.matchMedia("(hover: none)").matches;

      // Fruits are hidden until the rain starts
      gsap.set(fruits, { autoAlpha: 0 });

      const play = () => {
        if (isOn.current) return;
        isOn.current = true;

        gsap.killTweensOf(fruits);

        // Fruits start ABOVE the card (hidden by overflow) and fall down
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
            // different speed + start time for every fruit
            duration: (i) => 0.95 + (i % 4) * 0.12 + Math.random() * 0.2,
            delay: (i) =>
              (1 - FRUIT_SLOTS[i].t / 100) * 0.35 + Math.random() * 0.18,
            ease: "bounce.out",
            overwrite: "auto",
          }
        );

        // Bottle moves up and grows a little
        gsap.to(bottleRef.current, {
          y: -12,
          scale: 1.07,
          duration: 0.8,
          ease: "power3.out",
          overwrite: "auto",
        });

        // Card changes colour and tilts a tiny bit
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

        // Fade fruits out, then put them back to their start position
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

      // Phones/tablets have no hover: the rain plays once when the card
      // scrolls into view, and tapping the card turns it on / off.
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
      ctx.revert(); // removes all animations of this card
      isOn.current = false;
      actions.current = { play: () => {}, reset: () => {} };
    };
  }, [product]);

  // Mouse enters the card
  const handleEnter = (e) => {
    if (e.pointerType === "touch") return; // touch is handled by tap
    setHovered(true);
    actions.current.play();
  };

  // Mouse leaves the card
  const handleLeave = (e) => {
    if (e.pointerType === "touch") return;
    setHovered(false);
    actions.current.reset();
  };

  // Finger taps the card (touch screens only)
  const handleTap = (e) => {
    if (e.pointerType !== "touch") return;
    if (isOn.current) actions.current.reset();
    else actions.current.play();
  };

  return (
    <li>
      <article ref={cardRef} className="cream-card group">
        {/* The card box. overflow-hidden keeps the fruit inside the card */}
        <div
          ref={visualRef}
          style={{ backgroundColor: product.base }}
          className="
            relative isolate overflow-hidden
            aspect-[4/5] w-full
            rounded-[10px]
          "
          onPointerEnter={handleEnter}
          onPointerLeave={handleLeave}
          onPointerDown={handleTap}
        >
          {/* LAYER 1 (back): falling fruits */}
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
                className="cream-fruit absolute h-auto select-none opacity-0"
                style={{
                  left: `${slot.x}%`,
                  top: `${slot.t}%`,
                  width: `${slot.s}%`,
                  transform: `rotate(${slot.r}deg)`,
                }}
              />
            ))}
          </div>

          {/* LAYER 2 (front): bottle, centred in the card */}
          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <div
              ref={bottleRef}
              className="relative aspect-[260/418] w-[50%]"
            >
              <ProductBottle slug={product.slug} name={product.name} />
              <ProductLabel slug={product.slug} isHovered={hovered} />
            </div>
          </div>

          {/* LAYER 3: "Discover the product" pill, shown on hover */}
          <div
            className="
              pointer-events-none absolute bottom-[6%] left-1/2 z-20
              -translate-x-1/2 translate-y-2 opacity-0
              transition-all duration-300
              group-hover:translate-y-0 group-hover:opacity-100
            "
          >
            <span
              className="
                flex items-center gap-2 whitespace-nowrap
                rounded-full bg-white/95 px-3 py-1.5
                font-['IvyStyle'] text-[10px] font-semibold uppercase
                tracking-[0.12em] text-[#E94E1B]
                md:text-[11px]
              "
            >
              <span
                className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#E94E1B]"
                aria-hidden="true"
              />
              Discover the product
            </span>
          </div>
        </div>

        {/* Product name under the card */}
        <h3
          className="
            mt-4 text-center font-['IvyMode'] uppercase leading-none
            tracking-[0.03em] text-[#762530]
            text-xl md:text-2xl lg:text-3xl
          "
        >
          {product.name}
        </h3>
      </article>
    </li>
  );
};

/* ------------------------------------------------------------------
   3. THE SECTION
------------------------------------------------------------------- */

const CreamSection = () => {
  const sectionRef = useRef(null);

  // Scroll animations for the text, weights and cards
  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      // Cards slide up one after another
      gsap.from(".cream-card", {
        y: 60,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: ".cream-grid",
          start: "top 85%",
          once: true,
        },
      });

      // Description fades in
      gsap.from(".cream-text", {
        y: 30,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".cream-text",
          start: "top 88%",
          once: true,
        },
      });

      // "Available weights" label + circles
      gsap.from(".cream-weights-label", {
        y: 14,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".cream-weights",
          start: "top 92%",
          once: true,
        },
      });
      gsap.from(".cream-weight", {
        scale: 0.6,
        autoAlpha: 0,
        duration: 0.7,
        ease: "back.out(1.6)",
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".cream-weights",
          start: "top 92%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="creams"
      className="
        relative  w-full
        bg-[#F6EAE2]
        px-[1.5%]
        pb-20 md:pb-28 lg:pb-36 
      "
    >
      <div className="overflow-hidden">
      <h1   className="
      pb-[clamp(180px,16vw,320px)]
    text-center
    font-['IvyMode']
    text-[clamp(55px,11vw,220px)]
    text-[#E94E1B]
    leading-none
  "
      >
        SPREADABLE
        <br />
        CREAMS
      </h1>
      </div>
      {/*
        Content area.
        - px-4 / sm:px-8 / lg:px-16 -> space from the left and right screen edge
        - mt-*                       -> space under the heading
        - grid-cols-1                -> mobile: cards on top, text below
        - lg:grid-cols-5             -> desktop: 5 columns, cards use 3, text uses 2
      */}
      <div
        className="
          mt-12 sm:mt-16 md:mt-20 lg:mt-28
          grid grid-cols-1 gap-12
          px-4 sm:px-8 lg:px-16
          lg:grid-cols-5 lg:gap-16
          p-7 md:p-10 lg:p-14
        "
      >
        {/* LEFT: two bottle cards */}
        <ul
          className="
            cream-grid
            mx-auto grid w-full max-w-sm grid-cols-1 gap-8
            sm:max-w-none sm:grid-cols-2 sm:gap-4
            lg:col-span-3
          "
        >
          {creams.map((product) => (
            <CreamCard key={product.slug} product={product} />
          ))}
        </ul>

        {/* RIGHT: text + available weights */}
        <div
          className="
            flex flex-col items-center justify-between gap-12 text-center text-[#762530]
            lg:col-span-2 lg:items-start lg:text-left
          "
        >
          <p
            className="
              cream-text max-w-xl font-['IvyStyle'] leading-[1.6]
              text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl
            "
          >
            {CREAM_TEXT}
          </p>

          {WEIGHTS.length > 0 && (
            <div className="cream-weights flex flex-col items-center lg:items-start">
              <h3 className="cream-weights-label font-['IvyStyle'] text-xs font-semibold uppercase tracking-[0.08em] text-[#E94E1B]">
                Available weights
              </h3>

              {/* flex-wrap lets the circles move to a new line on small screens */}
              <ul className="mt-4 flex flex-wrap justify-center gap-3 lg:justify-start">
                {WEIGHTS.map((weight) => (
                  <li
                    key={weight}
                    className="
                      cream-weight flex cursor-default items-center justify-center
                      h-14 w-14 md:h-16 md:w-16
                      rounded-full border border-[#762530]
                      font-['IvyStyle'] text-xs font-semibold text-[#762530]
                      transition-colors duration-300
                      hover:border-[#E94E1B] hover:bg-[#E94E1B] hover:text-[#F8F5EF]
                      md:text-sm
                    "
                  >
                    {weight}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CreamSection;
