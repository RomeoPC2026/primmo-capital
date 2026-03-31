import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { KPIS, TESTIMONIALS, BLOG_POSTS, FISCAL_DEVICES } from '../constants';

const CountUp: React.FC<{ end: string }> = ({ end }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const targetNumber = parseInt(end.replace(/[^0-9]/g, ''), 10);
  const prefix = end.startsWith('+') ? '+' : '';
  const suffix = end.includes('%') ? '%' : '';

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 2000;
    const steps = 60;
    const increment = targetNumber / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= targetNumber) {
        setCount(targetNumber);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isVisible, targetNumber]);

  const formattedCount = count >= 1000
    ? count.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
    : count;

  return (
    <div ref={elementRef}>
      {prefix}{formattedCount}{suffix}
    </div>
  );
};

const Home: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section — Haussmannian building with navy overlay */}
      <section
        className="relative py-16 md:py-32 overflow-hidden flex items-center min-h-[65vh]"
        style={{ backgroundColor: '#000C65' }}
      >
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(0, 12, 101, 0.82) 0%, rgba(0, 12, 101, 0.45) 60%, rgba(0, 12, 101, 0.25) 100%), url('https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=1920')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 30%',
          }}
        ></div>

        <div className="container mx-auto px-4 flex flex-col items-start text-left relative z-10 text-white">
          <h1 className="text-fluid-h1 font-bold mb-8 leading-[1.1] max-w-3xl">
            L'immobilier <br className="hidden md:block" /> <span className="text-beige italic font-serif">sur mesure.</span>
          </h1>

          <p className="text-beige/80 text-lg md:text-xl max-w-2xl mb-12">
            Primmo Capital réinvente l'acquisition immobilière neuve avec un accompagnement premium, indépendant et personnalisé.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <Button
              to="/acheter-immobilier-neuf"
              className="!bg-white/10 !text-beige backdrop-blur-md border border-white/30 hover:!bg-beige hover:!text-navy hover:!border-beige px-10 h-14 uppercase tracking-wider text-xs transition-all duration-300"
            >
              Devenir propriétaire
            </Button>
            <Button
              to="/investir-immobilier-neuf"
              className="!bg-white/10 !text-beige backdrop-blur-md border border-white/30 hover:!bg-beige hover:!text-navy hover:!border-beige px-10 h-14 uppercase tracking-wider text-xs transition-all duration-300"
            >
              Investir &amp; Défiscaliser
            </Button>
          </div>
        </div>

        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-0 w-[1000px] h-[1000px] border border-white rounded-full animate-pulse duration-[12s] -translate-x-1/2 -translate-y-1/2"></div>
        </div>
      </section>

      {/* KPI Section */}
      <section className="bg-beige py-16 -mt-1 relative z-20 shadow-xl shadow-navy/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {KPIS.map((kpi, idx) => (
              <div key={idx} className="text-center group">
                <div className="text-navy font-bold text-4xl lg:text-5xl mb-3">
                  <CountUp end={kpi.value} />
                </div>
                <div className="text-navy/60 uppercase tracking-[0.2em] text-[10px] font-bold">{kpi.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bloc Services */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-fluid-h2 text-navy font-bold mb-4">Un accompagnement complet</h2>
            <p className="text-lightGray">Parce qu'un achat immobilier est souvent le projet d'une vie, nous mettons notre expertise au service de votre sérénité.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="group bg-navy p-10 md:p-14 rounded-3xl shadow-xl hover:-translate-y-2 transition-all duration-500">
              <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mb-8 text-beige">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
              </div>
              <h3 className="text-3xl font-bold text-white mb-6">Résidence Principale</h3>
              <p className="text-beige/70 mb-10 leading-relaxed">
                Profitez du Prêt à Taux Zéro (PTZ), de la <strong>TVA réduite</strong> et des frais de notaire réduits. Nos experts dénichent pour vous les meilleures opportunités selon vos critères de vie.
              </p>
              <Button to="/acheter-immobilier-neuf" variant="secondary" className="rounded-full !border-none hover:!bg-beige hover:!opacity-90">Découvrir les avantages</Button>
            </div>
            <div className="group bg-navy p-10 md:p-14 rounded-3xl shadow-xl hover:-translate-y-2 transition-all duration-500">
              <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mb-8 text-beige">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0h6m2 0h2a2 2 0 002-2v-3a2 2 0 00-2-2h-2a2 2 0 00-2 2v3a2 2 0 002 2z" /></svg>
              </div>
              <h3 className="text-3xl font-bold text-white mb-6">Investissement Locatif</h3>
              <p className="text-beige/70 mb-10 leading-relaxed">
                Optimisez votre fiscalité (LMNP, Denormandie, <strong>dispositif Jeanbrun</strong>, déficit foncier). Nous sélectionnons des emplacements à fort potentiel de valorisation.
              </p>
              <Button to="/investir-immobilier-neuf" variant="secondary" className="rounded-full !border-none hover:!bg-beige hover:!opacity-90">Simuler mon projet</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Dispositifs fiscaux preview */}
      <section className="py-16 bg-beige/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-fluid-h2 text-navy font-bold mb-4">Les dispositifs fiscaux à connaître</h2>
            <p className="text-lightGray">Découvrez les leviers de défiscalisation et d'aide à l'accession pour optimiser votre projet immobilier.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {FISCAL_DEVICES.map((device) => (
              <Link
                key={device.slug}
                to={`/dispositif/${device.slug}`}
                className="group bg-white p-6 rounded-2xl border border-beige hover:border-navy/20 hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="text-3xl mb-3">{device.icon}</div>
                <h3 className="text-sm font-bold text-navy mb-2">{device.name}</h3>
                <p className="text-[10px] text-lightGray leading-snug line-clamp-2">{device.shortDesc}</p>
                <div className="mt-3 text-navy font-bold text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  En savoir plus →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee Section - Partners */}
      <section className="py-12 bg-white overflow-hidden border-y border-gray-50">
        <div className="container mx-auto px-4 mb-8">
          <h2 className="text-center text-navy/40 uppercase tracking-[0.3em] text-[10px] font-bold">Ils nous accompagnent au quotidien</h2>
        </div>
        <div className="relative flex">
          <div className="animate-marquee flex items-center gap-16 md:gap-24">
            {[
              { domain: 'nexity.fr', name: 'Nexity' },
              { domain: 'bouygues-immobilier.com', name: 'Bouygues Immobilier' },
              { domain: 'cogedim.com', name: 'Cogedim' },
              { domain: 'lesnouveauxconstructeurs.fr', name: 'Les Nouveaux Constructeurs' },
              { domain: 'icade.fr', name: 'Icade' },
              { domain: 'sogeprom.fr', name: 'Sogeprom' },
              { domain: 'kaufmanbroad.fr', name: 'Kaufman & Broad' },
              { domain: 'vinci-immobilier.com', name: 'Vinci Immobilier' },
            ].concat([
              { domain: 'nexity.fr', name: 'Nexity' },
              { domain: 'bouygues-immobilier.com', name: 'Bouygues Immobilier' },
              { domain: 'cogedim.com', name: 'Cogedim' },
              { domain: 'lesnouveauxconstructeurs.fr', name: 'Les Nouveaux Constructeurs' },
              { domain: 'icade.fr', name: 'Icade' },
              { domain: 'sogeprom.fr', name: 'Sogeprom' },
              { domain: 'kaufmanbroad.fr', name: 'Kaufman & Broad' },
              { domain: 'vinci-immobilier.com', name: 'Vinci Immobilier' },
            ]).map((partner, idx) => (
              <div key={idx} className="flex items-center justify-center grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                <img
                  src={`https://logo.clearbit.com/${partner.domain}`}
                  alt={partner.name}
                  className="h-8 md:h-10 w-auto object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-navy text-white py-16 overflow-hidden relative">
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-fluid-h2 font-bold text-center mb-12 text-beige">Votre satisfaction, notre priorité</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {TESTIMONIALS.slice(0, 3).map((t, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors flex flex-col h-full">
                <div className="flex mb-6 text-beige">
                  {[...Array(t.rating)].map((_, i) => <span key={i} className="text-xl">★</span>)}
                </div>
                <p className="italic text-beige/80 mb-8 leading-relaxed line-clamp-5 flex-grow">
                  "{t.text}"
                </p>
                <div className="flex items-center mt-auto">
                  <div className="w-12 h-12 bg-beige text-navy rounded-full flex items-center justify-center font-bold mr-4 shrink-0">
                    {t.name.split(' ')[0][0]}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-sm truncate">{t.name}</div>
                    <div className="text-[10px] text-beige/40 uppercase tracking-widest truncate">
                      {t.profile} • {t.city} {t.date && `• ${t.date}`}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent"></div>
      </section>

      {/* Articles Preview */}
      <section className="py-16 bg-beige">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8 text-center md:text-left">
            <div>
              <h2 className="text-fluid-h2 text-navy font-bold mb-4">Nos articles</h2>
              <p className="text-lightGray">Restez informé sur l'actualité immobilière et fiscale.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
            {BLOG_POSTS.slice(0, 3).map(post => (
              <Link to={`/blog/${post.slug}`} key={post.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="overflow-hidden aspect-[16/10]">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 text-[10px] text-lightGray font-bold uppercase tracking-widest mb-4">
                    <span className="text-navy">{post.category}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-6 group-hover:text-navy/70 transition-colors leading-tight">{post.title}</h3>
                  <div className="text-navy font-bold text-xs uppercase tracking-widest inline-flex items-center group-hover:gap-4 gap-2 transition-all">
                    Lire l'article <span>→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Button
              to="/blog"
              className="!bg-white !text-navy border border-navy/20 hover:!bg-beige hover:!border-beige hover:!text-navy px-12 h-14 uppercase tracking-[0.2em] text-[11px] !rounded-full transition-all group shadow-sm"
            >
              Voir plus d'articles <span className="ml-3 group-hover:translate-x-2 transition-transform inline-block">→</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
