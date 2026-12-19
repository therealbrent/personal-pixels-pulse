import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { CELEBRATION_DURATION_MS, celebrationParticleCount, playCaseStudySound } from '@/lib/caseStudyCelebration';

interface ConfettiEffectProps {
  isActive: boolean;
  origin?: { x: number; y: number };
  onComplete?: () => void;
  layerZIndex?: number;
  soundVariant?: number;
  playSound?: boolean;
}
interface Piece { x: number; y: number; turn: number; delay: number; size: number; color: string; }
const colors = ['primary', 'accent', 'cobalt', 'destructive'];

export default function ConfettiEffect({ isActive, origin, onComplete, layerZIndex = 60, soundVariant = 0, playSound = false }: ConfettiEffectProps) {
  const [pieces, setPieces] = useState<Piece[]>([]);
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;
  useEffect(() => {
    if (!isActive) { setPieces([]); return; }
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => { setPieces([]); completeRef.current?.(); };
    if (playSound) playCaseStudySound(soundVariant);
    if (preference.matches) { stop(); return; }
    setPieces(Array.from({ length: celebrationParticleCount(window.innerWidth, false) }, (_, index) => ({
      x: (Math.random() - 0.5) * Math.min(window.innerWidth * 0.85, 620),
      y: 90 + Math.random() * 150,
      turn: (Math.random() - 0.5) * 420,
      delay: Math.random() * 90,
      size: 5 + Math.random() * 6,
      color: colors[index % colors.length],
    })));
    const timer = window.setTimeout(stop, CELEBRATION_DURATION_MS);
    const onPreference = () => { if (preference.matches) stop(); };
    preference.addEventListener('change', onPreference);
    return () => { window.clearTimeout(timer); preference.removeEventListener('change', onPreference); };
  }, [isActive, playSound, soundVariant]);
  if (!isActive || !pieces.length) return null;
  return (
    <div data-testid="case-study-confetti" className="pointer-events-none fixed inset-0 overflow-hidden" style={{ zIndex: layerZIndex }} aria-hidden="true">
      {pieces.map((piece, index) => <span key={index} className="case-study-confetti absolute border border-foreground" style={{
        left: origin?.x ?? window.innerWidth / 2,
        top: origin?.y ?? window.innerHeight / 3,
        width: piece.size, height: index % 3 === 0 ? piece.size * 1.8 : piece.size,
        backgroundColor: `hsl(var(--${piece.color}))`,
        '--burst-x': `${piece.x}px`, '--burst-y': `${piece.y}px`, '--burst-turn': `${piece.turn}deg`,
        animationDelay: `${piece.delay}ms`,
      } as CSSProperties} />)}
    </div>
  );
}
