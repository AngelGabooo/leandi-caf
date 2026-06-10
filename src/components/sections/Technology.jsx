import React from 'react';
import { Cpu, Brain, Database, Layout, Cloud, Eye, Server, Shield, Code } from 'lucide-react';

const Technology = () => {
  const techStack = [
    {
      category: 'Visión por Computadora',
      icon: <Eye className="w-8 h-8" />,
      items: ['YOLOv8', 'MobileNetV3', 'OpenCV', 'TensorFlow'],
      description: 'Detección y clasificación de defectos en granos de café con precisión >95%',
      color: 'from-blue-500 to-blue-600'
    },
    {
      category: 'Machine Learning',
      icon: <Brain className="w-8 h-8" />,
      items: ['Scikit-Learn', 'Random Forest', 'XGBoost', 'Pandas'],
      description: 'Predictor de puntaje SCA basado en métricas físicas',
      color: 'from-purple-500 to-purple-600'
    },
    {
      category: 'LLM Local',
      icon: <Cpu className="w-8 h-8" />,
      items: ['Ollama', 'Llama 3 8B', 'Mistral 7B', 'LangChain'],
      description: 'Generación de reportes sin costos de API externas',
      color: 'from-green-500 to-green-600'
    },
    {
      category: 'Frontend',
      icon: <Layout className="w-8 h-8" />,
      items: ['React', 'Flutter', 'Tailwind CSS', 'Vite'],
      description: 'Interfaz multiplataforma accesible en campo',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      category: 'Backend',
      icon: <Server className="w-8 h-8" />,
      items: ['FastAPI', 'Docker', 'Redis', 'Nginx'],
      description: 'Arquitectura escalable tipo SaaS',
      color: 'from-orange-500 to-orange-600'
    },
    {
      category: 'Base de Datos',
      icon: <Database className="w-8 h-8" />,
      items: ['PostgreSQL', 'TimescaleDB', 'S3 Storage', 'Prisma'],
      description: 'Persistencia de análisis e historiales',
      color: 'from-red-500 to-red-600'
    }
  ];

  return (
    <section id="tecnologia" className="py-20 bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-up">
          <span className="text-primary-400 font-semibold text-sm uppercase tracking-wide">Tech Stack</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-2 mb-4">
            Tecnologías <span className="text-primary-400">Aplicadas</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Combinamos IA de vanguardia con arquitectura escalable para ofrecer la mejor experiencia
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techStack.map((tech, idx) => (
            <div key={idx} className="bg-gray-800/50 backdrop-blur rounded-2xl p-6 hover:bg-gray-800 transition-all duration-300 hover:transform hover:-translate-y-1 animate-fade-up border border-gray-700" style={{ animationDelay: `${idx * 0.05}s` }}>
              <div className={`w-16 h-16 bg-gradient-to-r ${tech.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                {tech.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{tech.category}</h3>
              <p className="text-gray-400 mb-3 text-sm">{tech.description}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {tech.items.map((item, i) => (
                  <span key={i} className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-xs font-mono">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Arquitectura del Sistema */}
        <div className="mt-16 bg-gray-800/30 rounded-2xl p-8 border border-gray-700 animate-fade-up" style={{ animationDelay: '0.3s' }}>
          <h3 className="text-2xl font-bold text-center mb-8 text-white">Arquitectura del Sistema</h3>
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                <Layout className="w-10 h-10 text-white" />
              </div>
              <p className="mt-2 font-semibold text-white">App Móvil</p>
              <p className="text-sm text-gray-400">Flutter/React Native</p>
            </div>
            <div className="text-2xl text-primary-400 animate-pulse">→</div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                <Cloud className="w-10 h-10 text-white" />
              </div>
              <p className="mt-2 font-semibold text-white">API Gateway</p>
              <p className="text-sm text-gray-400">FastAPI + Nginx</p>
            </div>
            <div className="text-2xl text-primary-400 animate-pulse">→</div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                <Brain className="w-10 h-10 text-white" />
              </div>
              <p className="mt-2 font-semibold text-white">IA Models</p>
              <p className="text-sm text-gray-400">YOLOv8 + Llama 3</p>
            </div>
            <div className="text-2xl text-primary-400 animate-pulse">→</div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                <Database className="w-10 h-10 text-white" />
              </div>
              <p className="mt-2 font-semibold text-white">PostgreSQL</p>
              <p className="text-sm text-gray-400">Persistencia + Cache</p>
            </div>
          </div>
          
          <div className="mt-8 text-center text-gray-400 text-sm">
            <p>🔒 Arquitectura escalable horizontalmente | 🔄 Balanceo de carga automático | 🚀 Tiempo de respuesta &lt; 2s</p>
          </div>
        </div>

        {/* Beneficios técnicos */}
        <div className="mt-8 grid md:grid-cols-3 gap-4 text-center">
          <div className="bg-gray-800/30 rounded-lg p-4">
            <Shield className="w-6 h-6 text-primary-400 mx-auto mb-2" />
            <p className="text-sm font-semibold">LLM Local sin costos de API</p>
            <p className="text-xs text-gray-400">Ahorro de $500-1000 USD/mes en APIs externas</p>
          </div>
          <div className="bg-gray-800/30 rounded-lg p-4">
            <Server className="w-6 h-6 text-primary-400 mx-auto mb-2" />
            <p className="text-sm font-semibold">Procesamiento en tiempo real</p>
            <p className="text-xs text-gray-400">Inferencia &lt; 2 segundos por análisis</p>
          </div>
          <div className="bg-gray-800/30 rounded-lg p-4">
            <Code className="w-6 h-6 text-primary-400 mx-auto mb-2" />
            <p className="text-sm font-semibold">Multiplataforma</p>
            <p className="text-xs text-gray-400">Web + iOS + Android con una base de código</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;