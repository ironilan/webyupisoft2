import React, { useState } from 'react';
import { ShoppingCart, Calendar, Package, FileText, CheckCircle, ArrowRight, Star, Users, TrendingUp, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductsSection: React.FC = () => {
  const [activeProduct, setActiveProduct] = useState(0);

  const products = [
    {
      id: 1,
      title: 'Sistema de Ventas con Inventario',
      subtitle: 'VentasPro',
      description: 'Solución completa para gestionar ventas, inventario y reportes en tiempo real. Ideal para comercios y distribuidoras.',
      icon: <ShoppingCart className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-blue-500 to-cyan-500',
      features: [
        'Control de inventario en tiempo real',
        'Punto de venta (POS) intuitivo',
        'Gestión de proveedores y clientes',
        'Reportes y análisis de ventas',
        'Alertas de stock mínimo',
        'Múltiples métodos de pago',
        'Códigos de barras y QR',
        'Dashboard ejecutivo'
      ],
      benefits: [
        'Reduce errores de inventario en 95%',
        'Aumenta velocidad de ventas 3x',
        'Reportes automáticos diarios'
      ],
      pricing: 'Desde $299/mes',
      demo: '#'
    },
    {
      id: 2,
      title: 'Sistema de Reservas',
      subtitle: 'ReservaPro',
      description: 'Plataforma integral para gestionar reservas, citas y disponibilidad. Perfect para hoteles, restaurantes y servicios.',
      icon: <Calendar className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-purple-500 to-pink-500',
      features: [
        'Calendario de disponibilidad',
        'Reservas online 24/7',
        'Confirmaciones automáticas',
        'Gestión de recursos y salas',
        'Notificaciones por email/SMS',
        'Panel de administración',
        'Integración con pagos',
        'Reportes de ocupación'
      ],
      benefits: [
        'Aumenta reservas online 250%',
        'Reduce cancelaciones 40%',
        'Automatiza confirmaciones'
      ],
      pricing: 'Desde $199/mes',
      demo: '#'
    },
    {
      id: 3,
      title: 'Catálogo de Productos con Pedidos',
      subtitle: 'CatalogoPro',
      description: 'E-commerce completo con catálogo digital, carrito de compras y gestión de pedidos para ventas B2B y B2C.',
      icon: <Package className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-green-500 to-emerald-500',
      features: [
        'Catálogo digital interactivo',
        'Carrito de compras avanzado',
        'Gestión de pedidos completa',
        'Múltiples categorías y filtros',
        'Galería de imágenes HD',
        'Precios por cliente/mayorista',
        'Estados de pedido en tiempo real',
        'Integración con logística'
      ],
      benefits: [
        'Incrementa ventas online 300%',
        'Reduce tiempo de pedidos 60%',
        'Mejora experiencia del cliente'
      ],
      pricing: 'Desde $399/mes',
      demo: '#'
    },
    {
      id: 4,
      title: 'Facturación Electrónica',
      subtitle: 'FacturaPro',
      description: 'Sistema completo de facturación electrónica cumpliendo con normativas fiscales. Integrable con otros sistemas.',
      icon: <FileText className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-orange-500 to-red-500',
      features: [
        'Facturación electrónica certificada',
        'Cumplimiento normativo fiscal',
        'Timbrado automático',
        'Gestión de clientes y productos',
        'Reportes fiscales automáticos',
        'Integración con contabilidad',
        'Envío automático por email',
        'Portal del cliente'
      ],
      benefits: [
        'Cumplimiento fiscal 100%',
        'Reduce tiempo de facturación 80%',
        'Elimina errores manuales'
      ],
      pricing: 'Desde $149/mes',
      demo: '#'
    }
  ];

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Nuestros Productos
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sistemas empresariales listos para implementar que transformarán la operación de tu negocio
          </p>
        </div>

        {/* Enhanced Product Selection - Mobile Scroll, Desktop Grid */}
        <div className="mb-12">
          {/* Mobile: Horizontal Scroll */}
          <div className="md:hidden">
            <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
              {products.map((product, index) => (
                <button
                  key={product.id}
                  onClick={() => setActiveProduct(index)}
                  className={`flex-shrink-0 flex items-center space-x-3 px-6 py-4 rounded-2xl font-medium transition-all duration-300 min-w-max ${
                    activeProduct === index
                      ? 'bg-[#0288D1] text-white shadow-lg scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${activeProduct === index ? 'bg-white/20' : 'bg-gray-200'}`}>
                    {React.cloneElement(product.icon, { 
                      className: `h-5 w-5 ${activeProduct === index ? 'text-white' : 'text-gray-600'}` 
                    })}
                  </div>
                  <span className="font-semibold">{product.subtitle}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Desktop: Visual Grid */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map((product, index) => (
              <button
                key={product.id}
                onClick={() => setActiveProduct(index)}
                className={`group relative p-6 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
                  activeProduct === index
                    ? 'bg-[#0288D1] text-white shadow-xl scale-105'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow-lg'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 ${
                  activeProduct === index 
                    ? 'bg-white/20 text-white' 
                    : 'bg-[#0288D1] text-white group-hover:scale-110'
                }`}>
                  {React.cloneElement(product.icon, { className: 'h-6 w-6' })}
                </div>
                <h3 className="font-bold text-lg mb-2">{product.subtitle}</h3>
                <p className={`text-sm ${activeProduct === index ? 'text-white/80' : 'text-gray-600'}`}>
                  {product.title}
                </p>
                
                {/* Active Indicator */}
                {activeProduct === index && (
                  <div className="absolute top-4 right-4">
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Enhanced Active Product Display */}
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Enhanced Product Image */}
            <div className="relative overflow-hidden group">
              <img
                src={products[activeProduct].image}
                alt={products[activeProduct].title}
                className="w-full h-96 lg:h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              
              {/* Enhanced Overlay Content */}
              <div className="absolute bottom-6 left-6 text-white">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30">
                    {products[activeProduct].icon}
                  </div>
                  <div>
                    <span className="text-xl font-bold block">{products[activeProduct].subtitle}</span>
                    <span className="text-white/80 text-sm">Sistema Empresarial</span>
                  </div>
                </div>
                <div className="flex items-center space-x-6 text-sm">
                  <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span>4.9/5</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1">
                    <Users className="h-4 w-4" />
                    <span>500+ usuarios</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Product Details */}
            <div className="p-8 lg:p-12">
              <div className="mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {products[activeProduct].title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {products[activeProduct].description}
                </p>
              </div>

              {/* Enhanced Benefits */}
              <div className="mb-8">
                <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                  <TrendingUp className="h-5 w-5 text-[#0288D1] mr-2" />
                  Beneficios Clave
                </h4>
                <div className="space-y-3">
                  {products[activeProduct].benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3 group">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-200" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced Features Preview */}
              <div className="mb-8">
                <h4 className="font-bold text-gray-900 mb-4">Características Principales</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {products[activeProduct].features.slice(0, 6).map((feature, index) => (
                    <div key={index} className="flex items-start space-x-2 group">
                      <div className="w-2 h-2 bg-[#0288D1] rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform duration-200" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced Pricing and CTA */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl">
                <div>
                  <div className="text-2xl font-bold text-[#0288D1] mb-1">
                    {products[activeProduct].pricing}
                  </div>
                  <div className="text-sm text-gray-500">
                    Sin costos de instalación • Soporte incluido
                  </div>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => window.open(`https://wa.me/51972843376?text=¡Hola!%20Me%20interesa%20solicitar%20una%20demo%20de%20${products[activeProduct].subtitle}.%20¿Podrían%20brindarme%20más%20información?`, '_blank')}
                    className="group bg-[#0288D1] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#0277BD] hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center"
                  >
                    Solicitar Demo
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                  <Link
                    to="/productos"
                    className="group border-2 border-[#0288D1] text-[#0288D1] px-6 py-3 rounded-full font-semibold hover:bg-[#0288D1] hover:text-white transition-all duration-300 flex items-center"
                  >
                    Más Info
                    <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-[#0288D1] to-[#03ADED] rounded-2xl p-8 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 right-4 w-32 h-32 border border-white/20 rounded-full" />
              <div className="absolute bottom-4 left-4 w-24 h-24 border border-white/20 rounded-full" />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4">
                ¿Necesitas una solución personalizada?
              </h3>
              <p className="text-cyan-100 mb-6 max-w-2xl mx-auto">
                Todos nuestros productos pueden ser personalizados según las necesidades específicas de tu empresa
              </p>
              <button
                onClick={() => window.open('https://wa.me/51972843376?text=¡Hola!%20Me%20interesa%20una%20consulta%20personalizada%20gratuita%20sobre%20sus%20productos.%20¿Podrían%20contactarme?', '_blank')}
                className="group bg-white text-[#0288D1] px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 relative overflow-hidden"
              >
                <span className="relative z-10">Consulta Personalizada Gratuita</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-cyan-50 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;