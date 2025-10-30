
export default function ServicesSection() {
  const services = [
    {
      icon: "ri-gas-station-line",
      title: "Suministro de Gas L.P",
      description: "Entrega confiable de gas licuado de petróleo para tu tanque estacionario.",
      features: ["Entrega programada", "Gas de alta calidad", "Precios competitivos"]
    },
    {
      icon: "ri-shopping-cart-line",
      title: "Venta e Instalación de Tanques Estacionarios",
      description: "Venta de tanques estacionarios nuevos con instalación profesional incluida.",
      features: ["Tanques de diferentes capacidades", "Instalación certificada", "Garantía completa"]
    },
    {
      icon: "ri-tools-line",
      title: "Instalación de Tanques",
      description: "Instalación profesional de tanques estacionarios con todas las medidas de seguridad.",
      features: ["Instalación certificada", "Cumplimiento normativo", "Garantía incluida"]
    },
    {
      icon: "ri-settings-3-line",
      title: "Mantenimiento Preventivo",
      description: "Servicios de mantenimiento regular para asegurar el óptimo funcionamiento.",
      features: ["Revisiones periódicas", "Detección temprana", "Reportes detallados"]
    },
    {
      icon: "ri-file-check-line",
      title: "Certificaciones",
      description: "Emisión de certificados y documentación oficial requerida por normativa.",
      features: ["Certificados oficiales", "Documentación completa", "Validez legal"]
    },
    {
      icon: "ri-headphone-line",
      title: "Asesoría Técnica",
      description: "Consultoría especializada para optimizar tu sistema de gas L.P.",
      features: ["Análisis técnico", "Recomendaciones", "Soporte continuo"]
    }
  ];

  return (
    <section id="servicios" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos una gama completa de servicios de Gas L.P para satisfacer todas tus necesidades
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow flex flex-col h-full">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <i className={`${service.icon} text-2xl text-black`}></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 flex-grow">{service.description}</p>
              <ul className="space-y-2 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-700">
                    <i className="ri-check-line text-green-500 mr-2"></i>
                    {feature}
                  </li>
                ))}
              </ul>
              <a 
                href="https://wa.link/yb26xa"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto block text-center bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 px-4 rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-all cursor-pointer whitespace-nowrap"
              >
                Solicitar Información
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
