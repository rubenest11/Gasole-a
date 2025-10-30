
export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "María González",
      company: "Residencial Las Flores",
      text: "Excelente servicio, siempre puntuales y muy profesionales. Llevamos 5 años confiando en Gasoleña para nuestro suministro de gas.",
      rating: 5
    },
    {
      name: "Carlos Mendoza",
      company: "Restaurante El Fogón",
      text: "Su servicio de emergencia nos salvó cuando tuvimos problemas con nuestro tanque. Llegaron en menos de 30 minutos y solucionaron todo.",
      rating: 5
    },
    {
      name: "Ana Rodríguez",
      company: "Hogar Familiar",
      text: "La instalación de nuestro tanque fue impecable. Los técnicos explicaron todo el proceso y cumplieron con todas las normas de seguridad.",
      rating: 5
    },
    {
      name: "Roberto Silva",
      company: "Industrias del Norte",
      text: "Mantenimiento preventivo excepcional. Gasoleña siempre está al pendiente de nuestros equipos y nos ayuda a prevenir problemas.",
      rating: 5
    },
    {
      name: "Patricia Jiménez",
      company: "Hotel Vista Real",
      text: "Servicio confiable y precios justos. Su equipo siempre es cortés y profesional. Los recomendamos completamente.",
      rating: 5
    },
    {
      name: "Miguel Torres",
      company: "Panadería San Miguel",
      text: "Gasoleña ha sido nuestro proveedor por más de 10 años. Su consistencia y calidad de servicio son inigualables.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            La satisfacción de nuestros clientes es nuestra mejor garantía
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="mb-4">
                <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                <p className="text-gray-600 text-sm">{testimonial.company}</p>
              </div>
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <i key={i} className="ri-star-fill text-yellow-400"></i>
                ))}
              </div>
              
              <p className="text-gray-700 italic">"{testimonial.text}"</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="https://wa.link/yb26xa"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all cursor-pointer whitespace-nowrap"
          >
            Únete a Nuestros Clientes Satisfechos
          </a>
        </div>

      </div>
    </section>
  );
}
