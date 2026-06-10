import React from 'react';
import { Mail, Code, Brain, Server, Award } from 'lucide-react';

const Team = () => {
  const team = [
    {
      name: 'Samuel Morales Rodríguez',
      matricula: '231172',
      role: 'Full Stack Developer & AI Engineer',
      bio: 'Especialista en visión por computadora e integración de modelos LLM locales. Responsable de la implementación de YOLOv8 y la arquitectura frontend.',
      icon: <Code className="w-6 h-6" />,
      color: 'from-blue-500 to-blue-600',
      achievements: ['Certificación en Deep Learning', 'Experiencia en React Native', 'Contribuciones open source']
    },
    {
      name: 'Angel Gabriel Garcia Samayoa',
      matricula: '231183',
      role: 'ML Engineer & Data Scientist',
      bio: 'Experto en modelos de regresión y optimización de algoritmos de clasificación. Lidera el desarrollo del predictor de puntaje SCA y análisis de datos.',
      icon: <Brain className="w-6 h-6" />,
      color: 'from-purple-500 to-purple-600',
      achievements: ['Kaggle Competitions', 'Especialización en Scikit-Learn', 'Análisis de datasets de café']
    },
    {
      name: 'Martin Eduardo Estrada Garcia',
      matricula: '231200',
      role: 'Backend & DevOps Architect',
      bio: 'Arquitectura SaaS, bases de datos y despliegue de infraestructura escalable. Implementa FastAPI, PostgreSQL y orquestación con Docker.',
      icon: <Server className="w-6 h-6" />,
      color: 'from-green-500 to-green-600',
      achievements: ['Certificación AWS', 'Experiencia en DevOps', 'Seguridad en APIs']
    }
  ];

  return (
    <section id="equipo" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-up">
          <span className="text-primary-500 font-semibold text-sm uppercase tracking-wide">Equipo de trabajo</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mt-2 mb-4">
            Nuestro <span className="text-primary-500">Talento</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Estudiantes de noveno semestre del Grupo A, unidos por la innovación tecnológica para el campo chiapaneco
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-up border border-gray-100" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className={`bg-gradient-to-r ${member.color} p-6 text-white relative`}>
                <div className="absolute right-0 top-0 w-32 h-32 opacity-10">
                  <Award className="w-full h-full" />
                </div>
                <div className="relative">
                  <div className="w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center mb-4 mx-auto backdrop-blur">
                    {member.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-center">{member.name.split(' ')[0]} {member.name.split(' ')[1]}</h3>
                  <p className="text-center text-white/80 text-sm mt-1">Matrícula: {member.matricula}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="inline-block bg-primary-100 text-primary-600 px-3 py-1 rounded-full text-xs font-semibold mb-3">
                  {member.role}
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {member.bio}
                </p>
                <div className="border-t pt-3 mt-3">
                  <p className="text-xs font-semibold text-gray-500 mb-2">Logros destacados:</p>
                  <ul className="space-y-1">
                    {member.achievements.map((ach, i) => (
                      <li key={i} className="text-xs text-gray-500 flex items-center gap-1">
                        <span className="text-primary-400">•</span> {ach}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-center gap-4 mt-4 pt-3 border-t">
                  <a href="#" className="text-gray-400 hover:text-primary-500 transition">
                    <Mail size={18} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Información del grupo */}
        <div className="mt-12 bg-gradient-to-r from-primary-50 to-primary-100 rounded-2xl p-8 text-center">
          <div className="flex justify-center gap-8 flex-wrap">
            <div>
              <div className="text-3xl font-bold text-primary-600">3</div>
              <div className="text-sm text-gray-600">Integrantes</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600">Grupo A</div>
              <div className="text-sm text-gray-600">Noveno Semestre</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600">2026</div>
              <div className="text-sm text-gray-600">Proyecto Integrador</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600">Chiapas</div>
              <div className="text-sm text-gray-600">Innovación local</div>
            </div>
          </div>
          <div className="mt-6 text-gray-600">
            <p className="font-semibold">Misión:</p>
            <p className="text-sm">Democratizar la evaluación de calidad del café mediante IA para empoderar a los pequeños productores de Chiapas.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;