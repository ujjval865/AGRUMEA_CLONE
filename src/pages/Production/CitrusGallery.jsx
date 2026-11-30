
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CitrusGallery = ({ galleryImages }) => {
  const galleryRef = useRef(null);
  const sectionRef = useRef(null);

  const middleFirstImageRef = useRef(null);
  const middleSecondImageRef = useRef(null);
  const lastFirstImageRef = useRef(null);

  const dragStartRef = useRef({ x: 0, scrollLeft: 0 });
  const isDraggingRef = useRef(false);

  const [showDragCursor, setShowDragCursor] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  // Gallery Reveal Animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".citrus-gallery-card", {
        y: 55,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getCycleWidth = () => {
    const middleFirstImage = middleFirstImageRef.current;
    const lastFirstImage = lastFirstImageRef.current;

    if (!middleFirstImage || !lastFirstImage) return 0;

    return lastFirstImage.offsetLeft - middleFirstImage.offsetLeft;
  };

  const centerMiddleImage = () => {
    const gallery = galleryRef.current;
    const middleSecondImage = middleSecondImageRef.current;

    if (!gallery || !middleSecondImage) return;

    gallery.scrollLeft =
      middleSecondImage.offsetLeft -
      (gallery.clientWidth - middleSecondImage.offsetWidth) / 2;
  };

  useLayoutEffect(() => {
    centerMiddleImage();

    window.addEventListener("resize", centerMiddleImage);

    return () => {
      window.removeEventListener("resize", centerMiddleImage);
    };
  }, []);

  const updateCursorPosition = (event) => {
    setCursorPosition({
      x: event.clientX,
      y: event.clientY,
    });
  };

  const handleInfiniteScroll = () => {
    const gallery = galleryRef.current;
    const cycleWidth = getCycleWidth();

    if (!gallery || !cycleWidth) return;

    if (gallery.scrollLeft < cycleWidth * 0.5) {
      gallery.scrollLeft += cycleWidth;

      if (isDraggingRef.current) {
        dragStartRef.current.scrollLeft += cycleWidth;
      }
    }

    if (gallery.scrollLeft > cycleWidth * 1.5) {
      gallery.scrollLeft -= cycleWidth;

      if (isDraggingRef.current) {
        dragStartRef.current.scrollLeft -= cycleWidth;
      }
    }
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const gallery = galleryRef.current;
    if (!gallery) return;

    gallery.setPointerCapture(event.pointerId);

    dragStartRef.current = {
      x: event.clientX,
      scrollLeft: gallery.scrollLeft,
    };

    isDraggingRef.current = true;
    setShowDragCursor(true);
    updateCursorPosition(event);
  };

  const handlePointerMove = (event) => {
    updateCursorPosition(event);

    if (!isDraggingRef.current) return;

    const gallery = galleryRef.current;
    if (!gallery) return;

    const distanceDragged = event.clientX - dragStartRef.current.x;

    gallery.scrollLeft = dragStartRef.current.scrollLeft - distanceDragged;
  };

  const stopDragging = (event) => {
    const gallery = galleryRef.current;

    if (gallery?.hasPointerCapture(event.pointerId)) {
      gallery.releasePointerCapture(event.pointerId);
    }

    isDraggingRef.current = false;
  };

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-[#F6EAE2] py-6 sm:py-10"
    >
      <div className="relative">
        <div
          ref={galleryRef}
          className="
            relative flex w-full cursor-grab gap-5 overflow-x-auto
            select-none px-4 active:cursor-grabbing
            sm:gap-8 sm:px-6 lg:gap-14 lg:px-10
            [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
          "
          style={{
            touchAction: "pan-y",
            scrollBehavior: "auto",
          }}
          onScroll={handleInfiniteScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDragging}
          onPointerCancel={stopDragging}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") {
              setShowDragCursor(true);
              updateCursorPosition(event);
            }
          }}
          onPointerLeave={() => {
            if (!isDraggingRef.current) {
              setShowDragCursor(false);
            }
          }}
        >
          {/* Three Copies Enable Seamless Infinite Scrolling */}
          {[0, 1, 2].map((copyIndex) =>
            galleryImages.map((image, imageIndex) => (
              <article
                key={`${copyIndex}-${image.src}`}
                ref={(element) => {
                  if (copyIndex === 1 && imageIndex === 0) {
                    middleFirstImageRef.current = element;
                  }

                  if (copyIndex === 1 && imageIndex === 1) {
                    middleSecondImageRef.current = element;
                  }

                  if (copyIndex === 2 && imageIndex === 0) {
                    lastFirstImageRef.current = element;
                  }
                }}
                className="
                  citrus-gallery-card
                  shrink-0 overflow-hidden rounded-[18px]
                  w-[82vw] sm:w-[70vw] lg:w-[61vw]
                  h-[72vh] min-h-[560px] max-h-[1050px]
                "
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  draggable="false"
                  onLoad={
                    copyIndex === 1 && imageIndex === 1
                      ? centerMiddleImage
                      : undefined
                  }
                  className="h-full w-full select-none object-cover"
                />
              </article>
            )),
          )}
        </div>

        {/* Custom Drag Cursor */}
        {showDragCursor && (
          <div
            aria-hidden="true"
            className="
              pointer-events-none fixed z-[9999] flex
              -translate-x-1/2 -translate-y-1/2
              items-center gap-2 rounded-full bg-white
              px-4 py-2 font-['IvyStyle'] text-sm
              font-semibold uppercase tracking-wide
              text-[#F4511E] shadow-sm
            "
            style={{
              left: cursorPosition.x,
              top: cursorPosition.y,
              transition: "left 0.06s linear, top 0.06s linear",
            }}
          >
            <span className="h-2.5 w-2.5 rotate-45 bg-[#F4511E]" />
            Drag
          </div>
        )}
      </div>
    </section>
  );
};

export default CitrusGallery;
