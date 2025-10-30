export default function ComoParticipar() {
  const pasos = [
    {
      numero: "1",
      titulo: "Realiza tu Pedido",
      descripcion: "Solicita cualquiera de nuestros servicios de gas L.P. o tanques estacionarios",
      icono: "ri-shopping-cart-line"
    },
    {
      numero: "2", 
      titulo: "Acumula Participaciones",
      descripcion: "Cada servicio te da participaciones automáticas en nuestros sorteos activos",
      icono: "ri-ticket-line"
    },
    {
      numero: "3",
      titulo: "Mantente Informado",
      descripcion: "Te notificaremos por WhatsApp sobre nuevos sorteos y resultados",
      icono: "ri-notification-line"
    },
    {
      numero: "4",
      titulo: "¡Gana Premios!",
      descripcion: "Participa en múltiples sorteos y aumenta tus posibilidades de ganar",
      icono: "ri-trophy-line"
    }
  ];

  return (
    <section id="como-participar" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            ¿Cómo Participar?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Participar en nuestros sorteos es muy fácil. Solo sigue estos simples pasos 
            y automáticamente estarás participando en todos nuestros sorteos activos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pasos.map((paso, index) => (
            <div key={index} className="text-center">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`${paso.icono} text-2xl text-white`}></i>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {paso.numero}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {paso.titulo}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {paso.descripcion}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-orange-50 to-orange-100 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            ¡Empieza a Participar Hoy!
          </h3>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Mientras más servicios solicites, más participaciones acumulas. 
            ¡No hay límite en la cantidad de veces que puedes ganar!
          </p>
          <a 
            href="https://wa.link/yb26xa"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all whitespace-nowrap cursor-pointer inline-block"
          >
            Solicitar Servicio y Participar
          </a>
        </div>
      </div>
    </section>
  );
}