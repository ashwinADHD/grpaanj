import { useEffect } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroSlide } from "../lib/content";
import { useDeckNavigation } from "../hooks/useDeckNavigation";

interface HeroCarouselProps {
  slides: HeroSlide[];
}

export default function HeroCarousel({ slides }: HeroCarouselProps) {
  const { activeIndex, goTo, next, prev, onKeyDown, onTouchStart, onTouchEnd } =
    useDeckNavigation(slides.length);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      next();
    }, 6000);
    return () => window.clearInterval(timer);
  }, [next, slides.length]);

  const current = slides[activeIndex];
  if (!current) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured highlights"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative h-[460px] w-full overflow-hidden bg-slate-950 text-white focus:outline-none sm:h-[540px]"
    >
      {slides.map((slide, index) => (
        <img
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            index === activeIndex
              ? "opacity-55"
              : "pointer-events-none opacity-0"
          }`}
        />
      ))}

      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-center px-4 sm:px-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-300 sm:text-sm">
          {current.eyebrow}
        </p>
        <h1 className="max-w-2xl font-heading text-3xl font-extrabold leading-tight text-white sm:text-5xl">
          {current.title}
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
          {current.subtitle}
        </p>
        <div className="mt-8 flex items-center gap-4">
          <a
            href="#welcome"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            <span>Explore Group</span>
            <ChevronDown className="h-4 w-4" />
          </a>
        </div>
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-slate-900/60 p-2 text-white transition-colors hover:bg-slate-900"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-slate-900/60 p-2 text-white transition-colors hover:bg-slate-900"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === activeIndex}
                className={`h-2.5 rounded-full transition-all ${
                  index === activeIndex ? "w-8 bg-white" : "w-2.5 bg-white/40"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
