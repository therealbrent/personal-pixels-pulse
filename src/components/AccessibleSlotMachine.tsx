import { useState, useEffect, useRef } from 'react';
import { getRSSContent } from '../utils/rssParser';
import { useIsMobile } from '../hooks/use-mobile';
import placeholder1 from '../assets/placeholder-1.jpg';
import placeholder2 from '../assets/placeholder-2.jpg';
import placeholder3 from '../assets/placeholder-3.jpg';

interface RSSItem {
  title: string;
  description: string;
  link: string;
  image?: string;
  pubDate?: string;
  source: 'Content Strategy' | '200 MAX';
}

// Three reels drawn with the site's own shapes: square, diamond, circle.
const ReelMark = () => (
  <span aria-hidden="true" data-testid="reel-mark" className="inline-flex shrink-0 items-center gap-1 border-2 border-current px-1.5 py-1">
    <span className="h-2 w-2 bg-current" />
    <span className="h-2 w-2 rotate-45 bg-current" />
    <span className="h-2 w-2 rounded-full bg-current" />
  </span>
);

const AccessibleSlotMachine = () => {
  const [reels, setReels] = useState<[RSSItem | null, RSSItem | null, RSSItem | null]>([null, null, null]);
  const [allItems, setAllItems] = useState<RSSItem[]>([]);
  const [isSpinning, setIsSpinning] = useState([false, false, false]);
  const [loading, setLoading] = useState(true);
  const [spinAnnouncement, setSpinAnnouncement] = useState('');
  const isMobile = useIsMobile();
  const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
  const isDesktop = window.innerWidth >= 1024;
  const placeholders = [placeholder1, placeholder2, placeholder3];
  const announceRef = useRef<HTMLDivElement>(null);

  // Determine how many reels to show based on screen size
  const visibleReelCount = isDesktop ? 3 : 1;

  useEffect(() => {
    const loadContent = async () => {
      try {
        const rssItems = await getRSSContent(); // Now properly awaiting the async function
        // Add placeholder images to items that don't have them
        const itemsWithPlaceholders = rssItems.map((item, index) => ({
          ...item,
          image: item.image || placeholders[index % placeholders.length]
        }));
        
        setAllItems(itemsWithPlaceholders);
        // Initialize all reels with random items
        const initialReels: [RSSItem, RSSItem, RSSItem] = [
          itemsWithPlaceholders[Math.floor(Math.random() * itemsWithPlaceholders.length)],
          itemsWithPlaceholders[Math.floor(Math.random() * itemsWithPlaceholders.length)],
          itemsWithPlaceholders[Math.floor(Math.random() * itemsWithPlaceholders.length)]
        ];
        setReels(initialReels);
        setLoading(false);
      } catch (error) {
        console.error('Failed to load RSS content:', error);
        // Simple fallback with placeholder data
        const fallbackItems = [
          { title: 'Loading...', description: 'Content will load soon', link: '#', source: '200 MAX' as const },
        ];
        setAllItems(fallbackItems);
        setReels([fallbackItems[0], fallbackItems[0], fallbackItems[0]]);
        setLoading(false);
      }
    };
    
    setTimeout(loadContent, 1000);
  }, []);

  const getRandomItem = () => {
    if (allItems.length === 0) return null;
    return allItems[Math.floor(Math.random() * allItems.length)];
  };

  const handleSpin = () => {
    if (isSpinning.some(spinning => spinning) || allItems.length === 0) return;
    
    // Announce to screen readers
    setSpinAnnouncement('Spinning the slot machine to find random articles...');
    
    // Start all reels spinning
    setIsSpinning([true, true, true]);
    
    // Spin each reel rapidly
    const spinIntervals = [0, 1, 2].map((reelIndex) => {
      return setInterval(() => {
        const randomItem = getRandomItem();
        if (randomItem) {
          setReels(prev => {
            const newReels: [RSSItem | null, RSSItem | null, RSSItem | null] = [...prev];
            newReels[reelIndex] = randomItem;
            return newReels;
          });
        }
      }, 100); // Fast spinning
    });

    // Stop reels one by one from left to right
    setTimeout(() => {
      // Stop first reel
      clearInterval(spinIntervals[0]);
      setIsSpinning(prev => [false, prev[1], prev[2]]);
      // Set final item for first reel
      const finalItem1 = getRandomItem();
      if (finalItem1) {
        setReels(prev => [finalItem1, prev[1], prev[2]]);
      }
    }, 1500); // Stop after 1.5 seconds

    setTimeout(() => {
      // Stop second reel
      clearInterval(spinIntervals[1]);
      setIsSpinning(prev => [prev[0], false, prev[2]]);
      // Set final item for second reel
      const finalItem2 = getRandomItem();
      if (finalItem2) {
        setReels(prev => [prev[0], finalItem2, prev[2]]);
      }
    }, 2500); // Stop after 2.5 seconds

    setTimeout(() => {
      // Stop third reel
      clearInterval(spinIntervals[2]);
      setIsSpinning(prev => [prev[0], prev[1], false]);
      // Set final item for third reel
      const finalItem3 = getRandomItem();
      if (finalItem3) {
        setReels(prev => [prev[0], prev[1], finalItem3]);
      }
      
      // Announce completion to screen readers
      setSpinAnnouncement('Slot machine has finished spinning. New articles are now displayed.');
    }, 3500); // Stop after 3.5 seconds
  };

  const ReelContent = ({ item, isSpinning: spinning, reelIndex }: { 
    item: RSSItem | null, 
    isSpinning: boolean,
    reelIndex: number 
  }) => {
    if (!item) return null;

    return (
      <article 
        className={`flex h-full flex-col motion-safe:transition-all motion-safe:duration-200 ${spinning ? 'blur-sm scale-95' : 'blur-0 scale-100'}`}
        aria-label={`Article ${reelIndex + 1}: ${item.title}`}
      >
        {/* Source Badge */}
        <div className="mb-3">
          <span 
            className={`inline-flex px-2 py-1 text-xs font-bold border-2 border-foreground ${
              item.source === '200 MAX' 
                ? 'bg-destructive text-destructive-foreground' 
                : 'bg-secondary text-secondary-foreground'
            }`}
            aria-label={`Source: ${item.source}`}
          >
            {item.source}
          </span>
        </div>

        {/* Featured Image - 16:9 aspect ratio */}
        <div className="mb-3 shrink-0 border-2 border-foreground overflow-hidden aspect-video">
          <img 
            src={item.image || placeholder1} 
            alt={`Featured image for article: ${item.title}`}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = placeholder1;
            }}
          />
        </div>

        {/* Title */}
        <h4 className="h-[2.75em] shrink-0 text-lg font-bold mb-3 text-foreground leading-snug line-clamp-2">
          {item.title}
        </h4>

        {/* Description */}
        <p className="h-[4.875em] shrink-0 text-sm text-foreground/80 mb-5 leading-relaxed line-clamp-3">
          {item.description}
        </p>

        {/* Read More Link */}
        <a 
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto w-full bg-primary text-primary-foreground font-bold py-3 px-3 text-sm border-2 border-foreground hover:bg-primary/90 transition-colors focus:ring-2 focus:ring-focus-ring focus:ring-offset-2 min-h-[44px] flex items-center justify-center"
          aria-label={`Read full article: ${item.title} - Opens in new tab`}
        >
          Read Article →
        </a>
      </article>
    );
  };

  if (loading) {
    return (
      <section 
        className="bg-muted/20 border-2 border-foreground p-5 sm:p-8"
        aria-label="Loading slot machine content"
      >
        <div className="text-center">
          <div className="animate-pulse" role="status" aria-label="Loading articles">
            <div className="h-8 bg-muted rounded mb-4"></div>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="h-32 bg-muted rounded" aria-hidden="true"></div>
              <div className="h-32 bg-muted rounded" aria-hidden="true"></div>
              <div className="h-32 bg-muted rounded" aria-hidden="true"></div>
            </div>
            <div className="h-4 bg-muted rounded" aria-hidden="true"></div>
            <span className="visually-hidden">Loading slot machine articles...</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      className="bg-muted/20 border-2 border-foreground p-5 relative sm:p-8"
      aria-labelledby="slot-machine-title"
    >
      {/* Screen reader announcements */}
      <div 
        ref={announceRef}
        className="visually-hidden" 
        role="status" 
        aria-live="polite" 
        aria-atomic="true"
      >
        {spinAnnouncement}
      </div>

      {/* Slot Machine Header */}
      <header className="mb-6 border-b-2 border-foreground pb-6">
        <div className="flex items-start gap-3 mb-3">
          <div className="mt-2 h-3 w-3 shrink-0 bg-accent transform rotate-45" aria-hidden="true"></div>
          <h2 id="slot-machine-title" className="text-2xl font-black leading-tight tracking-tight text-foreground sm:text-3xl">
            REALLY SIMPLE SLOT MACHINE
          </h2>
        </div>
        <p className="text-muted-foreground font-medium">
          Fresh insights from my RSS feeds. {visibleReelCount === 1 ? 'Showing 1 article' : `Showing ${visibleReelCount} articles`}.
        </p>
      </header>

      {/* Slot Machine Window */}
      <div className="relative">
        {/* Slot machine frame */}
        <div className="bg-foreground border-2 border-foreground relative overflow-hidden">
          
          {/* Responsive Reels Grid */}
          <div 
            className="grid grid-cols-1 lg:grid-cols-3 gap-0.5"
            role="region"
            aria-label={`Slot machine reels showing ${visibleReelCount} article${visibleReelCount === 1 ? '' : 's'}`}
          >
            {reels.slice(0, visibleReelCount).map((item, index) => (
              <div 
                key={index} 
                className="bg-card p-5 min-h-[350px] flex flex-col sm:p-6"
                role="group"
                aria-label={`Reel ${index + 1}`}
              >
                <ReelContent item={item} isSpinning={isSpinning[index]} reelIndex={index} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Spin Button */}
      <div className="mt-6">
        <button
          onClick={handleSpin}
          disabled={isSpinning.some(spinning => spinning)}
          className={`w-full sm:w-auto gap-3 font-bold py-4 px-6 border-2 border-foreground shadow-neo-sm transition-colors min-h-[44px] motion-safe:transition-transform ${
            isSpinning.some(spinning => spinning)
              ? 'bg-muted text-muted-foreground cursor-not-allowed' 
              : 'bg-accent text-accent-foreground motion-safe:hover:translate-x-0.5 motion-safe:hover:translate-y-0.5 hover:bg-accent/90 focus:ring-2 focus:ring-focus-ring focus:ring-offset-2'
          }`}
          aria-describedby="spin-button-description"
          type="button"
        >
          <ReelMark />
          {isSpinning.some(spinning => spinning) ? 'Spinning...' : 'Spin for Random Articles'}
        </button>
        <div id="spin-button-description" className="visually-hidden">
          Activates the slot machine to randomly select and display articles from RSS feeds
        </div>
      </div>

    </section>
  );
};

export default AccessibleSlotMachine;