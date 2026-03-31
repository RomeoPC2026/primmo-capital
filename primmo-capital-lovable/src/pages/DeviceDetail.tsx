import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { FISCAL_DEVICES } from '../constants';
import Button from '../components/Button';

const DeviceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const device = FISCAL_DEVICES.find(d => d.slug === slug);

  useEffect(() => {
    if (device) {
      document.title = `${device.name} | Primmo Capital`;
    }
  }, [device]);

  if (!device) {
    return <Navigate to="/investir-immobilier-neuf" />;
  }

  const otherDevices = FISCAL_DEVICES.filter(d => d.slug !== slug);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 bg-navy text-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <Link to="/investir-immobilier-neuf" className="text-beige/60 text-sm font-bold mb-6 inline-block hover:text-beige transition-colors">
            ← Retour aux dispositifs
          </Link>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-5xl">{device.icon}</span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">{device.name}</h1>
          </div>
          <p className="text-beige/80 text-xl max-w-2xl mb-8">{device.shortDesc}</p>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10 max-w-3xl">
            <p className="text-beige/90 leading-relaxed">{device.principle}</p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 transform translate-x-1/2"></div>
      </section>

      {/* Key info cards */}
      <section className="py-16 bg-beige">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="text-[10px] font-bold text-lightGray uppercase tracking-widest mb-3">Avantage principal</div>
              <div className="text-navy font-bold text-lg leading-tight">{device.advantage}</div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="text-[10px] font-bold text-lightGray uppercase tracking-widest mb-3">Profil idéal</div>
              <div className="text-navy font-bold text-lg leading-tight">{device.profile}</div>
            </div>
            <div className="bg-navy p-8 rounded-2xl shadow-sm text-white">
              <div className="text-[10px] font-bold text-beige/60 uppercase tracking-widest mb-3">Service Primmo Capital</div>
              <div className="text-beige font-bold text-lg leading-tight">Étude personnalisée 100% gratuite</div>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl font-bold text-navy mb-8">Conditions d'éligibilité</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {device.eligibility.map((cond, idx) => (
              <div key={idx} className="flex items-start gap-4 bg-beige/20 p-6 rounded-xl border border-beige/50">
                <div className="w-8 h-8 bg-navy text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                  {idx + 1}
                </div>
                <p className="text-sm text-textGray leading-relaxed">{cond}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed content */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div
              dangerouslySetInnerHTML={{ __html: device.content }}
              className="dynamic-html-content prose prose-navy max-w-none text-textGray leading-relaxed space-y-6"
            />
          </div>
        </div>
      </section>

      {/* Other devices */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-navy mb-8 text-center">Découvrez les autres dispositifs</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {otherDevices.slice(0, 4).map((d) => (
              <Link
                key={d.slug}
                to={`/dispositif/${d.slug}`}
                className="group bg-beige/20 p-6 rounded-2xl border border-beige hover:border-navy/20 hover:shadow-lg transition-all text-center"
              >
                <div className="text-2xl mb-2">{d.icon}</div>
                <h3 className="text-sm font-bold text-navy mb-1">{d.name}</h3>
                <div className="text-navy font-bold text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  Voir →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-6">Profitez du {device.name}</h2>
          <p className="text-beige/70 mb-12 max-w-2xl mx-auto">
            Nos conseillers analysent gratuitement votre éligibilité et optimisent votre stratégie patrimoniale.
          </p>
          <Button to="/contact" className="!bg-beige !text-navy hover:!bg-white px-12 h-16 uppercase tracking-[0.2em] text-[12px] !rounded-full shadow-xl">
            Étude personnalisée gratuite
          </Button>
        </div>
      </section>
    </div>
  );
};

export default DeviceDetail;
