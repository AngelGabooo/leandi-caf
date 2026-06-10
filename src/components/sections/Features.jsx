import React from 'react';
import { Camera, LineChart, Bot, BarChart3, Users, MapPin, Download, TrendingUp, Coffee, Award, Share2, Bell } from 'lucide-react';

const Features = () => {
  const plans = [
    {
      name: 'Pequeño Productor',
      icon: <Coffee className="w-8 h-8" />,
      color: 'green',
      limit: '10 análisis/mes',
      features: [
        { icon: Camera, text: 'Escáner fotográfico asistido' },
        { icon: LineChart, text: 'Puntaje SCA estimado' },
        { icon: Bot, text: 'Asistente de tueste y precios' },
        { icon: Share2, text: 'Historial de análisis' },
        { icon: Award, text: 'Catálogo de defectos' },
      ]
    },
    {
      name: 'Cooperativas',
      icon: <Users className="w-8 h-8" />,
      color: 'blue',
      price: '$299',
      period: 'mes',
      features: [
        { icon: BarChart3, text: 'Análisis ilimitados' },
        { icon: Download, text: 'Reportes PDF/CSV' },
        { icon: Users, text: 'Dashboard por región' },
        { icon: Bell, text: 'Alertas de calidad' },
        { icon: TrendingUp, text: 'Métricas de tendencia' },
      ]
    },
    {
      name: 'Compradores',
      icon: <TrendingUp className="w-8 h-8" />,
      color: 'purple',
      price: '$499',
      period: 'mes',
      features: [
        { icon: MapPin, text: 'Mapa interactivo de lotes' },
        { icon: Users, text: 'Contacto directo con productor' },
        { icon: TrendingUp, text: 'Calculadora de tueste' },
        { icon: Download, text: 'Reportes de trazabilidad' },
        { icon: Award, text: 'Certificación de lote' },
      ]
    }
  ];

  const colorClasses = {
    green: 'bg-green-100 text-green-600 border-green-200',
    blue: 'bg-blue-100 text-blue-600 border-blue-200',
    purple: 'bg-purple-100 text-purple-600 border-purple-200',
  };

  return (
    <section id="funcionalidades" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-up">
          <span className="text-primary-500 font-semibold text-sm uppercase tracking-wide">Funcionalidades</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mt-2 mb-4">
            Una solución para cada{' '}
            <span className="text-primary-500">perfil</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Diseñado para las necesidades específicas de cada actor en la cadena del café
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-up" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className={`p-6 ${colorClasses[plan.color]} border-b-2`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md">
                    {plan.icon}
                  </div>
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                </div>
                {plan.price ? (
                  <div className="mt-4">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="text-gray-600">/{plan.period}</span>
                    <p className="text-sm text-gray-500 mt-1">+ IVA</p>
                  </div>
                ) : (
                  <div className="mt-4">
                    <span className="text-2xl font-bold text-green-600">Gratuito</span>
                    <p className="text-sm text-gray-500">{plan.limit}</p>
                  </div>
                )}
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <feature.icon className="w-5 h-5 text-primary-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature.text}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full mt-6 py-3 rounded-full font-semibold transition ${
                  plan.price 
                    ? 'bg-primary-500 text-white hover:bg-primary-600' 
                    : 'border-2 border-primary-500 text-primary-500 hover:bg-primary-50'
                }`}>
                  {plan.price ? 'Contratar ahora' : 'Comenzar gratis'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Funcionalidades generales */}
        <div className="mt-16 bg-white rounded-2xl p-8 border border-gray-200">
          <h3 className="text-2xl font-bold text-center mb-6">✨ Funcionalidades para todos los usuarios</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-primary-500" />
              </div>
              <p className="font-semibold">Registro y autenticación segura</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Share2 className="w-6 h-6 text-primary-500" />
              </div>
              <p className="font-semibold">Historial de análisis realizados</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="w-6 h-6 text-primary-500" />
              </div>
              <p className="font-semibold">Catálogo didáctico de defectos oficiales</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;