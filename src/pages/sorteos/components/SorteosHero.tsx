
export default function SorteosHero() {
  return (
    <section 
      className="relative min-h-[70vh] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://readdy.ai/api/search-image?query=Exciting%20lottery%20raffle%20celebration%20with%20colorful%20balloons%2C%20confetti%2C%20gift%20boxes%20and%20golden%20tickets%20floating%20in%20the%20air%2C%20festive%20atmosphere%20with%20warm%20lighting%2C%20modern%20clean%20background%2C%20professional%20photography%20style%2C%20vibrant%20colors%2C%20celebration%20theme&width=1200&height=600&seq=sorteos-hero&orientation=landscape')`
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-full">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Sorteos
            <span className="block text-4xl md:text-5xl text-orange-400 mt-2">
              Gasoleña
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Participa en nuestros sorteos periódicos y gana increíbles premios. 
            ¡Tu fidelidad tiene recompensa!
          </p>
          <div className="flex justify-center">
            <a 
              href="#sorteos-activos"
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all whitespace-nowrap cursor-pointer"
            >
              Ver Sorteos Activos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}