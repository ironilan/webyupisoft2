import React, { useEffect, useState } from 'react';
import { ArrowRight, Play, Star, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProducts = () => {
    const element = document.querySelector('#products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Background with Animated Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0288D1] via-[#03ADED] to-cyan-600" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse delay-500" />
        
        {/* Floating Elements */}
        <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-white/30 rounded-full animate-bounce delay-300" />
        <div className="absolute bottom-1/3 left-1/4 w-6 h-6 bg-white/20 rounded-full animate-bounce delay-700" />
        <div className="absolute top-1/3 left-1/3 w-3 h-3 bg-white/40 rounded-full animate-bounce delay-1000" />
      </div>

      {/* Content with Enhanced Animations */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`transition-all duration-1000 ease-out ${
          isLoaded 
            ? 'opacity-100 translate-y-0 scale-100' 
            : 'opacity-0 translate-y-8 scale-95'
        }`}>
          {/* Enhanced Badge with Animation */}
          <div className={`inline-flex items-center px-6 py-3 bg-white/15 backdrop-blur-md rounded-full text-white text-sm font-medium mb-8 border border-white/30 transition-all duration-700 delay-300 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            <Sparkles className="h-4 w-4 mr-2 text-yellow-400 animate-pulse" />
            Desarrolladores de Software Expertos
            <Star className="h-4 w-4 ml-2 text-yellow-400" />
          </div>

          {/* Enhanced Main Heading with Staggered Animation */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            <span className={`block transition-all duration-800 delay-500 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              Transformamos
            </span>
            <span className={`block bg-gradient-to-r from-cyan-200 via-white to-cyan-100 bg-clip-text text-transparent transition-all duration-800 delay-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              Ideas en Código
            </span>
          </h1>

          {/* Enhanced Subtitle */}
          <p className={`text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed transition-all duration-800 delay-900 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            Creamos soluciones de software innovadoras que impulsan el crecimiento de tu negocio. 
            Desde aplicaciones web hasta sistemas empresariales complejos.
          </p>

          {/* Enhanced Stats with Individual Animations */}
          <div className={`flex flex-wrap justify-center gap-8 mb-12 transition-all duration-800 delay-1100 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            {[
              { number: '500+', label: 'Proyectos Completados' },
              { number: '50+', label: 'Clientes Satisfechos' },
              { number: '5+', label: 'Años de Experiencia' }
            ].map((stat, index) => (
              <div key={index} className={`text-center transform transition-all duration-500 hover:scale-110 delay-${1200 + index * 100}`}>
                <div className="text-3xl font-bold text-white">{stat.number}</div>
                <div className="text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Enhanced CTA Buttons with Hover Animations */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-800 delay-1300 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            <button
              onClick={() => window.open('https://wa.me/51972843376?text=¡Hola!%20Me%20interesa%20comenzar%20un%20proyecto%20con%20YupiSoft.%20¿Podrían%20brindarme%20más%20información?', '_blank')}
              className="group relative bg-white text-[#0288D1] px-8 py-4 rounded-full font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center overflow-hidden"
            >
              <span className="relative z-10">Comenzar Proyecto</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300 relative z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0288D1]/10 to-[#03ADED]/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </button>
            
            <button
              onClick={scrollToProducts}
              className="group relative bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full font-semibold border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 flex items-center overflow-hidden"
            >
              <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
              <span>Ver Nuestros Productos</span>
              <div className="absolute inset-0 bg-white/5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce transition-all duration-800 delay-1500 ${
        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center relative overflow-hidden">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;