import React from 'react';

interface GraduationProps {
  onNext: () => void;
}

export default function Graduation({ onNext }: GraduationProps) {
  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-background-light dark:bg-background-dark shadow-2xl">
      <div className="relative z-30 pt-8 pb-4 px-6 text-center animate-fade-in-down">
        <div className="bg-primary/20 dark:bg-primary/10 rounded-full py-2 px-6 inline-block mb-2 backdrop-blur-md">
           <span className="text-primary font-extrabold text-sm tracking-widest uppercase">Level Up Reached!</span>
        </div>
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#111813] dark:text-white">
           Congratulations!<br/><span className="text-primary">Qualified Therapist!</span>
        </h1>
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center -mt-8">
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: `radial-gradient(circle, #2bee6c 10%, transparent 10.5%), radial-gradient(circle, #ffd700 10%, transparent 10.5%), radial-gradient(circle, #ff6b6b 10%, transparent 10.5%)`, backgroundSize: '40px 40px, 60px 60px, 50px 50px', backgroundPosition: '0 0, 20px 30px, 40px 10px' }}></div>
        <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(circle at 50% 50%, rgba(43, 238, 108, 0.2) 0%, transparent 70%)` }}></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] h-full opacity-30 pointer-events-none animate-spin-slow" style={{ background: `conic-gradient(from 180deg at 50% 0%, transparent 0deg, white 10deg, transparent 20deg, white 30deg, transparent 40deg)` }}></div>

        <div className="relative z-10 flex flex-col items-center w-full px-8 animate-scale-in">
           <div className="absolute -top-12 -right-4 z-20 w-32 rotate-12 drop-shadow-2xl animate-pulse">
              <div className="bg-white dark:bg-gray-800 p-2 border-4 border-[#ffd700] rounded-xl shadow-xl transform transition-transform hover:scale-110 cursor-pointer">
                 <div className="border-2 border-[#ffd700]/30 rounded-lg p-2 flex flex-col items-center text-center">
                    <span className="material-symbols-outlined text-[#ffd700] text-3xl mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                    <p className="text-[10px] font-bold text-gray-800 dark:text-gray-100 uppercase leading-none">Official Professional</p>
                    <p className="text-[8px] text-gray-500 dark:text-gray-400 mt-1">Completion 2024</p>
                 </div>
              </div>
           </div>

           <div className="w-full aspect-[4/5] bg-center bg-no-repeat bg-contain rounded-xl drop-shadow-[0_20px_50px_rgba(43,238,108,0.3)] mb-6" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAdzP1oYDLq_tyDfFZ4X8CwSZr1W60iqkcnVWZEzdQjf9dBlMcjtNG1bx2JfgshIqKcVM_fJnRcUzztlmNyGfVY8A3KfcDpnaVN3ZTvaseA498Af4FapE4YSt8-Jp6VkHuB9X-g_xveVyYWODYrz3fPV-1qYshRo7BC22d0JNjO0zPxjWTnrXlmRF3DuqPEO1i-sz93qs8A8ptMnUl25VDz8WrnyBF3--Ndxp0PXuHZPGG457zpNOZvd0-TnPEZSP4kWP_bGRYiqEUG")` }}></div>

           <div className="w-full bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg flex items-center gap-4 border border-primary/20">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                 <span className="material-symbols-outlined text-primary text-3xl">school</span>
              </div>
              <div className="flex-1">
                 <h3 className="text-lg font-bold text-[#111813] dark:text-white leading-tight">Professional Psychotherapist</h3>
                 <p className="text-sm text-gray-500 dark:text-gray-400">Awarded for empathy & care</p>
              </div>
              <button className="bg-primary/20 p-2 rounded-full hover:bg-primary/30 transition-colors">
                 <span className="material-symbols-outlined text-primary">share</span>
              </button>
           </div>
        </div>
      </div>

      <div className="relative z-20 pb-10">
         <div className="flex justify-center -space-x-4 mb-8">
            <div className="w-16 h-16 rounded-full border-4 border-white dark:border-background-dark bg-center bg-cover shadow-lg transform translate-y-4" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAmzI9rrcVEdlWa9Zo0TNxFFDuHAShVKgxOT1LefyRl7GBojVUuiWurpmcXYU0KdiuAWVjGTBrqlQlW64p2uZkwV3RhpKqtrJmS9WjaOjZLYM2ooFjHoaGt52XYZN7zeBmpR4gEW7prOGU4xhqPF1hoiC_FtVz4Ehq6-jY2n9HEQbdRqnFZykK0dfrK8FhWzUrtQXogJaAgqFwyTqNbVvGkCH5XOpisi5w7sbwiWWSMNwqp2H0u6BABsnt9QEqody_mAQRFyWICsYrZ")` }}></div>
            <div className="w-16 h-16 rounded-full border-4 border-white dark:border-background-dark bg-center bg-cover shadow-lg transform -translate-y-2" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCG-NapXmJNNwmhBTg-sQNafolQmXVbOnZouQzves6F9i4B6id6F-KXxihc1Lu9J5UFm3rky7rQzrrkqsc-gHFXFX3G7bAuDHZjro9Qp7nWhSmSFOMLOM4PdsrIFjElWzz0MzIl1yiDfDuVimFpFWTxDFyWYRkg68dIoQtP79QlMKAt0cg9EEvIVpAwBWP2y5GUIMf9HDlYrp2q2diJOxUXE8VSiFMMYHwvCyTjvvHg3CCzUXBfP6YgWOELseJO3k-DCi6RZgvEeGDG")` }}></div>
            <div className="w-20 h-20 rounded-full border-4 border-white dark:border-background-dark bg-center bg-cover shadow-xl z-10" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuABXJy_yurNjppRJQePRUhu3UUQaTRQwTOEPiaV6WB6cCJZwzmqJC385SiEFfLG_aVRULEHHDeNcKQYSfrd1eCZ6wt9GK7lx1IOGY88MyLrKwzEs60yL8Lx5ZqGzDZdRDqS5Y1CF8JdX04UNUKHFAfi88Ii1l15sW7qdwf7kuQkCFipCqRfTI3U6BG6U_BZ0v0Fy9swP9KTPAHdIf_N6dIBTH1DS1GGRruWXMi1mRPg0NAn7p7ShmphCNH2OJmrs1fiT4X8i5VfwY1V")` }}></div>
            <div className="w-16 h-16 rounded-full border-4 border-white dark:border-background-dark bg-center bg-cover shadow-lg transform -translate-y-2" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBkWJZIkiX2lPW-QUICpKEgjZUtB-XFXVRQ2XLFaiwrI4ys4t2OZoQOl7ERcsK7iavKYLtMiQ84u49ocAO0ucjt7U0pXAbvvB1wuZWQGsos374KCzFY-9P4DPExCp3KAHT-Lk_0IZxmX7Amp13s25q9h6u6TKsX5r93KZGALvVuzusWD4m9wThSrvpypxXdd07N4Hh_TWD5V7dr7VH71QhcfjbVd9QwqfuO_U9qVCku5qKxt4uH41KoK60r-BZKsOpKsQ_Qv6U2fobM")` }}></div>
            <div className="w-16 h-16 rounded-full border-4 border-white dark:border-background-dark bg-center bg-cover shadow-lg transform translate-y-4" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuC9ljn47I9Le25_fHnE96YbihyVy2MRRyW30amejGeXzu1Mk7BOP277ZEA5AxvfKICLTPNV10t_XDZYDlBuB58EGXMzmq7gYAEKellRtAxeKdMyyYd4yvacTHRuF8W1cxvQUWVDHY5mTf25YvJo7KKti2sVaWFLx6QXNstxYQrVkh_6i5kf9gqwNCiQP5Q-k4ezDbicDNd0epH9cjC4MawoHz97hu9F1ov8Yh8jJRGgt47ILxzblkFn_xmfuX2ABuTRaIxY7kvf1FR9")` }}></div>
         </div>

         <div className="px-6">
           <button onClick={onNext} className="w-full bg-primary hover:bg-[#25cc5c] text-[#112216] text-xl font-extrabold py-5 rounded-full shadow-[0_8px_0_rgb(34,180,82)] active:shadow-none active:translate-y-2 transition-all flex items-center justify-center gap-3">
              <span className="truncate">Visit My Master Office</span>
              <span className="material-symbols-outlined font-bold">arrow_forward</span>
           </button>
           <p className="text-center text-gray-500 dark:text-gray-400 mt-6 text-xs font-medium uppercase tracking-widest">Your journey continues</p>
         </div>
      </div>
    </div>
  );
}
