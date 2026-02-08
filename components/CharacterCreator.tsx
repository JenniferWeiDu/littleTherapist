import React, { useState } from 'react';

interface CharacterCreatorProps {
  onConfirm: (name: string, skin: string, outfit: string, face: string) => void;
  initialName: string;
}

const SKIN_TONES = [
  '#ffe0bd', '#efd1bd', '#eac08d', '#9c7248', '#d1a3a4', '#634729', '#4b3524'
];

const OUTFITS = [
  { id: 'hoodie', name: 'DOTTY HOODIE', icon: 'apparel', color: 'bg-blue-400' },
  { id: 'dashiki', name: 'DASHIKI', icon: 'temple_hindu', color: 'bg-amber-500' },
  { id: 'overalls', name: 'DENIM OVERALLS', icon: 'construction', color: 'bg-indigo-400' },
  { id: 'kurta', name: 'SILK KURTA', icon: 'styler', color: 'bg-rose-400' },
  { id: 'tunic', name: 'LINEN TUNIC', icon: 'apparel', color: 'bg-emerald-500' },
  { id: 'star', name: 'STAR HOODIE', icon: 'smart_toy', color: 'bg-purple-500' },
];

const FACE_SHAPES = [
  { id: 'round', name: 'Round', radius: '50%' },
  { id: 'oval', name: 'Oval', radius: '40% 40% 50% 50%' },
  { id: 'square', name: 'Square', radius: '25%' },
  { id: 'soft', name: 'Soft', radius: '45% 45% 20% 20%' },
  { id: 'long', name: 'Long', radius: '30% 30% 40% 40%' },
];

type Tab = 'face' | 'skin' | 'hair' | 'outfit' | 'items';

