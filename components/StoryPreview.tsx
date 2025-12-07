import React, { forwardRef } from 'react';
import { StoryData } from '../types';
import { ChevronsDown, Star, Sparkles, Hexagon, Crown, Leaf, Scissors, Shapes, ScanBarcode, Circle, Triangle } from 'lucide-react';

interface StoryPreviewProps {
  data: StoryData;
  style?: React.CSSProperties;
}

// --- CSS Animations ---
const AnimationStyles = () => (
  <style>{`
    @keyframes entrance-up {
      0% { opacity: 0; transform: translateY(40px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes entrance-down {
      0% { opacity: 0; transform: translateY(-40px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes entrance-scale {
      0% { opacity: 0; transform: scale(0.8); }
      100% { opacity: 1; transform: scale(1); }
    }
    @keyframes entrance-right {
      0% { opacity: 0; transform: translateX(-40px); }
      100% { opacity: 1; transform: translateX(0); }
    }
    @keyframes entrance-fade {
      0% { opacity: 0; }
      100% { opacity: 1; }
    }
    
    .animate-enter-up { opacity: 0; animation: entrance-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .animate-enter-down { opacity: 0; animation: entrance-down 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .animate-enter-scale { opacity: 0; animation: entrance-scale 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .animate-enter-right { opacity: 0; animation: entrance-right 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .animate-enter-fade { opacity: 0; animation: entrance-fade 1s ease-out forwards; }
    
    .animate-spin-slow { animation: spin 8s linear infinite; }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  `}</style>
);

