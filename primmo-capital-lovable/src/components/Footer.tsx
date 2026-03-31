import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-white pt-10 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-8">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4 tracking-tighter">PRIMMO <span className="font-light">CAPITAL</span></h3>
            <p className="text-beige/60 text-xs leading-relaxed mb-4 max-w-sm">
              Spécialiste de l'immobilier neuf, nous accompagnons les particuliers dans la recherche, le financement et la sécurisation de leurs actifs immobiliers.
            </p>
          </div>

          <div>
            <h4 className="text-beige text-[10px] font-bold uppercase tracking-[0.3em] mb-4">Primmo Capital</h4>
            <ul className="space-y-2 text-xs text-white/70">
              <li><Link to="/qui-sommes-nous" className="hover:text-white transition-colors">Qui sommes-nous</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Articles</Link></li>
              <li><Link to="/mentions-legales" className="hover:text-white transition-colors">Mentions Légales</Link></li>
              <li><Link to="/politique-confidentialite" className="hover:text-white transition-colors">Confidentialité</Link></li>
            </ul>
          </div>

          <div className="flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <Link to="/acheter-immobilier-neuf" className="group block">
                  <h4 className="text-beige text-[10px] font-bold uppercase tracking-[0.3em] group-hover:text-white transition-colors">Acheter</h4>
                </Link>
              </div>
              <div>
                <Link to="/investir-immobilier-neuf" className="group block">
                  <h4 className="text-beige text-[10px] font-bold uppercase tracking-[0.3em] group-hover:text-white transition-colors">Investir</h4>
                </Link>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="https://www.linkedin.com/company/primmo-capital/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-beige transition-all duration-300 font-bold text-base text-beige"
                title="Suivez-nous sur LinkedIn"
              >
                in
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 border-t border-white/5 pt-8 text-xs text-white/60">
          <div>
            <h5 className="text-white font-bold mb-2 uppercase text-[9px] tracking-widest">Bureaux Conseil</h5>
            <p>99 Quai du Docteur Dervaux,<br />92600 Asnières-sur-Seine</p>
          </div>
          <div>
            <h5 className="text-white font-bold mb-2 uppercase text-[9px] tracking-widest">Siège Social</h5>
            <p>12 Rue de Trévise,<br />75009 PARIS</p>
          </div>
          <div>
            <h5 className="text-white font-bold mb-2 uppercase text-[9px] tracking-widest">Contact</h5>
            <p><a href="mailto:contact@primmocapital.fr" className="hover:text-white transition-colors">contact@primmocapital.fr</a></p>
            <p className="mt-1">
              <a href="tel:0649715055" className="hover:text-white transition-colors">06 49 71 50 55</a><br />
              <a href="tel:0671025299" className="hover:text-white transition-colors">06 71 02 52 99</a>
            </p>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[9px] text-white/40 uppercase tracking-widest">
            © 2025 Primmo Capital — L'immobilier sur mesure
          </div>
          <div className="flex gap-6 text-[9px] text-white/40 uppercase tracking-widest">
            <span>Immobilier Neuf</span>
            <span>Conseil Patrimonial</span>
            <span>Courtage VEFA</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
