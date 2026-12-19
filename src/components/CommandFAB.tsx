import { Menu } from 'lucide-react';

interface CommandFABProps {
  onOpenCommandPalette: () => void;
  isOpen?: boolean;
}

export function CommandFAB({ onOpenCommandPalette, isOpen = false }: CommandFABProps) {
  return (
    <button
      type="button"
      onClick={onOpenCommandPalette}
      aria-label="Open site menu"
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      className="fixed bottom-5 right-5 z-40 gap-3 border-4 border-foreground bg-accent px-5 py-3 text-accent-foreground shadow-neo-md transition-colors hover:bg-foreground hover:text-background motion-safe:transition-transform motion-safe:hover:-translate-y-1 sm:bottom-8 sm:right-8"
    >
      <Menu className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
      <span className="text-sm font-black tracking-widest">MENU</span>
      <span className="hidden border-l border-current/40 pl-3 text-xs font-medium sm:inline" aria-hidden="true">⌘ / Ctrl K</span>
    </button>
  );
}