// --- Layout 1: Modern (Tech/Glow) ---
const ModernLayout = ({ data }: { data: StoryData }) => {
  const accentGradient = {
    background: `linear-gradient(90deg, ${data.accentColor} 0%, #a855f7 100%)`,
  };
  const textShadow = {
    textShadow: '0px 4px 10px rgba(0,0,0,0.6)',
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-between relative">
      <div className="absolute top-0 left-0 w-full h-1/3 bg-purple-900/20 blur-[100px] rounded-full translate-y-[-30%] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-full h-1/3 bg-pink-900/20 blur-[100px] rounded-full translate-y-[30%] pointer-events-none" />

      <div className="w-full flex flex-col items-center pt-32 px-10 z-10 space-y-8">
        <h1 
          className="text-8xl font-black text-center leading-tight tracking-tight animate-enter-scale" 
          style={{ color: data.textColor, ...textShadow, animationDelay: '0ms' }}
        >
          {data.title}
        </h1>
        <div className="bg-white rounded-full px-12 py-5 shadow-2xl border-4 border-slate-100 transform hover:scale-105 transition-transform animate-enter-up" style={{ animationDelay: '150ms' }}>
          <h2 className="text-5xl font-extrabold text-slate-900 text-center tracking-tight">
            {data.subtitle}
          </h2>
        </div>
        <div 
          className="rounded-full px-14 py-6 shadow-2xl transform rotate-[-2deg] mt-2 border-2 border-white/30 backdrop-blur-md animate-enter-up"
          style={{ ...accentGradient, animationDelay: '300ms' }}
        >
          <h3 className="text-5xl font-bold text-white text-center drop-shadow-lg">
            {data.badgeText}
          </h3>
        </div>
      </div>

      <div className="relative w-full px-12 flex-1 flex flex-col items-center justify-center z-10 py-10">
        {/* Wrapper for frame scaling to avoid conflict with entrance animation */}
        <div className="w-full flex justify-center transition-transform duration-200" style={{ transform: `scale(${data.imageContainerScale || 1})` }}>
           <div className="relative w-full aspect-square max-w-[900px] bg-slate-900/60 rounded-[3.5rem] border border-slate-600/50 shadow-2xl p-8 flex items-center justify-center overflow-hidden backdrop-blur-xl group animate-enter-scale" style={{ animationDelay: '400ms' }}>
             <div className="w-full h-full rounded-[2.5rem] overflow-hidden bg-slate-950/50 relative shadow-inner">
                {data.imageUrl ? (
                  <img 
                    src={data.imageUrl} 
                    alt="Product" 
                    className="w-full h-full object-cover object-center"
                    style={{ transform: `translate(${data.imageX}%, ${data.imageY}%) scale(${data.imageZoom})` }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-500">No Image</div>
                )}
                <div className="absolute top-12 right-12 w-24 h-1.5 bg-white/20 rounded-full pointer-events-none" />
                <div className="absolute top-16 right-12 w-12 h-1.5 bg-white/20 rounded-full pointer-events-none" />
                <div className="absolute bottom-12 left-12 w-24 h-1.5 bg-white/20 rounded-full pointer-events-none" />
                <div className="absolute bottom-16 left-12 w-12 h-1.5 bg-white/20 rounded-full pointer-events-none" />
             </div>
             <div className="absolute left-2 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-60 pointer-events-none">
                <div className="w-2 h-8 bg-white/40 rounded-r-full"></div>
                <div className="w-2 h-8 bg-white/40 rounded-r-full"></div>
                <div className="w-2 h-8 bg-white/40 rounded-r-full"></div>
             </div>
             <div className="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-60 pointer-events-none">
                <div className="w-2 h-8 bg-white/40 rounded-l-full"></div>
                <div className="w-2 h-8 bg-white/40 rounded-l-full"></div>
                <div className="w-2 h-8 bg-white/40 rounded-l-full"></div>
             </div>
           </div>
        </div>
      </div>

      <div className="w-full pb-20 pt-10 px-10 z-10 flex flex-col items-center space-y-4 animate-enter-up" style={{ animationDelay: '600ms' }}>
         <ChevronsDown className="w-16 h-16 text-white/50 animate-bounce mb-4" />
         <div className="bg-slate-900/80 backdrop-blur-md px-12 py-4 rounded-3xl border border-slate-700 shadow-xl">
           <span className="text-5xl font-mono font-bold tracking-widest text-white">{data.phoneNumber}</span>
         </div>
      </div>
    </div>
  );
};

// --- Layout 2: Minimal (Clean/Elegant) ---
const MinimalLayout = ({ data }: { data: StoryData }) => {
  return (
    <div className="w-full h-full flex flex-col relative p-16">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full opacity-10 blur-3xl pointer-events-none" style={{ backgroundColor: data.accentColor }} />
      
      {/* Top Badge */}
      <div className="self-end animate-enter-down" style={{ animationDelay: '200ms' }}>
         <div className="bg-white/10 backdrop-blur-md px-8 py-3 rounded-full border border-white/20">
           <h3 className="text-2xl font-medium text-white">{data.badgeText}</h3>
         </div>
      </div>

      {/* Image Area */}
      <div className="flex-1 flex items-center justify-center my-10 animate-enter-scale" style={{ animationDelay: '0ms' }}>
        {/* Apply scale to the image container itself */}
        <div 
          className="relative w-full aspect-[4/5] max-h-[1200px] overflow-hidden rounded-[2rem] shadow-2xl transition-transform duration-200"
          style={{ transform: `scale(${data.imageContainerScale || 1})` }}
        >
           {data.imageUrl && (
             <img 
               src={data.imageUrl} 
               alt="Product" 
               className="w-full h-full object-cover object-center"
               style={{ transform: `translate(${data.imageX}%, ${data.imageY}%) scale(${data.imageZoom})` }}
             />
           )}
           <div className="absolute inset-0 border-[1px] border-white/10 rounded-[2rem] pointer-events-none"></div>
        </div>
      </div>

      {/* Text Content */}
      <div className="space-y-6 animate-enter-up" style={{ animationDelay: '400ms' }}>
        <div className="w-20 h-1 bg-current opacity-50 mb-4" style={{ color: data.accentColor }} />
        <h1 className="text-8xl font-black leading-tight" style={{ color: data.textColor }}>
          {data.title}
        </h1>
        <h2 className="text-4xl font-light opacity-80 text-white">
          {data.subtitle}
        </h2>
        
        <div className="pt-10 flex items-center gap-4">
           <div className="p-3 rounded-full border border-white/30 text-white">
             <Sparkles className="w-8 h-8" />
           </div>
           <span className="text-4xl font-mono tracking-widest text-white">{data.phoneNumber}</span>
        </div>
      </div>
    </div>
  );
};

// --- Layout 3: Bold (High Impact/Sale) ---
const BoldLayout = ({ data }: { data: StoryData }) => {
  return (
    <div className="w-full h-full flex flex-col relative">
      {/* Background Diagonals */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[50%] w-[150%] h-[50%] bg-yellow-400 rotate-[-15deg] shadow-2xl" />
        <div className="absolute top-[30%] -left-[20%] w-[150%] h-[20%] bg-white rotate-[-15deg] opacity-5" />
      </div>

      <div className="relative z-10 p-12 h-full flex flex-col justify-between">
         {/* Header */}
         <div className="flex justify-center mt-20 animate-enter-down" style={{ animationDelay: '200ms' }}>
           <div className="bg-black text-yellow-400 px-10 py-4 transform -rotate-2 shadow-[10px_10px_0px_rgba(255,255,255,0.2)]">
             <h3 className="text-5xl font-black uppercase tracking-tighter">{data.badgeText}</h3>
           </div>
         </div>

         {/* Image */}
         <div className="flex-1 flex items-center justify-center relative animate-enter-scale" style={{ animationDelay: '0ms' }}>
             <div className="absolute inset-0 flex items-center justify-center">
                <Star className="w-[900px] h-[900px] text-white/5 rotate-12 animate-spin-slow pointer-events-none" />
             </div>
             <div 
               className="relative w-[800px] h-[800px] rounded-full border-[16px] border-white shadow-2xl overflow-hidden bg-slate-800 transition-transform duration-200"
               style={{ transform: `scale(${data.imageContainerScale || 1})` }}
             >
                {data.imageUrl && (
                  <img 
                    src={data.imageUrl} 
                    alt="Product" 
                    className="w-full h-full object-cover object-center"
                    style={{ transform: `translate(${data.imageX}%, ${data.imageY}%) scale(${data.imageZoom})` }}
                  />
                )}
             </div>
             <div className="absolute bottom-20 right-10 bg-pink-600 text-white w-40 h-40 rounded-full flex items-center justify-center font-black text-3xl rotate-12 shadow-xl animate-bounce">
               ویژه!
             </div>
         </div>

         {/* Footer Text */}
         <div className="mb-20 space-y-6 text-center animate-enter-up" style={{ animationDelay: '400ms' }}>
            <h1 className="text-[7rem] font-black text-white leading-none drop-shadow-xl stroke-black" 
                style={{ WebkitTextStroke: '3px black' }}>
              {data.title}
            </h1>
            <h2 className="text-5xl font-bold bg-white text-black inline-block px-6 py-2">
              {data.subtitle}
            </h2>
            <div className="mt-8">
               <span className="text-6xl font-black text-yellow-400 tracking-widest drop-shadow-md">{data.phoneNumber}</span>
            </div>
         </div>
      </div>
    </div>
  );
};

// --- Layout 4: Luxury (Elegant/Gold) ---
const LuxuryLayout = ({ data }: { data: StoryData }) => {
  return (
    <div className="w-full h-full flex flex-col relative p-12">
      {/* Golden Frame Border */}
      <div className="absolute inset-8 border border-yellow-600/30 pointer-events-none z-20 flex flex-col justify-between">
          <div className="w-full flex justify-between p-4">
             <div className="w-16 h-16 border-t border-l border-yellow-500" />
             <div className="w-16 h-16 border-t border-r border-yellow-500" />
          </div>
          <div className="w-full flex justify-between p-4">
             <div className="w-16 h-16 border-b border-l border-yellow-500" />
             <div className="w-16 h-16 border-b border-r border-yellow-500" />
          </div>
      </div>

      {/* Content */}
      <div className="flex flex-col items-center h-full z-10 pt-20">
         <Crown className="w-16 h-16 text-yellow-500 mb-6 animate-enter-down" style={{ animationDelay: '0ms' }} />
         
         <div className="text-center space-y-6 mb-12 animate-enter-down" style={{ animationDelay: '150ms' }}>
            <h3 className="text-3xl tracking-[0.5em] text-yellow-500/80 uppercase font-light">
              {data.badgeText}
            </h3>
            <h1 className="text-7xl font-thin text-white" style={{ color: data.textColor }}>
              {data.title}
            </h1>
            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto" />
         </div>

         {/* Wrap content in a scaling div to avoid conflict with the animation on the parent */}
         <div className="flex-1 w-full max-w-2xl relative mb-12 animate-enter-scale" style={{ animationDelay: '300ms' }}>
            <div className="w-full h-full transition-transform duration-200" style={{ transform: `scale(${data.imageContainerScale || 1})` }}>
               <div className="absolute inset-0 bg-yellow-500/10 rotate-3 rounded-t-[10rem] rounded-b-lg blur-sm transform translate-y-2"></div>
               <div className="w-full h-full relative overflow-hidden rounded-t-[10rem] rounded-b-lg border-2 border-yellow-500/30 shadow-2xl">
                 {data.imageUrl && (
                   <img 
                     src={data.imageUrl} 
                     alt="Product" 
                     className="w-full h-full object-cover object-center"
                     style={{ transform: `translate(${data.imageX}%, ${data.imageY}%) scale(${data.imageZoom})` }}
                   />
                 )}
                 {/* Shine effect */}
                 <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
               </div>
            </div>
         </div>

         <div className="text-center pb-20 space-y-4 animate-enter-up" style={{ animationDelay: '450ms' }}>
            <h2 className="text-4xl text-slate-300 font-light italic">
              {data.subtitle}
            </h2>
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-10 py-4 border-y border-yellow-900/50">
               <span className="text-4xl font-mono text-yellow-500 tracking-widest">{data.phoneNumber}</span>
            </div>
         </div>
      </div>
    </div>
  );
};

// --- Layout 5: Cyber (Glitch/Grid) ---
const CyberLayout = ({ data }: { data: StoryData }) => {
  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden font-mono">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      {/* Scanlines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_2px,3px_100%] pointer-events-none z-20" />

      <div className="relative z-10 flex flex-col h-full p-10">
         <div className="flex justify-between items-start animate-enter-down" style={{ animationDelay: '100ms' }}>
            <div className="flex flex-col gap-1">
               <div className="flex items-center gap-2 text-cyan-400">
                  <Hexagon className="w-6 h-6 animate-spin-slow" />
                  <span className="text-sm tracking-widest">SYSTEM_READY</span>
               </div>
               <div className="w-32 h-1 bg-cyan-500/50" />
            </div>
            <div className="border border-cyan-500/50 px-6 py-2 bg-cyan-900/20">
               <span className="text-cyan-400 font-bold text-2xl animate-pulse">{data.badgeText}</span>
            </div>
         </div>

         <div className="mt-20 mb-10 relative animate-enter-right" style={{ animationDelay: '200ms' }}>
            <h1 className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 stroke-cyan-500" 
                style={{ WebkitTextStroke: '1px cyan', textShadow: '4px 4px 0px rgba(0,255,255,0.2)' }}>
              {data.title}
            </h1>
            <div className="absolute -left-4 top-0 w-1 h-full bg-cyan-500" />
         </div>

         <div className="flex-1 relative flex items-center justify-center animate-enter-scale" style={{ animationDelay: '300ms' }}>
            {/* HUD Elements around image */}
            <div className="absolute inset-4 border-2 border-dashed border-cyan-500/30 rounded-3xl" />
            <div className="absolute top-10 left-10 w-4 h-4 border-t-2 border-l-2 border-cyan-400" />
            <div className="absolute bottom-10 right-10 w-4 h-4 border-b-2 border-r-2 border-cyan-400" />
            
            {/* Apply scale to the inner container */}
            <div 
               className="w-full max-w-[800px] aspect-square bg-slate-900 border border-cyan-500/50 p-2 clip-path-polygon shadow-[0_0_30px_rgba(34,211,238,0.2)] transition-transform duration-200"
               style={{ transform: `scale(${data.imageContainerScale || 1})` }}
            >
                <div className="w-full h-full overflow-hidden bg-black/50 relative">
                  {data.imageUrl && (
                    <img 
                      src={data.imageUrl} 
                      alt="Product" 
                      className="w-full h-full object-cover object-center opacity-90 hover:opacity-100 transition-opacity"
                      style={{ transform: `translate(${data.imageX}%, ${data.imageY}%) scale(${data.imageZoom})` }}
                    />
                  )}
                  {/* Glitch Overlay Effect */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent translate-y-[-100%] animate-[scan_3s_linear_infinite]" />
                </div>
            </div>
         </div>

         <div className="flex items-end justify-between mt-10 animate-enter-up" style={{ animationDelay: '400ms' }}>
            <div className="space-y-2">
               <h2 className="text-4xl font-bold text-white bg-slate-800 px-4 py-1 inline-block">
                 {data.subtitle}
               </h2>
            </div>
            <div className="text-right">
               <div className="text-xs text-cyan-500 mb-1">CONTACT_LINK</div>
               <div className="text-5xl font-mono font-bold text-white bg-cyan-600 px-6 py-2 skew-x-[-10deg]">
                 {data.phoneNumber}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

// --- Layout 6: Nature (Organic/Green) ---
const NatureLayout = ({ data }: { data: StoryData }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-between relative overflow-hidden">
      {/* Organic Blobs Background */}
      <div className="absolute top-[-10%] right-[-20%] w-[900px] h-[900px] bg-green-500/20 rounded-full blur-3xl opacity-50 pointer-events-none mix-blend-screen animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-20%] w-[800px] h-[800px] bg-emerald-600/20 rounded-full blur-3xl opacity-50 pointer-events-none mix-blend-screen" />
      
      {/* Decorative Leaves */}
      <Leaf className="absolute top-20 left-10 w-24 h-24 text-green-400/30 rotate-45 animate-enter-down" style={{ animationDelay: '100ms' }} />
      <Leaf className="absolute top-40 right-10 w-16 h-16 text-emerald-300/20 -rotate-12 animate-enter-down" style={{ animationDelay: '200ms' }} />
      <Leaf className="absolute bottom-32 left-20 w-32 h-32 text-green-500/10 rotate-[120deg] animate-enter-up" style={{ animationDelay: '300ms' }} />

      {/* Header */}
      <div className="w-full flex flex-col items-center pt-28 z-10 space-y-4 animate-enter-down" style={{ animationDelay: '0ms' }}>
        <div className="bg-white/10 backdrop-blur-sm px-8 py-2 rounded-full border border-white/20">
           <span className="text-2xl font-medium tracking-wide text-white">{data.badgeText}</span>
        </div>
        <h1 className="text-8xl font-bold text-center drop-shadow-lg" style={{ color: data.textColor }}>
           {data.title}
        </h1>
      </div>

      {/* Image in Organic Shape */}
      <div className="flex-1 flex items-center justify-center relative w-full px-10 animate-enter-scale" style={{ animationDelay: '200ms' }}>
         {/* Scaling wrapper */}
         <div 
           className="relative w-full max-w-[900px] aspect-square transition-transform duration-200"
           style={{ transform: `scale(${data.imageContainerScale || 1})` }}
         >
            {/* Blob Border */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-300 to-emerald-600 rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] animate-[morph_8s_ease-in-out_infinite] opacity-30 blur-md scale-105" />
            <div className="w-full h-full overflow-hidden border-8 border-white/20 shadow-2xl rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] relative bg-slate-800">
               {data.imageUrl && (
                 <img 
                   src={data.imageUrl} 
                   alt="Product" 
                   className="w-full h-full object-cover object-center"
                   style={{ transform: `translate(${data.imageX}%, ${data.imageY}%) scale(${data.imageZoom})` }}
                 />
               )}
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -bottom-6 -right-6 bg-white text-emerald-900 px-8 py-4 rounded-[2rem_0.5rem_2rem_0.5rem] shadow-xl border-2 border-emerald-100">
               <h2 className="text-3xl font-bold">{data.subtitle}</h2>
            </div>
         </div>
      </div>

      {/* Footer */}
      <div className="pb-20 pt-10 animate-enter-up" style={{ animationDelay: '400ms' }}>
         <div className="flex flex-col items-center gap-2">
            <span className="text-slate-300 text-xl font-light tracking-[0.2em]">CONTACT US</span>
            <span className="text-6xl font-mono text-white font-bold tracking-wider drop-shadow-md">{data.phoneNumber}</span>
         </div>
      </div>
      
      <style>{`
        @keyframes morph {
          0% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
          50% { border-radius: 70% 30% 30% 70% / 70% 70% 30% 30%; }
          100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
        }
      `}</style>
    </div>
  );
};

// --- Layout 7: Fashion (Polaroid/Minimal) ---
const FashionLayout = ({ data }: { data: StoryData }) => {
  return (
    <div className="w-full h-full flex flex-col p-12 relative">
      {/* Override background for this specific template to light if it's solid, else respect gradient */}
      <div 
        className="absolute inset-0 z-0" 
        style={{ 
           background: data.backgroundType === 'solid' ? '#f5f5f5' : undefined,
           // If user selected gradient, it comes from parent container style, but we might want a light overlay
           opacity: data.backgroundType === 'solid' ? 1 : (data.backgroundType === 'image' ? 0 : 0.8)
        }} 
      />

      <div className="relative z-10 flex flex-col h-full border border-black/5 p-8">
         {/* Top Info */}
         <div className="flex justify-between items-center mb-12 animate-enter-down" style={{ animationDelay: '0ms' }}>
            <div className="flex gap-2 text-neutral-800">
               <ScanBarcode className="w-8 h-8" />
               <div className="flex flex-col text-xs font-mono leading-none justify-center">
                  <span>NO. 8392-1</span>
                  <span>COLLECTION</span>
               </div>
            </div>
            <div className="text-sm font-bold tracking-[0.3em] text-neutral-500 rotate-90 origin-right translate-x-4">
               NEW ARRIVAL
            </div>
         </div>

         {/* Title Section */}
         <div className="relative mb-10 z-20 animate-enter-right" style={{ animationDelay: '150ms' }}>
            <h1 className="text-9xl font-black text-neutral-900 leading-[0.8] mix-blend-multiply" 
                style={{ color: data.textColor === '#ffffff' ? '#171717' : data.textColor }}>
               {data.title}
            </h1>
            <div className="absolute top-1/2 -right-10 w-full h-[1px] bg-red-600" />
         </div>

         {/* Polaroid Image */}
         <div className="flex-1 flex justify-center items-center relative animate-enter-scale" style={{ animationDelay: '300ms' }}>
            {/* Wrapper to handle scaling separately from hover effects */}
            <div style={{ transform: `scale(${data.imageContainerScale || 1})` }} className="transition-transform duration-200">
                <div className="relative bg-white p-6 pb-24 shadow-[0_20px_50px_rgba(0,0,0,0.15)] rotate-[-3deg] transform transition-transform hover:rotate-0 hover:scale-105 duration-500">
                   <div className="w-[800px] aspect-[4/5] bg-neutral-200 overflow-hidden relative">
                      {data.imageUrl && (
                         <img 
                         src={data.imageUrl} 
                         alt="Product" 
                         className="w-full h-full object-cover object-center grayscale-[20%] contrast-110"
                         style={{ transform: `translate(${data.imageX}%, ${data.imageY}%) scale(${data.imageZoom})` }}
                         />
                      )}
                      {/* Sticker */}
                      <div className="absolute top-4 right-4 bg-red-600 text-white rounded-full w-24 h-24 flex items-center justify-center text-center p-2 text-sm font-bold shadow-lg rotate-12">
                         {data.badgeText}
                      </div>
                   </div>
                   <div className="absolute bottom-6 left-6 right-6">
                      <div className="font-handwriting text-4xl text-neutral-600 font-bold rotate-[-1deg] font-serif">
                         {data.subtitle}
                      </div>
                   </div>
                </div>
            </div>
            
            <Scissors className="absolute -bottom-10 right-20 w-16 h-16 text-neutral-400 opacity-50" />
         </div>

         {/* Footer */}
         <div className="mt-12 flex justify-between items-end border-t-2 border-black/10 pt-6 animate-enter-up" style={{ animationDelay: '450ms' }}>
            <div className="text-neutral-400 font-mono text-sm">
               INSTAGRAM STORY<br/>TEMPLATE 2025
            </div>
            <div className="text-6xl font-bold tracking-tighter text-neutral-900" style={{ color: data.textColor === '#ffffff' ? '#171717' : data.textColor }}>
               {data.phoneNumber}
            </div>
         </div>
      </div>
    </div>
  );
};

// --- Layout 8: Abstract (Geometric/Artistic) ---
const AbstractLayout = ({ data }: { data: StoryData }) => {
  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-2/3 bg-blue-600 clip-path-slant z-0" style={{ backgroundColor: data.accentColor }} />
      <div className="absolute bottom-0 right-0 w-2/3 h-1/2 bg-slate-900 rounded-tl-[10rem] z-0" />
      
      {/* Dot Pattern */}
      <div className="absolute top-20 right-20 w-64 h-64 opacity-20" 
           style={{ backgroundImage: 'radial-gradient(circle, white 2px, transparent 2.5px)', backgroundSize: '16px 16px' }} />
      <div className="absolute bottom-20 left-20 w-64 h-64 opacity-20" 
           style={{ backgroundImage: 'radial-gradient(circle, gray 2px, transparent 2.5px)', backgroundSize: '16px 16px' }} />

      {/* Floating Geometry */}
      <Triangle className="absolute top-40 left-10 w-24 h-24 text-yellow-400 fill-yellow-400 rotate-12 animate-bounce-slow opacity-80 z-10" />
      <Circle className="absolute bottom-1/3 right-10 w-16 h-16 text-pink-500 border-4 border-pink-500 rounded-full animate-pulse z-10" />
      <div className="absolute top-1/2 left-[-50px] w-32 h-32 bg-purple-500 rotate-45 mix-blend-multiply opacity-80 z-10" />

      <div className="relative z-20 flex flex-col h-full p-12 justify-between">
         <div className="text-right space-y-2 animate-enter-right" style={{ animationDelay: '0ms' }}>
            <h2 className="text-5xl font-black bg-white text-black inline-block px-4 py-2 transform skew-x-[-10deg] shadow-lg">
               {data.badgeText}
            </h2>
         </div>

         <div className="flex-1 flex items-center justify-center relative animate-enter-scale" style={{ animationDelay: '200ms' }}>
            {/* Image Container with shapes - apply scale here */}
            <div 
               className="relative w-[900px] h-[900px] transition-transform duration-200"
               style={{ transform: `scale(${data.imageContainerScale || 1})` }}
            >
               <div className="absolute top-0 left-10 w-full h-full bg-yellow-400 rounded-full mix-blend-normal transform translate-x-4 translate-y-4" />
               <div className="relative w-full h-full rounded-full overflow-hidden border-8 border-white shadow-2xl bg-slate-200">
                  {data.imageUrl && (
                    <img 
                      src={data.imageUrl} 
                      alt="Product" 
                      className="w-full h-full object-cover object-center"
                      style={{ transform: `translate(${data.imageX}%, ${data.imageY}%) scale(${data.imageZoom})` }}
                    />
                  )}
               </div>
               <div className="absolute -bottom-10 -left-10 bg-black text-white px-10 py-6 text-4xl font-bold rounded-tr-3xl rotate-[-5deg] shadow-xl">
                  {data.subtitle}
               </div>
            </div>
         </div>

         <div className="space-y-4 animate-enter-up" style={{ animationDelay: '400ms' }}>
             <div className="flex items-center gap-4">
               <Shapes className="w-12 h-12 text-white" />
               <h1 className="text-8xl font-black text-white drop-shadow-lg leading-none" style={{ color: data.textColor }}>
                  {data.title}
               </h1>
             </div>
             <div className="w-full h-2 bg-yellow-400" />
             <div className="text-6xl font-black text-white tracking-tighter text-right">
                {data.phoneNumber}
             </div>
         </div>
      </div>
      
      <style>{`
        .clip-path-slant {
          clip-path: polygon(0 0, 100% 0, 100% 60%, 0 90%);
        }
      `}</style>
    </div>
  );
};


// --- Main Component ---
const StoryPreview = forwardRef<HTMLDivElement, StoryPreviewProps>(({ data, style }, ref) => {
  const containerStyle: React.CSSProperties = {
    width: '1080px',
    height: '1920px',
    background: data.backgroundType === 'gradient' 
      ? `linear-gradient(${data.backgroundGradientDirection}, ${data.backgroundGradientStart}, ${data.backgroundGradientEnd})`
      : data.backgroundType === 'image' && data.backgroundImage
        ? `url(${data.backgroundImage}) center/cover no-repeat`
        : data.backgroundColor,
    overflow: 'hidden',
    position: 'relative',
    flexShrink: 0,
    ...style
  };

  const renderContent = () => {
    switch (data.templateId) {
      case 'modern': return <ModernLayout data={data} />;
      case 'minimal': return <MinimalLayout data={data} />;
      case 'bold': return <BoldLayout data={data} />;
      case 'luxury': return <LuxuryLayout data={data} />;
      case 'cyber': return <CyberLayout data={data} />;
      case 'nature': return <NatureLayout data={data} />;
      case 'fashion': return <FashionLayout data={data} />;
      case 'abstract': return <AbstractLayout data={data} />;
      default: return <ModernLayout data={data} />;
    }
  };

  return (
    <div ref={ref} style={containerStyle} className="shadow-2xl">
      <AnimationStyles />
      {renderContent()}
    </div>
  );
});

StoryPreview.displayName = 'StoryPreview';

export default StoryPreview;