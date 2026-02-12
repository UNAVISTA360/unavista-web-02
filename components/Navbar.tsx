
import React, { useState, useEffect } from 'react';
import { NavItems } from '../constants';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const logoUrl = "https://lh3.googleusercontent.com/pw/AP1GczOd7hXTzsx7OicE7a2ZrqmLnci2SQ3HsYgtVF63sKyMcQT5bAeNfdpqaGE6-X9RltRyCvqtju_HhOLvx9iRMuhl7ZzN7mtjFO1kvwUGsLpSUHFGbAM1qeX8ND1m9YYWrDYmlLYmfZgQsJzrr2aCaXDp=w1920-h541-s-no-gm?authuser=1";

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-zinc-950/95 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center hover:opacity-80 transition-opacity">
          <img 
            src={logoUrl} 
            alt="UNAVISTA Logo" 
            className="h-10 md:h-14 w-auto object-contain" 
          />
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex space-x-12 items-center">
          {NavItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-brand transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#contacto" 
            className="border border-white/20 text-white px-8 py-3 rounded-none text-[10px] font-bold uppercase tracking-widest hover:bg-brand hover:border-brand hover:text-black transition-all"
          >
            Contacto
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Alternar menú"
        >
          {mobileMenuOpen ? <X size={28} strokeWidth={1} /> : <Menu size={28} strokeWidth={1} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-zinc-950 z-[60] flex flex-col items-center justify-center space-y-12">
           <img src={logoUrl} alt="Logo" className="h-12 w-auto mb-12" />
          {NavItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              onClick={() => setMobileMenuOpen(false)}
              className="text-4xl font-outfit font-bold uppercase tracking-tighter hover:text-brand"
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#contacto" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-4xl font-outfit font-bold uppercase tracking-tighter text-brand"
          >
            Contacto
          </a>
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="mt-12 text-zinc-500 flex items-center gap-2 uppercase tracking-widest text-[10px]"
          >
            Cerrar <X size={14} />
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
