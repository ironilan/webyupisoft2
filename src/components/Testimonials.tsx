import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Elena Vargas',
      role: 'CEO de TechStart',
      company: 'TechStart Solutions',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=150',
      content: 'DevTech Pro transformó completamente nuestra plataforma digital. Su equipo no solo entregó código de excelente calidad, sino que también aportó ideas innovadoras que mejoraron significativamente la experiencia de nuestros usuarios.',
      rating: 5,
      project: 'Plataforma E-learning'
    },
    {
      name: 'Roberto Silva',
      role: 'Director de Tecnología',
      company: 'InnovateCorp',
      image: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=150',
      content: 'La profesionalidad y expertise técnico del equipo es excepcional. Desarrollaron nuestra aplicación móvil en tiempo récord sin comprometer la calidad. Definitivamente los recomendaría para cualquier proyecto tecnológico.',
      rating: 5,
      project: 'App Móvil Empresarial'
    },
    {
      name: 'Carmen Rodriguez',
      role: 'Fundadora',
      company: 'StartupHub',
      image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
      content: 'Trabajar con DevTech Pro fue una experiencia fantástica. Su enfoque consultivo nos ayudó a definir mejor nuestros requerimientos y el resultado final superó nuestras expectativas. Son verdaderos partners tecnológicos.',
      rating: 5,
      project: 'Sistema CRM Personalizado'
    },
    {
      name: 'Luis Martinez',
      role: 'Gerente General',
      company: 'RetailPlus',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=150',
      content: 'Su capacidad para entender nuestras necesidades de negocio y traducirlas en soluciones tecnológicas efectivas es impresionante. El sistema que desarrollaron ha optimizado nuestros procesos internos considerablemente.',
      rating: 5,
      project: 'Sistema de Gestión Retail'
    }
  ];

  // Auto-advance testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);
  };

  const prevTestimonial = () => {
    setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);
  };

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Lo que Dicen Nuestros Clientes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            La satisfacción de nuestros clientes es nuestra mayor motivación
          </p>
        </div>

        {/* Testimonial Slider */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-[#0288D1]/5 to-[#03ADED]/5 rounded-3xl p-8 md:p-12 relative overflow-hidden border border-[#0288D1]/10">
            {/* Background Quote */}
            <div className="absolute top-4 left-4 opacity-10">
              <Quote className="h-24 w-24 text-[#0288D1]" />
            </div>

            {/* Current Testimonial */}
            <div className="relative z-10">
              {/* Stars */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-lg md:text-xl text-gray-700 leading-relaxed text-center mb-8 italic">
                "{testimonials[currentIndex].content}"
              </blockquote>

              {/* Author */}
              <div className="flex flex-col items-center">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover mb-4 ring-4 ring-white shadow-lg"
                />
                <div className="text-center">
                  <h4 className="font-bold text-gray-900 text-lg">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-[#0288D1] font-medium">
                    {testimonials[currentIndex].role}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {testimonials[currentIndex].company}
                  </p>
                  <div className="mt-2 px-3 py-1 bg-[#0288D1]/10 text-[#0288D1] text-xs rounded-full inline-block">
                    {testimonials[currentIndex].project}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors z-20"
            >
              <ChevronLeft className="h-6 w-6 text-gray-700" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors z-20"
            >
              <ChevronRight className="h-6 w-6 text-gray-700" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-[#0288D1] scale-125'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#0288D1] mb-2">98%</div>
            <div className="text-gray-600">Satisfacción del Cliente</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#03ADED] mb-2">50+</div>
            <div className="text-gray-600">Clientes Satisfechos</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">500+</div>
            <div className="text-gray-600">Proyectos Completados</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
            <div className="text-gray-600">Soporte Técnico</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;