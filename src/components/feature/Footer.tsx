
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img 
                src="https://static.readdy.ai/image/2d8922a617b4283fedb889b9400131db/001b88887c7f36d614b80919a60a3b61.png" 
                alt="Gasoleña Logo" 
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Especialistas en suministro de Gas L.P para tanques estacionarios. 
              Ofrecemos servicios confiables y seguros para hogares, negocios e industrias.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gray-200 transition-colors cursor-pointer">
                <i className="ri-facebook-fill text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-200 transition-colors cursor-pointer">
                <i className="ri-instagram-line text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-200 transition-colors cursor-pointer">
                <i className="ri-twitter-x-line text-xl"></i>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Servicios</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Suministro de Gas L.P</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Instalación de Tanques</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Mantenimiento</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Certificaciones</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <i className="ri-phone-line text-gray-400"></i>
                <span className="text-gray-300">744 175 2046</span>
              </div>
              <div className="flex items-start space-x-2">
                <i className="ri-map-pin-line text-gray-400 mt-1"></i>
                <span className="text-gray-300">Acapulco, Guerrero</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Gasoleña. Todos los derechos reservados.
          </p>
          <div className="flex items-center space-x-4 mt-2 md:mt-0">
            <a 
              href="/admin" 
              className="text-gray-400 hover:text-gray-200 text-xs transition-colors cursor-pointer"
            >
              Panel Admin
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}