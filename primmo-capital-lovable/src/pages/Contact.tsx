
import React, { useState, useEffect } from 'react';
import Button from '../components/Button';

const Contact: React.FC = () => {
  // Simple Math CAPTCHA
  const [captcha, setCaptcha] = useState({ num1: 0, num2: 0, result: 0 });
  const [userAnswer, setUserAnswer] = useState('');
  const [isCaptchaValid, setIsCaptchaValid] = useState<boolean | null>(null);

  const generateCaptcha = () => {
    const n1 = Math.floor(Math.random() * 10) + 1;
    const n2 = Math.floor(Math.random() * 10) + 1;
    setCaptcha({ num1: n1, num2: n2, result: n1 + n2 });
    setUserAnswer('');
    setIsCaptchaValid(null);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleCaptchaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setUserAnswer(val);
    if (val === '') {
      setIsCaptchaValid(null);
    } else {
      setIsCaptchaValid(parseInt(val) === captcha.result);
    }
  };

  return (
    <div className="pt-20 bg-white">
      {/* New Split Hero Section with Map on Right */}
      <section className="relative w-full flex flex-col lg:flex-row min-h-[600px] overflow-hidden">
        {/* Left Side: Text and Branding */}
        <div className="lg:w-1/2 bg-beige p-12 md:p-24 flex flex-col justify-center">
          <div className="max-w-md animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="text-navy font-bold text-[10px] uppercase tracking-[0.4em] mb-6">Notre Localisation</div>
            <h1 className="text-5xl font-bold text-navy mb-8 leading-tight">
              Où nous <span className="text-navy/60 italic font-serif">trouver ?</span>
            </h1>
            <p className="text-navy/70 text-lg mb-12 leading-relaxed">
              Nos bureaux vous accueillent pour discuter de vos projets immobiliers dans un cadre confidentiel et professionnel.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-navy text-beige rounded-full flex items-center justify-center shrink-0">📍</div>
                <div>
                  <h4 className="font-bold text-navy text-sm uppercase tracking-widest mb-1">Bureaux d'Asnières</h4>
                  <p className="text-navy/60 text-sm italic">99 Quai du Docteur Dervaux, 92600 Asnières-sur-Seine</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <a 
                href="https://www.google.com/maps/dir//99+Quai+du+Dr+Dervaux,+92600+Asni%C3%A8res-sur-Seine" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-navy font-bold border-b-2 border-navy/20 hover:border-navy transition-all pb-1"
              >
                Calculer mon itinéraire <span>→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Elegant Map */}
        <div className="lg:w-1/2 relative bg-white flex items-center justify-center p-4 lg:p-0">
          <div className="w-full h-[400px] lg:h-full relative overflow-hidden lg:rounded-none rounded-3xl shadow-2xl lg:shadow-none">
            <iframe 
              title="Bureaux Primmo Capital"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2622.384215715206!2d2.2982743768560196!3d48.90807577133857!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66f9de5888887%3A0xc3f6696d744b2575!2s99%20Quai%20du%20Dr%20Dervaux%2C%2092600%20Asni%C3%A8res-sur-Seine!5e0!3m2!1sfr!2sfr!4v1710000000000!5m2!1sfr!2sfr" 
              width="100%" 
              height="100%" 
              style={{ 
                border: 0, 
                filter: 'sepia(0.2) contrast(1) brightness(1) saturate(0.8)',
              }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            {/* Elegant overlay to blend with beige theme */}
            <div className="absolute inset-0 pointer-events-none border-[20px] lg:border-[40px] border-beige/10"></div>
          </div>
        </div>
      </section>

      {/* Main Contact Form Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-20">
              
              {/* Info Column */}
              <div className="lg:w-1/3">
                <div className="text-navy font-bold text-[10px] uppercase tracking-[0.4em] mb-6">Contact rapide</div>
                <h2 className="text-3xl font-bold text-navy mb-12 leading-tight">Parlons de votre futur projet immobilier.</h2>
                
                <div className="space-y-12">
                  <div className="group">
                    <h4 className="text-[10px] font-bold text-lightGray uppercase tracking-widest mb-4">Par téléphone</h4>
                    <div className="flex flex-col gap-2">
                      <a href="tel:0649715055" className="text-2xl font-bold text-navy hover:text-navy/70 transition-colors">06 49 71 50 55</a>
                      <a href="tel:0671025299" className="text-2xl font-bold text-navy hover:text-navy/70 transition-colors">06 71 02 52 99</a>
                    </div>
                  </div>
                  
                  <div className="group">
                    <h4 className="text-[10px] font-bold text-lightGray uppercase tracking-widest mb-4">Par email</h4>
                    <a href="mailto:contact@primmocapital.fr" className="text-lg font-bold text-navy hover:text-navy/70 transition-colors">contact@primmocapital.fr</a>
                  </div>
                </div>

                <div className="mt-16 p-8 bg-beige rounded-2xl shadow-sm">
                  <h4 className="font-bold text-navy mb-4 text-xl">Besoin d'une étude ?</h4>
                  <p className="text-lg text-navy/70 leading-relaxed">Nos conseillers sont à votre écoute pour une première analyse patrimoniale gratuite et sans engagement.</p>
                </div>
              </div>

              {/* Form Column */}
              <div className="lg:w-2/3">
                <div className="bg-gray-50 p-10 md:p-16 rounded-[40px] shadow-sm border border-gray-100">
                  <h3 className="text-2xl font-bold text-navy mb-12 text-center">Faites-nous part de votre projet</h3>
                  <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-lightGray uppercase tracking-widest">Prénom</label>
                        <input type="text" required className="w-full bg-transparent border-b border-gray-200 py-3 focus:border-navy outline-none transition-colors text-sm" placeholder="Ex: Jean" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-lightGray uppercase tracking-widest">Nom</label>
                        <input type="text" required className="w-full bg-transparent border-b border-gray-200 py-3 focus:border-navy outline-none transition-colors text-sm" placeholder="Ex: Dupont" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-lightGray uppercase tracking-widest">Email</label>
                        <input type="email" required className="w-full bg-transparent border-b border-gray-200 py-3 focus:border-navy outline-none transition-colors text-sm" placeholder="jean@primmocapital.fr" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-lightGray uppercase tracking-widest">Téléphone</label>
                        <input type="tel" required className="w-full bg-transparent border-b border-gray-200 py-3 focus:border-navy outline-none transition-colors text-sm" placeholder="06 00 00 00 00" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-lightGray uppercase tracking-widest">Type de projet</label>
                      <select className="w-full bg-transparent border-b border-gray-200 py-3 focus:border-navy outline-none transition-colors text-sm appearance-none cursor-pointer">
                        <option>Achat résidence principale</option>
                        <option>Investissement locatif</option>
                        <option>Défiscalisation</option>
                        <option>Autre demande</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-lightGray uppercase tracking-widest">Votre message</label>
                      <textarea rows={4} className="w-full bg-transparent border-b border-gray-200 py-3 focus:border-navy outline-none transition-colors text-sm resize-none" placeholder="Décrivez-nous brièvement votre besoin..."></textarea>
                    </div>

                    {/* Simple Math Captcha */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
                      <div className="flex flex-col">
                        <label className="text-[10px] font-bold text-lightGray uppercase tracking-widest mb-1">Protection anti-spam</label>
                        <div className="text-navy font-bold text-lg">Combien font {captcha.num1} + {captcha.num2} ?</div>
                      </div>
                      <div className="relative flex-1 max-w-[120px]">
                        <input 
                          type="text" 
                          value={userAnswer}
                          onChange={handleCaptchaChange}
                          className={`w-full text-center border-b-2 py-2 font-bold outline-none transition-colors ${
                            isCaptchaValid === true ? 'border-green-500 text-green-600' : 
                            isCaptchaValid === false ? 'border-red-500 text-red-600' : 'border-gray-200'
                          }`} 
                          placeholder="?"
                        />
                        {isCaptchaValid === true && <span className="absolute right-0 top-2 text-green-500 font-bold">✓</span>}
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <input type="checkbox" required className="mt-1 cursor-pointer" id="rgpd-contact" />
                      <label htmlFor="rgpd-contact" className="text-[10px] text-lightGray leading-relaxed cursor-pointer">
                        J'accepte que mes données soient traitées par Primmo Capital pour répondre à ma demande selon la politique de confidentialité.
                      </label>
                    </div>

                    <Button 
                      disabled={!isCaptchaValid}
                      className={`w-full py-5 rounded-full uppercase tracking-[0.2em] text-xs transition-all ${!isCaptchaValid ? 'opacity-30 cursor-not-allowed grayscale' : 'shadow-xl shadow-navy/10'}`}
                    >
                      Envoyer ma demande
                    </Button>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
