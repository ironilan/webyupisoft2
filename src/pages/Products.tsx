import React, { useState } from 'react';
import { ShoppingCart, Calendar, Package, FileText, CheckCircle, ArrowRight, Star, Users, TrendingUp, Play } from 'lucide-react';

const Products: React.FC = () => {
  const [activeProduct, setActiveProduct] = useState(0);

  const products = [
    {
      id: 1,
      title: 'Sistema de Ventas con Inventario',
      subtitle: 'VentasPro',
      description: 'Solución completa para gestionar ventas, inventario y reportes en tiempo real. Ideal para comercios y distribuidoras.',
      icon: <ShoppingCart className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Control de inventario en tiempo real',
        'Punto de venta (POS) intuitivo',
        'Gestión de proveedores y clientes',
        'Reportes y análisis de ventas',
        'Alertas de stock mínimo',
        'Múltiples métodos de pago',
        'Códigos de barras y QR',
        'Dashboard ejecutivo',
        'Facturación electrónica integrada',
        'Gestión de usuarios y permisos',
        'Backup automático de datos',
        'Soporte técnico 24/7'
      ],
      benefits: [
        'Reduce errores de inventario en 95%',
        'Aumenta velocidad de ventas 3x',
        'Reportes automáticos diarios',
        'ROI del 300% en el primer año'
      ],
      pricing: 'Desde $299/mes',
      demo: '#',
      modules: [
        'Módulo de Ventas',
        'Módulo de Inventario',
        'Módulo de Reportes',
        'Módulo de Clientes',
        'Módulo de Proveedores'
      ]
    },
    {
      id: 2,
      title: 'Sistema de Reservas',
      subtitle: 'ReservaPro',
      description: 'Plataforma integral para gestionar reservas, citas y disponibilidad. Perfecto para hoteles, restaurantes y servicios.',
      icon: <Calendar className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Calendario de disponibilidad',
        'Reservas online 24/7',
        'Confirmaciones automáticas',
        'Gestión de recursos y salas',
        'Notificaciones por email/SMS',
        'Panel de administración',
        'Integración con pagos',
        'Reportes de ocupación',
        'Check-in/Check-out digital',
        'Gestión de tarifas dinámicas',
        'Portal del cliente',
        'Integración con redes sociales'
      ],
      benefits: [
        'Aumenta reservas online 250%',
        'Reduce cancelaciones 40%',
        'Automatiza confirmaciones',
        'Mejora satisfacción del cliente 85%'
      ],
      pricing: 'Desde $199/mes',
      demo: '#',
      modules: [
        'Módulo de Reservas',
        'Módulo de Calendario',
        'Módulo de Pagos',
        'Módulo de Clientes',
        'Módulo de Reportes'
      ]
    },
    {
      id: 3,
      title: 'Catálogo de Productos con Pedidos',
      subtitle: 'CatalogoPro',
      description: 'E-commerce completo con catálogo digital, carrito de compras y gestión de pedidos para ventas B2B y B2C.',
      icon: <Package className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Catálogo digital interactivo',
        'Carrito de compras avanzado',
        'Gestión de pedidos completa',
        'Múltiples categorías y filtros',
        'Galería de imágenes HD',
        'Precios por cliente/mayorista',
        'Estados de pedido en tiempo real',
        'Integración con logística',
        'Sistema de descuentos y promociones',
        'Wishlist y favoritos',
        'Comparador de productos',
        'Reviews y calificaciones'
      ],
      benefits: [
        'Incrementa ventas online 300%',
        'Reduce tiempo de pedidos 60%',
        'Mejora experiencia del cliente',
        'Automatiza proceso de ventas'
      ],
      pricing: 'Desde $399/mes',
      demo: '#',
      modules: [
        'Módulo de Catálogo',
        'Módulo de Pedidos',
        'Módulo de Clientes',
        'Módulo de Pagos',
        'Módulo de Logística'
      ]
    },
    {
      id: 4,
      title: 'Facturación Electrónica',
      subtitle: 'FacturaPro',
      description: 'Sistema completo de facturación electrónica cumpliendo con normativas fiscales. Integrable con otros sistemas.',
      icon: <FileText className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Facturación electrónica certificada',
        'Cumplimiento normativo fiscal',
        'Timbrado automático',
        'Gestión de clientes y productos',
        'Reportes fiscales automáticos',
        'Integración con contabilidad',
        'Envío automático por email',
        'Portal del cliente',
        'Notas de crédito y débito',
        'Comprobantes de retención',
        'Guías de remisión',
        'Reportes para SUNAT'
      ],
      benefits: [
        'Cumplimiento fiscal 100%',
        'Reduce tiempo de facturación 80%',
        'Elimina errores manuales',
        'Ahorra costos operativos 50%'
      ],
      pricing: 'Desde $149/mes',
      demo: '#',
      modules: [
        'Módulo de Facturación',
        'Módulo de Clientes',
        'Módulo de Productos',
        'Módulo de Reportes',
        'Módulo de Configuración'
      ]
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
            Nuestros Productos
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Sistemas empresariales listos para implementar que transformarán la operación de tu negocio
          </p>
        </div>
      </section>

      {/* Product Tabs */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {products.map((product, index) => (
              <button
                key={product.id}
                onClick={() => setActiveProduct(index)}
                className={`flex items-center space-x-3 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeProduct === index
                    ? 'bg-[#0288D1] text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                }`}
              >
                <div className={`p-1 rounded ${activeProduct === index ? 'bg-white/20' : 'bg-gray-200'}`}>
                  {React.cloneElement(product.icon, { 
                    className: `h-4 w-4 ${activeProduct === index ? 'text-white' : 'text-gray-600'}` 
                  })}
                </div>
                <span className="hidden sm:inline">{product.subtitle}</span>
              </button>
            ))}
          </div>

          {/* Active Product Display */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img
                  src={products[activeProduct].image}
                  alt={products[activeProduct].title}
                  className="w-full h-96 lg:h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
                      {products[activeProduct].icon}
                    </div>
                    <span className="text-lg font-semibold">{products[activeProduct].subtitle}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span>4.9/5</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>500+ usuarios</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-8 lg:p-12">
                <div className="mb-6">
                  <h3 className="text-3xl font-bold text-gray-900 mb-3">
                    {products[activeProduct].title}
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {products[activeProduct].description}
                  </p>
                </div>

                {/* Benefits */}
                <div className="mb-8">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                    <TrendingUp className="h-5 w-5 text-[#0288D1] mr-2" />
                    Beneficios Clave
                  </h4>
                  <div className="grid grid-cols-1 gap-3">
                    {products[activeProduct].benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing and CTA */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-2xl font-bold text-[#0288D1] mb-1">
                      {products[activeProduct].pricing}
                    </div>
                    <div className="text-sm text-gray-500">
                      Sin costos de instalación
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={scrollToContact}
                      className="bg-[#0288D1] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#0277BD] transition-colors flex items-center"
                    >
                      Solicitar Demo
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </button>
                    <button className="border-2 border-[#0288D1] text-[#0288D1] px-6 py-3 rounded-full font-semibold hover:bg-[#0288D1] hover:text-white transition-all duration-200">
                      Más Info
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Features List */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Características Completas de {products[activeProduct].subtitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {products[activeProduct].features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-[#0288D1] rounded-full mt-2 flex-shrink-0" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modules */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Módulos Incluidos
              </h3>
              <div className="space-y-4">
                {products[activeProduct].modules.map((module, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-4 flex items-center space-x-3">
                    <div className="w-8 h-8 bg-[#0288D1] rounded-lg flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <span className="font-medium text-gray-900">{module}</span>
                  </div>
                ))}
              </div>
            </div>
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
            Todos nuestros productos pueden ser personalizados según las necesidades específicas de tu empresa
          </p>
          <button
            onClick={scrollToContact}
            className="bg-white text-[#0288D1] px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Consulta Personalizada Gratuita
          </button>
        </div>
      </section>
    </div>
  );
};

export default Products;