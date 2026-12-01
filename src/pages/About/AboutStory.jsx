
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const AboutStory = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useLayoutEffect(() => {
    let split;

    const ctx = gsap.context(() => {
      split = SplitText.create(textRef.current, {
        type: "lines",
        mask: "lines",
        autoSplit: true,

        onSplit(self) {
          return gsap.from(self.lines, {
            yPercent: 110,
            autoAlpha: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",

            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              once: true,
            },
          });
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      split?.revert();
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="
        production-description-content
        w-full min-h-[70vh]
        flex flex-col justify-center items-center
        px-5 py-20 text-center text-[#762530]
      "
    >
      <span className="mb-7 text-lg">◆</span>

      <p
        ref={textRef}
        className="
          w-full max-w-2xl
          font-['IvyStyle']
          text-xl md:text-3xl
          leading-[1.8]
        "
      >
        Since 2018, with the arrival of a new, highly specialized generation,
        holding degrees in Agriculture and Food Technology, we made the decision
        to convert the entire farm to organic farming. We introduced innovations
        such as fully automated irrigation to minimize water waste, planted a
        pistachio and almond grove, installed photovoltaic panels for complete
        energy autonomy, and closed the supply chain by creating our own
        processing laboratory. Here we produce a full line of jams and
        preserves, savory pestos to accompany meals, pasta sauces, and sweet
        spreads perfect for breakfast. We process our own raw materials
        directly, to bring you the pure essence of quality, handcrafted, just
        like in the old days. Our story is rooted in Floridia (Syracuse), just a
        few kilometers from the town center, where our grandfather purchased his
        first citrus grove 50 years ago, recognizing in those trees a priceless
        heritage of aromas and flavors. A story that spans generations, all the
        way to
        <br />
        <br />
        present day. Today, this "treasure" is in our hands, and we protect it
        with the same love as always, tending to each individual plant to
        harvest the finest fruit, respecting nature's rhythms and caring for the
        land.
      </p>

      <span className="mt-7 text-lg">◆</span>
    </div>
  );
};

export default AboutStory;
