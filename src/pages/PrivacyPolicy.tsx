import React from 'react';
import { Shield, Lock, Eye, Database, CheckCircle } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[#0288D1] to-[#03ADED]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl">
              <Shield className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Política de Privacidad
          </h1>
          <p className="text-xl text-white/90">
            Tu privacidad es nuestra prioridad • Última actualización: Enero 2025
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Introduction */}
          <div className="bg-blue-50 rounded-2xl p-8 mb-12 border border-blue-100">
            <div className="flex items-start space-x-4">
              <Lock className="h-6 w-6 text-[#0288D1] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Compromiso con la Privacidad</h3>
                <p className="text-gray-700 leading-relaxed">
                  En YupiSoft, respetamos y protegemos la privacidad de nuestros usuarios. Esta política explica cómo 
                  recopilamos, usamos y protegemos su información personal.
                </p>
              </div>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            
            {/* Section 1 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-[#0288D1] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">1</span>
                Información que Recopilamos
              </h2>
              
              <div className="space-y-6">
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <Eye className="h-5 w-5 text-[#0288D1] mr-2" />
                    Información Personal
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                      <span>Nombre completo y información de contacto</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                      <span>Dirección de correo electrónico</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                      <span>Número de teléfono</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                      <span>Información de la empresa</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <Database className="h-5 w-5 text-[#0288D1] mr-2" />
                    Información Técnica
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                      <span>Dirección IP y ubicación geográfica</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                      <span>Información del navegador y dispositivo</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                      <span>Cookies y tecnologías similares</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                      <span>Datos de uso y navegación</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-[#0288D1] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">2</span>
                Cómo Usamos su Información
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                  <h3 className="font-semibold text-gray-900 mb-3">Servicios Principales</h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li>• Proporcionar nuestros servicios de software</li>
                    <li>• Procesar pagos y facturación</li>
                    <li>• Brindar soporte técnico</li>
                    <li>• Mantener la seguridad de los sistemas</li>
                  </ul>
                </div>
                <div className="bg-green-50 rounded-xl p-6 border border-green-100">
                  <h3 className="font-semibold text-gray-900 mb-3">Comunicación</h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li>• Responder consultas y solicitudes</li>
                    <li>• Enviar actualizaciones importantes</li>
                    <li>• Notificar sobre nuevos productos</li>
                    <li>• Realizar encuestas de satisfacción</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-[#0288D1] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">3</span>
                Protección de Datos
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>Implementamos medidas de seguridad técnicas y organizativas para proteger su información:</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <Lock className="h-8 w-8 text-[#0288D1] mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900">Cifrado</h4>
                    <p className="text-sm text-gray-600">SSL/TLS para todas las transmisiones</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <Shield className="h-8 w-8 text-[#0288D1] mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900">Acceso Controlado</h4>
                    <p className="text-sm text-gray-600">Solo personal autorizado</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <Database className="h-8 w-8 text-[#0288D1] mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900">Backups Seguros</h4>
                    <p className="text-sm text-gray-600">Copias de seguridad cifradas</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-[#0288D1] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">4</span>
                Sus Derechos
              </h2>
              <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
                <h3 className="font-semibold text-gray-900 mb-4">Usted tiene derecho a:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ul className="space-y-2 text-gray-700">
                    <li>• Acceder a sus datos personales</li>
                    <li>• Rectificar información incorrecta</li>
                    <li>• Solicitar la eliminación de datos</li>
                  </ul>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Limitar el procesamiento</li>
                    <li>• Portabilidad de datos</li>
                    <li>• Oponerse al procesamiento</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 5 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-[#0288D1] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">5</span>
                Cookies y Tecnologías Similares
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>Utilizamos cookies para mejorar su experiencia en nuestro sitio web:</p>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#0288D1] rounded-full mt-2"></div>
                    <div>
                      <strong>Cookies esenciales:</strong> Necesarias para el funcionamiento del sitio
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#0288D1] rounded-full mt-2"></div>
                    <div>
                      <strong>Cookies de rendimiento:</strong> Nos ayudan a mejorar nuestros servicios
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#0288D1] rounded-full mt-2"></div>
                    <div>
                      <strong>Cookies de marketing:</strong> Para personalizar contenido y anuncios
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Shield className="h-6 w-6 text-[#0288D1] mr-3" />
                Contacto sobre Privacidad
              </h3>
              <p className="text-gray-700 mb-4">
                Para ejercer sus derechos o hacer consultas sobre privacidad:
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>Email:</strong> privacidad@yupisoft.lat</p>
                <p><strong>Teléfono:</strong> +51 972 843 376</p>
                <p><strong>Horario:</strong> Lunes a Viernes, 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;