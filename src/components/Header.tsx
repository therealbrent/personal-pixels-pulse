import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';

export default function Header() {
  return (
    <header className="relative z-40 w-full border-b-4 border-foreground bg-background" aria-label="Site header">
      <a href="#main-content" className="skip-to-content">Skip to main content</a>
      <nav className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link to="/" aria-label="Navigate to home page" className="group relative justify-start gap-3 text-foreground no-underline">
          <span aria-hidden="true" className="h-3 w-3 shrink-0 rotate-45 border-2 border-foreground bg-primary motion-safe:transition-transform motion-safe:group-hover:rotate-90" />
          <span className="text-lg font-black leading-none tracking-[-0.05em] sm:text-2xl">BRENT SUMMERS<span aria-hidden="true" className="text-accent">.</span></span>
        </Link>
        <a href="/llms.txt" className="gap-2 border-2 border-foreground px-3 py-2 text-xs font-bold tracking-wide text-foreground no-underline transition-colors hover:bg-primary sm:px-4 sm:text-sm">
          <FileText className="h-4 w-4" aria-hidden="true" />LLMs.txt
        </a>
      </nav>
    </header>
  );
}
