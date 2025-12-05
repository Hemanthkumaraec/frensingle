import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, GitBranch, Heart, MessageCircle } from 'lucide-react';
import { SocialLink } from '../types';

interface SocialCardProps {
  link: SocialLink;
}

export const SocialCard: React.FC<SocialCardProps> = ({ link }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const cardRef = useRef<HTMLAnchorElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  const colSpanClass = link.colSpan || 'col-span-1';
  const rowSpanClass = link.rowSpan || 'row-span-1';
  
  // Parallax Effect Hook
  useEffect(() => {
    // Only apply to image variants
    if (link.variant !== 'image') return;

    let rafId: number;
    let viewportHeight = window.innerHeight;

    const handleResize = () => {
      viewportHeight = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const updateParallax = () => {
      if (!cardRef.current || !parallaxRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      
      // Optimization: Only animate if the card is roughly in the viewport
      if (rect.top < viewportHeight + 100 && rect.bottom > -100) {
        const centerOffset = (viewportHeight / 2) - (rect.top + rect.height / 2);
        const speed = 0.1; 
        const yOffset = centerOffset * speed;
        // Use translate3d for GPU acceleration
        parallaxRef.current.style.transform = `translate3d(0, ${yOffset}px, 0)`;
      }
    };

    const handleScroll = () => {
      rafId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', handleScroll);
    updateParallax();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [link.variant]);

  // Base wrapper classes
  const containerClasses = `
    group relative overflow-hidden rounded-3xl
    glass-panel transition-all duration-500
    hover:border-slate-300 dark:hover:border-white/20 hover:shadow-2xl dark:hover:shadow-purple-500/10
    ${colSpanClass} ${rowSpanClass}
    flex flex-col
  `;

  // Content rendering based on variant
  const renderContent = () => {
    switch (link.variant) {
      case 'image':
        return (
          <>
            <div className="absolute inset-0 bg-slate-200 dark:bg-white/5 z-0" />
            <div 
              ref={parallaxRef} 
              className="absolute left-0 w-full h-[120%] -top-[10%] z-0 will-change-transform"
            >
              <img 
                src={link.backgroundImage} 
                alt={link.username} 
                loading="lazy"
                onLoad={() => setIsLoaded(true)}
                className={`w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-105 will-change-transform ${
                  isLoaded 
                    ? 'opacity-90 dark:opacity-80 group-hover:opacity-100 dark:group-hover:opacity-60 blur-0 scale-100' 
                    : 'opacity-0 blur-xl scale-110'
                }`} 
              />
            </div>
            <div className={`absolute inset-0 bg-slate-200 dark:bg-white/10 animate-pulse transition-opacity duration-700 z-1 pointer-events-none ${isLoaded ? 'opacity-0' : 'opacity-100'}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10 pointer-events-none" />

            <div className="relative h-full flex flex-col justify-end p-6 z-20">
              <div className="flex justify-between items-end">
                <div>
                   <div className="mb-2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white shadow-lg">
                    <link.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-white mb-1 drop-shadow-md">{link.username}</h3>
                  <p className="text-sm text-gray-300 line-clamp-2 max-w-xs drop-shadow-sm">{link.description}</p>
                </div>
                {link.buttonText && (
                  <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 backdrop-blur text-black font-medium text-sm transition-transform group-hover:translate-x-1 shadow-lg">
                    {link.buttonText}
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            </div>
          </>
        );

      case 'widget-spotify':
        return (
          <div className="p-6 h-full flex flex-col justify-between relative overflow-hidden bg-[#121212] dark:bg-transparent">
            <div className="absolute right-[-20px] bottom-[-40px] opacity-20">
              <div className="flex items-end gap-1 h-32">
                 {[...Array(8)].map((_, i) => (
                    <div key={i} className="w-4 bg-green-500 animate-pulse" style={{ height: `${Math.random() * 100}%`, animationDelay: `${i * 0.1}s` }} />
                 ))}
              </div>
            </div>

            <div className="flex justify-between items-start z-10">
              <link.icon className="w-6 h-6 text-[#1DB954]" />
              <div className="animate-spin-slow">
                 <div className="w-8 h-8 rounded-full border-2 border-dashed border-white/20" />
              </div>
            </div>
            
            <div className="z-10">
              <div className="text-xs font-mono text-green-400 mb-1 uppercase tracking-widest">Now Playing</div>
              <div className="text-xl font-bold text-white mb-1">{link.meta?.trackName}</div>
              <div className="text-sm text-white/50">{link.meta?.artist}</div>
              <div className="mt-4 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#1DB954] w-2/3" />
              </div>
            </div>
          </div>
        );

      case 'widget-github':
        return (
          <div className="p-6 h-full flex flex-col justify-between bg-gradient-to-br from-slate-100 to-white dark:from-neutral-900 dark:to-black">
            <div className="flex justify-between items-start">
               <link.icon className="w-8 h-8 text-slate-800 dark:text-white" />
               <ArrowUpRight className="w-5 h-5 text-slate-400 dark:text-white/30 group-hover:text-slate-900 dark:group-hover:text-white transition-colors" />
            </div>
            <div className="mt-4 space-y-3">
              <div className="text-sm text-slate-500 dark:text-white/40 font-mono">Latest Contribution</div>
              <div className="flex items-center gap-2 text-slate-800 dark:text-white font-medium">
                <GitBranch className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                {link.meta?.repoName}
              </div>
              <div className="flex gap-1 mt-2">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className={`w-3 h-3 rounded-sm ${Math.random() > 0.5 ? 'bg-green-500' : 'bg-slate-200 dark:bg-white/10'}`} />
                ))}
              </div>
              <div className="text-xs text-slate-400 dark:text-white/30 font-mono pt-1">{link.stats} in last year</div>
            </div>
          </div>
        );

      case 'widget-twitter':
        return (
          <div className="p-6 h-full flex flex-col justify-between bg-gradient-to-br from-[#1DA1F2]/5 to-transparent dark:from-[#1DA1F2]/10 dark:to-transparent">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-[#1DA1F2] rounded-full text-white">
                <link.icon className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-slate-900 dark:text-white text-sm">Alex Rivera</span>
                <span className="text-xs text-slate-500 dark:text-white/40">{link.username}</span>
              </div>
            </div>
            <p className="text-lg text-slate-800 dark:text-white/90 leading-relaxed font-light">
              "{link.meta?.tweetContent}"
            </p>
            <div className="flex gap-6 mt-4 text-slate-400 dark:text-white/30 text-xs">
              <div className="flex items-center gap-1 group-hover:text-pink-500 transition-colors"><Heart className="w-3 h-3" /> 124</div>
              <div className="flex items-center gap-1 group-hover:text-blue-400 transition-colors"><MessageCircle className="w-3 h-3" /> 42</div>
            </div>
          </div>
        );

      case 'large-text':
        return (
          <div className="p-6 h-full flex flex-col justify-center items-center text-center bg-slate-100/50 dark:bg-white/5 group-hover:bg-blue-500/10 dark:group-hover:bg-blue-600/20 transition-colors">
            <link.icon className="w-10 h-10 text-slate-400 dark:text-white/50 mb-4 group-hover:text-slate-900 dark:group-hover:text-white group-hover:scale-110 transition-all" />
            <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-2">{link.platform}</h3>
            <p className="text-sm text-slate-500 dark:text-white/50 mb-4">{link.description}</p>
            <span className="text-xs font-mono border border-slate-200 dark:border-white/20 rounded-full px-3 py-1 text-slate-500 dark:text-white/60 group-hover:bg-slate-900 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-black transition-colors">
              {link.buttonText}
            </span>
          </div>
        );

      default:
        return (
          <div className={`p-6 h-full flex flex-col justify-between bg-gradient-to-br ${link.gradient ? 'dark:' + link.gradient : ''} from-white/50 to-transparent dark:from-white/5 dark:to-transparent`}>
            <div className="flex justify-between items-start">
               <div className="p-2.5 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white/80 group-hover:text-black dark:group-hover:text-white transition-colors shadow-sm dark:shadow-none">
                 <link.icon className="w-6 h-6" />
               </div>
               <ArrowUpRight className="w-5 h-5 text-slate-400 dark:text-white/20 group-hover:text-slate-900 dark:group-hover:text-white transition-colors" />
            </div>
            <div>
              {link.stats && <div className="text-2xl font-bold font-display text-slate-900 dark:text-white mb-1">{link.stats}</div>}
              {link.description && <div className="text-sm text-slate-500 dark:text-white/40 mb-1">{link.description}</div>}
              <div className="text-xs font-mono text-slate-400 dark:text-white/30 uppercase tracking-wider mt-2 group-hover:text-slate-600 dark:group-hover:text-white/60 transition-colors">
                 {link.username}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <a 
      ref={cardRef} 
      href={link.url} 
      target="_blank" 
      rel="noopener noreferrer" 
      className={containerClasses}
    >
      {renderContent()}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 dark:via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer" />
    </a>
  );
};