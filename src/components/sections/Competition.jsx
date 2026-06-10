import React from 'react';
import { TrendingDown, BarChart3, Shield, Smartphone, Crown, DollarSign, Clock, Zap } from 'lucide-react';

const Competition = () => {
  const competitors = [
    {
      name: 'Catación Tradicional',
      logo: '🔬',
      cons: [
        'Costo elevado ($500-1500 por análisis)',
        'Requiere laboratorio especializado',
        'Resultados en 3-7 días',
        'Acceso limitado a zonas urbanas',
        'No disponible en campo'
      ],
      color: 'red'
    },
    {
      name: 'Cropster / Typica',
      logo: '📊',
      cons: [
        'Solo para tostadores, no productores',
        'Suscripción mensual costosa',
        'Sin evaluación de café verde',
        'Requiere equipo especializado',
        'Complejo para pequeños productores'
      ],
      color: 'orange'
    },
    {
      name: 'Coffee Grading Apps',
      logo: '📱',
      cons: [
        'Solo conteo manual',
        'Sin IA predictiva',
        'No certificadas por SCA',
        'Dependen de APIs pagadas',
        'Sin recomendaciones de precio'
      ],
      color: 'yellow'
    }
  ];

  const advantages = [
    { icon: <Shield />, title: 'Certificación SCA Oficial', desc: 'Algoritmo entrenado con estándares internacionales' },
    { icon: <Smartphone />, title: '100% Accesible', desc: 'Funciona offline en campo sin internet' },
    { icon: <DollarSign />, title: 'Costo Cero', desc: 'LLM local sin costos de API - ¡Freemium real!' },
    { icon: <Zap />, title: 'Resultados Instantáneos', desc: 'Análisis en menos de 2 segundos' },
    { icon: <TrendingDown />, title: 'Precios en Tiempo Real', desc: 'Sugerencias basadas en mercado actual' },
    { icon: <Clock />, title: 'Ahorro de Tiempo', desc: 'Reduce de días a segundos la evaluación' },
  ];

  const getColorStyles = (color) => {
    const styles = {
      red: 'border-red-200 bg-red-50',
      orange: 'border-orange-200 bg-orange-50',
      yellow: 'border-yellow-200 bg-yellow-50'
    };
    return styles[color] || 'border-gray-200 bg-gray-50';
  };

  return (
    <section id="competencia" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-up">
          <span className="text-primary-500 font-semibold text-sm uppercase tracking-wide">Análisis competitivo</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mt-2 mb-4">
            ¿Por qué <span className="text-primary-500">CaféScore</span> es diferente?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comparamos nuestra solución con las alternativas existentes en el mercado
          </p>
        </div>

        {/* Competidores */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {competitors.map((competitor, idx) => (
            <div key={idx} className={`rounded-2xl p-6 border-2 ${getColorStyles(competitor.color)} animate-fade-up`} style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-5xl">{competitor.logo}</span>
                <h3 className="text-2xl font-bold text-gray-800">{competitor.name}</h3>
              </div>
              <div className="space-y-3">
                {competitor.cons.map((con, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-red-500 text-xl">✗</span>
                    <span className="text-gray-700">{con}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Nuestras Ventajas */}
        <div className="bg-primary-50 rounded-3xl p-8 md:p-12 mb-12 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Crown size={18} />
              Lo que nos hace únicos
            </div>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
              Ventajas Competitivas de <span className="text-primary-500">CaféScore</span>
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((adv, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 text-primary-600">
                  {adv.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">{adv.title}</h4>
                <p className="text-gray-600">{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabla comparativa detallada */}
        <div className="overflow-x-auto animate-fade-up bg-white rounded-2xl shadow-lg" style={{ animationDelay: '0.3s' }}>
          <table className="w-full">
            <thead className="bg-gray-900 text-white">
              <tr>
                <th className="px-6 py-4 text-left">Característica</th>
                <th className="px-6 py-4 text-center">Catación Tradicional</th>
                <th className="px-6 py-4 text-center">Otras Apps</th>
                <th className="px-6 py-4 text-center bg-primary-500">CaféScore</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { feature: 'Tiempo de análisis', traditional: '3-7 días', other: '5-10 min', us: '⚡ < 2 segundos' },
                { feature: 'Costo por análisis', traditional: '$500-1500', other: '$50-200', us: '💰 $0 (plan básico)' },
                { feature: 'Certificación SCA', traditional: '✓ Oficial', other: '✗ No certificado', us: '✓ Estimación validada' },
                { feature: 'Funciona offline', traditional: '✗ No', other: '✗ Requiere internet', us: '✓ Sí (LLM local)' },
                { feature: 'Recomendaciones IA', traditional: '✗ No', other: '✗ Solo conteo', us: '✓ Reportes personalizados' },
                { feature: 'Mapa de lotes', traditional: '✗ No', other: '✗ No', us: '✓ Interactivo' },
              ].map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-6 py-3 font-semibold text-gray-800">{row.feature}</td>
                  <td className="px-6 py-3 text-center text-gray-600">{row.traditional}</td>
                  <td className="px-6 py-3 text-center text-gray-600">{row.other}</td>
                  <td className="px-6 py-3 text-center bg-primary-50 font-semibold text-primary-600">{row.us}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Diferencial clave destacado */}
        <div className="mt-8 p-6 bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl text-white text-center animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <p className="text-xl font-semibold">
            💡 <span className="font-bold">Diferencial clave:</span> LLM Local + Visión por Computadora + Sin costos de API
          </p>
          <p className="mt-2 text-primary-100">
            Mientras otras apps dependen de APIs pagadas (ChatGPT, Claude), CaféScore corre modelos Llama 3 localmente. 
            ¡Sostenible para el productor y gratuito en su plan básico!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Competition;