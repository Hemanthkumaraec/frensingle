import React, { useState, useEffect } from 'react';
import { SOCIAL_LINKS } from './constants';
import { SocialCard } from './components/SocialCard';
import { ProfileHeader } from './components/ProfileHeader';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Share2, Check, Sun, Moon } from 'lucide-react';

const App: React.FC = () => {
  const [showToast, setShowToast] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Toggle theme class on document element
  useEffect(() => {
    const html = document.documentElement;
    if (isDarkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="relative min-h-screen font-sans selection:bg-purple-500/30">
      <AnimatedBackground />

      {/* Floating Header Actions */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-6 md:p-8 pointer-events-none">
         {/* Theme Toggle */}
         <div className="pointer-events-auto">
            <button 
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full bg-white/40 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10 flex items-center justify-center text-slate-800 dark:text-white hover:bg-white/60 dark:hover:bg-white/10 transition-all shadow-sm"
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
         </div>

         {/* Share Button */}
         <div className="pointer-events-auto">
            <button 
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 dark:bg-white/5 hover:bg-white/60 dark:hover:bg-white/10 backdrop-blur-md border border-white/20 dark:border-white/10 transition-all text-sm text-slate-900 dark:text-white font-medium group shadow-sm"
            >
              <span className="hidden md:inline">Share Profile</span>
              {showToast ? <Check className="w-4 h-4 text-green-500 dark:text-green-400" /> : <Share2 className="w-4 h-4 text-slate-700 dark:text-white/70 group-hover:text-black dark:group-hover:text-white" />}
            </button>
         </div>
      </header>

      <main className="container mx-auto px-4 pb-24 pt-12 md:pt-0">
        <div className="max-w-6xl mx-auto">
          {/* Profile Section */}
          <ProfileHeader />

          {/* Master Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[minmax(180px,auto)] animate-fade-in-up delay-300">
            {SOCIAL_LINKS.map((link) => (
              <SocialCard 
                key={link.id} 
                link={link} 
              />
            ))}
          </div>
          
          {/* Footer Signature */}
          <div className="mt-20 flex flex-col items-center justify-center opacity-40 hover:opacity-100 transition-opacity duration-500">
             <div className="h-px w-24 bg-gradient-to-r from-transparent via-slate-400 dark:via-white/50 to-transparent mb-4"></div>
             <p className="text-xs font-mono tracking-[0.2em] text-slate-500 dark:text-white">DESIGNED IN THE VOID</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;