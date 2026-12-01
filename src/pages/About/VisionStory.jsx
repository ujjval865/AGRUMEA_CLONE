import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const VisionStory = () => {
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
        We preserve the authentic flavor of our fruit through careful, slow, and
        artisanal processing that honors nature's rhythms and reflects the true
        essence of our land. We are committed to delivering a genuine,
        high-quality product, from raw materials to the finished jar.
      </p>

      <span className="mt-7 text-lg">◆</span>
    </div>
  );
};

export default VisionStory;
