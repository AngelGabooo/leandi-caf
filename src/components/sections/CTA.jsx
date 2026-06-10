import React from 'react';
import { ArrowRight, Mail, Phone, MapPin, Coffee, Users, TrendingUp } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            ¿Listo para transformar tu <span className="text-primary-200">cosecha</span>?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Únete a la revolución digital del café en Chiapas. Miles de productores ya están mejorando sus ingresos con CaféScore.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="bg-white text-primary-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-primary-50 transition shadow-lg flex items-center justify-center gap-2 group">
              Comenzar ahora
              <ArrowRight className="group-hover:translate-x-1 transition" size={20} />
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-white/10 transition">
              Contactar ventas
            </button>
          </div>

          {/* Beneficios rápidos */}
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur">
              <Coffee className="w-8 h-8 text-primary-200 mx-auto mb-2" />
              <p className="text-white font-semibold">10 análisis gratis</p>
              <p className="text-primary-100 text-sm">Al registrarte</p>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur">
              <Users className="w-8 h-8 text-primary-200 mx-auto mb-2" />
              <p className="text-white font-semibold">Soporte en español</p>
              <p className="text-primary-100 text-sm">Para productores</p>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur">
              <TrendingUp className="w-8 h-8 text-primary-200 mx-auto mb-2" />
              <p className="text-white font-semibold">Sin permanencia</p>
              <p className="text-primary-100 text-sm">Cancela cuando quieras</p>
            </div>
          </div>
        </div>

        {/* Contacto adicional */}
        <div className="mt-16 pt-8 border-t border-white/20 text-center text-primary-100 text-sm">
          <p className="flex items-center justify-center gap-4 flex-wrap">
            <span className="flex items-center gap-1"><Mail size={14} /> cafescore@proyecto.mx</span>
            <span className="flex items-center gap-1"><Phone size={14} /> +52 (961) 123-4567</span>
            <span className="flex items-center gap-1"><MapPin size={14} /> Tuxtla Gutiérrez, Chiapas</span>
          </p>
          <p className="mt-4 text-primary-200">
            🌱 Transformando la cafeticultura chiapaneca con inteligencia artificial
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;