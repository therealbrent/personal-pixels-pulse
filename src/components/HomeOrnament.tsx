import { useEffect, useRef } from "react";

/** Decorative only: scroll motion never changes layout or requires interaction. */
export default function HomeOrnament({ variant = 0 }: { variant?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    const update = () => {
      frame = 0;
      if (preference.matches) {
        element.style.setProperty("--ornament-shift", "0px");
        element.style.setProperty("--ornament-turn", "0deg");
        return;
      }
      const bounds = element.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, (window.innerHeight / 2 - bounds.top) / (window.innerHeight / 2)));
      element.style.setProperty("--ornament-shift", `${progress * 18}px`);
      element.style.setProperty("--ornament-turn", `${progress * 22}deg`);
    };
    const schedule = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        window.addEventListener("scroll", schedule, { passive: true });
        schedule();
      } else {
        window.removeEventListener("scroll", schedule);
      }
    });
    observer.observe(element);
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" data-testid="home-ornament" className="home-ornament pointer-events-none relative h-12 overflow-hidden">
      <div className="absolute inset-x-5 md:inset-x-8 top-1/2 h-px bg-foreground/20" />
      <div className="relative max-w-6xl mx-auto h-full">
        <span className="ornament-forward absolute left-[12%] top-4 h-4 w-4 border-2 border-foreground bg-primary" />
        <span className={`ornament-backward absolute left-[39%] top-[19px] h-2.5 w-7 ${variant === 1 ? "bg-foreground/50" : "bg-cobalt"}`} />
        <span className="ornament-diamond absolute left-[67%] top-[18px] h-3 w-3 bg-accent" />
        <span className="ornament-backward absolute left-[87%] top-[15px] h-[18px] w-[18px] border-2 border-foreground/50 bg-background rounded-full" />
      </div>
    </div>
  );
}