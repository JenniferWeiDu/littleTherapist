import React from 'react';

interface CertificateViewProps {
  onNext: () => void;
}

export default function CertificateView({ onNext }: CertificateViewProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden pb-10 bg-background-light dark:bg-background-dark">
      <div className="flex items-center p-4 justify-between">
        <button className="text-[#111813] dark:text-white flex size-10 items-center justify-center bg-white/80 dark:bg-white/10 rounded-full shadow-sm">
          <span className="material-symbols-outlined">close</span>
        </button>
        <div className="flex items-center gap-2 bg-primary/20 px-4 py-1.5 rounded-full">
          <span className="material-symbols-outlined text-primary scale-75" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
          <span className="text-sm font-bold text-[#111813] dark:text-primary leading-tight">Stage 1 Complete!</span>
        </div>
        <div className="size-10"></div>
      </div>

      <div className="px-6 pt-4 pb-2 text-center relative overflow-hidden animate-fade-in-down">
        <div className="absolute inset-0 confetti-overlay -z-10"></div>
        <h1 className="text-[34px] font-extrabold leading-tight tracking-tight mb-2 dark:text-white">Woohoo! <br/>You Passed!</h1>
        <p className="text-[#61896f] dark:text-primary/70 font-medium px-4">You've unlocked your very first professional certification!</p>
      </div>

      <div className="relative mt-4 flex flex-col items-center animate-scale-in">
        <span className="material-symbols-outlined absolute top-4 left-10 text-primary opacity-50 text-4xl animate-bounce">star_rate</span>
        <span className="material-symbols-outlined absolute bottom-10 right-8 text-primary opacity-40 text-3xl">celebration</span>
        <div className="w-64 h-64 bg-primary/10 rounded-full flex items-center justify-center relative">
          <div className="absolute -top-2 -right-2 bg-primary text-[#111813] p-3 rounded-full shadow-lg border-4 border-white dark:border-background-dark z-10">
            <span className="material-symbols-outlined font-bold">verified</span>
          </div>
          <div className="w-full h-full bg-cover bg-center rounded-full border-8 border-white dark:border-white/10 shadow-xl overflow-hidden" 
               style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAJmQcRqCo0_DT0XOmy2o3791KGKBlvN9p3qZoP4SzSILEp5KyH7nhGMj5dCvSIpTXnDCQ1C8iFxZxzl8WXdt5omgWMGFsUPRYTSUF9fsSnmLkeBdoelAGb4KftwuhJ4c4OU_IfdjShzyJNJXENyrPluXu11CzI1CxX2KpGQoZbCwjbIu_FyGavrurTv36jsg8D1zMjyOLvsjia3yI3b7o0nb81sDXzLWMspCtNCTrriD-zB7H4cH68biZyZe6ka1XY9VchBnOlS0mS')` }}>
          </div>
        </div>
      </div>

      <div className="px-4 py-6">
        <div className="bg-white dark:bg-[#1a2e20] p-6 rounded-xl shadow-xl border-2 border-primary/30 flex flex-col items-center text-center gap-4 relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-[#111813]">
             Official Diploma
          </div>
          <div className="mt-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#61896f] mb-1">Certificate of Achievement</h3>
            <h2 className="text-2xl font-bold leading-tight dark:text-white">Master of Unconditional Positive Regard</h2>
          </div>
          <div className="h-[2px] w-24 bg-primary/20"></div>
          <p className="text-sm text-[#61896f] dark:text-gray-300 leading-relaxed px-4">
             This certifies that our aspiring therapist has mastered the art of listening without judgment and showing kindness to every heart.
          </p>
          <div className="flex items-center gap-2 mt-2">
            <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-xl">history_edu</span>
            </div>
            <span className="text-xs font-bold italic opacity-60 dark:text-white">Signed by Dr. Paws</span>
          </div>
        </div>
      </div>

      <div className="px-4 pb-8">
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border-2 border-dashed border-primary/40 bg-primary/5 p-5">
           <div className="flex gap-4">
             <div className="size-12 bg-primary rounded-full flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[#111813] text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
             </div>
             <div className="flex flex-col gap-1">
                <p className="text-[#111813] dark:text-white text-base font-bold leading-tight">Time to Earn Coins!</p>
                <p className="text-[#61896f] dark:text-primary/70 text-sm font-medium leading-normal">You'll now earn 50 shiny coins for every client session you complete!</p>
             </div>
           </div>
        </div>
      </div>

      <div className="mt-auto px-4 w-full sticky bottom-6">
        <button onClick={onNext} className="w-full bg-primary hover:bg-primary/90 text-[#111813] font-extrabold text-lg py-5 rounded-full shadow-[0_8px_0_rgb(34,180,82)] active:shadow-none active:translate-y-1 transition-all flex items-center justify-center gap-3">
           Start Seeing Clients
           <span className="material-symbols-outlined font-bold">arrow_forward</span>
        </button>
        <p className="text-center text-xs font-bold text-[#61896f] mt-6 uppercase tracking-widest opacity-60">Tap to begin your practice</p>
      </div>
    </div>
  );
}
