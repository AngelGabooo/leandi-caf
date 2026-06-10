import React from 'react';
import { Check, X, TrendingUp, Users, Building2 } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Básico',
      icon: <Users className="w-8 h-8" />,
      price: 0,
      period: 'siempre',
      description: 'Para pequeños productores que inician',
      features: [
        { name: 'Análisis de calidad', included: true },
        { name: 'Puntaje SCA estimado', included: true },
        { name: 'Recomendaciones de precios', included: true },
        { name: 'Límite de análisis/mes', included: true, value: '10' },
        { name: 'Reportes descargables', included: false },
        { name: 'Dashboard analítico', included: false },
        { name: 'Soporte prioritario', included: false },
      ],
      buttonText: 'Comenzar gratis',
      popular: false
    },
    {
      name: 'Cooperativas',
      icon: <Building2 className="w-8 h-8" />,
      price: 299,
      period: 'mes',
      description: 'Para organizaciones y asociaciones',
      features: [
        { name: 'Análisis de calidad', included: true },
        { name: 'Puntaje SCA estimado', included: true },
        { name: 'Recomendaciones de precios', included: true },
        { name: 'Análisis ilimitados', included: true },
        { name: 'Reportes descargables (PDF/CSV)', included: true },
        { name: 'Dashboard analítico', included: true },
        { name: 'Soporte prioritario', included: true, value: 'Email' },
      ],
      buttonText: 'Contratar plan',
      popular: true
    },
    {
      name: 'Comercial',
      icon: <TrendingUp className="w-8 h-8" />,
      price: 499,
      period: 'mes',
      description: 'Para tostadores y compradores',
      features: [
        { name: 'Análisis de calidad', included: true },
        { name: 'Puntaje SCA estimado', included: true },
        { name: 'Recomendaciones de precios', included: true },
        { name: 'Análisis ilimitados', included: true },
        { name: 'Reportes descargables', included: true },
        { name: 'Dashboard analítico', included: true },
        { name: 'Soporte prioritario', included: true, value: '24/7' },
      ],
      buttonText: 'Contratar plan',
      popular: false
    }
  ];

  return (
    <section id="planes" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-up">
          <span className="text-primary-500 font-semibold text-sm uppercase tracking-wide">Planes y precios</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mt-2 mb-4">
            Elige el plan que mejor se adapte a{' '}
            <span className="text-primary-500">tus necesidades</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Modelo freemium: plan básico gratuito para pequeños productores, suscripciones para cooperativas y compradores
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 animate-fade-up ${
                plan.popular ? 'ring-2 ring-primary-500 scale-105 md:scale-105' : ''
              }`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-primary-500 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold">
                  Más popular
                </div>
              )}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-500">
                    {plan.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">{plan.name}</h3>
                </div>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-gray-900">
                    {plan.price === 0 ? 'Gratis' : `$${plan.price}`}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-gray-500">/{plan.period}</span>
                  )}
                </div>
                <p className="text-gray-500 text-sm">{plan.description}</p>
              </div>
              <div className="p-6">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-gray-300 flex-shrink-0" />
                      )}
                      <span className={feature.included ? 'text-gray-700' : 'text-gray-400'}>
                        {feature.name}
                        {feature.value && ` (${feature.value})`}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-full font-semibold transition ${
                    plan.price === 0
                      ? 'border-2 border-primary-500 text-primary-500 hover:bg-primary-50'
                      : 'bg-primary-500 text-white hover:bg-primary-600'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>* Todos los planes incluyen actualizaciones de seguridad y soporte básico</p>
          <p className="mt-1">** Facturación mensual. Cancela cuando quieras.</p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;