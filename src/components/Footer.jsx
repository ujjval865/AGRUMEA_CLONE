import { useLayoutEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const navigationLinks = [
  { label: "Home", to: "/" },
  { label: "Pantry", to: "/pantry" },
  { label: "Production", to: "/production" },
  { label: "Experience", to: "/experience" },
  { label: "About", to: "/about" },
];

const Footer = () => {
  const location = useLocation();
  const footerRef = useRef(null);

  // Hide footer on Home and Contact pages
  const hideFooter =
    location.pathname === "/" || location.pathname === "/contact";

  useLayoutEffect(() => {
    if (hideFooter || !footerRef.current) return;

    const splits = [];

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray(".footer-reveal");

      elements.forEach((element) => {
        const split = SplitText.create(element, {
          type: "lines",
          mask: "lines",
          autoSplit: true,

          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 110,
              autoAlpha: 0,
              duration: 0.85,
              stagger: 0.1,
              ease: "power3.out",

              scrollTrigger: {
                trigger: element,
                start: "top 90%",
                once: true,
              },
            });
          },
        });

        splits.push(split);
      });

      // Brand heading entrance
      gsap.from(".footer-brand", {
        y: 100,
        autoAlpha: 0,
        duration: 1.3,
        ease: "power4.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, footerRef);

    return () => {
      splits.forEach((split) => split.revert());
      ctx.revert();
    };
  }, [hideFooter, location.pathname]);

  if (hideFooter) return null;

  return (
    <footer
      ref={footerRef}
      className="
        relative w-full overflow-hidden
        bg-[#762530]
        px-5 pt-16
        text-[#F6EAE2]
        sm:px-8
        md:px-10 md:pt-20
      "
    >
      {/* BRAND HEADING */}
      <div className="footer-brand mb-20 md:mb-28">
        <h2
          className="
            ml-0 flex flex-col
            font-['IvyMode']
            text-[clamp(65px,17vw,260px)]
            uppercase leading-[0.78]
            tracking-[-0.065em]
            text-[#E94E1B]
            md:ml-[24%]
          "
        >
          <span>AGRUMEA</span>

          <span
            className="
              font-['IvyStyle']
              italic normal-case
              tracking-[-0.055em]
            "
          >
            Farm
          </span>
        </h2>
      </div>

      {/* FOOTER MAIN GRID */}
      <div
        className="
          grid grid-cols-1 gap-y-14
          border-b border-[#F6EAE2]/20
          pb-12
          sm:grid-cols-2
          lg:grid-cols-[1.15fr_0.8fr_1.15fr_1.5fr]
          lg:gap-x-10
        "
      >
        {/* COMPANY DETAILS */}
        <div className="flex flex-col justify-between gap-12">
          <div>
            {/* Decorative brand emblem */}
            <img
              src="https://agrumea-site.cdn.prismic.io/agrumea-site/aifLDAeQX7-eXAKh_simbolo.svg"
              alt="Agrumea Farm Logo"
              className="mb-12 h-20 w-20 object-contain"
            />
          </div>

          <div className="font-['IvyStyle'] text-sm leading-relaxed md:text-base">
            <p className="footer-reveal mb-1 font-semibold text-[#E94E1B]">
              © {new Date().getFullYear()} | AGRUMEA FARM
            </p>

            <p className="footer-reveal">Azienda Agricola Sebastiano Piazza</p>

            <p className="footer-reveal mt-10">VAT IT01748040894</p>
          </div>
        </div>

        {/* NAVIGATION */}
        <div>
          <nav className="flex flex-col items-start gap-1 font-['IvyStyle'] text-base md:text-lg">
            {navigationLinks.map((link, index) => (
              <Link
                key={link.label}
                to={link.to}
                className={`
                  footer-reveal
                  transition-colors duration-300
                  hover:text-[#E94E1B]
                  ${index === 1 ? "text-[#E94E1B]" : ""}
                `}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-14 flex flex-col items-start gap-1 font-['IvyStyle'] text-base md:text-lg">
            <Link
              to="/contact"
              className="footer-reveal transition-colors duration-300 hover:text-[#E94E1B]"
            >
              Contacts
            </Link>

            <a
              href="https://www.riblo.it/agrumea-farm/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-reveal transition-colors duration-300 hover:text-[#E94E1B]"
            >
              Shop ↗
            </a>
          </div>
        </div>

        {/* OFFICE DETAILS */}
        <div className="flex flex-col gap-14 font-['IvyStyle'] text-base md:text-lg">
          <div>
            <h3 className="footer-reveal mb-3 text-sm font-semibold uppercase text-[#E94E1B]">
              Registered Office
            </h3>

            <p className="footer-reveal leading-relaxed">
              Via Generale Ameglio, 13
              <br />
              95123 - Catania
            </p>
          </div>

          <div>
            <h3 className="footer-reveal mb-3 text-sm font-semibold uppercase text-[#E94E1B]">
              Operational Office
            </h3>

            <p className="footer-reveal leading-relaxed">
              Seconda strada c.da piana s. Croce sn
              <br />
              96014 - Floridia (SR)
            </p>
          </div>
        </div>

        {/* CONTACT AND SOCIAL */}
        <div className="font-['IvyStyle']">
          <h3 className="footer-reveal mb-3 text-sm font-semibold uppercase text-[#E94E1B]">
            Follow Us
          </h3>

          <a
            href="https://www.instagram.com/forntendfuel/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-reveal inline-block text-base transition-colors duration-300 hover:text-[#E94E1B] md:text-lg"
          >
            @instagram ↗
          </a>

          <p className="footer-reveal mt-16 text-xl leading-[1.65] md:text-2xl">
            Do you have a question or would you like to find out more about us?
            Drop us a line, we’d be delighted to tell you all about Agrumea
            Farm.
          </p>

          <a
            href="mailto:info@agrumeafarm.it"
            className="footer-reveal mt-6 inline-block text-lg text-[#E94E1B] transition-colors duration-300 hover:text-[#F6EAE2] md:text-xl"
          >
            info@agrumeafarm.it
          </a>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div
        className="
          flex flex-col items-start justify-between
          gap-5 py-7
          font-['IvyStyle'] text-sm
          text-[#F6EAE2]/75
          md:flex-row md:items-center
        "
      >
        <span className="footer-reveal underline underline-offset-4">
          Privacy & Cookies
        </span>

        <p className="footer-reveal">Designed by Studio K95</p>
      </div>
    </footer>
  );
};

export default Footer;
