import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import ConfettiEffect from './ConfettiEffect';
import { playCaseStudySound } from '@/lib/caseStudyCelebration';

interface CaseStudyCardProps {
  title: string;
  tag: string;
  client: string;
  description: string;
  details: string;
  contributions: string[];
  logoSrc: string;
  logoAlt: string;
  cardIndex: number;
  soundEnabled?: boolean;
}

export default function AccessibleCaseStudyCard({ title, tag, client, description, details, contributions, logoSrc, logoAlt, cardIndex, soundEnabled = true }: CaseStudyCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [origin, setOrigin] = useState<{ x: number; y: number }>();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    setShowConfetti(open);
    if (open) {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (rect) setOrigin({ x: rect.left + rect.width / 2, y: Math.min(rect.top + rect.height / 3, window.innerHeight * 0.65) });
      if (soundEnabled) playCaseStudySound(cardIndex);
    }
  };
  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <article className="h-full">
        <DialogTrigger asChild>
          <button ref={triggerRef} type="button" aria-label={`View ${title} case study`} className="group flex h-full w-full flex-col items-stretch justify-start border-2 border-foreground bg-card text-left text-card-foreground shadow-neo-sm transition-colors hover:bg-primary hover:text-primary-foreground motion-safe:transition-transform motion-safe:hover:-translate-y-1 focus-visible:ring-4 focus-visible:ring-focus-ring focus-visible:ring-offset-4 sm:border-4">
            <span className="flex items-center justify-between gap-4 border-b-2 border-foreground/20 p-5 sm:px-6">
              <span className="flex h-14 w-36 items-center justify-start"><img src={logoSrc} alt={logoAlt} className="max-h-12 max-w-full object-contain" loading="lazy" width="144" height="48" /></span>
              <span aria-hidden="true" className="text-xs font-bold tabular-nums">{String(cardIndex + 1).padStart(2, '0')}</span>
            </span>
            <span className="flex flex-1 flex-col p-5 sm:p-6">
              <span className="mb-4 self-start border border-foreground px-2 py-1 text-[11px] font-bold tracking-wide">{tag}</span>
              <span className="text-2xl font-black leading-tight tracking-[-0.04em] sm:text-3xl">{title}</span>
              <span className="mt-4 block text-sm leading-relaxed">{description}</span>
              <span className="mt-6 block border-t border-foreground/20 pt-4 text-xs leading-relaxed">{client}</span>
            </span>
            <span className="flex items-center justify-between border-t-2 border-foreground bg-foreground px-5 py-4 text-background transition-colors group-hover:bg-accent group-hover:text-accent-foreground sm:px-6"><span className="text-sm font-bold">View Case Study</span><ArrowUpRight size={20} aria-hidden="true" /></span>
          </button>
        </DialogTrigger>
      </article>
      <DialogContent className="flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-4xl flex-col gap-0 overflow-hidden rounded-none border-4 border-foreground bg-card p-0 sm:rounded-none">
        <div className="shrink-0 border-b-4 border-foreground bg-primary px-5 pb-5 pt-6 pr-20 text-primary-foreground sm:px-8 sm:pr-20">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em]">Case Study {String(cardIndex + 1).padStart(2, '0')} / {tag}</p>
          <DialogTitle className="text-3xl font-black tracking-[-0.04em] sm:text-5xl">{title}</DialogTitle>
          <DialogDescription className="mt-3 text-sm leading-relaxed text-primary-foreground">{client}</DialogDescription>
        </div>
        <div className="min-h-0 overflow-y-auto">
          <div className="grid gap-8 p-5 sm:p-8 md:grid-cols-[1.55fr_1fr]">
            <section aria-label="Project description">
              <h3 className="mb-5 text-xs font-black uppercase tracking-[0.15em]">Project Description</h3>
              <p className="text-lg leading-relaxed text-foreground">{description}</p>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">{details}</p>
            </section>
            <section className="border-t-2 border-foreground/20 pt-6 md:border-l-2 md:border-t-0 md:pl-6 md:pt-0" aria-label="My contributions">
              <h3 className="mb-5 text-xs font-black uppercase tracking-[0.15em]">My Contributions</h3>
              <ul className="space-y-3">{contributions.map((contribution, index) => <li key={index} className="flex gap-3 text-sm leading-relaxed"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-cobalt" /><span>{contribution}</span></li>)}</ul>
            </section>
          </div>
        </div>
      </DialogContent>
      <ConfettiEffect isActive={showConfetti} origin={origin} onComplete={() => setShowConfetti(false)} />
    </Dialog>
  );
}
