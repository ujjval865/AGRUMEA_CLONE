
import { useEffect, useRef } from "react";
import gsap from "gsap";

export const useBackgroundRotation = ({ circleRef }) => {
  const currentAngle = useRef(0);
  const scrollVelocity = useRef(0);
  const targetVelocity = useRef(0);

  useEffect(() => {
    const circle = circleRef.current;
    if (!circle) return;

    const baseSpeed = 0.22;

    const isMenuOpen = () =>
      document.body.classList.contains("menu-open");

    const onWheel = (e) => {
      if (isMenuOpen()) return;

      const dir = Math.sign(e.deltaY);
      const mag = Math.min(Math.abs(e.deltaY), 120);

      targetVelocity.current += dir * mag * 0.055;
    };

    const tickerCallback = (time, deltaTime) => {
      // Stop rotation while Navbar is open
      if (isMenuOpen()) return;

      const timeFactor = Math.min(deltaTime / 16.667, 2.5);

      scrollVelocity.current +=
        (targetVelocity.current - scrollVelocity.current) * 0.12;

      targetVelocity.current *= 0.88;

      const effectiveSpeed =
        (baseSpeed + scrollVelocity.current) * timeFactor;

      currentAngle.current += effectiveSpeed;

      circle.setAttribute(
        "transform",
        `rotate(${currentAngle.current.toFixed(2)}, 703.5, 430)`
      );
    };

    window.addEventListener("wheel", onWheel, { passive: true });

    gsap.ticker.add(tickerCallback);

    return () => {
      window.removeEventListener("wheel", onWheel);
      gsap.ticker.remove(tickerCallback);
    };
  }, [circleRef]);
};
