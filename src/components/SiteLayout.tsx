import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { CommandFAB } from './CommandFAB';
import { CommandPalette } from './CommandPalette';
import { useKeyboardShortcut } from '@/hooks/useKeyboardShortcut';
import { useCommandPaletteSound } from '@/hooks/useCommandPaletteSound';

export default function SiteLayout() {
  const [isOpen, setIsOpen] = useState(false);
  const { playOpen } = useCommandPaletteSound();
  const openMenu = () => { playOpen(); setIsOpen(true); };
  useKeyboardShortcut('k', openMenu, { ctrl: true, meta: true });
  return (
    <div className="flex min-h-screen w-full flex-col bg-background pb-[calc(3rem+env(safe-area-inset-bottom))] sm:pb-0">
      <Header />
      <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 overflow-x-clip"><Outlet /></main>
      <Footer />
      <CommandFAB onOpenCommandPalette={openMenu} isOpen={isOpen} />
      <CommandPalette isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
