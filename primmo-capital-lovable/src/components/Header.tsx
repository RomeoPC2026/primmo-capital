import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Acheter', path: '/acheter-immobilier-neuf' },
    { name: 'Investir', path: '/investir-immobilier-neuf' },
    { name: 'À propos', path: '/qui-sommes-nous' },
    { name: 'Articles', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-4' : 'bg-white py-6'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <span className="text-navy font-bold text-xl tracking-tight">
            PRIMMO <span className="font-light">CAPITAL</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-navy font-bold text-[12px] uppercase tracking-[0.2em] hover:opacity-60 transition-all duration-300"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block shrink-0">
          <Link to="/contact" className="bg-navy text-white text-[11px] font-bold uppercase tracking-widest px-8 py-3.5 rounded-[4px] hover:bg-navy/90 transition-all shadow-lg shadow-navy/10">
            Mon projet
          </Link>
        </div>

        <button
          className="lg:hidden text-navy p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] bg-white z-40">
          <div className="container mx-auto px-6 py-12 flex flex-col space-y-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-navy font-bold text-2xl uppercase tracking-widest border-b border-beige pb-4"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-navy text-white text-center font-bold uppercase tracking-widest py-5 rounded-xl mt-4"
              onClick={() => setIsMenuOpen(false)}
            >
              Mon projet immobilier
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
