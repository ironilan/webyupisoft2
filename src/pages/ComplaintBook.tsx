import React, { useState } from 'react';
import { BookOpen, Send, AlertTriangle, CheckCircle, User, Mail, Phone, MessageSquare } from 'lucide-react';

const ComplaintBook: React.FC = () => {
  const [formData, setFormData] = useState({
    type: 'queja', // queja o reclamo
    name: '',
    email: '',
    phone: '',
    dni: '',
    address: '',
    product: '',
    description: '',
    amount: '',
    date: '',
    requestedAction: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        type: 'queja',
        name: '',
        email: '',
        phone: '',
        dni: '',
        address: '',
        product: '',
        description: '',
        amount: '',
        date: '',
        requestedAction: ''
      });
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[#0288D1] to-[#03ADED]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl">
              <BookOpen className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Libro de Reclamaciones
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Tu opinión es importante para nosotros. Presenta tu queja o reclamo de manera oficial.
          </p>
        </div>
      </section>

      {/* Information Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
              <div className="flex items-start space-x-4">
                <AlertTriangle className="h-6 w-6 text-orange-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">¿Qué es una Queja?</h3>
                  <p className="text-gray-700 text-sm">
                    Manifestación de insatisfacción relacionada con nuestros productos o servicios, 
                    o el proceso de atención al cliente.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-red-50 rounded-2xl p-6 border border-red-100">
              <div className="flex items-start space-x-4">
                <MessageSquare className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">¿Qué es un Reclamo?</h3>
                  <p className="text-gray-700 text-sm">
                    Manifestación de insatisfacción relacionada con los productos o servicios 
                    que implica una solicitud de solución.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {isSubmitted ? (
            <div className="text-center py-12">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">¡Registro Exitoso!</h3>
              <p className="text-gray-600 mb-4">
                Su queja/reclamo ha sido registrado con el número: <strong>QR-2025-{Math.floor(Math.random() * 10000)}</strong>
              </p>
              <p className="text-gray-600">
                Nos pondremos en contacto con usted en un plazo máximo de 30 días calendario.
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                Formulario de Quejas y Reclamos
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Type Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Tipo de Solicitud *
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className={`relative flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.type === 'queja' 
                        ? 'border-[#0288D1] bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="type"
                        value="queja"
                        checked={formData.type === 'queja'}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <AlertTriangle className="h-5 w-5 text-orange-500 mr-3" />
                      <div>
                        <div className="font-medium text-gray-900">Queja</div>
                        <div className="text-sm text-gray-600">Insatisfacción con el servicio</div>
                      </div>
                    </label>
                    
                    <label className={`relative flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.type === 'reclamo' 
                        ? 'border-[#0288D1] bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="type"
                        value="reclamo"
                        checked={formData.type === 'reclamo'}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <MessageSquare className="h-5 w-5 text-red-500 mr-3" />
                      <div>
                        <div className="font-medium text-gray-900">Reclamo</div>
                        <div className="text-sm text-gray-600">Solicitud de solución</div>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre Completo *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-transparent"
                        placeholder="Su nombre completo"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="dni" className="block text-sm font-medium text-gray-700 mb-2">
                      DNI/RUC *
                    </label>
                    <input
                      type="text"
                      id="dni"
                      name="dni"
                      required
                      value={formData.dni}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-transparent"
                      placeholder="Número de documento"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Correo Electrónico *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-transparent"
                        placeholder="su@email.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-transparent"
                        placeholder="+51 999 999 999"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                    Dirección *
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-transparent"
                    placeholder="Su dirección completa"
                  />
                </div>

                {/* Service Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="product" className="block text-sm font-medium text-gray-700 mb-2">
                      Producto/Servicio *
                    </label>
                    <select
                      id="product"
                      name="product"
                      required
                      value={formData.product}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-transparent"
                    >
                      <option value="">Seleccione un producto/servicio</option>
                      <option value="ventaspro">VentasPro - Sistema de Ventas</option>
                      <option value="reservapro">ReservaPro - Sistema de Reservas</option>
                      <option value="catalogopro">CatalogoPro - Catálogo Digital</option>
                      <option value="facturapro">FacturaPro - Facturación Electrónica</option>
                      <option value="desarrollo">Desarrollo Web</option>
                      <option value="mobile">Aplicaciones Móviles</option>
                      <option value="consultoria">Consultoría Técnica</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                      Monto (si aplica)
                    </label>
                    <input
                      type="text"
                      id="amount"
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-transparent"
                      placeholder="S/ 0.00"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                    Fecha del Incidente *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                    Descripción Detallada *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    required
                    rows={5}
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-transparent resize-none"
                    placeholder="Describa detalladamente su queja o reclamo..."
                  />
                </div>

                <div>
                  <label htmlFor="requestedAction" className="block text-sm font-medium text-gray-700 mb-2">
                    Acción Solicitada
                  </label>
                  <textarea
                    id="requestedAction"
                    name="requestedAction"
                    rows={3}
                    value={formData.requestedAction}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-transparent resize-none"
                    placeholder="¿Qué acción espera que tomemos para resolver su situación?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#0288D1] text-white py-4 px-6 rounded-lg font-semibold hover:bg-[#0277BD] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      <span>Enviar {formData.type === 'queja' ? 'Queja' : 'Reclamo'}</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* Legal Information */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Información Legal</h3>
            <div className="space-y-3 text-gray-700 text-sm">
              <p>• El plazo máximo de respuesta es de 30 días calendario.</p>
              <p>• Recibirá una copia de su registro en el correo electrónico proporcionado.</p>
              <p>• Sus datos personales serán tratados conforme a nuestra Política de Privacidad.</p>
              <p>• Para consultas adicionales, puede contactarnos al +51 972 843 376.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ComplaintBook;