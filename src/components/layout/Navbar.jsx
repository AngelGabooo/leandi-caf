import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Problema', href: '#problema' },
    { name: 'Funcionalidades', href: '#funcionalidades' },
    { name: 'Planes', href: '#planes' },
    { name: 'Tecnología', href: '#tecnologia' },
    { name: 'Competencia', href: '#competencia' },
    { name: 'Equipo', href: '#equipo' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-lg py-2' : 'bg-white/95 backdrop-blur-sm py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <img 
              src="/img/logocaf.png" 
              alt="Calidad en Mano Logo" 
              className="w-12 h-12 object-contain transform group-hover:scale-105 transition duration-300"
            />
            <span className="text-2xl font-display font-bold">
              <span className="text-primary-500">Calidad en</span>
              <span className="text-gray-800"> Mano</span>
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-primary-500 font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-primary-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-primary-600 transition shadow-md hover:shadow-lg">
              Probar gratis
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-600 focus:outline-none"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 animate-fade-in">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-2 text-gray-600 hover:text-primary-500 font-medium transition"
              >
                {link.name}
              </a>
            ))}
            <button className="w-full mt-4 bg-primary-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-primary-600 transition">
              Probar gratis
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;