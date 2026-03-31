import React, { useState, useMemo } from 'react';
import { ChevronRight, ChevronLeft, Home, Building2, MapPin, Users, Wallet, TrendingUp, CheckCircle2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import Button from '../Button';

const BudgetSimulator: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    age: 35,
    isTenant: true,
    notaryFeesOffered: false,
    annualIncome: 45000,
    rfr: 40000,
    debtRatio: 33,
    housingType: 'apartment',
    zone: 'A',
    householdSize: 2,
    currentLoans: 0,
    desiredDuration: 20,
    interestRate: 3.5,
    apport: 20000
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const results = useMemo(() => {
    // Simplified logic based on PDF
    const monthlyNet = formData.annualIncome / 12;
    const capacityMonthly = (monthlyNet * (formData.debtRatio / 100)) - formData.currentLoans;
    
    // PTZ % based on zone
    let ptzPercent = 0.4; // Default
    if (formData.zone === 'A' || formData.zone === 'A bis') ptzPercent = 0.5;
    if (formData.zone === 'B1') ptzPercent = 0.4;
    if (formData.zone === 'B2' || formData.zone === 'C') ptzPercent = 0.4;

    // Simplified budget calculation
    // Capacity * 12 * duration * (roughly interest factor)
    const loanFactor = (1 - Math.pow(1 + (formData.interestRate/100/12), -formData.desiredDuration * 12)) / (formData.interestRate/100/12);
    const maxLoan = capacityMonthly * loanFactor;
    
    const budgetNew = maxLoan + formData.apport;
    const ptzAmount = formData.isTenant ? budgetNew * ptzPercent : 0;
    
    const notaryFeesNew = formData.notaryFeesOffered ? 0 : budgetNew * 0.025;
    const notaryFeesOld = budgetNew * 0.075;

    return {
      budgetNew: Math.round(budgetNew + ptzAmount),
      budgetOld: Math.round(budgetNew),
      ptzAmount: Math.round(ptzAmount),
      monthlyPayment: Math.round(capacityMonthly),
      notaryFeesNew: Math.round(notaryFeesNew),
      notaryFeesOld: Math.round(notaryFeesOld),
      economy: Math.round(notaryFeesOld - notaryFeesNew + ptzAmount)
    };
  }, [formData]);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Progress Bar */}
      <div className="flex justify-between mb-12 relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-beige -translate-y-1/2 z-0"></div>
        {[1, 2, 3, 4].map((s) => (
          <div 
            key={s} 
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm relative z-10 transition-all duration-500",
              step >= s ? "bg-navy text-white" : "bg-white text-navy border-2 border-beige"
            )}
          >
            {step > s ? <CheckCircle2 size={20} /> : s}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-2xl border border-beige overflow-hidden min-h-[500px] flex flex-col">
        {/* Step 1: Situation */}
        {step === 1 && (
          <div className="p-8 md:p-12 space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-beige/30 rounded-2xl flex items-center justify-center text-navy"><Wallet /></div>
              <div>
                <h3 className="text-2xl font-bold text-navy">Votre situation personnelle</h3>
                <p className="text-sm text-lightGray">Commençons par mieux vous connaître.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="block text-sm font-bold text-navy uppercase tracking-widest">Âge moyen des emprunteurs</label>
                <input 
                  type="number" 
                  value={formData.age}
                  onChange={e => setFormData({...formData, age: Number(e.target.value)})}
                  className="w-full bg-beige/20 border border-beige rounded-xl px-4 py-4 focus:ring-2 focus:ring-navy outline-none" 
                />
              </div>
              <div className="space-y-4">
                <label className="block text-sm font-bold text-navy uppercase tracking-widest">Revenu annuel net (€)</label>
                <input 
                  type="number" 
                  value={formData.annualIncome}
                  onChange={e => setFormData({...formData, annualIncome: Number(e.target.value)})}
                  className="w-full bg-beige/20 border border-beige rounded-xl px-4 py-4 focus:ring-2 focus:ring-navy outline-none" 
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-8">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setFormData({...formData, isTenant: !formData.isTenant})}
                  className={cn("w-12 h-6 rounded-full relative transition-colors", formData.isTenant ? "bg-navy" : "bg-beige")}
                >
                  <div className={cn("absolute top-1 w-4 h-4 bg-white rounded-full transition-all", formData.isTenant ? "left-7" : "left-1")}></div>
                </button>
                <span className="text-sm font-bold text-navy">Locataire depuis +2 ans ?</span>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setFormData({...formData, notaryFeesOffered: !formData.notaryFeesOffered})}
                  className={cn("w-12 h-6 rounded-full relative transition-colors", formData.notaryFeesOffered ? "bg-navy" : "bg-beige")}
                >
                  <div className={cn("absolute top-1 w-4 h-4 bg-white rounded-full transition-all", formData.notaryFeesOffered ? "left-7" : "left-1")}></div>
                </button>
                <span className="text-sm font-bold text-navy">Frais de notaire offerts ?</span>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-bold text-navy uppercase tracking-widest">Taux d'endettement souhaité</label>
              <div className="flex gap-4">
                {[30, 33, 35, 38].map(r => (
                  <button 
                    key={r}
                    onClick={() => setFormData({...formData, debtRatio: r})}
                    className={cn(
                      "flex-1 py-3 rounded-xl font-bold border-2 transition-all",
                      formData.debtRatio === r ? "bg-navy text-white border-navy" : "bg-white text-navy border-beige hover:border-navy/30"
                    )}
                  >
                    {r}%
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Housing */}
        {step === 2 && (
          <div className="p-8 md:p-12 space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-beige/30 rounded-2xl flex items-center justify-center text-navy"><Home /></div>
              <div>
                <h3 className="text-2xl font-bold text-navy">Votre futur logement</h3>
                <p className="text-sm text-lightGray">Où souhaitez-vous habiter ?</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="block text-sm font-bold text-navy uppercase tracking-widest">Type de logement</label>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setFormData({...formData, housingType: 'apartment'})}
                    className={cn(
                      "flex-1 p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all",
                      formData.housingType === 'apartment' ? "bg-navy text-white border-navy" : "bg-white text-navy border-beige hover:border-navy/30"
                    )}
                  >
                    <Building2 />
                    <span className="font-bold">Appartement</span>
                  </button>
                  <button 
                    onClick={() => setFormData({...formData, housingType: 'house'})}
                    className={cn(
                      "flex-1 p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all",
                      formData.housingType === 'house' ? "bg-navy text-white border-navy" : "bg-white text-navy border-beige hover:border-navy/30"
                    )}
                  >
                    <Home />
                    <span className="font-bold">Maison</span>
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-bold text-navy uppercase tracking-widest">Localisation (Zone PTZ)</label>
                <select 
                  value={formData.zone}
                  onChange={e => setFormData({...formData, zone: e.target.value})}
                  className="w-full bg-beige/20 border border-beige rounded-xl px-4 py-4 focus:ring-2 focus:ring-navy outline-none appearance-none"
                >
                  <option value="A bis">Zone A bis (Paris et proche banlieue)</option>
                  <option value="A">Zone A (Grandes agglomérations)</option>
                  <option value="B1">Zone B1 (Villes de +250k hab.)</option>
                  <option value="B2">Zone B2 (Villes moyennes)</option>
                  <option value="C">Zone C (Reste du territoire)</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-bold text-navy uppercase tracking-widest">Nombre de personnes dans le foyer</label>
              <div className="flex items-center gap-6">
                <button onClick={() => setFormData({...formData, householdSize: Math.max(1, formData.householdSize - 1)})} className="w-12 h-12 bg-beige rounded-full flex items-center justify-center text-navy font-bold text-xl">-</button>
                <span className="text-3xl font-bold text-navy">{formData.householdSize}</span>
                <button onClick={() => setFormData({...formData, householdSize: Math.min(10, formData.householdSize + 1)})} className="w-12 h-12 bg-beige rounded-full flex items-center justify-center text-navy font-bold text-xl">+</button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Loan */}
        {step === 3 && (
          <div className="p-8 md:p-12 space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-beige/30 rounded-2xl flex items-center justify-center text-navy"><TrendingUp /></div>
              <div>
                <h3 className="text-2xl font-bold text-navy">Votre prêt</h3>
                <p className="text-sm text-lightGray">Dernière étape avant vos résultats.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="block text-sm font-bold text-navy uppercase tracking-widest">Mensualités de crédits en cours (€)</label>
                <input 
                  type="number" 
                  value={formData.currentLoans}
                  onChange={e => setFormData({...formData, currentLoans: Number(e.target.value)})}
                  className="w-full bg-beige/20 border border-beige rounded-xl px-4 py-4 focus:ring-2 focus:ring-navy outline-none" 
                />
              </div>
              <div className="space-y-4">
                <label className="block text-sm font-bold text-navy uppercase tracking-widest">Apport personnel (€)</label>
                <input 
                  type="number" 
                  value={formData.apport}
                  onChange={e => setFormData({...formData, apport: Number(e.target.value)})}
                  className="w-full bg-beige/20 border border-beige rounded-xl px-4 py-4 focus:ring-2 focus:ring-navy outline-none" 
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-bold text-navy uppercase tracking-widest">Durée souhaitée ({formData.desiredDuration} ans)</label>
              <input 
                type="range" 
                min={5} 
                max={25} 
                value={formData.desiredDuration}
                onChange={e => setFormData({...formData, desiredDuration: Number(e.target.value)})}
                className="w-full accent-navy" 
              />
            </div>

            <Button onClick={nextStep} className="w-full h-16 bg-navy text-white !rounded-xl uppercase tracking-widest font-bold shadow-xl">
              Calculer mon budget
            </Button>
          </div>
        )}

        {/* Step 4: Results */}
        {step === 4 && (
          <div className="p-8 md:p-12 space-y-12 animate-in fade-in zoom-in duration-500">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-navy mb-2">Votre capacité d'achat</h3>
              <p className="text-lightGray">Voici le comparatif entre le neuf et l'ancien pour votre projet.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Neuf */}
              <div className="bg-navy rounded-3xl p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 bg-beige text-navy font-bold text-[10px] uppercase tracking-widest rounded-bl-xl">Conseillé</div>
                <h4 className="text-xl font-bold mb-8 flex items-center gap-2">Immobilier Neuf <span className="text-beige text-xs font-normal">(avec PTZ)</span></h4>
                
                <div className="space-y-6">
                  <div>
                    <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Budget maximum d'achat</div>
                    <div className="text-4xl font-bold text-beige">{results.budgetNew.toLocaleString('fr-FR')} €</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                    <div>
                      <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">PTZ Obtenu</div>
                      <div className="text-lg font-bold">{results.ptzAmount.toLocaleString('fr-FR')} €</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Frais de notaire</div>
                      <div className="text-lg font-bold">{results.notaryFeesNew.toLocaleString('fr-FR')} €</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ancien */}
              <div className="bg-white border-2 border-beige rounded-3xl p-8 text-navy">
                <h4 className="text-xl font-bold mb-8">Immobilier Ancien</h4>
                
                <div className="space-y-6">
                  <div>
                    <div className="text-[10px] font-bold text-lightGray uppercase tracking-widest mb-1">Budget maximum d'achat</div>
                    <div className="text-4xl font-bold">{results.budgetOld.toLocaleString('fr-FR')} €</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-beige">
                    <div>
                      <div className="text-[10px] font-bold text-lightGray uppercase tracking-widest mb-1">PTZ Obtenu</div>
                      <div className="text-lg font-bold">0 €</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-lightGray uppercase tracking-widest mb-1">Frais de notaire</div>
                      <div className="text-lg font-bold">{results.notaryFeesOld.toLocaleString('fr-FR')} €</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-beige/30 p-8 rounded-2xl border border-beige text-center">
              <div className="text-navy font-bold text-2xl mb-2">Économie réalisée : <span className="text-navy">{results.economy.toLocaleString('fr-FR')} €</span></div>
              <p className="text-sm text-lightGray">Grâce au PTZ et aux frais de notaire réduits, vous gagnez en pouvoir d'achat !</p>
            </div>

            <div className="flex justify-center">
              <Button to="/contact" className="bg-navy text-white px-12 h-14 uppercase tracking-widest text-xs font-bold">
                Affiner avec un conseiller
              </Button>
            </div>
          </div>
        )}

        {/* Footer Navigation */}
        {step < 4 && (
          <div className="mt-auto p-8 border-t border-beige flex justify-between items-center bg-gray-50/50">
            <button 
              onClick={prevStep}
              disabled={step === 1}
              className={cn("flex items-center gap-2 font-bold text-navy transition-opacity", step === 1 ? "opacity-0" : "opacity-100")}
            >
              <ChevronLeft size={20} /> Retour
            </button>
            {step < 3 && (
              <button 
                onClick={nextStep}
                className="bg-navy text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-navy/90 transition-colors"
              >
                Suivant <ChevronRight size={20} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BudgetSimulator;
