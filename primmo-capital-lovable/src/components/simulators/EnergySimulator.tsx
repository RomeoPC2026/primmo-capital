import React, { useState, useMemo } from 'react';
import { Zap, Flame, Info, ArrowRightLeft, TrendingDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import Button from '../Button';

interface PropertyState {
  surface: number;
  dpe: string;
  source: 'elec' | 'gas';
}

const EnergySimulator: React.FC = () => {
  const [prop1, setProp1] = useState<PropertyState>({ surface: 70, dpe: 'B', source: 'elec' });
  const [prop2, setProp2] = useState<PropertyState>({ surface: 70, dpe: 'G', source: 'elec' });

  const dpeData: Record<string, number> = {
    'A': 50, 'B': 90, 'C': 145, 'D': 215, 'E': 290, 'F': 375, 'G': 450
  };

  const dpeColors: Record<string, string> = {
    'A': 'bg-[#1a9641]', 'B': 'bg-[#52b153]', 'C': 'bg-[#a6d96a]', 
    'D': 'bg-[#ffffb2]', 'E': 'bg-[#fdae61]', 'F': 'bg-[#f46d43]', 'G': 'bg-[#d73027]'
  };

  const calculateBill = (prop: PropertyState) => {
    const kwhPerM2 = dpeData[prop.dpe];
    const annualConso = prop.surface * kwhPerM2;
    const priceKwh = prop.source === 'elec' ? 0.2270 : 0.1390;
    
    // Subscription simplified
    let monthlyAbo = 0;
    if (prop.source === 'elec') {
      if (prop.surface < 50) monthlyAbo = 11;
      else if (prop.surface < 100) monthlyAbo = 16;
      else monthlyAbo = 22;
    } else {
      monthlyAbo = 17;
    }

    const annualCost = (annualConso * priceKwh) + (monthlyAbo * 12);
    return {
      monthly: Math.round(annualCost / 12),
      annual: Math.round(annualCost)
    };
  };

  const results1 = useMemo(() => calculateBill(prop1), [prop1]);
  const results2 = useMemo(() => calculateBill(prop2), [prop2]);

  const diffMonthly = Math.abs(results1.monthly - results2.monthly);
  const diffAnnual = Math.abs(results1.annual - results2.annual);
  const capacityGain = diffMonthly * 200;

  const PropertyCard = ({ state, setState, title, isCheaper }: { state: PropertyState, setState: React.Dispatch<React.SetStateAction<PropertyState>>, title: string, isCheaper: boolean }) => (
    <div className={cn(
      "bg-white p-8 rounded-3xl border-2 transition-all duration-500 flex flex-col h-full",
      isCheaper ? "border-emerald-500 shadow-xl shadow-emerald-500/5" : "border-beige"
    )}>
      <div className="flex justify-between items-start mb-8">
        <h4 className="text-xl font-bold text-navy">{title}</h4>
        {isCheaper && <span className="bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">Plus économique</span>}
      </div>

      <div className="space-y-8 flex-grow">
        <div>
          <label className="block text-[10px] font-bold text-lightGray uppercase tracking-widest mb-4">Surface ({state.surface} m²)</label>
          <input 
            type="range" min={10} max={500} value={state.surface} 
            onChange={e => setState({...state, surface: Number(e.target.value)})}
            className="w-full accent-navy"
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-lightGray uppercase tracking-widest mb-4">Classe DPE</label>
          <div className="flex gap-1">
            {Object.keys(dpeData).map(letter => (
              <button
                key={letter}
                onClick={() => setState({...state, dpe: letter})}
                className={cn(
                  "flex-1 h-12 rounded font-bold transition-all flex items-center justify-center border-2",
                  state.dpe === letter ? "border-navy scale-110 z-10" : "border-transparent opacity-40 hover:opacity-100",
                  dpeColors[letter],
                  ['D', 'E'].includes(letter) ? "text-navy" : "text-white"
                )}
              >
                {letter}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-lightGray uppercase tracking-widest mb-4">Source d'énergie</label>
          <div className="flex gap-4">
            <button 
              onClick={() => setState({...state, source: 'elec'})}
              className={cn(
                "flex-1 py-4 rounded-xl border-2 font-bold flex items-center justify-center gap-2 transition-all",
                state.source === 'elec' ? "bg-navy text-white border-navy" : "bg-white text-navy border-beige"
              )}
            >
              <Zap size={18} /> Électricité
            </button>
            <button 
              onClick={() => setState({...state, source: 'gas'})}
              className={cn(
                "flex-1 py-4 rounded-xl border-2 font-bold flex items-center justify-center gap-2 transition-all",
                state.source === 'gas' ? "bg-navy text-white border-navy" : "bg-white text-navy border-beige"
              )}
            >
              <Flame size={18} /> Gaz
            </button>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-beige text-center">
        <div className="text-[10px] font-bold text-lightGray uppercase tracking-widest mb-1">Facture estimée</div>
        <div className="text-4xl font-bold text-navy">{calculateBill(state).monthly} €<span className="text-sm">/mois</span></div>
        <div className="text-xs text-lightGray mt-1">{calculateBill(state).annual} €/an</div>
      </div>
    </div>
  );

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <PropertyCard state={prop1} setState={setProp1} title="Logement A" isCheaper={results1.monthly < results2.monthly} />
        <PropertyCard state={prop2} setState={setProp2} title="Logement B" isCheaper={results2.monthly < results1.monthly} />
      </div>

      <div className="bg-navy rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12">
          <TrendingDown size={200} />
        </div>
        
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-6">L'impact sur votre budget</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-beige rounded-full flex items-center justify-center text-navy font-bold">1</div>
                <p className="text-beige/80">Différence mensuelle : <span className="text-white font-bold">{diffMonthly} €</span></p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-beige rounded-full flex items-center justify-center text-navy font-bold">2</div>
                <p className="text-beige/80">Économie annuelle : <span className="text-white font-bold">{diffAnnual} €</span></p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 text-center">
            <div className="text-[10px] font-bold text-beige uppercase tracking-[0.2em] mb-4">Capacité d'emprunt supplémentaire</div>
            <div className="text-5xl font-bold text-beige mb-4">+{capacityGain.toLocaleString('fr-FR')} €</div>
            <p className="text-xs text-white/60 leading-relaxed">
              Cette économie de {diffMonthly} €/mois représente environ {capacityGain.toLocaleString('fr-FR')} € de budget d'emprunt supplémentaire sur 25 ans.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <Button to="/contact" className="bg-beige text-navy hover:bg-white !rounded-xl px-12 h-16 uppercase tracking-widest text-xs font-bold shadow-xl">
          Parler à un expert DPE
        </Button>
      </div>
    </div>
  );
};

export default EnergySimulator;
