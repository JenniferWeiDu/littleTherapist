import React, { useState } from 'react';

interface LessonViewProps {
  onBack: () => void;
  onNext: () => void;
}

export default function LessonView({ onBack, onNext }: LessonViewProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark overflow-y-auto">
      <header className="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md pt-6 px-4 pb-2">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="w-12 h-12 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-700">
            <span className="material-symbols-outlined text-zinc-900 dark:text-white">arrow_back_ios_new</span>
          </button>
          <div className="flex flex-col items-center">
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Section 1</span>
            <h1 className="text-zinc-900 dark:text-white font-extrabold text-lg">The Magic of Acceptance</h1>
          </div>
          <button className="w-12 h-12 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-700">
            <span className="material-symbols-outlined text-zinc-900 dark:text-white">volume_up</span>
          </button>
        </div>
        
        <div className="flex flex-col gap-2 px-2">
          <div className="flex justify-between items-center text-[10px] font-bold text-zinc-400 uppercase tracking-tighter">
            <span>Lesson 1 of 4</span>
            <span>25% Complete</span>
          </div>
          <div className="h-3 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: '25%' }}></div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col px-6 py-4 max-w-md mx-auto w-full">
        {/* Character Section */}
        <div className="flex items-end gap-4 mb-8">
          <div className="relative w-32 h-32 flex-shrink-0">
             <div className="absolute inset-0 bg-primary/20 rounded-full scale-110"></div>
             <div className="relative w-full h-full rounded-full bg-zinc-200 dark:bg-zinc-700 border-4 border-white dark:border-zinc-800 shadow-xl overflow-hidden">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwWo4frS2JlJ4uk5IZp9EH1EKziQSaOZWX76UiN5QgO729LERzQyexjT9oWIW6sHexhL4qr_vrLYNlQRYzRmGd7IuPDws9jkcoPGi01GM_-SqIpqAihasj0jDT4wHflFVPs5wmQOTjJWIR0ZYDC5Nbywad5wb67e5t1iDUmia4WI6SuJ-C54ceC7dRTUYojIA_68WQ5vjS0ldNzR0NgYA1s50KMFjYFnj1-OS8NyyaS0gZBBllanTf29Eoet-BlmDm80l0pzbhjiA3" alt="Carl Rogers"/>
             </div>
          </div>
          <div className="relative bg-white dark:bg-zinc-800 p-5 rounded-2xl rounded-bl-none shadow-lg border border-zinc-100 dark:border-zinc-700 mb-4 animate-fade-in-up">
            <p className="text-zinc-800 dark:text-zinc-100 text-lg font-bold leading-tight">
               "Hi! I'm Carl. Ready to learn a superpower called <span className="text-primary">Acceptance</span>?"
            </p>
            <div className="absolute bottom-0 -left-2 w-4 h-4 bg-white dark:bg-zinc-800 transform rotate-45 border-l border-b border-zinc-100 dark:border-zinc-700 translate-y-1/2"></div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-extrabold text-zinc-900 dark:text-white mb-3">Unconditional Positive Regard</h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed">
             That's a big name for a simple idea: <span className="font-bold text-zinc-900 dark:text-white underline decoration-primary decoration-4">liking someone no matter what they do!</span> Even when they make mistakes.
          </p>
        </div>

        {/* Interactive Flip Card */}
        <div className="flex-1 flex flex-col gap-4">
           <p className="text-center font-bold text-zinc-400 uppercase text-xs tracking-widest">Tap to reveal the therapist's secret</p>
           
           <div 
             className="perspective-1000 relative h-64 w-full cursor-pointer group"
             onClick={() => setIsFlipped(!isFlipped)}
           >
             <div className={`card-inner relative w-full h-full duration-500 ${isFlipped ? 'rotate-y-180' : ''}`}>
               {/* Front */}
               <div className="card-front absolute inset-0 bg-white dark:bg-zinc-800 rounded-xl shadow-xl p-8 border-4 border-dashed border-zinc-200 dark:border-zinc-700 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                    <span className="material-symbols-outlined text-red-500 text-4xl">water_drop</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-zinc-900 dark:text-white mb-2">The Oopsie Moment</h3>
                  <p className="text-zinc-600 dark:text-zinc-400">Your friend accidentally spills juice on your favorite book. How do you feel about them?</p>
                  <div className="mt-6 flex items-center gap-2 text-primary font-bold">
                    <span className="material-symbols-outlined animate-bounce">touch_app</span>
                    <span>Flip the card</span>
                  </div>
               </div>

               {/* Back */}
               <div className="card-back absolute inset-0 bg-primary dark:bg-primary/90 rounded-xl shadow-xl p-8 flex flex-col items-center justify-center text-center border-4 border-primary-dark">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
                     <span className="material-symbols-outlined text-white text-4xl">favorite</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-white mb-2">The Rogers Way</h3>
                  <p className="text-white text-lg">"You're still my friend and a great person. The book is wet, but my feelings for you haven't changed!"</p>
               </div>
             </div>
           </div>
        </div>
      </main>

      <footer className="p-6 pb-10 bg-background-light dark:bg-background-dark sticky bottom-0">
        <div className="max-w-md mx-auto flex flex-col gap-4">
          <button 
            onClick={onNext}
            className="w-full bg-primary hover:bg-primary/90 text-zinc-900 py-5 rounded-full text-xl font-extrabold shadow-lg shadow-primary/20 transition-all active:scale-95 flex items-center justify-center gap-3"
          >
             <span>Start Practice</span>
             <span className="material-symbols-outlined font-bold">arrow_forward</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
