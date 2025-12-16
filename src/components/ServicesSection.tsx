import React from 'react';
import { Code, Smartphone, Globe, Database, Cloud, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesSection: React.FC = () => {
  const services = [
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Desarrollo Web',
      description: 'Aplicaciones web modernas y responsivas utilizando las últimas tecnologías como React, Next.js y TypeScript.',
      features: ['React & Next.js', 'Responsive Design', 'SEO Optimizado', 'Performance']
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: 'Apps Móviles',
      description: 'Desarrollo de aplicaciones móviles nativas e híbridas para iOS y Android con experiencias excepcionales.',
      features: ['React Native', 'Flutter', 'iOS & Android', 'Cross-platform']
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: 'Software Personalizado',
      description: 'Soluciones de software a medida para automatizar procesos y optimizar operaciones empresariales.',
      features: ['Arquitectura Escalable', 'APIs RESTful', 'Microservicios', 'Integraciones']
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: 'Backend & APIs',
      description: 'Desarrollo de backends robustos y APIs escalables con tecnologías como Node.js, Python y PostgreSQL.',
      features: ['Node.js & Python', 'GraphQL & REST', 'Base de Datos', 'Documentación']
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      title: 'Cloud & DevOps',
      description: 'Despliegue y gestión en la nube con prácticas DevOps para garantizar alta disponibilidad.',
      features: ['AWS & Azure', 'Docker & Kubernetes', 'CI/CD', 'Monitoreo']
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Ciberseguridad',
      description: 'Implementación de medidas de seguridad avanzadas para proteger datos y sistemas críticos.',
      features: ['Auditorías', 'Penetration Testing', 'Compliance', 'Cifrado']
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: 'Hosting & Almacenamiento',
      description: 'Servicios de hosting confiable y almacenamiento seguro desde $5/mes con soporte 24/7.',
      features: ['Hosting Optimizado', 'SSL Incluido', 'Backup Diario', 'Soporte 24/7']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos soluciones tecnológicas completas para llevar tu negocio al siguiente nivel
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-[#0288D1] rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <div className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center text-sm text-gray-500">
                    <div className="w-1.5 h-1.5 bg-[#0288D1] rounded-full mr-3" />
                    {feature}
                  </div>
                ))}
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0288D1]/5 to-[#03ADED]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <Link
            to="/servicios"
            className="bg-[#0288D1] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#0277BD] transition-colors"
          >
            Ver Todos los Servicios
          </Link>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-[#0288D1] to-[#03ADED] rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              ¿Necesitas una solución personalizada?
            </h3>
            <p className="text-cyan-100 mb-6 max-w-2xl mx-auto">
              Contáctanos para discutir tu proyecto y descubrir cómo podemos ayudarte a alcanzar tus objetivos
            </p>
            <button
              onClick={() => window.open('https://wa.me/51972843376?text=¡Hola!%20Me%20interesa%20solicitar%20una%20consulta%20gratuita%20sobre%20sus%20servicios.%20¿Podrían%20contactarme?', '_blank')}
              className="bg-white text-[#0288D1] px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Solicitar Consulta Gratuita
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;