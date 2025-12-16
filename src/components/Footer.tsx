import React from 'react';
import { Code2, Mail, Phone, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Inicio', href: '/' },
    { name: 'Servicios', href: '/servicios' },
    { name: 'Productos', href: '/productos' },
    { name: 'Portafolio', href: '/portafolio' },
    { name: 'Contacto', href: '/contacto' }
  ];

  const services = [
    'Desarrollo Web',
    'Aplicaciones Móviles',
    'Software Personalizado',
    'Backend & APIs',
    'Cloud & DevOps',
    'Ciberseguridad'
  ];

  const products = [
    'VentasPro - Sistema de Ventas',
    'ReservaPro - Sistema de Reservas',
    'CatalogoPro - Catálogo Digital',
    'FacturaPro - Facturación Electrónica'
  ];

  const legalLinks = [
    { name: 'Términos y Condiciones', href: '/terminos-condiciones' },
    { name: 'Política de Privacidad', href: '/politica-privacidad' },
    { name: 'Libro de Reclamaciones', href: '/libro-reclamaciones' }
  ];

  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, href: 'https://facebook.com/yupisoft', name: 'Facebook' },
    { icon: <Instagram className="h-5 w-5" />, href: 'https://instagram.com/yupisoft', name: 'Instagram' },
    { icon: <Linkedin className="h-5 w-5" />, href: 'https://linkedin.com/company/yupisoft', name: 'LinkedIn' },
    { icon: <Twitter className="h-5 w-5" />, href: 'https://tiktok.com/@yupisoft', name: 'TikTok' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-16">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="p-2 bg-[#0288D1] rounded-lg">
                <Code2 className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">YupiSoft</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Transformamos ideas en soluciones tecnológicas innovadoras. 
              Somos tu socio estratégico en desarrollo de software y sistemas empresariales.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="p-2 bg-gray-800 rounded-lg hover:bg-[#0288D1] transition-colors duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-white transition-colors block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-6">Servicios</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    to="/servicios"
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-bold text-lg mb-6">Productos</h3>
            <ul className="space-y-3">
              {products.map((product, index) => (
                <li key={index}>
                  <Link
                    to="/productos"
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer text-sm"
                  >
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info Section */}
        <div className="border-t border-gray-800 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-[#0288D1]" />
              <div className="text-gray-400">
                <p>+51 972 843 376</p>
                <p>+51 976 377 923</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-[#03ADED]" />
              <span className="text-gray-400">contacto@yupisoft.lat</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} YupiSoft. Todos los derechos reservados.
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              {legalLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.href}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-3 bg-[#0288D1] rounded-full shadow-lg hover:shadow-xl hover:bg-[#0277BD] transition-all duration-300 z-50"
        aria-label="Volver arriba"
      >
        <div className="w-6 h-6 border-t-2 border-r-2 border-white transform rotate-[-45deg]" />
      </button>
    </footer>
  );
};

export default Footer;