
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { TESTIMONIALS } from '../constants';
import SimulatorsContainer from '../components/SimulatorsContainer';

const Buy: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const advantages = [
    { title: 'Aucun travaux à prévoir', text: 'Appartement prêt à vivre et sous garanties (phonique, parfait achèvement, biennale, décennale).', icon: '🏠' },
    { title: 'Aides financières accessibles', text: 'PTZ, TVA réduite à 5,5% ou 10%, dispositifs fiscaux attractifs.', icon: '💶' },
    { title: 'Économies d’énergie', text: 'Normes RT2012, RE2020 – factures allégées, DPE A ou B.', icon: '🍃' },
    { title: 'Frais de notaire réduits', text: '2 à 3% dans le neuf vs. à 8% dans l’ancien.', icon: '📑' },
    { title: 'Exonération de taxe foncière', text: 'Exonération totale ou partielle (selon les communes) pendant 2 ans.', icon: '📅' },
    { title: 'Charges de copropriété réduites', text: '-50% en moyenne vs. immobilier ancien.', icon: '📉' }
  ];

  const faqs = [
    { q: 'Primmo Capital est-il vraiment gratuit ?', a: 'Oui, notre service est 100% gratuit pour vous. Nous sommes rémunérés par les promoteurs partenaires au même titre que leurs propres bureaux de vente.' },
    { q: 'Comment sont choisis les promoteurs ?', a: 'Nous sélectionnons nos partenaires sur des critères stricts de solidité financière, de respect des délais et de qualité de construction.' },
    { q: 'Privilégiez-vous certains promoteurs ?', a: 'Non, notre indépendance est totale. Notre objectif est de trouver le bien qui VOUS correspond parmi plus de 46 000 logements.' },
    { q: 'Qui sont les experts Primmo Capital ?', a: 'Des spécialistes de l’immobilier neuf formés aux aspects juridiques, fiscaux et techniques pour un accompagnement sans faille.' }
  ];

  return (
    <div className="pt-20 bg-white">
      {/* S1 - HERO SECTION - Reduced height */}
      <section className="relative min-h-[500px] flex flex-col lg:flex-row bg-navy overflow-hidden">
        <div className="lg:w-1/2 p-8 md:p-20 flex flex-col justify-center relative z-10">
          <h1 className="text-white text-5xl md:text-6xl font-bold mb-6 leading-[1.1] animate-in fade-in slide-in-from-left-8 duration-700">
            Acheter neuf
          </h1>
          <p className="text-beige text-xl md:text-2xl font-medium mb-8 leading-relaxed max-w-lg">
            Neuf, facile, sécurisé.
          </p>
          <p className="text-white/70 mb-12 max-w-2xl leading-relaxed">
            Avec Primmo Capital, trouvez votre résidence principale clé en main : confort, économies et accompagnement complet, sans stress et au meilleur prix.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Button to="/contact" className="!bg-navy !text-white hover:!bg-beige hover:!text-navy !rounded-[4px] px-10 h-14 uppercase tracking-widest text-[11px]">
              Parler à un conseiller
            </Button>
            <button 
              onClick={() => document.getElementById('section-avantages')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-white font-bold text-sm underline underline-offset-8 hover:text-beige transition-colors"
            >
              En savoir plus ↓
            </button>
          </div>
        </div>
        <div className="lg:w-1/2 relative min-h-[400px]">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80" 
            alt="Intérieur appartement neuf" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-navy/20 lg:bg-transparent"></div>
        </div>
      </section>

      {/* S2 - AVANTAGES DU NEUF */}
      <section id="section-avantages" className="py-24 bg-beige">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Moins de stress, plus d’avantages</h2>
            <div className="w-20 h-1 bg-navy/10 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((adv, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl mb-6">{adv.icon}</div>
                <h3 className="text-lg font-bold text-navy mb-3 uppercase tracking-tight">{adv.title}</h3>
                <p className="text-sm text-lightGray leading-relaxed">{adv.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button to="/contact" className="!bg-navy !text-white hover:!bg-beige hover:!text-navy px-10 h-14 uppercase tracking-widest text-[11px]">
               Parler à un conseiller
            </Button>
          </div>
        </div>
      </section>

      {/* S3 - SIMULATEURS */}
      <section className="py-24 bg-white border-b border-beige">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Nos outils de simulation</h2>
            <p className="text-lightGray max-w-2xl mx-auto">Utilisez nos simulateurs interactifs pour valider la faisabilité de votre projet immobilier en quelques clics.</p>
          </div>
          <SimulatorsContainer />
        </div>
      </section>

      {/* S5 - TÉMOIGNAGES CAROUSEL - Updated to show 3 same as Home */}
      <section className="py-24 bg-[#F9F9F9]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-navy mb-16 text-center">Ils ont réalisé leur rêve !</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.slice(0, 3).map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col">
                <div className="flex text-yellow-500 mb-4">
                  {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                </div>
                <p className="italic text-lightGray mb-8 leading-relaxed line-clamp-5 flex-grow">"{t.text}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-10 h-10 bg-beige text-navy rounded-full flex items-center justify-center font-bold shrink-0">{t.name[0]}</div>
                  <div className="min-w-0">
                    <div className="font-bold text-navy text-sm truncate">{t.name} • {t.city}</div>
                    <div className="flex gap-2 mt-1 truncate">
                      <span className="text-[9px] bg-navy/5 text-navy px-2 py-0.5 rounded font-bold uppercase">{t.profile}</span>
                      {t.date && <span className="text-[9px] bg-navy/5 text-navy px-2 py-0.5 rounded font-bold uppercase">{t.date}</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S6 - FAQ ACCORDÉON */}
      <section className="py-24 bg-beige">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-navy mb-12 text-center">Des questions ? Des doutes ? On est là pour ça.</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-sm border border-white">
                <button 
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-bold text-navy">{faq.q}</span>
                  <span className={`text-navy transition-transform duration-300 ${activeFaq === idx ? 'rotate-45' : ''}`}>+</span>
                </button>
                {activeFaq === idx && (
                  <div className="px-6 pb-6 text-sm text-lightGray leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/contact" className="text-navy font-bold underline underline-offset-4">Plus de questions ? Contactez-nous →</Link>
          </div>
        </div>
      </section>

      {/* S7 - CTA FINAL */}
      <section className="py-24 bg-navy">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Rencontrez votre conseiller dès demain !</h2>
          <p className="text-beige/70 mb-12 max-w-2xl mx-auto leading-relaxed">
            Profitez d'un accompagnement personnalisé avec nos experts immobiliers. Nous sommes à votre écoute pour concrétiser votre projet d'achat dans le neuf.
          </p>
          <Button to="/contact" className="!bg-navy !text-white hover:!bg-beige hover:!text-navy !rounded-[4px] px-12 h-16 uppercase tracking-[0.2em] text-[12px] shadow-xl">
            Parler à un conseiller
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Buy;
