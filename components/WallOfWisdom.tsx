import React from 'react';
import { UserProgress } from '../types';

interface WallOfWisdomProps {
  onBack: () => void;
  userProgress: UserProgress;
}

const BADGES = [
  { name: 'Empathy', desc: 'Feeling with others', icon: 'favorite' },
  { name: 'Congruence', desc: 'Being real and honest', icon: 'balance' },
  { name: 'Positive Regard', desc: 'Accepting everyone', icon: 'award_star' },
  { name: 'Active Listening', desc: 'Hearing with heart', icon: 'hearing' },
  { name: 'Non-Judgment', desc: 'Open-minded spirit', icon: 'sentiment_satisfied' },
  { name: 'Genuineness', desc: 'Pure intentions', icon: 'auto_awesome' },
  { name: 'Reflecting', desc: 'Mirroring emotions', icon: 'psychology' },
  { name: 'Self-Growth', desc: 'Reaching potential', icon: 'trending_up' },
  { name: 'Client-Led', desc: 'Trusting the path', icon: 'explore' },
  { name: 'Presence', desc: 'Fully in the moment', icon: 'visibility' },
];

export default function WallOfWisdom({ onBack, userProgress }: WallOfWisdomProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden font-lexend">
      <div className="flex items-center bg-white dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-50 p-4 pb-2 justify-between border-b border-slate-200 dark:border-slate-800">
        <button onClick={onBack} className="text-primary flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
           <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">Wall of Wisdom</h2>
        <div className="flex w-10 items-center justify-end">
           <button className="flex cursor-pointer items-center justify-center rounded-lg h-10 w-10 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined">share</span>
           </button>
        </div>
      </div>

      <div className="flex p-6">
         <div className="flex w-full flex-col gap-6 items-center">
            <div className="flex gap-4 flex-col items-center">
               <div className="relative">
                  <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-32 w-32 ring-4 ring-primary ring-offset-4 ring-offset-background-light dark:ring-offset-background-dark shadow-xl" 
                       style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuARxIOo9asAVyQrrJtyjkZrsVwa5j276Ugu_XxKxuhbqKppOrJpEvKol_GWIGEkKJ2nPjgWoOI6uJjn1TygbWA3CJWqPC4vX7Fdu2-2AYVEhEKvRzR6Hm5vIVC6vCG7JnxuuMLTZErE86nWgA9icpB3TUobxwKiKBZW1OaDj6TJ8VX5E6WCyzewnYtbUgVWBHD2F3QQepfJ4a4jnUYmhSUhOIeeYVyvrTmzd9f_TMybaiDza8Dd30n9KKjJz3-DcLSdgQQg6sKtEORJ")` }}></div>
                  <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-slate-900 p-2 rounded-full shadow-lg border-2 border-white dark:border-background-dark">
                     <span className="material-symbols-outlined text-xl">verified</span>
                  </div>
               </div>
               <div className="flex flex-col items-center justify-center text-center">
                  <p className="text-slate-900 dark:text-white text-2xl font-bold leading-tight">Master Therapist {userProgress.name}</p>
                  <p className="text-primary font-semibold text-sm uppercase tracking-widest mt-1">Certified Practitioner</p>
                  <p className="text-slate-500 dark:text-[#9da6b9] text-sm mt-1">Person-Centered Excellence • Class of 2024</p>
               </div>
            </div>
         </div>
      </div>

      <div className="flex items-center justify-between px-6 pt-2">
         <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight">Core Wisdom Badges</h2>
         <span className="text-primary text-sm font-bold bg-primary/10 px-3 py-1 rounded-full">10 / 10 Earned</span>
      </div>

      <div className="grid grid-cols-2 gap-4 p-6">
         {BADGES.map((badge, idx) => (
           <div key={idx} className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col items-center text-center gap-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-gradient-to-br from-[#FFD700] to-[#B8860B] p-3 rounded-full text-white shadow-md">
                 <span className="material-symbols-outlined text-3xl">{badge.icon}</span>
              </div>
              <div>
                 <p className="text-slate-900 dark:text-white text-sm font-bold">{badge.name}</p>
                 <p className="text-slate-500 dark:text-slate-400 text-[10px] mt-1">{badge.desc}</p>
              </div>
           </div>
         ))}
      </div>

      <div className="px-6 pb-2 pt-4">
         <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight">Career Journey Impact</h3>
      </div>
      <div className="grid grid-cols-2 gap-4 px-6 pb-8">
         <div className="bg-primary/10 border border-primary/20 p-5 rounded-xl flex flex-col items-center justify-center">
            <span className="material-symbols-outlined text-primary mb-2 text-3xl">payments</span>
            <p className="text-slate-600 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">Lifetime Earnings</p>
            <p className="text-slate-900 dark:text-white text-xl font-bold mt-1">₪12,450</p>
         </div>
         <div className="bg-green-500/10 border border-green-500/20 p-5 rounded-xl flex flex-col items-center justify-center">
            <span className="material-symbols-outlined text-green-500 mb-2 text-3xl">groups</span>
            <p className="text-slate-600 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">Clients Helped</p>
            <p className="text-slate-900 dark:text-white text-xl font-bold mt-1">158 Lives</p>
         </div>
      </div>

      <div className="mt-auto p-6 pb-10 bg-gradient-to-t from-background-light dark:from-background-dark to-transparent sticky bottom-0">
         <button onClick={onBack} className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2">
            <span>Continue Journey</span>
            <span className="material-symbols-outlined">arrow_forward</span>
         </button>
      </div>
    </div>
  );
}
