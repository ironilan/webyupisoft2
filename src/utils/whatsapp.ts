export const createWhatsAppURL = (phone: string, message: string): string => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodedMessage}`;
};

export const whatsappMessages = {
  // Hero section
  hero: '¡Hola! Me interesa comenzar un proyecto con YupiSoft. ¿Podrían brindarme más información?',
  
  // Services
  serviceQuote: (service: string) => 
    `¡Hola! Me interesa solicitar una cotización para ${service}. ¿Podrían contactarme para discutir los detalles?`,
  
  serviceConsultation: '¡Hola! Me interesa solicitar una consulta gratuita sobre sus servicios. ¿Podrían contactarme?',
  
  // Products
  productDemo: (product: string) => 
    `¡Hola! Me interesa solicitar una demo de ${product}. ¿Podrían brindarme más información?`,
  
  productCustomization: '¡Hola! Me interesa una consulta personalizada gratuita sobre sus productos. ¿Podrían contactarme?',
  
  // Portfolio
  portfolioProject: '¡Hola! Me interesa iniciar un proyecto similar a los que he visto en su portafolio. ¿Podrían contactarme?',
  
  // Contact
  contact: (formData: any) => 
    `¡Hola! Me interesa contactar con YupiSoft.

*Información de contacto:*
• Nombre: ${formData.name}
• Email: ${formData.email}
• Empresa: ${formData.company || 'No especificada'}
• Teléfono: ${formData.phone || 'No especificado'}
• Servicio de interés: ${formData.service}

*Mensaje:*
${formData.message}`,
  
  // General
  general: '¡Hola! Me interesa conocer más sobre los servicios de YupiSoft. ¿Podrían contactarme?'
};

export const phoneNumbers = {
  primary: '51972843376',
  secondary: '51976377923'
};