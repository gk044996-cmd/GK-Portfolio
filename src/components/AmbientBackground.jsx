import React from 'react';

export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 w-full h-full -z-50 overflow-hidden pointer-events-none bg-[#071421]">
      {/* Floating blurred ambient mesh blobs (GPU animated via transform orbit keyframes) */}
      <div 
        className="absolute top-[-10%] left-[-15%] w-[60vw] h-[60vw] rounded-full bg-primary/10 blur-[130px]" 
        style={{ 
          animation: 'orb-move-1 28s ease-in-out infinite',
          willChange: 'transform'
        }} 
      />
      <div 
        className="absolute bottom-[-15%] right-[-15%] w-[65vw] h-[65vw] rounded-full bg-secondary/10 blur-[150px]" 
        style={{ 
          animation: 'orb-move-2 34s ease-in-out infinite',
          willChange: 'transform'
        }} 
      />
      <div 
        className="absolute top-[35%] right-[5%] w-[40vw] h-[40vw] rounded-full bg-accent/5 blur-[110px]" 
        style={{ 
          animation: 'orb-move-3 24s ease-in-out infinite',
          willChange: 'transform'
        }} 
      />
      
      {/* Grid overlay mesh style */}
      <div className="absolute inset-0 opacity-[0.15] grid-bg pointer-events-none" />
      
      {/* Soft overlay gradient that anchors the top and bottom visual weights */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#071421]/60 via-transparent to-[#071421]/90 pointer-events-none" />
    </div>
  );
}
