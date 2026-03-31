
import React from 'react';
import { KPIS } from '../constants';
import Button from '../components/Button';
import Counter from '../components/Counter';

const About: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-32 bg-navy text-white relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="text-beige font-bold text-[10px] uppercase tracking-[0.4em] mb-6">Notre identité</div>
          <h1 className="text-fluid-h2 font-bold mb-8 max-w-4xl mx-auto leading-tight">
            Accompagner vos projets de vie avec <span className="text-beige italic font-serif">rigueur et passion.</span>
          </h1>
          <p className="text-beige/60 text-lg max-w-2xl mx-auto mb-12">
            Animés par une vision moderne du marché,<br /> nous réinventons le courtage en immobilier neuf pour proposer une expérience transparente, digitale et centrée sur l’humain.
          </p>
          <Button to="/contact" variant="secondary">Rencontrer un conseiller</Button>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 transform translate-x-1/2"></div>
      </section>

      {/* Expertise Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy mb-8">Une expertise à 360°</h2>
              <p className="text-lightGray mb-6 leading-relaxed">
                Primmo Capital n'est pas un simple moteur de recherche de logements. Nous sommes un cabinet de conseil indépendant qui analyse le marché en profondeur pour ne vous proposer que le meilleur.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-beige rounded-xl flex items-center justify-center text-navy font-bold">01</div>
                  <div>
                    <h4 className="font-bold text-navy mb-1">Analyse Patrimoniale</h4>
                    <p className="text-xs text-lightGray">Audit complet de votre situation et définition d'une stratégie sur mesure.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-beige rounded-xl flex items-center justify-center text-navy font-bold">02</div>
                  <div>
                    <h4 className="font-bold text-navy mb-1">Sélection Indépendante</h4>
                    <p className="text-xs text-lightGray">Accès à 90% de l'offre nationale sans aucun lien capitalistique avec les promoteurs.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-beige rounded-xl flex items-center justify-center text-navy font-bold">03</div>
                  <div>
                    <h4 className="font-bold text-navy mb-1">Ingénierie Financière</h4>
                    <p className="text-xs text-lightGray">Optimisation de votre financement et montage de vos dossiers de défiscalisation.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-2xl p-8 aspect-square flex flex-col justify-center items-center text-center">
                <div className="text-navy font-bold text-4xl mb-2">
                  <Counter value={KPIS[0].value} />
                </div>
                <div className="text-[10px] font-bold text-lightGray uppercase tracking-widest">{KPIS[0].label}</div>
              </div>
              <div className="bg-navy text-white rounded-2xl p-8 aspect-square flex flex-col justify-center items-center text-center transform translate-y-12">
                <div className="text-beige font-bold text-4xl mb-2">
                  <Counter value={KPIS[1].value} />
                </div>
                <div className="text-[10px] font-bold text-beige/40 uppercase tracking-widest">{KPIS[1].label}</div>
              </div>
              <div className="bg-beige text-navy rounded-2xl p-8 aspect-square flex flex-col justify-center items-center text-center">
                <div className="text-navy font-bold text-4xl mb-2">
                  <Counter value={KPIS[2].value} />
                </div>
                <div className="text-[10px] font-bold text-navy/40 uppercase tracking-widest">{KPIS[2].label}</div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-8 aspect-square flex flex-col justify-center items-center text-center transform translate-y-12">
                <div className="text-navy font-bold text-4xl mb-2">
                  <Counter value="100%" />
                </div>
                <div className="text-[10px] font-bold text-lightGray uppercase tracking-widest">Digital & Humain</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-gray-100">
        <div className="container mx-auto px-4 text-center">
           <h2 className="text-2xl font-bold text-navy mb-4 italic">L'immobilier sur mesure</h2>
           <p className="text-lightGray max-w-xl mx-auto">Chaque client est unique, chaque projet est une priorité.</p>
        </div>
      </section>
    </div>
  );
};

export default About;
