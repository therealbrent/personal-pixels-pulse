import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import LastUpdated from './LastUpdated';

const destinations = [
  { title: 'LEADERSHIP', to: '/leadership', description: 'Spotting trends, leading teams, and building new capabilities', color: 'hover:bg-cobalt hover:text-cobalt-foreground' },
  { title: 'PRESS & MEDIA', to: '/media', description: 'Talks, interviews, and media appearances', color: 'hover:bg-accent hover:text-accent-foreground' },
  { title: 'FULL STACK CONTENT', to: 'https://contentstrategy.substack.com/', description: 'Newsletter about content strategy', color: 'hover:bg-primary hover:text-primary-foreground' },
  { title: '200 MAX', to: 'https://in200max.com/', description: 'Maximum clarity. Minimal fluff. Actionable insights in fewer than 200 words.', color: 'hover:bg-destructive hover:text-destructive-foreground' },
];
const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/brentjsummers/' },
  { label: 'X', href: 'https://x.com/brentsummers' },
  { label: 'GitHub', href: 'https://github.com/therealbrent' },
];

export default function Footer() {
  const { pathname } = useLocation();
  const isV2 = pathname === '/v2' || pathname.startsWith('/v2/');
  return (
    <footer className="border-t-4 border-foreground bg-foreground text-background" aria-label="Site footer">
      <div className="mx-auto max-w-7xl px-4 pb-28 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid gap-8 border-b border-background/30 pb-10 md:grid-cols-[1.5fr_1fr] md:items-end">
          <div>
            <h2 className="text-4xl font-black leading-none tracking-[-0.05em] sm:text-5xl lg:text-6xl">Let's Connect<span aria-hidden="true" className="text-primary">.</span></h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-background/80">Did something spark your curiousity? I'd love to hear from you.</p>
          </div>
          <nav aria-label="Social links" className="flex flex-wrap gap-x-6 gap-y-1 md:justify-end">
            {socials.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`} className="justify-start gap-2 text-sm font-bold text-background underline decoration-background/40 underline-offset-4 hover:text-primary">
                {label}<ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
        <nav aria-label="Footer destinations" className="grid gap-3 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map(({ title, to, description, color }) => {
            const external = to.startsWith('https:');
            const content = <><div className="flex items-start justify-between gap-3"><span className="text-base font-black leading-tight tracking-tight">{title}</span>{external && <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />}</div><p className="mt-3 text-sm font-normal leading-relaxed">{description}</p></>;
            const className = `block h-full border-2 border-background/40 p-5 text-background no-underline transition-colors ${color}`;
            return external ? <a key={to} href={to} target="_blank" rel="noopener noreferrer" aria-label={`${title} (opens in a new tab)`} className={className}>{content}</a> : <Link key={to} to={to} className={className}>{content}</Link>;
          })}
        </nav>
        {isV2 && <div className="mb-6 space-y-3 text-sm text-background/80"><p className="font-black">Brent Summers</p><p>Enterprise AI + GTM Transformation<br />San Diego, California</p><nav aria-label="Redesign footer" className="flex flex-wrap gap-x-6">{['Work', 'Ideas', 'Speaking', 'About', 'Contact'].map(label => <Link key={label} to={`/v2/${label.toLowerCase()}`} className="text-background hover:text-primary">{label}</Link>)}</nav><p className="max-w-2xl text-xs">Views expressed here are my own and do not necessarily represent those of my employer.</p></div>}
        <div className="flex flex-col gap-4 border-t border-background/30 pt-6 sm:flex-row sm:items-start sm:justify-between">
          <p className="text-xs text-background/80">© {new Date().getFullYear()} Brent Summers. All rights reserved.</p>
          <LastUpdated />
        </div>
      </div>
    </footer>
  );
}
