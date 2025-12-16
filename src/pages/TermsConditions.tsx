import React from 'react';
import { Shield, FileText, AlertCircle, CheckCircle } from 'lucide-react';

const TermsConditions: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[#0288D1] to-[#03ADED]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl">
              <FileText className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Términos y Condiciones
          </h1>
          <p className="text-xl text-white/90">
            Última actualización: Enero 2025
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            
            {/* Introduction */}
            <div className="bg-blue-50 rounded-2xl p-8 mb-12 border border-blue-100">
              <div className="flex items-start space-x-4">
                <AlertCircle className="h-6 w-6 text-[#0288D1] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Información Importante</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Al acceder y utilizar los servicios de YupiSoft, usted acepta estar sujeto a estos términos y condiciones. 
                    Si no está de acuerdo con alguna parte de estos términos, no debe utilizar nuestros servicios.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 1 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-[#0288D1] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">1</span>
                Definiciones
              </h2>
              <div className="space-y-4 text-gray-700">
                <p><strong>"YupiSoft"</strong> se refiere a nuestra empresa de desarrollo de software.</p>
                <p><strong>"Servicios"</strong> incluye todos los productos de software, aplicaciones, sistemas y servicios de consultoría que ofrecemos.</p>
                <p><strong>"Cliente"</strong> se refiere a cualquier persona o entidad que utilice nuestros servicios.</p>
                <p><strong>"Datos"</strong> incluye toda la información proporcionada por el cliente o generada a través del uso de nuestros servicios.</p>
              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-[#0288D1] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">2</span>
                Uso de Servicios
              </h2>
              <div className="space-y-4 text-gray-700">
                <h3 className="text-lg font-semibold text-gray-900">2.1 Licencia de Uso</h3>
                <p>Otorgamos una licencia limitada, no exclusiva y revocable para usar nuestros servicios de acuerdo con estos términos.</p>
                
                <h3 className="text-lg font-semibold text-gray-900">2.2 Restricciones</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>No puede copiar, modificar o distribuir nuestro software sin autorización</li>
                  <li>No puede realizar ingeniería inversa de nuestros productos</li>
                  <li>No puede usar nuestros servicios para actividades ilegales</li>
                  <li>No puede intentar acceder a sistemas no autorizados</li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-[#0288D1] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">3</span>
                Pagos y Facturación
              </h2>
              <div className="space-y-4 text-gray-700">
                <h3 className="text-lg font-semibold text-gray-900">3.1 Precios</h3>
                <p>Los precios están sujetos a cambios con previo aviso de 30 días.</p>
                
                <h3 className="text-lg font-semibold text-gray-900">3.2 Términos de Pago</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Los pagos deben realizarse según los términos acordados</li>
                  <li>Los pagos atrasados pueden resultar en suspensión del servicio</li>
                  <li>Todos los precios incluyen impuestos aplicables</li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-[#0288D1] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">4</span>
                Propiedad Intelectual
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>Todos los derechos de propiedad intelectual sobre nuestros servicios y software permanecen con YupiSoft.</p>
                <p>Los datos del cliente permanecen como propiedad del cliente, pero otorgan a YupiSoft los derechos necesarios para proporcionar los servicios.</p>
              </div>
            </div>

            {/* Section 5 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-[#0288D1] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">5</span>
                Limitación de Responsabilidad
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>YupiSoft no será responsable por daños indirectos, incidentales o consecuentes que surjan del uso de nuestros servicios.</p>
                <p>Nuestra responsabilidad total no excederá el monto pagado por el cliente en los últimos 12 meses.</p>
              </div>
            </div>

            {/* Section 6 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-[#0288D1] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">6</span>
                Terminación
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>Cualquiera de las partes puede terminar el acuerdo con previo aviso de 30 días.</p>
                <p>YupiSoft puede terminar inmediatamente en caso de violación de estos términos.</p>
                <p>Al terminar, el cliente debe cesar el uso de todos los servicios y devolver o destruir cualquier material confidencial.</p>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Shield className="h-6 w-6 text-[#0288D1] mr-3" />
                Contacto Legal
              </h3>
              <p className="text-gray-700 mb-4">
                Si tiene preguntas sobre estos términos y condiciones, puede contactarnos:
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>Email:</strong> legal@yupisoft.lat</p>
                <p><strong>Teléfono:</strong> +51 972 843 376</p>
                <p><strong>Dirección:</strong> Lima, Perú</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsConditions;