import React, { useState } from 'react';

interface CertificationTestProps {
  onBack: () => void;
  onComplete: () => void;
}

export default function CertificationTest({ onBack, onComplete }: CertificationTestProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark min-h-screen">
      <header className="p-4 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="size-12 rounded-full bg-white dark:bg-background-dark/50 flex items-center justify-center shadow-sm border border-gray-100 dark:border-gray-700">
            <span className="material-symbols-outlined text-[#111813] dark:text-white">arrow_back</span>
          </button>
          <div className="flex flex-col items-center">
            <h1 className="text-lg font-extrabold tracking-tight uppercase text-primary">Stage 1</h1>
            <p className="text-xs font-bold opacity-60 dark:text-white">Certification Test</p>
          </div>
          <div className="size-12 flex items-center justify-center bg-accent-yellow rounded-full shadow-sm">
            <span className="material-symbols-outlined text-[#111813] font-bold">workspace_premium</span>
          </div>
        </div>
        <div className="flex flex-col gap-2 bg-white/50 dark:bg-white/10 p-4 rounded-xl">
          <div className="flex justify-between items-end">
            <span className="text-sm font-bold dark:text-white">Question 1 of 5</span>
            <span className="text-xs font-bold text-primary">20% Complete</span>
          </div>
          <div className="h-4 w-full bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: '20%' }}></div>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-2 relative">
        <div className="bg-white dark:bg-[#1a2e20] rounded-xl p-6 shadow-xl border-t-8 border-primary relative overflow-visible mt-6">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-24 h-12 bg-gray-300 dark:bg-gray-700 rounded-t-xl flex items-center justify-center">
            <div className="w-12 h-2 bg-gray-400 dark:bg-gray-600 rounded-full"></div>
          </div>

          <div className="mt-4 mb-8">
            <div className="bg-primary/10 dark:bg-primary/20 rounded-lg p-4 mb-4">
              <p className="text-xs font-bold text-primary uppercase mb-1">Scenario</p>
              <p className="text-lg font-bold leading-tight dark:text-white">Your friend is sad because they lost a big game. They think they aren't a good player anymore.</p>
            </div>
            <h2 className="text-xl font-extrabold leading-tight text-[#111813] dark:text-white">
               What is the best way to show "Unconditional Positive Regard"?
            </h2>
          </div>

          <div className="space-y-4">
            {[
              "I only like playing with you when you win.",
              "It's okay to feel sad. I'm here for you no matter if you win or lose!",
              "You should really try harder next time if you want to be my friend."
            ].map((option, idx) => (
              <label key={idx} className={`group relative flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all active:scale-95 ${selectedOption === idx ? 'border-primary bg-primary/5' : 'border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/30 hover:border-primary/50'}`}>
                <input 
                  type="radio" 
                  name="answer" 
                  className="hidden" 
                  checked={selectedOption === idx}
                  onChange={() => setSelectedOption(idx)}
                />
                <div className={`size-8 rounded-full border-2 flex items-center justify-center mr-4 transition-colors ${selectedOption === idx ? 'border-primary bg-primary' : 'border-gray-300 dark:border-gray-600'}`}>
                  <span className={`text-xs font-bold ${selectedOption === idx ? 'text-white' : 'text-transparent'}`}>{String.fromCharCode(65 + idx)}</span>
                </div>
                <span className="text-base font-semibold grow dark:text-white">{option}</span>
                {selectedOption === idx && <span className="material-symbols-outlined text-primary">check_circle</span>}
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-end items-end mt-6 pr-4">
          <div className="relative animate-fade-in-up">
            <div className="absolute -top-16 right-20 bg-accent-blue text-white px-4 py-2 rounded-xl rounded-br-none shadow-lg w-40 animate-bounce">
              <p className="text-xs font-bold leading-tight">You've got this, future therapist! 👍</p>
            </div>
            <div className="size-24 bg-white dark:bg-gray-800 rounded-full border-4 border-primary p-1 overflow-hidden shadow-xl">
              <img className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtbbquF36pedQ5OcJv9tAkQkO8IFnfMDf6qAOgjbpXeMsVDIHHa19Iy7qj9E56CliuvY8wevVJn0zENIbHrNit9VDWrhYrSUR-ZcrL5hYx4hLHOttxnisGY6CLLlZzOMsLd-R_mKS0hXYPnesc1d0fMbXkZLrlzHNqxlGemN5Q9x9gieh4Ij7YS7lly7j0LhKOH1xU3d8I4ItvlQsJprp9FIDsw-E_xyOulQTUWK0KH10A5BlzmWJlbXFqNiJ_KLo39bP9BN9QXL1S" alt="Mentor"/>
            </div>
          </div>
        </div>
      </main>

      <footer className="p-6 bg-white dark:bg-background-dark border-t border-gray-100 dark:border-gray-800 sticky bottom-0">
        <button 
          onClick={onComplete}
          disabled={selectedOption === null}
          className="w-full py-5 bg-primary hover:bg-primary/90 text-[#111813] text-xl font-extrabold rounded-full shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
        >
           Next Question
           <span className="material-symbols-outlined font-bold">arrow_forward</span>
        </button>
      </footer>
    </div>
  );
}
