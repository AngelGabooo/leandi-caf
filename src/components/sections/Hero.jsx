import React from 'react';
import { ArrowRight, Sparkles, Zap, Shield } from 'lucide-react';

const Hero = () => {
  return (
    <section id="inicio" className="pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br from-white via-primary-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Sparkles size={18} />
              Innovación para el campo chiapaneco
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6">
              Conoce el valor real de tu{' '}
              <span className="text-primary-500">café</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Sistema inteligente que evalúa la calidad del café verde mediante IA. 
              Pequeños productores de Chiapas, obtengan certificación SCA estimada 
              desde su teléfono.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-primary-500 text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-primary-600 transition shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group">
                Probar gratis
                <ArrowRight className="group-hover:translate-x-1 transition" size={20} />
              </button>
              <button className="border-2 border-primary-500 text-primary-500 px-8 py-3 rounded-full font-semibold text-lg hover:bg-primary-50 transition">
                Ver demo
              </button>
            </div>
            <div className="flex gap-6 mt-8">
              <div className="flex items-center gap-2">
                <Zap className="text-primary-500" size={20} />
                <span className="text-sm text-gray-600">Análisis en segundos</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="text-primary-500" size={20} />
                <span className="text-sm text-gray-600">Certificación SCA</span>
              </div>
            </div>
          </div>

          {/* Right Content - Mockup */}
          <div className="relative animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-600 rounded-3xl blur-2xl opacity-20"></div>
              <div className="relative bg-gray-900 rounded-3xl p-4 shadow-2xl">
                <div className="bg-white rounded-2xl overflow-hidden">
                  <div className="bg-primary-500 px-4 py-3">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-center mb-4">
                      <div className="w-32 h-32 bg-gray-200 rounded-2xl mx-auto flex items-center justify-center">
                        <span className="text-5xl">☕</span>
                      </div>
                      <h3 className="font-bold mt-3">Análisis de muestra</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Puntaje SCA:</span>
                        <span className="font-bold text-primary-500">87.5 pts</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-primary-500 h-2 rounded-full" style={{ width: '87.5%' }}></div>
                      </div>
                      <div className="flex justify-between text-sm mt-2">
                        <span>Defectos:</span>
                        <span className="text-green-600">2.3%</span>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3 mt-3 text-sm">
                        <p className="text-gray-600">✨ Recomendación: Café especialidad, tostado medio. Precio sugerido: $250-280 MXN/kg</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;