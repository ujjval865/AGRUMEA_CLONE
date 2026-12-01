import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ContactFruitRain from "./ContactFruitRain";

const ContactPage = () => {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        autoAlpha: 0,
        y: 35,
        duration: 1,
        delay: 0.25,
        stagger: 0.13,
        ease: "power3.out",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="min-h-screen overflow-hidden bg-[#F6EAE2]">
      {/* Right section is intentionally a little wider than fruit side */}
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[0.88fr_1.12fr]">
        {/* Left random fruit rain */}
        <ContactFruitRain />

        {/* Right original content */}
        <section
          className="
            flex min-h-[48svh] flex-col justify-between
            px-6 pb-12 pt-16 text-[#762530]
            sm:px-10 sm:pb-16 sm:pt-20
            lg:min-h-screen
            lg:pl-[clamp(48px,6vw,130px)]
            lg:pr-[clamp(38px,4vw,90px)]
            lg:pb-[clamp(45px,6vh,90px)]
            lg:pt-[clamp(210px,20vh,310px)]
          "
        >
          <div>
            <h1
              className="
                contact-reveal font-['IvyMode']
                text-[clamp(78px,10vw,190px)]
                leading-[0.82] tracking-[-0.05em]
                text-[#E94E1B] uppercase
              "
            >
              Contact
            </h1>

            <p
              className="
                contact-reveal mt-10 max-w-[720px]
                font-['IvyStyle']
                text-[clamp(28px,2.5vw,50px)]
                leading-[1.15] tracking-[-0.025em]
              "
            >
              Agrumea springs from the earth and thrives through connection.
            </p>
          </div>

          <div
            className="
              contact-reveal mt-16 grid grid-cols-1 gap-10
              font-['IvyStyle']
              sm:grid-cols-3 sm:gap-7
              lg:mt-0 lg:gap-8
            "
          >
            <div>
              <h2 className="text-sm font-semibold uppercase text-[#E94E1B] sm:text-base">
                Registered Office
              </h2>

              <p className="mt-3 text-lg leading-[1.4] sm:text-xl">
                Via Generale Ameglio, 13
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase text-[#E94E1B] sm:text-base">
                Operational Office
              </h2>

              <p className="mt-3 text-lg leading-[1.4] sm:text-xl">
                Seconda strada c.da piana
                <br />
                s. Croce sn
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase text-[#E94E1B] sm:text-base">
                Follow Us
              </h2>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-lg leading-[1.4] transition-colors hover:text-[#E94E1B] sm:text-xl"
              >
                @instagram
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ContactPage;