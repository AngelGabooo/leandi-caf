import React from 'react';
import { CheckCircle, Smartphone, Globe, TrendingUp, Shield, Zap } from 'lucide-react';

const Solution = () => {
  const solutions = [
    {
      icon: <Smartphone />,
      title: 'Evaluación desde tu celular',
      description: 'Toma una foto con tu smartphone y obtén análisis instantáneo sin necesidad de laboratorio'
    },
    {
      icon: <Shield />,
      title: 'Certificación SCA estimada',
      description: 'Algoritmo entrenado con estándares oficiales de la Specialty Coffee Association'
    },
    {
      icon: <Zap />,
      title: 'Resultados en segundos',
      description: 'Tecnología de visión por computadora que procesa muestras en tiempo real'
    },
    {
      icon: <TrendingUp />,
      title: 'Precios justos de mercado',
      description: 'Recomendaciones de precio basadas en cotización actual del café de especialidad'
    },
    {
      icon: <Globe />,
      title: 'Acceso offline',
      description: 'LLM local que funciona sin conexión a internet, ideal para zonas rurales'
    },
  ];

  return (
    <section id="solucion" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-up">
          <span className="text-primary-500 font-semibold text-sm uppercase tracking-wide">Nuestra solución</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mt-2 mb-4">
            Democratizando la evaluación del{' '}
            <span className="text-primary-500">café verde</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
  Calidad en Mano es una plataforma integral que combina visión por computadora, machine learning y tecnología accesible.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="order-2 md:order-1">
            <div className="space-y-6">
              {solutions.map((sol, idx) => (
                <div key={idx} className="flex gap-4 group animate-fade-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-500 group-hover:bg-primary-500 group-hover:text-white transition flex-shrink-0">
                    {sol.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">{sol.title}</h3>
                    <p className="text-gray-600">{sol.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-600 rounded-3xl blur-2xl opacity-20"></div>
              <div className="relative bg-gray-900 rounded-3xl p-4">
                <div className="bg-gradient-to-br from-primary-50 to-white rounded-2xl p-6">
                  <div className="text-center mb-4">
                    <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                      <CheckCircle size={16} />
                      Análisis completado
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="font-semibold">Calidad estimada:</span>
                      <span className="text-primary-600 font-bold">Café Especialidad</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Puntaje SCA:</span>
                      <span className="text-primary-600 font-bold">86.3 / 100</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Precio sugerido:</span>
                      <span className="text-green-600 font-bold">$245 MXN/kg</span>
                    </div>
                    <div className="border-t pt-3 mt-2">
                      <p className="text-sm text-gray-600">
                        <span className="font-semibold">✨ Recomendación de tueste:</span> Medio, resalta notas cítricas y chocolate
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Impacto esperado */}
        <div className="bg-primary-50 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Impacto esperado</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">↑ 200-300%</div>
              <p className="text-gray-700">Incremento potencial en precio de venta por kg</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">10K+</div>
              <p className="text-gray-700">Productores beneficiados en primer año</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">$0</div>
              <p className="text-gray-700">Costo para plan básico - Acceso gratuito</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;