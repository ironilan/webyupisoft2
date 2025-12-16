import React from 'react';
import { Code, Smartphone, Globe, Database, Cloud, Shield, CheckCircle, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Globe className="h-12 w-12" />,
      title: 'Desarrollo Web',
      description: 'Aplicaciones web modernas y responsivas utilizando las últimas tecnologías como React, Next.js y TypeScript.',
      features: [
        'Aplicaciones web responsivas y modernas',
        'Desarrollo con React, Next.js y TypeScript',
        'Optimización SEO y rendimiento',
        'Integración con APIs y servicios externos',
        'Diseño UX/UI profesional',
        'Testing automatizado y control de calidad'
      ],
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
      pricing: 'Desde $2,500',
      timeline: '4-8 semanas'
    },
    {
      icon: <Smartphone className="h-12 w-12" />,
      title: 'Aplicaciones Móviles',
      description: 'Desarrollo de aplicaciones móviles nativas e híbridas para iOS y Android con experiencias excepcionales.',
      features: [
        'Apps nativas para iOS y Android',
        'Desarrollo híbrido con React Native',
        'Integración con servicios en la nube',
        'Push notifications y analytics',
        'Publicación en App Store y Google Play',
        'Mantenimiento y actualizaciones'
      ],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
      pricing: 'Desde $4,000',
      timeline: '6-12 semanas'
    },
    {
      icon: <Code className="h-12 w-12" />,
      title: 'Software Personalizado',
      description: 'Soluciones de software a medida para automatizar procesos y optimizar operaciones empresariales.',
      features: [
        'Análisis de requerimientos detallado',
        'Arquitectura escalable y robusta',
        'Integración con sistemas existentes',
        'Automatización de procesos de negocio',
        'Reportes y dashboards ejecutivos',
        'Capacitación y documentación completa'
      ],
      technologies: ['Python', 'Java', '.NET', 'PostgreSQL', 'Docker'],
      pricing: 'Desde $5,000',
      timeline: '8-16 semanas'
    },
    {
      icon: <Database className="h-12 w-12" />,
      title: 'Backend & APIs',
      description: 'Desarrollo de backends robustos y APIs escalables con tecnologías como Node.js, Python y PostgreSQL.',
      features: [
        'APIs RESTful y GraphQL',
        'Arquitectura de microservicios',
        'Bases de datos optimizadas',
        'Autenticación y autorización segura',
        'Documentación técnica completa',
        'Monitoreo y logging avanzado'
      ],
      technologies: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Redis'],
      pricing: 'Desde $3,000',
      timeline: '4-10 semanas'
    },
    {
      icon: <Cloud className="h-12 w-12" />,
      title: 'Cloud & DevOps',
      description: 'Despliegue y gestión en la nube con prácticas DevOps para garantizar alta disponibilidad.',
      features: [
        'Migración a la nube (AWS, Azure, GCP)',
        'Configuración de CI/CD pipelines',
        'Containerización con Docker y Kubernetes',
        'Monitoreo y alertas automatizadas',
        'Backup y recuperación de desastres',
        'Optimización de costos en la nube'
      ],
      technologies: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform'],
      pricing: 'Desde $2,000',
      timeline: '2-6 semanas'
    },
    {
      icon: <Shield className="h-12 w-12" />,
      title: 'Ciberseguridad',
      description: 'Implementación de medidas de seguridad avanzadas para proteger datos y sistemas críticos.',
      features: [
        'Auditorías de seguridad completas',
        'Penetration testing y vulnerability assessment',
        'Implementación de protocolos de seguridad',
        'Cumplimiento normativo (GDPR, SOX, etc.)',
        'Capacitación en seguridad para equipos',
        'Monitoreo continuo de amenazas'
      ],
      technologies: ['OWASP', 'SSL/TLS', 'OAuth', 'JWT', 'Encryption'],
      pricing: 'Desde $3,500',
      timeline: '3-8 semanas'
    },
    {
      icon: <Database className="h-12 w-12" />,
      title: 'Hosting & Almacenamiento',
      description: 'Servicios de hosting confiable y almacenamiento seguro para tus aplicaciones y datos empresariales.',
      features: [
        'Hosting web optimizado y rápido',
        'Almacenamiento en la nube seguro',
        'Backup automático diario',
        'SSL certificado incluido',
        'Soporte técnico 24/7',
        'Panel de control intuitivo',
        'Escalabilidad según demanda',
        'Monitoreo de uptime continuo'
      ],
      technologies: ['Linux', 'Apache/Nginx', 'MySQL', 'SSD Storage', 'CDN'],
      pricing: 'Desde $5/mes',
      timeline: '1-2 días'
    }
  ];

  const scrollToContact = () => {
    window.location.href = '/#contact';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[#0288D1] to-[#03ADED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Nuestros Servicios
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Soluciones tecnológicas completas para llevar tu negocio al siguiente nivel
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100"
              >
                {/* Header */}
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-16 h-16 bg-[#0288D1] rounded-xl flex items-center justify-center text-white flex-shrink-0">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-bold text-gray-900 mb-4">¿Qué incluye?</h4>
                  <div className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-[#0288D1] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="font-bold text-gray-900 mb-3">Tecnologías</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Pricing and Timeline */}
                <div className="flex justify-between items-center mb-6 p-4 bg-gray-50 rounded-lg">
                  <div>
                    <div className="text-sm text-gray-500">Precio desde</div>
                    <div className="text-xl font-bold text-[#0288D1]">{service.pricing}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Tiempo estimado</div>
                    <div className="text-lg font-semibold text-gray-900">{service.timeline}</div>
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={scrollToContact}
                  className="w-full bg-[#0288D1] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#0277BD] transition-colors flex items-center justify-center space-x-2"
                >
                  <span>Solicitar Cotización</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#0288D1] to-[#03ADED]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            ¿Necesitas una solución personalizada?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Contáctanos para discutir tu proyecto y descubrir cómo podemos ayudarte
          </p>
          <button
            onClick={scrollToContact}
            className="bg-white text-[#0288D1] px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Consulta Gratuita
          </button>
        </div>
      </section>
    </div>
  );
};

export default Services;