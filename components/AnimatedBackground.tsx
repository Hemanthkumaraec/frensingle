import React from 'react';

export const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden -z-10 bg-slate-50 dark:bg-[#030005] transition-colors duration-700">
      
      {/* Light Mode Gradient Blobs */}
      <div className="absolute inset-0 opacity-100 dark:opacity-0 transition-opacity duration-700">
         <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-200 blur-[80px] opacity-60 animate-blob will-change-transform transform-gpu" />
         <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-200 blur-[80px] opacity-60 animate-blob animation-delay-2000 will-change-transform transform-gpu" />
         <div className="absolute top-[40%] left-[40%] w-[40vw] h-[40vw] rounded-full bg-pink-200 blur-[80px] opacity-40 animate-blob animation-delay-4000 will-change-transform transform-gpu" />
      </div>

      {/* Dark Mode Stars & Fog */}
      <div className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-700">
        {/* Radial Gradient Base */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(120,119,198,0.1),transparent_70%)]" />
        
        {/* Stars / Dust Particles */}
        <div className="absolute inset-0 opacity-30" 
             style={{
               backgroundImage: 'radial-gradient(white 1px, transparent 1px)',
               backgroundSize: '50px 50px'
             }}>
        </div>
        
        {/* Moving Fog 1 */}
        <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-indigo-900/10 blur-[100px] animate-blob will-change-transform transform-gpu" />
        
        {/* Moving Fog 2 */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-purple-900/10 blur-[100px] animate-blob animation-delay-2000 will-change-transform transform-gpu" />
      </div>

      {/* Grid overlay for texture (Visible in both but subtle) */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] pointer-events-none" />
    </div>
  );
};