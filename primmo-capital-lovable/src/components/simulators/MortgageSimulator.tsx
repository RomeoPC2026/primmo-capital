import React, { useState, useEffect, useMemo } from 'react';
import { Calculator, Info, Mail, Phone, User, CheckCircle2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import Button from '../Button';

const MortgageSimulator: React.FC = () => {
  const [amount, setAmount] = useState<number>(200000);
  const [duration, setDuration] = useState<number>(20);
  const [insuranceRate, setInsuranceRate] = useState<number>(0.36);
  const [showForm, setShowForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Interest rate grid from PDF
  const interestRate = useMemo(() => {
    if (duration <= 10) return 3.10;
    if (duration <= 15) return 3.30;
    if (duration <= 20) return 3.50;
    if (duration <= 25) return 3.65;
    return 3.80;
  }, [duration]);

  const results = useMemo(() => {
    const t = (interestRate / 100) / 12;
    const n = duration * 12;
    const C = amount;
    
    // M = C * [t(1+t)^n] / [(1+t)^n - 1]
    const monthlyPaymentExclIns = (C * t * Math.pow(1 + t, n)) / (Math.pow(1 + t, n) - 1);
    const monthlyInsurance = (C * (insuranceRate / 100)) / 12;
    const totalMonthly = monthlyPaymentExclIns + monthlyInsurance;
    const totalCostCredit = (monthlyPaymentExclIns * n) - C;
    const totalInsurance = monthlyInsurance * n;

    return {
      totalMonthly: Math.round(totalMonthly),
      monthlyInsurance: Math.round(monthlyInsurance),
      totalCostCredit: Math.round(totalCostCredit),
      totalInsurance: Math.round(totalInsurance)
    };
  }, [amount, duration, interestRate, insuranceRate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-beige text-center animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={40} />
        </div>
        <h3 className="text-2xl font-bold text-navy mb-4">Demande envoyée !</h3>
        <p className="text-lightGray mb-8">Un conseiller Primmo Capital vous rappellera sous 24h pour affiner votre projet.</p>
        <Button onClick={() => setIsSubmitted(false)} variant="outline">Nouvelle simulation</Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      {/* Inputs */}
      <div className="space-y-8 bg-beige/20 p-8 rounded-2xl border border-beige/50">
        <div>
          <label className="block text-sm font-medium text-lightGray mb-4 flex items-center gap-2">
            Montant du prêt (€)
            <Info size={14} className="text-navy/40" />
          </label>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full bg-white border border-beige rounded-xl px-4 py-4 text-navy font-bold focus:ring-2 focus:ring-navy focus:border-transparent outline-none transition-all"
              min={10000}
              max={2000000}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-navy font-bold">€</span>
          </div>
          <input
            type="range"
            min={10000}
            max={1000000}
            step={5000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full mt-4 accent-navy"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-lightGray mb-4">
            Durée du prêt ({duration} ans)
          </label>
          <input
            type="range"
            min={5}
            max={30}
            step={1}
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full accent-navy"
          />
          <div className="flex justify-between text-[10px] text-lightGray mt-2 font-bold uppercase tracking-widest">
            <span>5 ans</span>
            <span>30 ans</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-lightGray mb-2">
              Taux d'intérêt (%)
            </label>
            <div className="bg-white border border-beige rounded-xl px-4 py-4 text-navy font-bold opacity-60 cursor-not-allowed">
              {interestRate.toFixed(2)} %
            </div>
            <p className="text-[10px] text-lightGray mt-2 italic">Calculé selon la durée</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-lightGray mb-2">
              Taux d'assurance (%)
            </label>
            <input
              type="number"
              step={0.01}
              value={insuranceRate}
              onChange={(e) => setInsuranceRate(Number(e.target.value))}
              className="w-full bg-white border border-beige rounded-xl px-4 py-4 text-navy font-bold focus:ring-2 focus:ring-navy focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* Results & Form */}
      <div className="space-y-8">
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-beige relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Calculator size={120} />
          </div>
          
          <div className="relative z-10">
            <div className="text-[10px] font-bold text-lightGray uppercase tracking-[0.2em] mb-2">Mensualité totale</div>
            <div className="text-5xl font-bold text-navy mb-8">
              {results.totalMonthly.toLocaleString('fr-FR')} <span className="text-2xl">€/mois</span>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-beige">
              <div>
                <div className="text-[10px] font-bold text-lightGray uppercase tracking-widest mb-1">Dont assurance</div>
                <div className="text-xl font-bold text-navy">{results.monthlyInsurance} €/mois</div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-lightGray uppercase tracking-widest mb-1">Coût total crédit</div>
                <div className="text-xl font-bold text-navy">{results.totalCostCredit.toLocaleString('fr-FR')} €</div>
              </div>
            </div>
          </div>
        </div>

        {!showForm ? (
          <Button 
            onClick={() => setShowForm(true)}
            className="w-full h-16 bg-navy text-white hover:bg-navy/90 !rounded-xl uppercase tracking-[0.2em] text-xs font-bold shadow-lg"
          >
            Être rappelé par un conseiller
          </Button>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-beige space-y-4 animate-in slide-in-from-top-4 duration-500">
            <h4 className="font-bold text-navy mb-4">Finalisez votre étude gratuite</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-lightGray" />
                <input required placeholder="Nom" className="w-full pl-12 pr-4 py-3 bg-beige/20 border border-beige rounded-lg text-sm outline-none focus:border-navy" />
              </div>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-lightGray" />
                <input required placeholder="Prénom" className="w-full pl-12 pr-4 py-3 bg-beige/20 border border-beige rounded-lg text-sm outline-none focus:border-navy" />
              </div>
            </div>
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-lightGray" />
              <input required type="email" placeholder="Email" className="w-full pl-12 pr-4 py-3 bg-beige/20 border border-beige rounded-lg text-sm outline-none focus:border-navy" />
            </div>
            <div className="relative">
              <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-lightGray" />
              <input required type="tel" placeholder="Téléphone" className="w-full pl-12 pr-4 py-3 bg-beige/20 border border-beige rounded-lg text-sm outline-none focus:border-navy" />
            </div>
            <div className="flex items-start gap-3 pt-2">
              <input required type="checkbox" id="rgpd" className="mt-1 accent-navy" />
              <label htmlFor="rgpd" className="text-[10px] text-lightGray leading-relaxed">
                J'accepte la politique de confidentialité. Mes données sont traitées uniquement pour ma demande.
              </label>
            </div>
            <Button type="submit" className="w-full bg-navy text-white !rounded-lg h-12 uppercase tracking-widest text-[10px]">
              Valider ma demande
            </Button>
            <p className="text-[9px] text-center text-lightGray italic">Estimation indicative non contractuelle.</p>
          </form>
        )}
      </div>
    </div>
  );
};

export default MortgageSimulator;
