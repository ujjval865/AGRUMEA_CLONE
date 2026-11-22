import { useLayoutEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import gsap from "gsap";

const menuItems = [
  { label: "HOME", to: "/" },
  { label: "PANTRY", to: "/pantry" },
  { label: "PRODUCTION", to: "/production" },
  { label: "EXPERIENCE", to: "/experience" },
];

function NavbarMenu({ isOpen, onClose }) {
  const menuRef = useRef(null);
  const timelineRef = useRef(null);
  const { pathname } = useLocation();

  const activeItem =
    menuItems.find((item) => item.to === pathname)?.label || "HOME";

  useLayoutEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const panel = menu.querySelector(".menu-panel");
    const links = menu.querySelectorAll(".menu-link");
    const lines = menu.querySelectorAll(".menu-line");
    const footer = menu.querySelector(".menu-footer");

    const ctx = gsap.context(() => {
      // Initial states
      gsap.set(menu, {
        pointerEvents: "none",
      });

      gsap.set(panel, {
        scaleY: 0,
        transformOrigin: "top center",
      });

      gsap.set(links, {
        y: 40,
        autoAlpha: 0,
      });

      gsap.set(lines, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      gsap.set(footer, {
        y: 35,
        autoAlpha: 0,
      });

      // Single timeline for opening and closing
      const tl = gsap.timeline({
        paused: true,
        defaults: {
          overwrite: "auto",
        },
        onReverseComplete: () => {
          gsap.set(menu, {
            pointerEvents: "none",
          });
        },
      });

      tl.to(panel, {
        scaleY: 1,
        duration: 1.2,
        ease: "power4.inOut",
      });

      tl.to(
        links,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: "power4.out",
        },
        "-=0.4"
      );

      tl.to(
        lines,
        {
          scaleX: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.7"
      );

      tl.to(
        footer,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.5"
      );

      timelineRef.current = tl;

    }, menu);

    return () => {
      timelineRef.current = null;
      ctx.revert();
    };
  }, []);

  // Play or reverse the same timeline
  useLayoutEffect(() => {
    const tl = timelineRef.current;
    const menu = menuRef.current;

    if (!tl || !menu) return;

    if (isOpen) {
      gsap.set(menu, {
        pointerEvents: "auto",
      });

      tl.play();
    } else {
      tl.reverse();
    }
  }, [isOpen]);

  // Prevent background scrolling
  useLayoutEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleNavigation = () => {
    onClose();
  };

  return (
    <div
      ref={menuRef}
      aria-hidden={!isOpen}
      className="fixed inset-0 z-50 overflow-y-auto pointer-events-none"
    >
      {/* BACKGROUND */}
      <div className="menu-panel absolute inset-0 origin-top scale-y-0 bg-[#E94E1B]">

        {/* NAVIGATION */}
        <nav className="absolute left-[2.1%] right-[2.1%] top-[16%] flex flex-col max-md:left-0 max-md:right-0 max-md:top-1/2 max-md:-translate-y-1/2 max-md:justify-center max-md:px-5">

          {menuItems.map((item) => {
            const isActive = activeItem === item.label;

            return (
              <div
                key={item.label}
                className={`
                  relative w-full py-[clamp(12px,1.5vw,22px)]
                  ${item.label === "HOME" ? "ml-0" : ""}
                  ${item.label === "PANTRY" ? "ml-[22%]" : ""}
                  ${item.label === "PRODUCTION" ? "ml-[28%]" : ""}
                  ${item.label === "EXPERIENCE" ? "ml-[48%]" : ""}
                  max-md:ml-0
                `}
              >
                {/* NAVIGATION TEXT */}
                <Link
                  to={item.to}
                  onClick={handleNavigation}
                  tabIndex={isOpen ? 0 : -1}
                  aria-current={isActive ? "page" : undefined}
                  className={`
                    menu-link block w-full overflow-hidden
                    font-['IvyMode'] text-left
                    text-[clamp(42px,6.5vw,100px)]
                    leading-[1.05] tracking-[-0.045em]
                    transition-colors duration-300
                    max-md:text-center
                    max-md:text-[clamp(40px,8vw,75px)]
                    max-sm:text-[clamp(32px,10vw,52px)]
                    ${isActive ? "text-[#F8F5EF]" : "text-[#762530]"}
                  `}
                >
                  <span className="group relative block overflow-hidden">
                    <span className="block transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
                      {item.label}
                    </span>

                    <span
                      aria-hidden="true"
                      className="absolute inset-0 translate-y-full transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0"
                    >
                      {item.label}
                    </span>
                  </span>
                </Link>

                {/* LINE */}
                <div className="menu-line absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#762530]/70" />
              </div>
            );
          })}
        </nav>

        {/* FOOTER */}
        <div className="menu-footer absolute bottom-[5%] left-[2.1%] flex items-center gap-12 font-['IvyStyle'] text-[15px] font-semibold text-[#762530] max-sm:bottom-[4%] max-sm:gap-6 max-sm:text-[13px]">
          <a
            href="#about"
            onClick={onClose}
            className="transition-colors duration-300 hover:text-[#F8F5EF]"
          >
            About
          </a>

          <a
            href="#contacts"
            onClick={onClose}
            className="transition-colors duration-300 hover:text-[#F8F5EF]"
          >
            Contacts
          </a>

          <a
            href="#shop"
            onClick={onClose}
            className="transition-colors duration-300 hover:text-[#F8F5EF]"
          >
            Shop ↗
          </a>
        </div>

      </div>
    </div>
  );
}

export default NavbarMenu;
