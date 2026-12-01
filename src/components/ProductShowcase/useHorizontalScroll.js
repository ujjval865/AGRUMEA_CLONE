
import { useEffect, useRef } from "react";

export const useHorizontalScroll = ({
  sectionRef,
  trackRef,
  initialIndex = 1,
}) => {
  const scrollPos = useRef(0);
  const targetScroll = useRef(0);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const rafId = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    if (!section || !track) return;

    const cards = track.querySelectorAll(".product-card-wrapper");
    const count = cards.length;

    if (!count) return;

    const isMenuOpen = () =>
      document.body.classList.contains("menu-open");

    const getSpacing = () => {
      const w = window.innerWidth;

      if (w < 640) return 260;
      if (w < 1024) return 320;

      return Math.max(w * 0.24, 360);
    };

    let spacing = getSpacing();
    let totalLoopWidth = count * spacing;

    const initScroll = initialIndex * spacing;

    scrollPos.current = initScroll;
    targetScroll.current = initScroll;

    const handleWheel = (e) => {
      if (isMenuOpen()) return;

      e.preventDefault();

      const delta =
        Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 100);

      targetScroll.current += delta * 1.5;
    };

    const handleTouchStart = (e) => {
      if (isMenuOpen() || !e.touches.length) return;

      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (isMenuOpen() || !e.touches.length) return;

      const currentX = e.touches[0].clientX;
      const currentY = e.touches[0].clientY;

      const deltaX = touchStartX.current - currentX;
      const deltaY = touchStartY.current - currentY;

      const dominantDelta =
        Math.abs(deltaY) > Math.abs(deltaX) ? deltaY : deltaX;

      targetScroll.current += dominantDelta * 1.8;

      touchStartX.current = currentX;
      touchStartY.current = currentY;
    };

    const handleMouseDown = (e) => {
      if (isMenuOpen()) return;

      if (e.target.closest("button") || e.target.closest("a")) return;

      isDragging.current = true;
      dragStartX.current = e.clientX;
    };

    const handleMouseMove = (e) => {
      if (isMenuOpen() || !isDragging.current) return;

      const deltaX = dragStartX.current - e.clientX;

      targetScroll.current += deltaX * 1.6;
      dragStartX.current = e.clientX;
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    const handleKeyDown = (e) => {
      if (isMenuOpen()) return;

      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        targetScroll.current += 180;
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        targetScroll.current -= 180;
      }
    };

    const handleResize = () => {
      spacing = getSpacing();
      totalLoopWidth = count * spacing;
    };

    window.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    window.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });

    window.addEventListener("touchmove", handleTouchMove, {
      passive: true,
    });

    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    const render = () => {
      // Pause all carousel updates while Navbar is open
      if (isMenuOpen()) {
        isDragging.current = false;
        rafId.current = requestAnimationFrame(render);
        return;
      }

      scrollPos.current +=
        (targetScroll.current - scrollPos.current) * 0.082;

      // Ambient movement only when Navbar is closed
      targetScroll.current += 0.20;

      const viewportW = window.innerWidth;
      const viewportH = window.innerHeight;
      const viewportCenterX = viewportW / 2;

      const baseY =
        viewportW < 640 ? viewportH * 0.49 : viewportH * 0.45;

      const reach = Math.min(viewportW * 0.44, 560);

      cards.forEach((card, index) => {
        const baseOffset = index * spacing;
        const rawDelta = baseOffset - scrollPos.current;

        let relX =
          ((rawDelta % totalLoopWidth) + totalLoopWidth) %
          totalLoopWidth;

        if (relX > totalLoopWidth / 2) {
          relX -= totalLoopWidth;
        }

        const screenX = viewportCenterX + relX;
        const diff = relX / reach;

        const clampedDiff = Math.max(
          -1.4,
          Math.min(1.4, diff)
        );

        const arcDrop =
          Math.pow(Math.min(1.2, Math.abs(clampedDiff)), 1.85) * 44;

        const tilt = clampedDiff * 11.5;

        const scale = Math.max(
          0.78,
          1.08 - Math.abs(clampedDiff) * 0.22
        );

        const zIndex = Math.round(
          50 - Math.abs(clampedDiff) * 30
        );

        const isVisible =
          Math.abs(relX) < viewportW * 0.65 + 350;

        card.style.transform = `
          translate3d(${screenX.toFixed(1)}px,
          ${(baseY + arcDrop).toFixed(1)}px, 0)
          translate(-50%, -50%)
          rotate(${tilt.toFixed(2)}deg)
          scale(${scale.toFixed(3)})
        `;

        card.style.zIndex = zIndex;
        card.style.visibility = isVisible ? "visible" : "hidden";
      });

      rafId.current = requestAnimationFrame(render);
    };

    rafId.current = requestAnimationFrame(render);

    return () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }

      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [sectionRef, trackRef, initialIndex]);
};
