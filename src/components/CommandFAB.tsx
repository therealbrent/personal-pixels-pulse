import { Menu } from 'lucide-react';

interface CommandFABProps {
  onOpenCommandPalette: () => void;
  isOpen?: boolean;
}

/**
 * Site menu trigger. On phones it docks as a full-width bar at the bottom edge
 * (SiteLayout reserves matching space) so it never sits on top of content;
 * from tablet up it floats in the corner.
 */
export function CommandFAB({ onOpenCommandPalette, isOpen = false }: CommandFABProps) {
  return (
    <button
      type="button"
      onClick={onOpenCommandPalette}
      aria-label="Open site menu"
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      className="fixed inset-x-0 bottom-0 z-40 h-[calc(3rem+env(safe-area-inset-bottom))] w-full justify-center gap-3 border-t-4 border-foreground bg-accent pb-[env(safe-area-inset-bottom)] text-accent-foreground transition-colors hover:bg-foreground hover:text-background sm:inset-x-auto sm:bottom-8 sm:right-8 sm:h-auto sm:w-auto sm:border-4 sm:px-5 sm:py-3 sm:shadow-neo-md motion-safe:transition-transform sm:motion-safe:hover:-translate-y-1"
    >
      <Menu className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
      <span className="text-sm font-black tracking-widest">MENU</span>
      <span className="hidden border-l border-current/40 pl-3 text-xs font-medium lg:inline" aria-hidden="true">⌘ / Ctrl K</span>
    </button>
  );
}
