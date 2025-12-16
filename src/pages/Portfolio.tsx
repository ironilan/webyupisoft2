import React, { useState } from 'react';
import { ExternalLink, Github, Filter, Calendar, Users, Code } from 'lucide-react';

const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Plataforma completa de comercio electrónico con panel de administración, pasarela de pagos y gestión de inventario.',
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'web',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
      client: 'TechCommerce S.A.',
      duration: '4 meses',
      team: '5 desarrolladores',
      features: [
        'Catálogo de productos dinámico',
        'Carrito de compras avanzado',
        'Panel de administración completo',
        'Integración con múltiples pasarelas de pago',
        'Sistema de inventario en tiempo real',
        'Reportes y analytics detallados'
      ],
      results: [
        'Aumento del 300% en ventas online',
        'Reducción del 50% en tiempo de gestión',
        'Mejora del 85% en experiencia del usuario'
      ],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Aplicación móvil para gestión de tareas con sincronización en tiempo real y colaboración en equipo.',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'mobile',
      technologies: ['React Native', 'Firebase', 'Redux', 'Push Notifications'],
      client: 'ProductivityCorp',
      duration: '3 meses',
      team: '3 desarrolladores',
      features: [
        'Gestión de tareas y proyectos',
        'Colaboración en tiempo real',
        'Notificaciones push inteligentes',
        'Sincronización offline',
        'Reportes de productividad',
        'Integración con calendarios'
      ],
      results: [
        'Incremento del 40% en productividad del equipo',
        '95% de satisfacción de usuarios',
        'Reducción del 60% en reuniones de seguimiento'
      ],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 3,
      title: 'CRM System',
      description: 'Sistema de gestión de relaciones con clientes para empresas medianas con automatización de procesos.',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'enterprise',
      technologies: ['Vue.js', 'Python', 'PostgreSQL', 'Docker', 'Redis'],
      client: 'SalesForce Pro',
      duration: '6 meses',
      team: '7 desarrolladores',
      features: [
        'Gestión completa de leads y oportunidades',
        'Automatización de workflows',
        'Dashboard ejecutivo con KPIs',
        'Integración con email marketing',
        'Reportes avanzados y forecasting',
        'API para integraciones externas'
      ],
      results: [
        'Aumento del 250% en conversión de leads',
        'Reducción del 70% en tiempo de seguimiento',
        'ROI del 400% en el primer año'
      ],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 4,
      title: 'Learning Management System',
      description: 'Plataforma educativa con videos, quizzes, seguimiento de progreso y certificaciones.',
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'web',
      technologies: ['Next.js', 'Express', 'MySQL', 'AWS', 'WebRTC'],
      client: 'EduTech Solutions',
      duration: '5 meses',
      team: '6 desarrolladores',
      features: [
        'Plataforma de cursos online',
        'Sistema de evaluaciones y certificaciones',
        'Videoconferencias integradas',
        'Seguimiento de progreso detallado',
        'Foros de discusión',
        'Gamificación y badges'
      ],
      results: [
        'Incremento del 180% en engagement',
        '92% de tasa de finalización de cursos',
        'Reducción del 80% en costos de capacitación'
      ],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 5,
      title: 'IoT Dashboard',
      description: 'Dashboard para monitoreo y control de dispositivos IoT en tiempo real con alertas inteligentes.',
      image: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'enterprise',
      technologies: ['Angular', 'Node.js', 'InfluxDB', 'WebSocket', 'MQTT'],
      client: 'SmartFactory Inc.',
      duration: '4 meses',
      team: '4 desarrolladores',
      features: [
        'Monitoreo en tiempo real de sensores',
        'Alertas y notificaciones automáticas',
        'Visualización de datos históricos',
        'Control remoto de dispositivos',
        'Reportes de eficiencia energética',
        'Integración con sistemas ERP'
      ],
      results: [
        'Reducción del 35% en costos operativos',
        'Mejora del 50% en eficiencia energética',
        'Prevención del 90% de fallas críticas'
      ],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 6,
      title: 'Fitness Tracker',
      description: 'App móvil para seguimiento de ejercicios, planes nutricionales y comunidad fitness.',
      image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'mobile',
      technologies: ['Flutter', 'Firebase', 'HealthKit', 'Google Fit'],
      client: 'FitLife App',
      duration: '3 meses',
      team: '4 desarrolladores',
      features: [
        'Seguimiento de actividad física',
        'Planes de entrenamiento personalizados',
        'Contador de calorías y nutrición',
        'Comunidad y desafíos',
        'Integración con wearables',
        'Coach virtual con IA'
      ],
      results: [
        'Incremento del 200% en retención de usuarios',
        '4.8 estrellas en app stores',
        'Crecimiento del 150% en usuarios activos'
      ],
      liveUrl: '#',
      githubUrl: '#'
    }
  ];

  const categories = [
    { id: 'all', name: 'Todos', count: projects.length },
    { id: 'web', name: 'Web Apps', count: projects.filter(p => p.category === 'web').length },
    { id: 'mobile', name: 'Móvil', count: projects.filter(p => p.category === 'mobile').length },
    { id: 'enterprise', name: 'Enterprise', count: projects.filter(p => p.category === 'enterprise').length }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const scrollToContact = () => {
    window.location.href = '/#contact';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[#0288D1] to-[#03ADED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Nuestro Portafolio
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Proyectos que demuestran nuestra experiencia y pasión por la innovación tecnológica
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center space-x-2 ${
                  activeFilter === category.id
                    ? 'bg-[#0288D1] text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                }`}
              >
                <Filter className="h-4 w-4" />
                <span>{category.name}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  activeFilter === category.id ? 'bg-white/20' : 'bg-gray-200'
                }`}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500"
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  
                  {/* Overlay Actions */}
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <a
                      href={project.liveUrl}
                      className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                    >
                      <ExternalLink className="h-4 w-4 text-gray-700" />
                    </a>
                    <a
                      href={project.githubUrl}
                      className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                    >
                      <Github className="h-4 w-4 text-gray-700" />
                    </a>
                  </div>

                  {/* Project Info Overlay */}
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{project.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{project.team}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  {/* Header */}
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-3">
                      {project.description}
                    </p>
                    <div className="text-sm text-[#0288D1] font-medium">
                      Cliente: {project.client}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center">
                      <Code className="h-4 w-4 mr-2" />
                      Tecnologías
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 mb-3">Características Principales</h4>
                    <ul className="space-y-2">
                      {project.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-[#0288D1] rounded-full mt-2 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Results */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-bold text-gray-900 mb-3">Resultados Obtenidos</h4>
                    <ul className="space-y-2">
                      {project.results.map((result, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#0288D1] to-[#03ADED]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            ¿Tienes un proyecto en mente?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Contáctanos para discutir cómo podemos ayudarte a crear la próxima gran solución
          </p>
          <button
            onClick={scrollToContact}
            className="bg-white text-[#0288D1] px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Iniciar Proyecto
          </button>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;