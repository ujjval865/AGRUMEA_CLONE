import { useLayoutEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";

const menuItems = [
  { label: "HOME", to: "/", padding: "lg:pl-[2.1%]" },
  { label: "PANTRY", to: "/pantry", padding: "lg:pl-[24%]" },
  { label: "PRODUCTION", to: "/production", padding: "lg:pl-[30%]" },
  { label: "EXPERIENCE", to: "/experience", padding: "lg:pl-[50%]" },
];

const footerLinks = [
  { label: "About", to: "/about" },
  { label: "Contacts", to: "/contact" },
  {
    label: "Shop ↗",
    to: "https://www.riblo.it/agrumea-farm/",
    external: true,
  },
];

function NavbarMenu({ isOpen, onClose }) {
  const menuRef = useRef(null);
  const timelineRef = useRef(null);
  const pendingPathRef = useRef(null);

  const navigate = useNavigate();
  const { pathname } = useLocation();

  const activeItem =
    menuItems.find((item) => item.to === pathname)?.label || "";

  useLayoutEffect(() => {
    const menu = menuRef.current;
    if (!menu) return undefined;

    const panel = menu.querySelector(".menu-panel");
    const links = menu.querySelectorAll(".menu-link");
    const lines = menu.querySelectorAll(".menu-line");
    const footer = menu.querySelector(".menu-footer");

    const ctx = gsap.context(() => {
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

      const timeline = gsap.timeline({
        paused: true,
        defaults: {
          overwrite: "auto",
        },
        onReverseComplete: () => {
          gsap.set(menu, {
            pointerEvents: "none",
          });

          /*
            New page mounts only after menu has completely closed.
            This prevents rain/page animations from starting behind menu.
          */
          if (pendingPathRef.current) {
            const nextPath = pendingPathRef.current;

            pendingPathRef.current = null;

            window.scrollTo(0, 0);

            if (nextPath !== pathname) {
              navigate(nextPath);
            }
          }
        },
      });

      timeline.to(panel, {
        scaleY: 1,
        duration: 1.2,
        ease: "power4.inOut",
      });

      timeline.to(
        links,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: "power4.out",
        },
        "-=0.4",
      );

      timeline.to(
        lines,
        {
          scaleX: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.7",
      );

      timeline.to(
        footer,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.5",
      );

      timelineRef.current = timeline;
    }, menu);

    return () => {
      timelineRef.current = null;
      ctx.revert();
    };
  }, [navigate, pathname]);

  useLayoutEffect(() => {
    const timeline = timelineRef.current;
    const menu = menuRef.current;

    if (!timeline || !menu) return;

    if (isOpen) {
      gsap.set(menu, {
        pointerEvents: "auto",
      });

      timeline.play();
    } else {
      timeline.reverse();
    }
  }, [isOpen]);

  useLayoutEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
  
    document.body.classList.toggle("menu-open", isOpen);
  
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("menu-open");
    };
  }, [isOpen]);

  const handleNavigation = (event, path) => {
    event.preventDefault();

    // Avoid multiple navigation clicks during menu close animation.
    if (pendingPathRef.current) return;

    pendingPathRef.current = path;
    onClose();
  };

  return (
    <div
      ref={menuRef}
      aria-hidden={!isOpen}
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <div className="menu-panel absolute inset-0 overflow-hidden bg-[#E94E1B]">
        <nav className="absolute inset-x-0 top-[16%] flex flex-col max-md:top-1/2 max-md:-translate-y-1/2">
          {menuItems.map((item) => {
            const isActive = activeItem === item.label;

            return (
              <div
                key={item.label}
                className="relative w-full py-[clamp(12px,1.5vw,22px)]"
              >
                <div
                  className={`
                    px-5 md:px-8 ${item.padding}
                    max-md:px-5
                  `}
                >
                  <Link
                    to={item.to}
                    onClick={(event) => handleNavigation(event, item.to)}
                    tabIndex={isOpen ? 0 : -1}
                    aria-current={isActive ? "page" : undefined}
                    className={`
                      menu-link group block w-fit overflow-hidden
                      font-['IvyMode']
                      text-[clamp(42px,6.5vw,100px)]
                      leading-[1.05] tracking-[-0.045em]
                      transition-colors duration-300
                      max-md:mx-auto
                      max-md:text-center
                      max-md:text-[clamp(40px,8vw,75px)]
                      max-sm:text-[clamp(32px,10vw,52px)]
                      ${isActive ? "text-[#F8F5EF]" : "text-[#762530]"}
                    `}
                  >
                    <span className="relative block overflow-hidden">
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
                </div>

                <div className="menu-line absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#762530]/70" />
              </div>
            );
          })}
        </nav>

        <div className="menu-footer absolute bottom-[5%] left-[2.1%] flex items-center gap-12 font-['IvyStyle'] text-[15px] font-semibold text-[#762530] max-sm:bottom-[4%] max-sm:left-5 max-sm:gap-6 max-sm:text-[13px]">
          {footerLinks.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.to}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isOpen ? 0 : -1}
                className="transition-colors duration-300 hover:text-[#F8F5EF]"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                to={link.to}
                onClick={(event) => handleNavigation(event, link.to)}
                tabIndex={isOpen ? 0 : -1}
                className="transition-colors duration-300 hover:text-[#F8F5EF]"
              >
                {link.label}
              </Link>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

export default NavbarMenu;
