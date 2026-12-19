import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCommandPaletteSound } from '@/hooks/useCommandPaletteSound';
import { allCommandPaletteData, CommandItem } from '@/data/commandPaletteData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { playClose, playSelect } = useCommandPaletteSound();
  const isV2 = pathname === '/v2' || pathname.startsWith('/v2/');
  const redesignCommands: CommandItem[] = isV2 ? ['Home', 'Work', 'Ideas', 'Speaking', 'About', 'Contact'].map(label => ({
    id: `v2-${label.toLowerCase()}`, title: label === 'Home' ? 'Redesign Home' : label,
    url: label === 'Home' ? '/v2' : `/v2/${label.toLowerCase()}`, type: 'page',
    icon: Search, description: 'Redesign', keywords: [label.toLowerCase()],
  })) : [];
  const commands = [...redesignCommands, ...allCommandPaletteData];
  const searchText = query.trim().toLowerCase();
  const filteredCommands = commands.map(cmd => {
    const title = cmd.title.toLowerCase();
    const score = (title === searchText ? 100 : title.startsWith(searchText) ? 50 : title.includes(searchText) ? 25 : 0)
      + (cmd.keywords?.some(keyword => keyword.toLowerCase().includes(searchText)) ? 15 : 0)
      + (cmd.description?.toLowerCase().includes(searchText) ? 10 : 0)
      + (cmd.bodyContent?.toLowerCase().includes(searchText) ? 12 : 0)
      + (cmd.badge?.toLowerCase().includes(searchText) ? 8 : 0);
    return { cmd, score };
  }).filter(({ cmd, score }) => searchText ? score > 0 : cmd.type === 'page')
    .sort((a, b) => searchText ? b.score - a.score : 0)
    .map(({ cmd }) => cmd).slice(0, searchText ? 12 : 20);

  useEffect(() => {
    if (isOpen) { setQuery(''); setSelectedIndex(0); }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) resultsRef.current?.querySelector(`[data-result-index="${selectedIndex}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [selectedIndex, isOpen]);

  const handleClose = () => { playClose(); onClose(); };
  const handleSelect = (item: CommandItem) => {
    playSelect();
    if (item.type === 'external') window.open(item.url, '_blank', 'noopener,noreferrer');
    else navigate(item.url);
    onClose();
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={open => { if (!open) handleClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/70" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 flex-col border-4 border-foreground bg-background shadow-neo-lg"
          onOpenAutoFocus={event => { event.preventDefault(); openerRef.current = document.activeElement as HTMLElement; inputRef.current?.focus(); }}
          onCloseAutoFocus={event => { event.preventDefault(); openerRef.current?.focus(); }}
        >
          <div className="flex items-start justify-between gap-4 border-b-4 border-foreground bg-primary p-5 sm:p-6">
            <div>
              <Dialog.Title className="text-3xl font-black tracking-[-0.04em] text-primary-foreground sm:text-4xl">Explore<span aria-hidden="true">.</span></Dialog.Title>
              <Dialog.Description className="mt-2 text-sm text-primary-foreground">Pages, ideas, and work—all in one place.</Dialog.Description>
            </div>
            <Dialog.Close aria-label="Close site menu" className="shrink-0 border-2 border-foreground bg-background p-2 text-foreground transition-colors hover:bg-foreground hover:text-background"><X size={20} aria-hidden="true" /></Dialog.Close>
          </div>
          <div className="flex items-center gap-3 border-b-2 border-foreground px-5 py-3">
            <Search size={20} className="shrink-0 text-muted-foreground" aria-hidden="true" />
            <input
              ref={inputRef} value={query} onChange={event => { setQuery(event.target.value); setSelectedIndex(0); }}
              placeholder="Search pages, sections, and more..." aria-label="Search site menu"
              role="combobox" aria-expanded={true} aria-controls="site-menu-results" aria-autocomplete="list"
              aria-activedescendant={filteredCommands[selectedIndex] ? `menu-result-${filteredCommands[selectedIndex].id}` : undefined}
              className="min-w-0 flex-1 bg-transparent py-2 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none"
              onKeyDown={event => {
                if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                  event.preventDefault();
                  if (filteredCommands.length) setSelectedIndex(index => (index + (event.key === 'ArrowDown' ? 1 : -1) + filteredCommands.length) % filteredCommands.length);
                } else if (event.key === 'Enter' && filteredCommands[selectedIndex]) { event.preventDefault(); handleSelect(filteredCommands[selectedIndex]); }
              }}
            />
          </div>
          <div ref={resultsRef} className="min-h-0 overflow-y-auto px-3 py-3 sm:px-4">
            <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">{searchText ? 'Search results' : isV2 ? 'Redesign + main site' : 'Around the site'}</p>
            <div id="site-menu-results" role="listbox" aria-label="Menu destinations" className="space-y-1">
              {filteredCommands.map((cmd, index) => (
                <button key={cmd.id} id={`menu-result-${cmd.id}`} data-result-index={index} role="option" aria-selected={index === selectedIndex}
                  aria-current={pathname === cmd.url ? 'page' : undefined} onClick={() => handleSelect(cmd)}
                  className={cn('w-full justify-start gap-4 border-2 px-3 py-3 text-left transition-colors', index === selectedIndex ? 'border-foreground bg-accent text-accent-foreground' : 'border-transparent hover:border-foreground hover:bg-primary hover:text-primary-foreground')}>
                  <span aria-hidden="true" className="w-5 shrink-0 text-xs font-bold tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                  <span className="min-w-0 flex-1"><span className="block text-lg font-bold leading-tight tracking-tight">{cmd.title}</span>{cmd.description && <span className="mt-1 block text-sm leading-snug">{cmd.description}</span>}</span>
                  {pathname === cmd.url && <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide">Here</span>}
                  {cmd.type === 'external' && <ArrowUpRight className="h-4 w-4 shrink-0" aria-label="Opens in a new tab" />}
                </button>
              ))}
            </div>
            {!filteredCommands.length && <p role="status" className="px-3 py-8 text-center text-muted-foreground">No results found for “{query}”.</p>}
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-t-2 border-foreground px-5 py-3 text-xs text-muted-foreground"><span>↑ ↓ Navigate · Enter Select</span><span>Esc Close</span></div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
