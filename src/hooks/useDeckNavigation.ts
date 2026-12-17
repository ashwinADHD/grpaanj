import {
  useCallback,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";

export function useDeckNavigation(totalSlides: number) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const goTo = useCallback(
    (index: number) => {
      if (totalSlides <= 0) return;
      const wrapped = ((index % totalSlides) + totalSlides) % totalSlides;
      setActiveIndex(wrapped);
    },
    [totalSlides],
  );

  const next = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  const prev = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        prev();
      }
    },
    [next, prev],
  );

  const onTouchStart = useCallback((event: TouchEvent<HTMLElement>) => {
    setTouchStartX(event.touches[0]?.clientX ?? null);
  }, []);

  const onTouchEnd = useCallback(
    (event: TouchEvent<HTMLElement>) => {
      if (touchStartX === null) return;
      const endX = event.changedTouches[0]?.clientX ?? touchStartX;
      const delta = endX - touchStartX;
      if (Math.abs(delta) > 40) {
        if (delta < 0) next();
        else prev();
      }
      setTouchStartX(null);
    },
    [next, prev, touchStartX],
  );

  return {
    activeIndex,
    goTo,
    next,
    prev,
    onKeyDown,
    onTouchStart,
    onTouchEnd,
  };
}
