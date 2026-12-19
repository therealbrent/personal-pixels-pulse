export default function V2Layout({ children }: { children: React.ReactNode }) {
  return <div className="bg-background text-foreground">{children}</div>;
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent mb-6">{children}</p>
  );
}

export function Section({
  children,
  className = "",
  ...rest
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <section className={`py-20 md:py-28 ${className}`} {...rest}>
      <div className="max-w-6xl mx-auto px-5 md:px-8">{children}</div>
    </section>
  );
}