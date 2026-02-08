import React, { useState } from 'react';
import { ClientScenario } from '../types';

interface ClientSessionProps {
  scenario: ClientScenario;
  onBack: () => void;
  onComplete: () => void;
}

export default function ClientSession({ scenario, onBack, onComplete }: ClientSessionProps) {
  const [feedback, setFeedback] = useState<{ visible: boolean; isCorrect: boolean; text: string } | null>(null);

  const handleOptionClick = (option: typeof scenario.options[0]) => {
    setFeedback({
      visible: true,
      isCorrect: option.isCorrect,
      text: option.feedback || (option.isCorrect ? "Correct!" : "Try again.")
    });
  };

  const handleNext = () => {
    if (feedback?.isCorrect) {
      onComplete();
    } else {
      setFeedback(null); // Reset to try again
    }
  };

  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark relative">
      <div className="flex items-center bg-white dark:bg-[#0a140d] px-4 py-3 justify-between border-b dark:border-white/10">
        <button onClick={onBack} className="text-[#111813] dark:text-white flex size-10 items-center justify-center cursor-pointer">
          <span className="material-symbols-outlined">close</span>
        </button>
        <div className="flex flex-col items-center">
          <h2 className="text-[#111813] dark:text-white text-base font-bold leading-tight">Session with {scenario.clientName}</h2>
          <p className="text-xs text-[#61896f] font-medium">Practice</p>
        </div>
        <div className="flex size-10 items-center justify-end">
           <span className="material-symbols-outlined text-[#111813] dark:text-white">help_outline</span>
        </div>
      </div>

      <div className="flex flex-col gap-2 p-4 bg-white dark:bg-[#0a140d]">
        <div className="flex justify-between items-center mb-1">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-pink-500 fill-pink-500" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
            <p className="text-[#111813] dark:text-white text-sm font-bold">Happiness Meter</p>
          </div>
          <p className="text-primary text-sm font-bold">{scenario.happiness}%</p>
        </div>
        <div className="h-3 w-full rounded-full bg-[#dbe6df] dark:bg-white/10 overflow-hidden">
          <div className="h-full rounded-full bg-primary transition-all duration-1000" style={{ width: `${scenario.happiness}%` }}></div>
        </div>
      </div>

      <div className="relative flex-1 bg-gradient-to-b from-[#e0f7e9] to-[#f6f8f6] dark:from-[#1a3322] dark:to-[#0a140d] p-4 flex flex-col items-center justify-end">
        <div className="relative w-full aspect-[4/3] flex items-center justify-center">
          {/* Dialogue */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[85%] bg-white dark:bg-[#1a2e21] rounded-2xl p-4 shadow-lg border-2 border-primary/20 z-10 animate-fade-in-down">
            <p className="text-[#111813] dark:text-white text-lg font-bold text-center italic leading-tight">
              "{scenario.dialogue}"
            </p>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[14px] border-t-white dark:border-t-[#1a2e21]"></div>
          </div>

          <div className="w-full h-full flex items-center justify-around pt-16">
            <div className="w-32 h-48 bg-cover bg-no-repeat rounded-xl" style={{ backgroundImage: `url('${scenario.clientAvatar}')` }}></div>
            <div className="w-24 h-32 opacity-50 grayscale bg-cover bg-no-repeat rounded-xl self-end" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCFxGlAHBm0y9E_X9P50W1J11AxD_zakN29wiu9KmfUqYNnN-6P5e6OsZbd0Ywah3sJbr10v4cWaATdXE0PBCaWaNqWkEzfFXb6SRW3uylF3qzDMSnT7F6baJbFVGOB0qk2mEdCNrY4SC7JPQVwl858GRsADb38hqBKYmadyPzdbM5NTQG7D-68LHvHdB_txkkSLlqza2ZmvOjBfGRLqviiLFZyZ1-F-ORunUMXjI6sOJIOPDPTRP9ifo4gZj7GeUEGEXcsUPRFeEU0')` }}></div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-[#102216] rounded-t-xl p-4 shadow-[0_-8px_30px_rgb(0,0,0,0.08)] z-20">
        <h3 className="text-[#111813] dark:text-white text-base font-bold mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">chat_bubble</span>
          Choose your response:
        </h3>
        <div className="flex flex-col gap-3">
          {scenario.options.map((option, idx) => (
            <button 
              key={idx}
              onClick={() => handleOptionClick(option)}
              className="group flex items-center justify-between w-full px-5 py-4 bg-[#f0f4f2] dark:bg-white/5 hover:bg-primary/10 hover:border-primary/40 border-2 border-transparent rounded-full transition-all text-left active:scale-95"
            >
              <span className="text-[#111813] dark:text-white text-sm font-bold">{option.text}</span>
              <span className="material-symbols-outlined text-primary opacity-0 group-hover:opacity-100">arrow_forward_ios</span>
            </button>
          ))}
        </div>
      </div>

      {/* Feedback Overlay */}
      {feedback && feedback.visible && (
        <div className="absolute inset-0 bg-black/60 z-50 flex items-end animate-fade-in">
          <div className="bg-white dark:bg-background-dark w-full rounded-t-3xl p-6 animate-slide-up">
            <div className="w-12 h-1.5 bg-gray-300 dark:bg-white/20 rounded-full mx-auto mb-6"></div>
            
            <div className="flex justify-center mb-4">
              <div className={`p-3 rounded-full ${feedback.isCorrect ? 'bg-primary/20' : 'bg-red-500/20'}`}>
                <span className={`material-symbols-outlined text-3xl font-bold ${feedback.isCorrect ? 'text-primary' : 'text-red-500'}`}>
                   {feedback.isCorrect ? 'star' : 'warning'}
                </span>
              </div>
            </div>

            <h3 className="text-xl font-bold mb-2 text-center text-[#111813] dark:text-white">
              {feedback.isCorrect ? "Awesome!" : "Not quite right..."}
            </h3>
            <p className="text-[#61896f] text-center mb-6 px-4">
              {feedback.text}
            </p>
            
            {feedback.isCorrect && (
               <div className="mb-6">
                 <p className="text-center text-sm font-bold mb-3 text-gray-500 uppercase tracking-widest">Concept Used</p>
                 <div className="flex justify-center">
                    <div className="px-6 py-3 rounded-xl border-2 border-primary bg-primary/10 text-primary font-bold text-sm shadow-sm">
                      {scenario.correctConcept}
                    </div>
                 </div>
               </div>
            )}

            <button 
              onClick={handleNext}
              className={`w-full py-4 font-black rounded-full text-lg shadow-lg active:scale-95 transition-transform ${feedback.isCorrect ? 'bg-primary text-[#102216]' : 'bg-gray-200 text-gray-700'}`}
            >
               {feedback.isCorrect ? 'CONTINUE SESSION' : 'TRY AGAIN'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
