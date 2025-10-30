
export default function AboutSection() {
  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              15 Años de Experiencia en Gas L.P
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              En Gasoleña somos líderes en el suministro de Gas L.P para tanques estacionarios en Acapulco. 
              Nuestra experiencia y compromiso con la seguridad nos han convertido en la empresa 
              de confianza para miles de hogares y empresas.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-2">5,000+</div>
                <div className="text-gray-700">Clientes Satisfechos</div>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-2">24/7</div>
                <div className="text-gray-700">Servicio Disponible</div>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-2">15+</div>
                <div className="text-gray-700">Años de Experiencia</div>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-2">100%</div>
                <div className="text-gray-700">Certificados</div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <i className="ri-check-double-line text-green-500 text-xl mt-1"></i>
                <div>
                  <h4 className="font-semibold text-gray-900">Seguridad Garantizada</h4>
                  <p className="text-gray-600">Cumplimos con todas las normas nacionales e internacionales de seguridad.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <i className="ri-check-double-line text-green-500 text-xl mt-1"></i>
                <div>
                  <h4 className="font-semibold text-gray-900">Tecnología Avanzada</h4>
                  <p className="text-gray-600">Utilizamos equipos de última generación para garantizar la calidad del servicio.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <i className="ri-check-double-line text-green-500 text-xl mt-1"></i>
                <div>
                  <h4 className="font-semibold text-gray-900">Personal Certificado</h4>
                  <p className="text-gray-600">Nuestros técnicos están altamente capacitados y certificados.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://readdy.ai/api/search-image?query=Professional%20gas%20technician%20team%20working%20on%20LP%20gas%20tank%20installation%2C%20modern%20industrial%20facility%20background%2C%20safety%20equipment%20and%20professional%20tools%2C%20corporate%20business%20photography%20style%2C%20bright%20professional%20lighting%2C%20team%20of%20certified%20professionals%20in%20work%20uniforms&width=600&height=800&seq=about-gasolena&orientation=portrait"
              alt="Equipo profesional de Gasoleña"
              className="rounded-xl shadow-lg w-full h-auto object-cover object-top"
            />
            <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 rounded-lg shadow-lg">
              <div className="text-2xl font-bold">+15</div>
              <div className="text-sm">Años de Experiencia</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
