import React from 'react';
import { UserProgress } from '../types';

interface LevelMapProps {
  userProgress: UserProgress;
  onStartStage: () => void;
  onNavigate: (tab: string) => void;
}

export default function LevelMap({ userProgress, onStartStage, onNavigate }: LevelMapProps) {
  return (
    <div className="relative flex-1 flex flex-col h-full bg-background-light dark:bg-background-dark font-display text-[#111813] dark:text-white overflow-hidden">
      {/* Top Nav */}
      <div className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary overflow-hidden">
             {/* Simple avatar representation */}
             <span className="material-symbols-outlined text-primary text-2xl">person</span>
          </div>
          <div>
            <h2 className="text-sm font-bold leading-none">{userProgress.name}'s Journey</h2>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider mt-1">Junior Counselor</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-primary/10 dark:bg-primary/20 px-3 py-1.5 rounded-full border border-primary/20">
          <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
          <span className="font-bold text-sm">{userProgress.xp}</span>
        </div>
      </div>

      {/* Map Content */}
      <div className="relative w-full flex-1 overflow-y-auto pb-32 custom-scrollbar">
        {/* Decorative BG */}
        <div className="absolute top-20 left-10 opacity-20 dark:opacity-10 pointer-events-none">
           <span className="material-symbols-outlined text-6xl text-primary">cloud</span>
        </div>
        <div className="absolute top-60 right-5 opacity-20 dark:opacity-10 pointer-events-none">
           <span className="material-symbols-outlined text-8xl text-primary">filter_vintage</span>
        </div>

        {/* Path SVG */}
        <div className="absolute inset-0 flex justify-center pointer-events-none h-[1800px]">
          <svg className="opacity-30 dark:opacity-20" width="200" height="1800" viewBox="0 0 200 1800" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path className="stroke-dasharray-8-8" d="M100 1750 C 150 1600, 50 1450, 100 1300 S 150 1150, 100 1000 S 50 850, 100 700 S 150 550, 100 400 S 50 250, 100 100" stroke="#2bee6c" strokeLinecap="round" strokeWidth="6" strokeDasharray="16 16"></path>
          </svg>
        </div>

        <div className="relative z-10 flex flex-col-reverse items-center gap-24 py-20 px-6 min-h-[1000px]">
           
           {/* Stage 1 (Bottom) */}
           <div className="flex flex-col items-center translate-x-6 relative group cursor-pointer" onClick={onStartStage}>
              <div className="absolute -top-16 left-1/2 -translate-x-1/2 flex flex-col items-center z-20 animate-bounce">
                <div className="bg-white dark:bg-gray-800 rounded-xl px-3 py-1 shadow-xl border-2 border-primary mb-2">
                  <p className="text-[10px] font-extrabold text-primary whitespace-nowrap">START HERE!</p>
                </div>
                <div className="size-14 rounded-full border-4 border-primary shadow-lg overflow-hidden bg-primary/20">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMlrdryMDG-vgOeC9BWu3P_Sw6S7rsiAeOrlSSp5CTsRoyELMBialUpCme6jE2TqrQI7CAnmsPXJz3Vna0O6j6ajeIuIkSKPANU1EPYOOkqlZHBoXpXKWyNVdNWuNuqlVpf7_wVh5WvfjdKYXC33jisSvwUq8b8PefluNt3Taw3XyNOSeEGCTfQv90F98dQGu7za6dZF05qXoyrU7HtJJCuCdOw9TISzeTmyi_rQaqBy9DaQbdR3auIAu40PkxpFu1gPFaDpHWS-H4" alt="Avatar"/>
                </div>
              </div>

              <div className="w-20 h-20 bg-primary rounded-2xl shadow-xl flex items-center justify-center mb-2 ring-4 ring-primary/30 animate-pulse">
                <span className="material-symbols-outlined text-white text-4xl">cottage</span>
              </div>
              <div className="text-center bg-white/80 dark:bg-black/50 px-2 py-1 rounded-lg backdrop-blur-sm">
                 <p className="text-xs font-black text-primary uppercase">Current</p>
                 <p className="font-bold">Empathy Cottage</p>
              </div>
           </div>

           {/* Stage 2 */}
           <div className="flex flex-col items-center -translate-x-8 opacity-50 grayscale">
              <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-full shadow-md flex items-center justify-center mb-2 border-2 border-dashed border-gray-300">
                <span className="material-symbols-outlined text-gray-400">nest_cam_indoor</span>
              </div>
              <p className="text-sm font-bold text-gray-500">Listening Treehouse</p>
           </div>

           {/* Stage 3 */}
           <div className="flex flex-col items-center translate-x-10 opacity-50 grayscale">
              <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-full shadow-md flex items-center justify-center mb-2 border-2 border-dashed border-gray-300">
                <span className="material-symbols-outlined text-gray-400">waves</span>
              </div>
              <p className="text-sm font-bold text-gray-500">Reflection Pond</p>
           </div>
           
           {/* Final Stage */}
           <div className="flex flex-col items-center opacity-50 grayscale mb-20">
              <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-amber-600 rounded-xl shadow-lg border-4 border-white dark:border-gray-800 flex items-center justify-center mb-3 relative">
                <span className="material-symbols-outlined text-white text-5xl">school</span>
                <div className="absolute -top-4 -right-4 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase">Goal</div>
              </div>
              <div className="text-center">
                <p className="text-xs font-bold text-amber-600 dark:text-amber-400">FINAL STAGE</p>
                <p className="font-bold text-lg">Graduation Hall</p>
              </div>
           </div>
        </div>
      </div>

      {/* Floating Action Card */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-[90%] max-w-[400px] z-40">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] p-5 border border-gray-100 dark:border-gray-700 animate-slide-up">
           <div className="flex items-start gap-4 mb-4">
              <div className="size-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                 <span className="material-symbols-outlined text-primary">psychology</span>
              </div>
              <div>
                 <h3 className="font-bold text-lg leading-tight">Stage 1: Introduction to Empathy</h3>
                 <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Learn to walk in someone else's shoes.</p>
              </div>
           </div>
           <button onClick={onStartStage} className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-10 px-6 rounded-full flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-md shadow-primary/20">
              Start <span className="material-symbols-outlined text-sm">play_arrow</span>
           </button>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/90 dark:bg-background-dark/90 backdrop-blur-xl border-t border-gray-100 dark:border-gray-800 px-6 pt-3 pb-8 flex justify-between items-center z-50">
         <button className="flex flex-col items-center gap-1 text-primary">
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>map</span>
            <span className="text-[10px] font-bold">Map</span>
         </button>
         <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-2xl">book_2</span>
            <span className="text-[10px] font-bold">Journal</span>
         </button>
         <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-primary transition-colors" onClick={() => onNavigate('Profile')}>
            <span className="material-symbols-outlined text-2xl">groups</span>
            <span className="text-[10px] font-bold">Profile</span>
         </button>
      </div>
    </div>
  );
}
