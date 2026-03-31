import React, { useState } from 'react';
import { Calculator, Wallet, Zap } from 'lucide-react';
import { cn } from '../lib/utils';
import MortgageSimulator from './simulators/MortgageSimulator';
import BudgetSimulator from './simulators/BudgetSimulator';
import EnergySimulator from './simulators/EnergySimulator';

const SimulatorsContainer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'mortgage' | 'budget' | 'energy'>('mortgage');

  const tabs = [
    { id: 'mortgage', label: 'Mensualités', icon: Calculator, desc: 'Calculez vos mensualités de crédit' },
    { id: 'budget', label: 'Budget Neuf', icon: Wallet, desc: 'Simulez votre budget avec PTZ' },
    { id: 'energy', label: 'Énergies', icon: Zap, desc: 'Comparez vos factures énergétiques' }
  ] as const;

  return (
    <div className="w-full">
      {/* Tabs Navigation */}
      <div className="flex flex-col md:flex-row gap-4 mb-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex-1 p-6 rounded-2xl border-2 text-left transition-all duration-300 group",
                isActive 
                  ? "bg-navy border-navy text-white shadow-xl shadow-navy/10" 
                  : "bg-white border-beige text-navy hover:border-navy/30"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors",
                isActive ? "bg-beige text-navy" : "bg-beige/30 text-navy group-hover:bg-navy group-hover:text-white"
              )}>
                <Icon size={24} />
              </div>
              <div className="font-bold text-lg mb-1">{tab.label}</div>
              <div className={cn("text-xs", isActive ? "text-white/60" : "text-lightGray")}>{tab.desc}</div>
            </button>
          );
        })}
      </div>

      {/* Simulator Content */}
      <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
        {activeTab === 'mortgage' && <MortgageSimulator />}
        {activeTab === 'budget' && <BudgetSimulator />}
        {activeTab === 'energy' && <EnergySimulator />}
      </div>
    </div>
  );
};

export default SimulatorsContainer;
