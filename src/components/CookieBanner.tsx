import React, { useState, useEffect } from 'react';
import { Cookie, X, Settings, Check } from 'lucide-react';

const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true, // Always true, cannot be disabled
    analytics: false,
    marketing: false,
    functional: false
  });

  useEffect(() => {
    // Check if user has already made a choice
    const cookieConsent = localStorage.getItem('cookieConsent');
    const hasSeenBanner = localStorage.getItem('hasSeenCookieBanner');
    
    if (!cookieConsent && !hasSeenBanner) {
      // Show banner after a short delay
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const allAccepted = {
      essential: true,
      analytics: true,
      marketing: true,
      functional: true
    };
    setPreferences(allAccepted);
    localStorage.setItem('cookieConsent', JSON.stringify(allAccepted));
    localStorage.setItem('hasSeenCookieBanner', 'true');
    setIsVisible(false);
  };

  const handleAcceptSelected = () => {
    localStorage.setItem('cookieConsent', JSON.stringify(preferences));
    localStorage.setItem('hasSeenCookieBanner', 'true');
    setIsVisible(false);
  };

  const handleRejectAll = () => {
    const essentialOnly = {
      essential: true,
      analytics: false,
      marketing: false,
      functional: false
    };
    setPreferences(essentialOnly);
    localStorage.setItem('cookieConsent', JSON.stringify(essentialOnly));
    localStorage.setItem('hasSeenCookieBanner', 'true');
    setIsVisible(false);
  };

  const handlePreferenceChange = (type: keyof typeof preferences) => {
    if (type === 'essential') return; // Essential cookies cannot be disabled
    setPreferences(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 pointer-events-none">
      <div className="w-full max-w-md pointer-events-auto">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-slide-in-left">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0288D1] to-[#03ADED] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Cookie className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-white font-bold">Configuración de Cookies</h3>
              </div>
              <button
                onClick={() => setIsVisible(false)}
                className="p-1 text-white/80 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {!showSettings ? (
              <>
                <p className="text-gray-700 text-sm mb-6 leading-relaxed">
                  Utilizamos cookies para mejorar su experiencia en nuestro sitio web, 
                  analizar el tráfico y personalizar el contenido. ¿Acepta el uso de cookies?
                </p>

                <div className="space-y-3">
                  <button
                    onClick={handleAcceptAll}
                    className="w-full bg-[#0288D1] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#0277BD] transition-colors flex items-center justify-center space-x-2"
                  >
                    <Check className="h-4 w-4" />
                    <span>Aceptar Todas</span>
                  </button>
                  
                  <button
                    onClick={() => setShowSettings(true)}
                    className="w-full border-2 border-[#0288D1] text-[#0288D1] py-3 px-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Settings className="h-4 w-4" />
                    <span>Personalizar</span>
                  </button>
                  
                  <button
                    onClick={handleRejectAll}
                    className="w-full text-gray-600 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm"
                  >
                    Solo Esenciales
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-4 mb-6">
                  {/* Essential Cookies */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-sm">Cookies Esenciales</h4>
                      <p className="text-gray-600 text-xs mt-1">
                        Necesarias para el funcionamiento básico del sitio
                      </p>
                    </div>
                    <div className="ml-3">
                      <div className="w-10 h-6 bg-[#0288D1] rounded-full flex items-center justify-end px-1">
                        <div className="w-4 h-4 bg-white rounded-full" />
                      </div>
                    </div>
                  </div>

                  {/* Analytics Cookies */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-sm">Cookies de Análisis</h4>
                      <p className="text-gray-600 text-xs mt-1">
                        Nos ayudan a entender cómo usa el sitio
                      </p>
                    </div>
                    <div className="ml-3">
                      <button
                        onClick={() => handlePreferenceChange('analytics')}
                        className={`w-10 h-6 rounded-full flex items-center transition-colors ${
                          preferences.analytics 
                            ? 'bg-[#0288D1] justify-end' 
                            : 'bg-gray-300 justify-start'
                        } px-1`}
                      >
                        <div className="w-4 h-4 bg-white rounded-full" />
                      </button>
                    </div>
                  </div>

                  {/* Marketing Cookies */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-sm">Cookies de Marketing</h4>
                      <p className="text-gray-600 text-xs mt-1">
                        Para personalizar anuncios y contenido
                      </p>
                    </div>
                    <div className="ml-3">
                      <button
                        onClick={() => handlePreferenceChange('marketing')}
                        className={`w-10 h-6 rounded-full flex items-center transition-colors ${
                          preferences.marketing 
                            ? 'bg-[#0288D1] justify-end' 
                            : 'bg-gray-300 justify-start'
                        } px-1`}
                      >
                        <div className="w-4 h-4 bg-white rounded-full" />
                      </button>
                    </div>
                  </div>

                  {/* Functional Cookies */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-sm">Cookies Funcionales</h4>
                      <p className="text-gray-600 text-xs mt-1">
                        Mejoran la funcionalidad del sitio
                      </p>
                    </div>
                    <div className="ml-3">
                      <button
                        onClick={() => handlePreferenceChange('functional')}
                        className={`w-10 h-6 rounded-full flex items-center transition-colors ${
                          preferences.functional 
                            ? 'bg-[#0288D1] justify-end' 
                            : 'bg-gray-300 justify-start'
                        } px-1`}
                      >
                        <div className="w-4 h-4 bg-white rounded-full" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={handleAcceptSelected}
                    className="flex-1 bg-[#0288D1] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#0277BD] transition-colors text-sm"
                  >
                    Guardar
                  </button>
                  <button
                    onClick={() => setShowSettings(false)}
                    className="flex-1 border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors text-sm"
                  >
                    Volver
                  </button>
                </div>
              </>
            )}

            {/* Privacy Policy Link */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">
                Más información en nuestra{' '}
                <a href="/politica-privacidad" className="text-[#0288D1] hover:underline">
                  Política de Privacidad
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;