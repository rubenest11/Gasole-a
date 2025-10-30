
export default function CTASection() {
  return (
    <section 
      className="py-20 bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url('https://readdy.ai/api/search-image?query=Professional%20gas%20service%20truck%20with%20LP%20gas%20equipment%2C%20modern%20industrial%20setting%2C%20blue%20sky%20background%2C%20clean%20professional%20commercial%20photography%2C%20bright%20natural%20lighting%2C%20industrial%20gas%20infrastructure&width=1920&height=600&seq=cta-gasolena&orientation=landscape')`
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          ¿Listo para un Servicio de Gas L.P Confiable?
        </h2>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-gray-300">
          Únete a miles de clientes acapulqueños satisfechos que confían en Gasoleña para sus necesidades de Gas L.P
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a 
            href="https://wa.link/yb26xa"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all cursor-pointer whitespace-nowrap"
          >
            Solicitar Servicio Ahora
          </a>
          <a 
            href="tel:+527441752046"
            className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-black transition-colors cursor-pointer whitespace-nowrap"
          >
            Llamar: +52 744 1752 046
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-phone-line text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold mb-2">Llama Ahora</h3>
            <p className="text-gray-300">Atención inmediata por teléfono</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-chat-3-line text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold mb-2">Chat en Línea</h3>
            <p className="text-gray-300">Habla con nuestro asistente virtual</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-calendar-check-line text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold mb-2">Agenda una Cita</h3>
            <p className="text-gray-300">Programa tu servicio cuando gustes</p>
          </div>
        </div>
      </div>
    </section>
  );
}
