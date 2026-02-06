
import React, { useState, useEffect } from 'react';
import { BUSINESS_CONFIG } from '../utils/constants';

const Logo: React.FC = () => (
  <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 35C20 32.2386 22.2386 30 25 30H75C77.7614 30 80 32.2386 80 35V65C80 67.7614 77.7614 70 75 70H55L45 80V70H25C22.2386 70 20 67.7614 20 65V35Z" fill="#1e40af" />
    <path d="M30 40H70V60H30V40Z" fill="#3b82f6" fillOpacity="0.8" />
    <circle cx="50" cy="50" r="15" fill="white" />
    <text x="50" y="56" fontSize="20" fontWeight="bold" fill="#1e40af" textAnchor="middle" fontFamily="Arial">e</text>
  </svg>
);

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Logo />
          <div>
            <h1 className={`font-bold text-xl leading-none transition-colors ${isMenuOpen || isScrolled  ? 'text-black': 'text-white'}`}>
              {BUSINESS_CONFIG.name}
            </h1>
            <p className={`text-[10px] font-medium transition-colors text-slate-500`}>
              Learn English through Tamil
            </p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-white">
          {['Home', 'Why Us', 'Courses', 'AI Mate'].map((item) => (
            <button 
              key={item} 
              onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))} 
              className={`font-semibold transition-colors ${isScrolled ? 'text-black hover:text-purple-400' : 'text-white hover:text-purple-400'}`}
            >
              {item}
            </button>
          ))}
          <button 
            onClick={() => scrollToSection('level-test')}
            className="accent-gradient text-white px-6 py-2 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            Free Test
          </button>
        </nav>

        <button 
          className={`md:hidden ${isMenuOpen || isScrolled ? 'text-black' : 'text-white'} p-2 `}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-xl p-6 flex flex-col gap-6 animate-fade-in">
          {['Home', 'Why Us', 'Courses', 'AI Mate'].map((item) => (
            <button 
              key={item} 
              onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))} 
              className="text-left font-semibold text-whit hover:text-purple-400"
            >
              {item}
            </button>
          ))}
          <button 
            onClick={() => scrollToSection('level-test')}
            className="accent-gradient text-white px-6 py-3 rounded-2xl font-bold shadow-lg"
          >
            Attend Free Test
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
