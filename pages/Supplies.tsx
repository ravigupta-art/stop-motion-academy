import React from 'react';
import { SupplyItem, Language } from '../types';
import { Pen, Box, Scroll, Layers, Camera, Lamp, Laptop, Check } from 'lucide-react';

interface SuppliesProps {
  supplies: SupplyItem[];
  setSupplies: React.Dispatch<React.SetStateAction<SupplyItem[]>>;
  lang: Language;
}

const IconMap: Record<string, React.ReactNode> = {
  'pencil': <Pen size={32} />,
  'box': <Box size={32} />,
  'scroll': <Scroll size={32} />,
  'layers': <Layers size={32} />,
  'camera-mount': <div className="border-2 border-current rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold">^</div>,
  'camera': <Camera size={32} />,
  'lamp': <Lamp size={32} />,
  'laptop': <Laptop size={32} />,
};

export const Supplies: React.FC<SuppliesProps> = ({ supplies, setSupplies, lang }) => {
  
  const toggleItem = (id: string) => {
    setSupplies(prev => prev.map(item => item.id === id ? { ...item, hasItem: !item.hasItem } : item));
  };

  const progress = Math.round((supplies.filter(s => s.hasItem).length / supplies.length) * 100);

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
       <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-display font-bold">{lang === Language.EN ? 'Workshop Supplies' : 'कार्यशाला सामग्री'}</h2>
            <p className="text-gray-500">{lang === Language.EN ? 'Gather these items before Day 1' : 'दिन 1 से पहले इन वस्तुओं को इकट्ठा करें'}</p>
          </div>
          <div className="text-right">
             <div className="text-2xl font-display font-bold text-primary">{progress}%</div>
             <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Ready</div>
          </div>
       </div>

       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {supplies.map((item) => (
             <button 
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className={`relative p-6 rounded-2xl border-2 flex flex-col items-center justify-center text-center gap-4 transition-all duration-200 aspect-square
                  ${item.hasItem 
                    ? 'bg-green-50 border-green-500 text-green-700 shadow-none' 
                    : 'bg-surface border-outline hover:border-secondary hover:shadow-pastel-sm'
                  }
                `}
             >
                <div className={`p-4 rounded-full ${item.hasItem ? 'bg-green-200' : 'bg-gray-100 text-gray-600'}`}>
                   {IconMap[item.icon]}
                </div>
                <span className="font-bold">{lang === Language.EN ? item.name : item.nameHi}</span>
                
                {item.hasItem && (
                   <div className="absolute top-3 right-3 bg-green-500 text-white rounded-full p-1">
                      <Check size={12} strokeWidth={4} />
                   </div>
                )}
             </button>
          ))}
       </div>
    </div>
  );
};