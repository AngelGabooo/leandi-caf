import React from 'react';
import { Check } from 'lucide-react';

const PricingCard = ({ plan, isPopular = false }) => {
  return (
    <div className={`relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${isPopular ? 'ring-2 ring-primary-500 scale-105' : ''}`}>
      {isPopular && (
        <div className="absolute top-0 right-0 bg-primary-500 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold">
          Más popular
        </div>
      )}
      <div className="p-6 border-b border-gray-200">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            {plan.icon}
          </div>
          <h3 className="text-2xl font-bold text-gray-800">{plan.name}</h3>
          <div className="mt-4">
            <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
            {plan.price > 0 && <span className="text-gray-500">/{plan.period}</span>}
          </div>
          <p className="text-gray-500 text-sm mt-2">{plan.description}</p>
        </div>
      </div>
      <div className="p-6">
        <ul className="space-y-3 mb-8">
          {plan.features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-3">
              <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
        <button className={`w-full py-3 rounded-full font-semibold transition ${
          plan.price === 0 
            ? 'border-2 border-primary-500 text-primary-500 hover:bg-primary-50' 
            : 'bg-primary-500 text-white hover:bg-primary-600'
        }`}>
          {plan.buttonText}
        </button>
      </div>
    </div>
  );
};

export default PricingCard;