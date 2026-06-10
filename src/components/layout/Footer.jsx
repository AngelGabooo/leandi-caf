import React from 'react';
import { Mail, Phone, MapPin, Share2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/img/logocaf.png" 
                alt="Calidad en Mano Logo" 
                className="w-12 h-12 object-contain"
              />
              <span className="text-2xl font-display font-bold">
                <span className="text-primary-500">Calidad en</span>
                <span> Mano</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              Plataforma que democratiza la evaluación de calidad de café, permitiendo a pequeños productores de Chiapas conocer el valor real de su cosecha.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Enlaces rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#inicio" className="text-gray-400 hover:text-primary-400 transition">Inicio</a></li>
              <li><a href="#problema" className="text-gray-400 hover:text-primary-400 transition">Problema</a></li>
              <li><a href="#funcionalidades" className="text-gray-400 hover:text-primary-400 transition">Funcionalidades</a></li>
              <li><a href="#planes" className="text-gray-400 hover:text-primary-400 transition">Planes</a></li>
              <li><a href="#equipo" className="text-gray-400 hover:text-primary-400 transition">Equipo</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contacto</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-400">
                <Mail size={18} /> calidadenmano@proyecto.mx
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Phone size={18} /> +52 (961) 123-4567
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <MapPin size={18} /> Tuxtla Gutiérrez, Chiapas
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Síguenos</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition">
                <Share2 size={18} />
              </a>
            </div>
            <p className="text-gray-500 text-xs mt-4">Próximamente en redes sociales</p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2026 Calidad en Mano. Proyecto Integrador - Noveno Semestre. Todos los derechos reservados.</p>
          <p className="mt-2">Chiapas, México - Innovación para el campo mexicano</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;