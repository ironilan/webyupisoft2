import React, { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { name: 'Inicio', href: '/' },
    { name: 'Servicios', href: '/servicios' },
    { name: 'Productos', href: '/productos' },
    { name: 'Portafolio', href: '/portafolio' },
    { name: 'Contacto', href: '/contacto' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleContactClick = () => {
    setIsMobileMenuOpen(false);
  };

  const isActive = (href: string) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname === href;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Enhanced Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-[#0288D1] rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
              <Code2 className="h-6 w-6 text-white" />
            </div>
            <span className={`text-xl font-bold transition-all duration-300 ${
              isScrolled ? 'text-gray-900' : 'text-white'
            } group-hover:scale-105`}>
              YupiSoft
            </span>
          </Link>

          {/* Enhanced Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={handleContactClick}
                className={`relative px-4 py-2 text-base font-medium rounded-lg transition-all duration-300 ease-in-out group ${
                  isActive(item.href)
                    ? isScrolled
                      ? 'text-[#0288D1] bg-blue-50 font-semibold shadow-sm'
                      : 'text-white bg-white/20 font-semibold backdrop-blur-sm'
                    : isScrolled 
                      ? 'text-gray-700 hover:text-[#0288D1] hover:bg-blue-50' 
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                <span className="relative z-10">{item.name}</span>
                {!isActive(item.href) && (
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0288D1]/10 to-[#03ADED]/10 rounded-lg transform scale-0 group-hover:scale-100 transition-transform duration-300" />
                )}
              </Link>
            ))}
          </nav>

          {/* Enhanced CTA Button */}
          <div className="hidden md:block">
            <Link
              to="/contacto"
              className="group relative bg-[#0288D1] text-white px-6 py-2 rounded-full font-medium hover:bg-[#0277BD] hover:shadow-lg transform hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10">Comenzar Proyecto</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#03ADED] to-[#0288D1] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </Link>
          </div>

          {/* Enhanced Mobile Menu Button */}
          <button
            className={`md:hidden p-2 rounded-lg transition-all duration-300 ${
              isScrolled 
                ? 'text-gray-900 hover:bg-gray-100' 
                : 'text-white hover:bg-white/10'
            } ${isMobileMenuOpen ? 'rotate-180' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Enhanced Mobile Menu with Slide Animation */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${
        isMobileMenuOpen 
          ? 'max-h-96 opacity-100' 
          : 'max-h-0 opacity-0'
      } overflow-hidden bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-lg`}>
        <div className="px-4 py-2 space-y-1">
          {navigationItems.map((item, index) => (
            <Link
              key={item.name}
              to={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-3 text-base font-medium rounded-lg transition-all duration-300 transform ${
                isActive(item.href)
                  ? 'text-[#0288D1] bg-blue-50 font-semibold shadow-sm'
                  : 'text-gray-700 hover:text-[#0288D1] hover:bg-blue-50'
              } ${
                isMobileMenuOpen 
                  ? 'translate-x-0 opacity-100' 
                  : 'translate-x-4 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {item.name}
            </Link>
          ))}
          <Link
            to="/contacto"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`block w-full mt-4 bg-[#0288D1] text-white px-6 py-3 rounded-full font-medium hover:bg-[#0277BD] transition-all duration-300 transform text-center ${
              isMobileMenuOpen 
                ? 'translate-x-0 opacity-100' 
                : 'translate-x-4 opacity-0'
            }`}
            style={{ transitionDelay: `${navigationItems.length * 50}ms` }}
          >
            Comenzar Proyecto
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;