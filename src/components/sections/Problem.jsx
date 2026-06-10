import React from 'react';
import { AlertTriangle, TrendingDown, BarChart3, ShieldAlert } from 'lucide-react';

const Problem = () => {
  const stats = [
    { label: 'Productores afectados', value: '100K+', icon: <AlertTriangle />, color: 'bg-red-100 text-red-600' },
    { label: 'Pérdida de valor por kg', value: '60-70%', icon: <TrendingDown />, color: 'bg-orange-100 text-orange-600' },
    { label: 'Sin acceso a certificación', value: '85%', icon: <ShieldAlert />, color: 'bg-yellow-100 text-yellow-600' },
  ];

  return (
    <section id="problema" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-up">
          <span className="text-primary-500 font-semibold text-sm uppercase tracking-wide">Problemática</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mt-2 mb-4">
            La asimetría de información en el{' '}
            <span className="text-primary-500">campo chiapaneco</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Chiapas es el principal productor de café en México, pero sus pequeños productores enfrentan graves desafíos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="animate-slide-in">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">El problema real</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                La calidad real del café se determina mediante complejos procesos de catación profesional en 
                laboratorios que resultan <span className="font-bold text-red-600">inaccesibles económica y geográficamente</span> para el pequeño productor.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Al no conocer el valor real de su café verde, los productores se ven obligados a vender su cosecha 
                a intermediarios locales (conocidos como <span className="font-bold text-orange-600">"coyotes"</span>) a precios genéricos de mercado masivo.
              </p>
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mt-4">
                <p className="text-red-700 font-semibold">
                  ⚠️ Esto provoca que pierdan la oportunidad de comercializar su producto bajo el esquema de 
                  "café de especialidad" (cotizado a un valor mucho más alto).
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 flex items-center gap-4 shadow-md hover:shadow-lg transition">
                <div className={`w-14 h-14 ${stat.color} rounded-xl flex items-center justify-center text-2xl`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-gray-600">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Consecuencias */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold text-center mb-6">Consecuencias de la problemática</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-2">💰</div>
              <p className="font-semibold">Pérdida económica</p>
              <p className="text-sm text-primary-100">Venta por debajo del valor real del café</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🏚️</div>
              <p className="font-semibold">Vulnerabilidad social</p>
              <p className="text-sm text-primary-100">Familias en situación desventajosa</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">📉</div>
              <p className="font-semibold">Estancamiento agrícola</p>
              <p className="text-sm text-primary-100">Sin incentivos para mejorar calidad</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;