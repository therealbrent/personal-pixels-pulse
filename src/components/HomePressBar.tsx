import { useLayoutEffect, useRef, useState } from 'react';

const publications = ['Forbes', 'UX Magazine', 'CIO News', 'Adobe', 'The Drum'];

/**
 * "As Seen In" bar. A 🔹 separator only ever sits between two publications on
 * the same line, so a wrapped line never starts with a stray separator.
 */
export default function HomePressBar() {
  const listRef = useRef<HTMLUListElement>(null);
  const [lineStarts, setLineStarts] = useState<boolean[]>([]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const items = Array.from(list.children) as HTMLElement[];
      const next = items.map((item, index) => index === 0 || item.offsetTop !== items[index - 1].offsetTop);
      setLineStarts((previous) =>
        previous.length === next.length && previous.every((value, index) => value === next[index]) ? previous : next,
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-label="Featured press mentions" className="border-b-4 border-foreground bg-foreground py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center gap-4 xl:flex-row xl:gap-12">
          <span className="eyebrow shrink-0 text-background/60">As Seen In</span>
          <ul ref={listRef} className="flex max-w-[17rem] flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:max-w-xl sm:gap-x-8 lg:max-w-none md:gap-x-10">
            {publications.map((publication, index) => (
              <li key={publication} className="relative whitespace-nowrap text-2xl font-black tracking-tight text-background transition-colors hover:text-accent sm:text-3xl md:text-4xl">
                {index > 0 && !lineStarts[index] && (
                  <span aria-hidden="true" data-testid="press-separator" className="absolute -left-3 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xs leading-none tracking-normal sm:-left-4 md:-left-5">🔹</span>
                )}
                {publication}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
