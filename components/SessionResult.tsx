import React from 'react';

interface SessionResultProps {
  xpEarned: number;
  coinsEarned: number;
  currentXp: number;
  onNext: () => void;
}

export default function SessionResult({ xpEarned, coinsEarned, currentXp, onNext }: SessionResultProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-background-light dark:bg-background-dark">
      {/* Header */}
      <div className="flex items-center bg-transparent p-6 pb-2 justify-between z-10">
        <div className="text-[#111813] dark:text-white flex size-12 shrink-0 items-center justify-center bg-white/80 dark:bg-card-dark/80 backdrop-blur rounded-full shadow-sm">
          <span className="material-symbols-outlined">close</span>
        </div>
        <h2 className="text-[#111813] dark:text-white text-xl font-extrabold leading-tight tracking-tight flex-1 text-center pr-12">Session Results</h2>
      </div>

      <div className="px-6 py-4 animate-fade-in-up">
        <div className="relative overflow-hidden bg-gradient-to-b from-primary/20 to-transparent rounded-xl min-h-[320px] flex flex-col items-center justify-center text-center">
          <div className="absolute inset-0 confetti-overlay"></div>
          
          <div className="relative w-48 h-48 mb-4 bg-white dark:bg-card-dark rounded-full shadow-xl flex items-center justify-center border-4 border-primary">
            <div className="w-full h-full bg-cover bg-center rounded-full" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCH4CjqCsTd36Q6sf1p5oHa8lCZu_PtScyyspfyCNrosn-oYAYU-MRmMqGeXAqfClfVr4kRLAlnFmrJVsgJtYLJc3m4HHxUo4LTi3RuSAHlUWRPQ2nzr-ZU1pc_euFeLcCVAWReYTl2ckUPD0Tl4ca2GFmMttfBUeux7-tRZf5U_YRlCu31Vbr5czQ_zlLXbfI31F4c-43OTjekYRXJExiCERLrlAYlfy2TdLp_UPt_sKnquCixhL3cEEzveoz_Rz59Km63fmy_vTzA")` }}></div>
            <div className="absolute -bottom-2 -right-2 bg-primary text-[#111813] p-2 rounded-full shadow-lg animate-bounce">
              <span className="material-symbols-outlined text-3xl font-bold">sentiment_very_satisfied</span>
            </div>
          </div>
          
          <h1 className="text-3xl font-extrabold text-[#111813] dark:text-white leading-tight">Great Job!</h1>
          <p className="text-[#61896f] dark:text-primary/80 font-medium mt-1">You made Leo feel much better!</p>
        </div>
      </div>

      <div className="px-6 py-2">
        <div className="flex items-center gap-4 rounded-xl p-6 bg-primary/10 border-2 border-primary/20">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-[#111813] shadow-inner">
            <span className="material-symbols-outlined text-3xl">payments</span>
          </div>
          <div className="flex flex-col">
            <p className="text-[#111813] dark:text-white text-sm font-bold uppercase tracking-widest opacity-70">Total Earnings</p>
            <div className="flex items-center gap-2">
              <p className="text-[#111813] dark:text-white text-3xl font-extrabold leading-tight">+${coinsEarned}</p>
              <span className="text-primary font-bold bg-primary/20 px-2 py-0.5 rounded-full text-xs">BONUS</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-6 mt-2">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[#111813] dark:text-white text-lg font-extrabold">Next Stage</p>
            <p className="text-[#61896f] dark:text-primary/80 text-sm font-medium">Advanced Listening Skills</p>
          </div>
          <p className="text-[#111813] dark:text-white text-sm font-extrabold bg-primary/20 px-3 py-1 rounded-full">{currentXp + xpEarned}/1000 XP</p>
        </div>
        <div className="h-5 w-full bg-[#dbe6df] dark:bg-white/10 rounded-full overflow-hidden p-1">
          <div className="h-full rounded-full bg-primary shadow-[0_0_10px_rgba(43,238,108,0.5)] transition-all duration-1000" style={{ width: `${((currentXp + xpEarned)/1000)*100}%` }}></div>
        </div>
      </div>

      <div className="mt-auto p-6 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-t border-gray-100 dark:border-white/5 sticky bottom-0">
        <button onClick={onNext} className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-16 px-8 bg-primary text-[#111813] text-lg font-extrabold shadow-[0_8px_20px_rgba(43,238,108,0.3)] active:scale-95 transition-transform">
          <span className="truncate">Next Step</span>
          <span className="material-symbols-outlined ml-2 font-bold">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}