export default function CharacterCreator({ onConfirm, initialName }: CharacterCreatorProps) {
  const [activeTab, setActiveTab] = useState<Tab>('skin');
  const [name, setName] = useState(initialName);
  const [skinTone, setSkinTone] = useState('#eac08d');
  const [outfit, setOutfit] = useState('hoodie');
  const [faceShape, setFaceShape] = useState('oval');

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#0a140d]">
      {/* Header */}
      <header className="flex items-center p-4 pt-6 pb-2 justify-between sticky top-0 z-10 bg-white dark:bg-[#0a140d]">
        <button className="text-[#111813] dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-[#111813] dark:text-white text-xl font-bold leading-tight tracking-tight flex-1 text-center pr-10">
          Character Creator
        </h2>
      </header>

      <main className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="px-4 py-2">
          {/* Avatar Preview */}
          <div className="relative w-full aspect-[4/5] bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden rounded-xl border-4 border-primary/20 bg-[#e8f5ed] dark:bg-[#1a2e21]" 
               style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAQmkXvJlHPyGK3UCp0d_pHDEuabjYPXluzTDrO9cMHVT0i2nbWnTCh8IXs11HemP_gF8q1ln0HlICKHSkdQljProBeKe1Cy-YyZ534rbh0P2kqhSwgFRZGBnmWqYCr-ogmnBDCrKZ6c03jNzBu07lm6k77s8PD54Pk1wBhPoDxr50oTmd9JeJX3D5g2Ti9YZKGMeQ4w2jSi_qlXKFWAS2b_ZNKeXnE0y2vJHXx75w-EHdW2qk4uwyR30W4ubAlUurFpC4TGF71aOm3")` }}>
            
            <div className="absolute inset-0 flex items-end justify-center">
              <img 
                alt="Avatar" 
                className="w-[70%] h-auto mb-[-20px] object-contain drop-shadow-2xl transition-all duration-300" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtwHaixbH05HGKkgUBCIh8NySwPTjuPpfcP1-5xtKFthRoxi1tIwC9FTuBOQhyOJfpWCmD4YJUB0YsQXiHf_xbr9X6b0r3iYw036AAZvACPZ3ihu3U8PwrKIJReqLb4gdK1vwd4pp6LMnXBgnkuNhfRnjzvjyAJS7GTee8He58Cx1u80wfrgMIn4bR_A4uN-UCWyYA5QRnREI0doKpHBx1I3V8xGB_zMHZlcZbOL9YzXqs231ScC1UwuN4FkvCRiRF2HJpsZh0skUQ"
                style={{ 
                  filter: activeTab === 'skin' ? `sepia(0.2) hue-rotate(${SKIN_TONES.indexOf(skinTone) * 10}deg)` : 'none'
                }}
              />
            </div>

            <div className="absolute bottom-4 left-4 right-4 bg-white/80 dark:bg-black/40 backdrop-blur-md rounded-full p-3 flex items-center gap-3 border border-white/20">
              <div className="bg-primary/20 p-2 rounded-full">
                <span className="material-symbols-outlined text-primary">edit</span>
              </div>
              <input 
                className="w-full bg-transparent border-none focus:ring-0 text-[#111813] dark:text-white font-bold placeholder:text-gray-500" 
                placeholder="What's your name?" 
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="mt-4">
          {/* Tabs */}
          <div className="flex border-b border-gray-100 dark:border-gray-800 px-4 justify-between sticky top-0 bg-white dark:bg-[#0a140d] z-10 overflow-x-auto no-scrollbar">
            {[
               { id: 'face', icon: 'face_6', label: 'Face' },
               { id: 'skin', icon: 'palette', label: 'Skin' },
               { id: 'hair', icon: 'content_cut', label: 'Hair' },
               { id: 'outfit', icon: 'checkroom', label: 'Outfit' },
               { id: 'items', icon: 'eyeglasses', label: 'Items' }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`flex flex-col items-center justify-center border-b-[4px] gap-1 pb-3 pt-4 min-w-[60px] flex-1 transition-colors ${
                  activeTab === tab.id 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-gray-400 hover:text-primary'
                }`}
              >
                <span className="material-symbols-outlined text-2xl">{tab.icon}</span>
                <p className="text-[10px] font-bold uppercase tracking-wider">{tab.label}</p>
              </button>
            ))}
          </div>

          <div className="p-6">
            {/* Skin Tab */}
            {activeTab === 'skin' && (
              <div className="animate-fade-in">
                <p className="text-gray-500 dark:text-gray-400 text-sm font-semibold mb-4 uppercase tracking-widest">Select Tone</p>
                <div className="grid grid-cols-4 gap-6 pb-20">
                  {SKIN_TONES.map((tone) => (
                    <label key={tone} className="relative flex flex-col items-center cursor-pointer group">
                      <div 
                        className={`size-16 rounded-full border-4 border-white dark:border-gray-800 shadow-md transition-all overflow-hidden ${skinTone === tone ? 'ring-2 ring-primary scale-110' : 'hover:scale-105'}`}
                        style={{ backgroundColor: tone }}
                        onClick={() => setSkinTone(tone)}
                      >
                         {skinTone === tone && (
                           <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                             <span className="material-symbols-outlined text-white text-3xl drop-shadow-md">check</span>
                           </div>
                         )}
                      </div>
                    </label>
                  ))}
                  <div className="size-16 rounded-full border-4 border-white dark:border-gray-800 shadow-md bg-gray-100 flex items-center justify-center">
                    <span className="material-symbols-outlined text-gray-400">add</span>
                  </div>
                </div>
              </div>
            )}

            {/* Face Tab */}
            {activeTab === 'face' && (
              <div className="animate-fade-in">
                 <p className="text-gray-500 dark:text-gray-400 text-sm font-semibold mb-4 uppercase tracking-widest">Select Shape</p>
                 <div className="grid grid-cols-3 gap-6 pb-20">
                   {FACE_SHAPES.map((shape) => (
                     <div key={shape.id} onClick={() => setFaceShape(shape.id)} className="flex flex-col items-center cursor-pointer">
                       <div 
                         className={`w-full aspect-square bg-[#eac08d] border-4 border-white dark:border-gray-800 shadow-md flex items-center justify-center transition-all ${faceShape === shape.id ? 'ring-2 ring-primary scale-105' : ''}`}
                         style={{ borderRadius: shape.radius }}
                       >
                         {faceShape === shape.id && <span className="material-symbols-outlined text-white/50">done</span>}
                       </div>
                       <span className={`mt-2 text-xs font-bold uppercase ${faceShape === shape.id ? 'text-primary' : 'text-gray-500'}`}>{shape.name}</span>
                     </div>
                   ))}
                 </div>
              </div>
            )}

            {/* Outfit Tab */}
            {activeTab === 'outfit' && (
              <div className="animate-fade-in">
                <p className="text-gray-500 dark:text-gray-400 text-sm font-semibold mb-4 uppercase tracking-widest">Select Style</p>
                <div className="grid grid-cols-3 gap-4 pb-20">
                  {OUTFITS.map((item) => (
                    <div key={item.id} onClick={() => setOutfit(item.id)} className="flex flex-col items-center cursor-pointer group">
                      <div className={`w-full aspect-square ${item.color} rounded-2xl border-4 border-white dark:border-gray-800 shadow-sm flex items-center justify-center transition-all ${outfit === item.id ? 'ring-2 ring-primary scale-105' : 'hover:scale-105'}`}>
                         <span className="material-symbols-outlined text-white text-3xl">{item.icon}</span>
                      </div>
                      <span className={`mt-2 text-[10px] font-bold text-center ${outfit === item.id ? 'text-primary' : 'text-gray-500'}`}>{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Placeholder for other tabs */}
            {(activeTab === 'hair' || activeTab === 'items') && (
               <div className="text-center py-10 text-gray-400">
                 <span className="material-symbols-outlined text-4xl mb-2">construction</span>
                 <p>More styles coming soon!</p>
               </div>
            )}
          </div>
        </div>
      </main>

      <footer className="p-6 bg-white/80 dark:bg-[#0a140d]/80 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 sticky bottom-0">
        <button 
          onClick={() => onConfirm(name, skinTone, outfit, faceShape)}
          className="w-full bg-primary hover:bg-[#25d360] text-[#102216] font-extrabold text-lg py-4 rounded-full shadow-lg shadow-primary/30 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <span>Confirm Character</span>
          <span className="material-symbols-outlined">auto_awesome</span>
        </button>
        <div className="h-4"></div>
      </footer>
    </div>
  );
}
