
export default function ContactSection() {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // Validar campos requeridos
    const nombre = formData.get('nombre') as string;
    const email = formData.get('email') as string;
    const telefono = formData.get('telefono') as string;
    const mensaje = formData.get('mensaje') as string;
    
    if (!nombre || !email || !telefono || !mensaje) {
      alert('Por favor completa todos los campos requeridos');
      return;
    }
    
    // Validar longitud del mensaje
    if (mensaje.length > 500) {
      alert('El mensaje no puede exceder los 500 caracteres');
      return;
    }
    
    try {
      const response = await fetch('https://readdy.ai/api/form/d3addl0g3i95tm0o9cm0', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(formData as any),
      });
      
      if (response.ok) {
        alert('¡Mensaje enviado exitosamente! Nos pondremos en contacto contigo pronto.');
        form.reset();
      } else {
        alert('Hubo un error al enviar el mensaje. Por favor intenta nuevamente.');
      }
    } catch (error) {
      alert('Error de conexión. Por favor verifica tu conexión a internet.');
    }
  };

  return (
    <section id="contacto" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Contáctanos
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            ¿Necesitas nuestros servicios? Ponte en contacto con nosotros y te atenderemos de inmediato
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-semibold mb-8">Información de Contacto</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="ri-phone-line text-xl text-white"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Teléfono</h4>
                  <p className="text-gray-300">744 175 2046</p>
                  <p className="text-gray-400 text-sm">Lunes a Domingo 24/7</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="ri-map-pin-line text-xl text-white"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Ubicación</h4>
                  <p className="text-gray-300">Acapulco, Guerrero</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="ri-time-line text-xl text-white"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Horarios</h4>
                  <p className="text-gray-300">Servicio 24/7</p>
                  <p className="text-gray-400 text-sm">Registro de pedidos las 24 horas</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg">
              <h4 className="font-semibold text-lg mb-2">¿Necesitas Servicio Inmediato?</h4>
              <p className="text-orange-100 mb-4">
                Para emergencias o servicios urgentes, contáctanos directamente
              </p>
              <a 
                href="tel:7441752046"
                className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap inline-block"
              >
                Llamar Ahora
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-2xl font-semibold mb-8">Envíanos un Mensaje</h3>
            <form id="contacto-form" data-readdy-form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="nombre" className="block text-sm font-medium mb-2">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-white text-sm"
                    placeholder="Tu nombre completo"
                  />
                </div>
                <div>
                  <label htmlFor="telefono" className="block text-sm font-medium mb-2">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    id="telefono"
                    name="telefono"
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-white text-sm"
                    placeholder="Tu número de teléfono"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-7

70 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-white text-sm"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label htmlFor="servicio" className="block text-sm font-medium mb-2">
                  Servicio de Interés
                </label>
                <select
                  id="servicio"
                  name="servicio"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-white text-sm pr-8"
                >
                  <option value="">Selecciona un servicio</option>
                  <option value="suministro">Suministro de Gas L.P</option>
                  <option value="instalacion">Instalación de Tanques</option>
                  <option value="mantenimiento">Mantenimiento</option>
                  <option value="certificacion">Certificaciones</option>
                  <option value="asesoria">Asesoría Técnica</option>
                </select>
              </div>

              <div>
                <label htmlFor="mensaje" className="block text-sm font-medium mb-2">
                  Mensaje *
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  required
                  maxLength={500}
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 focus

:border-transparent text-white text-sm resize-none"
                  placeholder="Describe tu necesidad o consulta (máximo 500 caracteres)"
                ></textarea>
                <p className="text-gray-

400 text-xs mt-1">Máximo 500 caracteres</p>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all cursor-pointer whitespace-nowrap"
              >
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
