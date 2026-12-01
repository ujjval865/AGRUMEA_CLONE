import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const FRUIT_LIST = [
  { src: "/images/preloader/fruit-01.svg", width: 1180, height: 1416 },
  { src: "/images/preloader/fruit-02.svg", width: 816, height: 1144 },
  { src: "/images/preloader/fruit-03.svg", width: 1116, height: 1308 },
  { src: "/images/preloader/fruit-04.svg", width: 1168, height: 1864 },
  { src: "/images/preloader/fruit-05.svg", width: 1324, height: 1268 },
  { src: "/images/preloader/fruit-06.svg", width: 1116, height: 1108 },
  { src: "/images/preloader/fruit-07.svg", width: 1980, height: 2768 },
  { src: "/images/preloader/fruit-08.svg", width: 772, height: 1164 },
  { src: "/images/preloader/fruit-09.svg", width: 860, height: 1100 },
  { src: "/images/preloader/fruit-10.svg", width: 1348, height: 1452 },
  { src: "/images/preloader/fruit-11.svg", width: 1092, height: 1220 },
];

const GRAVITY = 1150;
const FRICTION = 0.985;
const BOUNCE = 0.2;
const MAX_FRUITS_DESKTOP = 15;
const MAX_FRUITS_MOBILE = 10;

const randomBetween = (min, max) => Math.random() * (max - min) + min;

const getRandomFruit = () =>
  FRUIT_LIST[Math.floor(Math.random() * FRUIT_LIST.length)];

function createContactFruitRain(container) {
  const fruits = [];

  let running = false;
  let spawnTimer = null;
  let rafId = null;
  let lastTime = 0;

  const getBounds = () => ({
    width: container.clientWidth,
    height: container.clientHeight,
  });

  const getFruitSize = (fruit) => {
    const { width: stageWidth, height: stageHeight } = getBounds();
    const smallestSide = Math.min(stageWidth, stageHeight);

    const maxSide =
      stageWidth < 640
        ? smallestSide * 0.3
        : Math.min(stageWidth * 0.32, stageHeight * 0.34);

    const naturalMax = Math.max(fruit.width, fruit.height);
    const scale = maxSide / naturalMax;

    return {
      width: fruit.width * scale,
      height: fruit.height * scale,
    };
  };

  const getMaxFruits = () =>
    window.innerWidth < 640 ? MAX_FRUITS_MOBILE : MAX_FRUITS_DESKTOP;

  const drawFruit = (fruit) => {
    gsap.set(fruit.element, {
      x: fruit.x - fruit.width / 2,
      y: fruit.y - fruit.height / 2,
      rotation: fruit.rotation,
      force3D: true,
    });
  };

  const keepInsideStage = (fruit) => {
    const { width: stageWidth, height: stageHeight } = getBounds();

    if (fruit.x - fruit.radius < 0) {
      fruit.x = fruit.radius;
      fruit.vx *= -0.38;
    }

    if (fruit.x + fruit.radius > stageWidth) {
      fruit.x = stageWidth - fruit.radius;
      fruit.vx *= -0.38;
    }

    if (fruit.y + fruit.radius > stageHeight) {
      fruit.y = stageHeight - fruit.radius;
      fruit.vy *= -BOUNCE;
      fruit.vx *= 0.82;

      if (Math.abs(fruit.vy) < 26) fruit.vy = 0;
      if (Math.abs(fruit.vx) < 16) fruit.vx = 0;
    }
  };

  const resolveCollision = (fruitA, fruitB) => {
    const dx = fruitB.x - fruitA.x;
    const dy = fruitB.y - fruitA.y;
    const distance = Math.hypot(dx, dy) || 0.001;
    const minimumDistance = fruitA.radius + fruitB.radius;

    if (distance >= minimumDistance) return;

    const overlap = minimumDistance - distance;
    const normalX = dx / distance;
    const normalY = dy / distance;

    fruitA.x -= normalX * overlap * 0.5;
    fruitA.y -= normalY * overlap * 0.5;
    fruitB.x += normalX * overlap * 0.5;
    fruitB.y += normalY * overlap * 0.5;

    const relativeVelocityX = fruitA.vx - fruitB.vx;
    const relativeVelocityY = fruitA.vy - fruitB.vy;
    const impact = relativeVelocityX * normalX + relativeVelocityY * normalY;

    if (impact > 0) {
      const impulse = impact * (1 + BOUNCE) * 0.5;

      fruitA.vx -= impulse * normalX;
      fruitA.vy -= impulse * normalY;
      fruitB.vx += impulse * normalX;
      fruitB.vy += impulse * normalY;
    }
  };

  const spawnFruit = () => {
    if (!running || fruits.length >= getMaxFruits()) return;

    const data = getRandomFruit();
    const { width, height } = getFruitSize(data);
    const radius = Math.min(width, height) * 0.48;
    const { width: stageWidth } = getBounds();

    const element = document.createElement("img");

    element.src = data.src;
    element.alt = "";
    element.draggable = false;
    element.className = "contact-rain-fruit";

    Object.assign(element.style, {
      position: "absolute",
      width: `${width}px`,
      height: `${height}px`,
      pointerEvents: "auto",
      cursor: "none",
      userSelect: "none",
      willChange: "transform",
    });

    container.appendChild(element);

    const fruit = {
      element,
      width,
      height,
      radius,
      x: randomBetween(radius, Math.max(radius + 1, stageWidth - radius)),
      y: -height - randomBetween(30, 180),
      vx: randomBetween(-50, 50),
      vy: randomBetween(40, 150),
      rotation: randomBetween(-28, 28),
      angularVelocity: randomBetween(-45, 45),
    };

    fruits.push(fruit);
    drawFruit(fruit);
  };

  const updatePhysics = (deltaTime) => {
    for (const fruit of fruits) {
      fruit.vy += GRAVITY * deltaTime;

      fruit.x += fruit.vx * deltaTime;
      fruit.y += fruit.vy * deltaTime;

      fruit.rotation += fruit.angularVelocity * deltaTime;

      fruit.vx *= FRICTION;
      fruit.angularVelocity *= 0.987;

      keepInsideStage(fruit);
    }

    // Multiple collision passes make the pile settle properly.
    for (let pass = 0; pass < 4; pass += 1) {
      for (let index = 0; index < fruits.length; index += 1) {
        for (
          let nextIndex = index + 1;
          nextIndex < fruits.length;
          nextIndex += 1
        ) {
          resolveCollision(fruits[index], fruits[nextIndex]);
        }
      }

      fruits.forEach(keepInsideStage);
    }

    fruits.forEach(drawFruit);
  };

  const loop = (time) => {
    if (!running) return;

    if (!lastTime) lastTime = time;

    const deltaTime = Math.min(0.032, (time - lastTime) / 1000);
    lastTime = time;

    updatePhysics(deltaTime);
    rafId = window.requestAnimationFrame(loop);
  };

  const scheduleSpawn = () => {
    if (!running || fruits.length >= getMaxFruits()) return;

    // Slow, smooth random rain — not fast preloader rain.
    const delay = randomBetween(280, 520);

    spawnTimer = window.setTimeout(() => {
      spawnFruit();
      scheduleSpawn();
    }, delay);
  };

  const start = () => {
    if (running) return;

    running = true;
    lastTime = 0;

    // Initial small random burst.
    for (let index = 0; index < 3; index += 1) {
      spawnFruit();
    }

    scheduleSpawn();
    rafId = window.requestAnimationFrame(loop);
  };

  const burst = () => {
    /*
      Click effect: all fruits receive an upward/random impulse.
      Bounds keep them restricted to the left fruit panel.
    */
    fruits.forEach((fruit) => {
      fruit.vx += randomBetween(-450, 450);
      fruit.vy = randomBetween(-720, -380);
      fruit.angularVelocity += randomBetween(-320, 320);
    });
  };

  const destroy = () => {
    running = false;

    if (spawnTimer) window.clearTimeout(spawnTimer);
    if (rafId) window.cancelAnimationFrame(rafId);

    fruits.forEach((fruit) => fruit.element.remove());
    fruits.length = 0;
  };

  return { start, burst, destroy };
}

