
import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { PROGRAMS } from '../constants';
import Button from '../components/Button';

const ProgramDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const program = PROGRAMS.find(p => p.slug === slug);

  if (!program) {
    return <Navigate to="/programmes-immobiliers-neufs" />;
  }

  return (
    <div className="pt-20">
      <div className="container mx-auto px-4 py-8">
        <nav className="text-xs text-lightGray mb-8">
           <Link to="/programmes-immobiliers-neufs" className="hover:text-navy">Programmes</Link> / <span className="font-bold text-navy">{program.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="rounded-xl overflow-hidden mb-8 aspect-[16/9]">
              <img src={program.image} alt={program.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="mb-12">
              <h1 className="text-4xl font-bold text-navy mb-4">{program.name}</h1>
              <p className="text-lg text-lightGray mb-8">{program.city} • Livraison {program.deliveryDate}</p>
              
              <div className="flex flex-wrap gap-3 mb-12">
                 {program.advantages.map(adv => (
                   <span key={adv} className="bg-beige text-navy font-bold text-xs px-4 py-2 rounded-full">{adv}</span>
                 ))}
              </div>

              <h2 className="text-2xl font-bold text-navy mb-6">Description du programme</h2>
              <p className="text-textGray leading-relaxed mb-8">{program.description}</p>
              <p className="text-textGray leading-relaxed mb-8">
                Cette opération immobilière neuve propose des logements conçus pour le bien-être de ses occupants. 
                L'architecture s'intègre parfaitement à son environnement tout en offrant des prestations intérieures soignées : 
                larges baies vitrées, isolations renforcées, domotique et espaces extérieurs privatifs.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold text-navy mb-6">Localisation</h3>
              <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center text-lightGray">
                Carte interactive (API Google Maps non configurée)
              </div>
            </div>
          </div>

          {/* Sidebar Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white border border-gray-100 rounded-xl shadow-lg p-8">
              <div className="mb-6">
                 <div className="text-sm text-lightGray mb-1">À partir de</div>
                 <div className="text-3xl font-bold text-navy">{program.priceFrom.toLocaleString()} €</div>
              </div>

              <h3 className="font-bold text-navy mb-6">Recevoir la documentation</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-lightGray mb-1">Nom & Prénom</label>
                  <input type="text" className="w-full border border-gray-200 p-3 rounded text-sm focus:border-navy outline-none" placeholder="Ex: Jean Dupont" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-lightGray mb-1">Email</label>
                  <input type="email" className="w-full border border-gray-200 p-3 rounded text-sm focus:border-navy outline-none" placeholder="jean@email.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-lightGray mb-1">Téléphone</label>
                  <input type="tel" className="w-full border border-gray-200 p-3 rounded text-sm focus:border-navy outline-none" placeholder="06 00 00 00 00" />
                </div>
                <div className="flex items-start gap-2 py-4">
                   <input type="checkbox" className="mt-1" id="rgpd" />
                   <label htmlFor="rgpd" className="text-[10px] text-lightGray">J'accepte d'être recontacté et je confirme avoir pris connaissance de la politique de confidentialité.</label>
                </div>
                <Button className="w-full">Recevoir les brochures</Button>
              </form>
              <p className="text-[10px] text-center text-lightGray mt-4">
                Appel gratuit • Réponse sous 24h
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramDetail;
