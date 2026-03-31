
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROGRAMS } from '../constants';

const Regions = ['Tous', 'Île-de-France', 'Auvergne-Rhône-Alpes', 'PACA', 'Occitanie', 'Bretagne'];

const Programs: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState('Tous');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPrograms = PROGRAMS.filter(p => {
    const matchesRegion = selectedRegion === 'Tous' || p.region === selectedRegion;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <div className="pt-20">
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h1 className="text-fluid-h2 text-navy font-bold mb-4">Nos programmes immobiliers neufs</h1>
              <p className="text-lightGray">Explorez notre sélection exclusive mise à jour en temps réel.</p>
            </div>
            <div className="relative w-full md:w-80">
              <input 
                type="text" 
                placeholder="Rechercher une ville, un nom..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-navy"
              />
              <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          
          {/* Region Tabs */}
          <div className="flex flex-wrap gap-4 mb-12 border-b border-gray-100 pb-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
            {Regions.map(region => (
              <button
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={`px-4 py-2 text-sm font-bold transition-all ${selectedRegion === region ? 'text-navy border-b-2 border-navy' : 'text-lightGray hover:text-navy'}`}
              >
                {region}
              </button>
            ))}
          </div>

          {filteredPrograms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPrograms.map(program => (
                <Link to={`/programme/${program.slug}`} key={program.id} className="group block bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="aspect-video overflow-hidden">
                    <img src={program.image} alt={program.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-6">
                    <div className="text-[10px] text-lightGray font-bold uppercase tracking-widest mb-2">{program.city} • {program.region}</div>
                    <h3 className="text-xl font-bold text-navy mb-4 group-hover:text-navy/80 transition-colors">{program.name}</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {program.typologies.map(t => (
                        <span key={t} className="bg-beige/30 text-navy text-[10px] font-bold px-2 py-1 rounded">{t}</span>
                      ))}
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                      <div className="text-sm">À partir de <span className="text-navy font-bold">{program.priceFrom.toLocaleString()} €</span></div>
                      <span className="text-navy font-bold text-[10px] uppercase tracking-[0.2em] group-hover:translate-x-1 transition-transform">Détails →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                <p className="text-lightGray mb-2">Aucun programme ne correspond à votre recherche.</p>
                <button onClick={() => {setSelectedRegion('Tous'); setSearchQuery('');}} className="text-navy font-bold underline text-sm">Réinitialiser les filtres</button>
            </div>
          )}
          
          <div className="mt-20 text-center bg-navy p-12 rounded-2xl text-white">
            <h2 className="text-2xl font-bold mb-4">Vous avez un projet spécifique ?</h2>
            <p className="text-beige/70 mb-8 max-w-xl mx-auto">Nos conseillers ont accès à l'intégralité du marché national (5 200+ programmes). Nous trouvons pour vous la perle rare.</p>
            <Link to="/contact" className="inline-block bg-beige text-navy font-bold px-10 py-4 rounded-lg hover:bg-white transition-colors">Étude personnalisée gratuite</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;