const ContactFruitRain = () => {
  const stageRef = useRef(null);
  const rainRef = useRef(null);

  const [showCursor, setShowCursor] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!stageRef.current) return undefined;

    const rain = createContactFruitRain(stageRef.current);
    rainRef.current = rain;
    rain.start();

    return () => {
      rain.destroy();
      rainRef.current = null;
    };
  }, []);

  const isFruit = (target) =>
    target instanceof HTMLElement &&
    target.classList.contains("contact-rain-fruit");

  const moveCursor = (event) => {
    setCursorPosition({
      x: event.clientX,
      y: event.clientY,
    });
  };

  return (
    <section
      ref={stageRef}
      className="relative h-[52svh] min-h-[430px] overflow-hidden bg-[#F6EAE2] lg:h-screen lg:min-h-0"
      onPointerMove={(event) => {
        if (isFruit(event.target) && event.pointerType === "mouse") {
          setShowCursor(true);
          moveCursor(event);
        } else {
          setShowCursor(false);
        }
      }}
      onPointerLeave={() => setShowCursor(false)}
      onClick={(event) => {
        if (isFruit(event.target)) {
          rainRef.current?.burst();
        }
      }}
    >
      <a
        href="/privacy"
        className="absolute bottom-6 left-6 z-20 font-['IvyStyle'] text-base text-[#762530]/70 underline underline-offset-4 transition-colors hover:text-[#E94E1B] sm:bottom-8 sm:left-9"
      >
        Privacy & Cookies
      </a>

      {showCursor && (
        <div
          aria-hidden="true"
          className="
            pointer-events-none fixed z-[9999]
            flex -translate-x-1/2 -translate-y-1/2
            items-center gap-2 rounded-full bg-white
            px-4 py-2 font-['IvyStyle'] text-sm
            font-semibold uppercase tracking-wide
            text-[#E94E1B] shadow-sm
          "
          style={{
            left: cursorPosition.x,
            top: cursorPosition.y,
          }}
        >
          <span className="h-2.5 w-2.5 rotate-45 bg-[#E94E1B]" />
          Click
        </div>
      )}
    </section>
  );
};

export default ContactFruitRain;
