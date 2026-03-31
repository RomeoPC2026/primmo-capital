import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { TESTIMONIALS, FISCAL_DEVICES } from '../constants';
import SimulatorsContainer from '../components/SimulatorsContainer';

const Invest: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const atouts = [
    { title: 'Constituer un patrimoine serein', text: "Préparez votre retraite sans risque de travaux lourds, de dévaluation et sans inquiétude sur le DPE.", icon: '🛡️' },
    { title: 'Revenus complémentaires & fiscalité', text: "Mécanismes de défiscalisation post-Pinel tout en profitant des garanties du neuf.", icon: '📈' },
    { title: "Investir avec peu d'apport", text: "Frais de notaire réduits (voir offerts) – investissez dans le locatif neuf dès 2,5% d'apport.", icon: '🔑' },
    { title: 'Garanties du neuf incluses', text: "Décennale, parfait achèvement, biennale – aucun risque de travaux imprévus pendant 10 ans.", icon: '✅' },
    { title: 'Locataires pérennes – DPE A/B', text: "Normes RE2020 : logement attractif pour les locataires, loué plus facilement et plus longtemps.", icon: '⭐' },
  ];

  const faqs = [
    { q: 'Primmo Capital est-il vraiment gratuit ?', a: "Oui, service 100% gratuit. Rémunération par les promoteurs en lieu et place des bulles de vente." },
    { q: 'Comment sont choisis les promoteurs ?', a: "Sélection sur garanties, antériorité de livraison, qualité. Suivi jusqu'à remise des clés." },
    { q: 'Privilégiez-vous certains promoteurs ?', a: 'Non, stock le plus large possible, objectif satisfaction client.' },
    { q: 'Qui sont les experts Primmo Capital ?', a: 'Experts intégrés et exclusifs, aucune externalisation, charte éthique, qualité de suivi garantie.' },
    { q: 'Le Pinel est terminé, quelles alternatives ?', a: 'LMNP, Denormandie, Malraux, Déficit foncier – nos conseillers vous guident selon votre TMI.' },
  ];

  const investTestimonials = [
    ...TESTIMONIALS.slice(0, 2),
    {
      name: 'Djibril Niang',
      city: 'Paris',
      rating: 5,
      text: "Merci à Paul et Roméo pour leur accompagnement ! Du premier contact jusqu'à la signature, tout est clair, carré et surtout rassurant. Les conseils sont pertinents et personnalisés.",
      profile: 'Investisseur',
    },
  ];

  return (
    <div className="pt-20 bg-white">
      {/* S1 - HERO */}
      <section className="relative min-h-[500px] flex flex-col lg:flex-row bg-navy overflow-hidden">
        <div className="lg:w-[55%] p-8 md:p-20 flex flex-col justify-center relative z-10">
          <h1 className="text-white text-5xl md:text-6xl font-bold mb-6 leading-[1.1]">
            Investir
          </h1>
          <p className="text-beige text-xl md:text-2xl font-medium mb-8 leading-relaxed max-w-lg">
            Plus rentable, plus sûr, plus simple
          </p>
          <p className="text-white/70 mb-12 max-w-2xl leading-relaxed">
            Avec Primmo Capital, investissez dans le neuf en toute sérénité : accompagnement complet, rendement optimisé et gestion simplifiée.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Button to="/contact" className="!bg-navy !text-white hover:!bg-beige hover:!text-navy !rounded-[4px] px-10 h-14 uppercase tracking-widest text-[11px]">
              Parler à un conseiller
            </Button>
            <button
              onClick={() => document.getElementById('section-atouts')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-white font-bold text-sm underline underline-offset-8 hover:text-beige transition-colors"
            >
              En savoir plus ↓
            </button>
          </div>
        </div>
        <div className="lg:w-[45%] relative min-h-[400px]">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80"
            alt="Immeuble résidentiel neuf"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-navy/20 lg:bg-transparent"></div>
        </div>
      </section>

      {/* S2 - ATOUTS */}
      <section id="section-atouts" className="py-24 bg-beige">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Rentabilité et sécurité</h2>
            <div className="w-20 h-1 bg-navy/10 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {atouts.slice(0, 3).map((atout, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl mb-6">{atout.icon}</div>
                <h3 className="text-lg font-bold text-navy mb-3 uppercase tracking-tight">{atout.title}</h3>
                <p className="text-sm text-lightGray leading-relaxed">{atout.text}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 lg:max-w-4xl lg:mx-auto">
            {atouts.slice(3).map((atout, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl mb-6">{atout.icon}</div>
                <h3 className="text-lg font-bold text-navy mb-3 uppercase tracking-tight">{atout.title}</h3>
                <p className="text-sm text-lightGray leading-relaxed">{atout.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S3 - DISPOSITIFS FISCAUX with links to detail pages */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl font-bold text-navy mb-6">Investissez malin – Les dispositifs fiscaux</h2>
            <p className="text-lightGray leading-relaxed">
              La fin du dispositif Pinel n'est pas la fin de la défiscalisation. De nombreuses alternatives robustes permettent encore d'optimiser vos impôts tout en développant un patrimoine de qualité.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {FISCAL_DEVICES.map((dev) => (
              <Link
                key={dev.slug}
                to={`/dispositif/${dev.slug}`}
                className="bg-navy border-l-[3px] border-beige p-8 shadow-sm hover:shadow-2xl transition-all group block"
              >
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                    <span>{dev.icon}</span> {dev.name}
                  </h3>
                  <span className="bg-beige text-navy text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded">Dispositif</span>
                </div>
                <p className="text-sm text-white/80 mb-6 leading-relaxed">{dev.principle}</p>
                <div className="mb-6">
                  <div className="text-[10px] font-bold text-beige/60 uppercase tracking-widest mb-2">Avantage fiscal majeur</div>
                  <div className="text-beige font-bold text-lg leading-tight">{dev.advantage}</div>
                </div>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/10">
                  <span className="text-[10px] italic text-white/50">{dev.profile}</span>
                  <span className="text-beige font-bold text-[10px] uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                    Voir la fiche complète →
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-12 text-[10px] text-lightGray italic text-center">
            Les dispositifs fiscaux dépendent de la situation personnelle de chaque investisseur. Contactez-nous pour une étude personnalisée.
          </p>
          <div className="mt-12 text-center">
            <Button to="/contact" className="!bg-navy !text-white hover:!bg-beige hover:!text-navy px-10 h-14 uppercase tracking-widest text-[11px]">
              Parler à un conseiller
            </Button>
          </div>
        </div>
      </section>

      {/* S4 - SIMULATEURS */}
      <section className="py-24 bg-gray-50 border-t-[3px] border-beige">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Nos outils de simulation</h2>
            <p className="text-lightGray max-w-2xl mx-auto">Validez la rentabilité de votre investissement locatif grâce à nos outils de calcul avancés.</p>
          </div>
          <SimulatorsContainer />
        </div>
      </section>

      {/* S6 - TÉMOIGNAGES */}
      <section className="py-24 bg-[#F9F9F9]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-navy mb-16 text-center">Ils ont investi avec succès !</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {investTestimonials.map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
                <div className="flex text-yellow-500 mb-4">
                  {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                </div>
                <p className="italic text-lightGray mb-8 leading-relaxed line-clamp-5 flex-grow">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-10 h-10 bg-beige text-navy rounded-full flex items-center justify-center font-bold shrink-0">{t.name[0]}</div>
                  <div className="min-w-0">
                    <div className="font-bold text-navy text-sm truncate">{t.name} • {t.city}</div>
                    <div className="flex gap-2 mt-1 truncate">
                      <span className="text-[9px] bg-navy/5 text-navy px-2 py-0.5 rounded font-bold uppercase">{t.profile}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S7 - FAQ */}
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
                  <span className={`transition-transform duration-300 ${activeFaq === idx ? 'rotate-45' : ''}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                  </span>
                </button>
                {activeFaq === idx && (
                  <div className="px-6 pb-6 text-sm text-lightGray leading-relaxed">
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

      {/* S8 - CTA */}
      <section className="py-24 bg-navy">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Rencontrez votre conseiller investissement dès demain !</h2>
          <p className="text-beige/70 mb-12 max-w-2xl mx-auto leading-relaxed">
            Nos experts vous accompagnent de la définition de votre stratégie jusqu'à la mise en location. Service 100% gratuit.
          </p>
          <div className="flex flex-col items-center">
            <Button to="/contact" className="!bg-beige !text-navy hover:!bg-white !rounded-[4px] px-12 h-16 uppercase tracking-[0.2em] text-[12px] shadow-xl hover:scale-[1.02]">
              Parler à un conseiller
            </Button>
            <div className="mt-6 text-[10px] text-white/40 uppercase tracking-widest font-bold">« Service 100% gratuit »</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Invest;
