
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface Sorteo {
  id: string;
  titulo: string;
  descripcion: string;
  premio: string;
  fechaInicio: string;
  fechaFin: string;
  fechaPublicacionGanadores: string;
  estado: 'activo' | 'finalizado' | 'programado';
  imagen: string;
  participantes: number;
  ganador?: string;
}

export default function SorteosActivos() {
  const navigate = useNavigate();
  const [sorteosActivos, setSorteosActivos] = useState<Sorteo[]>([]);

  useEffect(() => {
    // Obtener sorteos del localStorage (donde el admin los guarda)
    const sorteosSaved = localStorage.getItem('sorteos');
    if (sorteosSaved) {
      try {
        const allSorteos = JSON.parse(sorteosSaved);
        // Filtrar solo los sorteos activos
        const activeSorteos = allSorteos.filter((sorteo: Sorteo) => sorteo.estado === 'activo');
        setSorteosActivos(activeSorteos);
      } catch (error) {
        console.error('Error parsing sorteos from localStorage:', error);
        setSorteosActivos([]);
      }
    } else {
      // Datos por defecto si no hay sorteos guardados
      setSorteosActivos([
        {
          id: '1',
          titulo: 'Gran Sorteo de Fin de Año',
          descripcion: 'Participa y gana un tanque estacionario de 120 litros completamente instalado',
          premio: 'Tanque Estacionario 120L + Instalación',
          fechaInicio: '2024-12-01',
          fechaFin: '2024-12-31',
          fechaPublicacionGanadores: '2025-01-05',
          estado: 'activo',
          imagen: 'https://readdy.ai/api/search-image?query=modern%20gas%20tank%20installation%20professional%20service%20clean%20background%20industrial%20equipment&width=400&height=300&seq=sorteo1&orientation=landscape',
          participantes: 156
        },
        {
          id: '2',
          titulo: 'Sorteo Mensual de Enero',
          descripcion: 'Gas gratis por 3 meses para tu hogar o negocio',
          premio: 'Gas Gratis por 3 Meses',
          fechaInicio: '2024-01-01',
          fechaFin: '2024-01-31',
          fechaPublicacionGanadores: '2024-02-05',
          estado: 'activo',
          imagen: 'https://readdy.ai/api/search-image?query=gas%20delivery%20truck%20professional%20service%20clean%20background%20modern%20equipment&width=400&height=300&seq=sorteo2&orientation=landscape',
          participantes: 89
        }
      ]);
    }
  }, []);

  const formatFecha = (fecha: string) => {
    const date = new Date(fecha + 'T00:00:00-06:00'); // Forzar zona horaria de México (UTC-6)
    return date.toLocaleDateString('es-MX', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric',
      timeZone: 'America/Mexico_City'
    });
  };

  const getDiasRestantes = (fechaFin: string) => {
    // Crear fechas en zona horaria de México
    const hoy = new Date();
    const hoyCDMX = new Date(hoy.toLocaleString("en-US", {timeZone: "America/Mexico_City"}));
    const fin = new Date(fechaFin + 'T23:59:59-06:00'); // Final del día en México
    
    const diferencia = fin.getTime() - hoyCDMX.getTime();
    const dias = Math.ceil(diferencia / (1000 * 3600 * 24));
    return dias;
  };

  const handleParticipar = (sorteoId: string) => {
    // Scroll hacia arriba inmediatamente
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Navegar a la página del sorteo con un pequeño delay para asegurar el scroll
    setTimeout(() => {
      navigate(`/sorteo/${sorteoId}`);
    }, 100);
  };

  return (
    <section id="sorteos-activos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Sorteos Activos
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Estos son los sorteos en los que puedes participar ahora mismo. 
            ¡No pierdas la oportunidad de ganar increíbles premios!
          </p>
        </div>

        {sorteosActivos.length === 0 ? (
          <div className="text-center py-12">
            <i className="ri-gift-line text-6xl text-gray-400 mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No hay sorteos activos</h3>
            <p className="text-gray-500">¡Mantente atento! Pronto habrá nuevos sorteos disponibles.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sorteosActivos.map((sorteo) => (
              <div key={sorteo.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative">
                  <img 
                    src={sorteo.imagen}
                    alt={sorteo.titulo}
                    className="w-full h-48 object-cover object-top"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-semibold bg-green-500 text-white">
                    Activo
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {sorteo.titulo}
                  </h3>
                  <p className="text-green-700 font-semibold mb-4 drop-shadow-sm">
                    {sorteo.premio}
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-gray-600">
                      <i className="ri-calendar-event-line w-5 h-5 flex items-center justify-center mr-3"></i>
                      <span className="text-sm">Inicio: {formatFecha(sorteo.fechaInicio)}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <i className="ri-calendar-check-line w-5 h-5 flex items-center justify-center mr-3"></i>
                      <span className="text-sm">Termina: {formatFecha(sorteo.fechaFin)}</span>
                    </div>
                    <div className="flex items-center text-orange-600">
                      <i className="ri-time-line w-5 h-5 flex items-center justify-center mr-3"></i>
                      <span className="text-sm font-semibold">
                        {getDiasRestantes(sorteo.fechaFin) > 0 
                          ? `${getDiasRestantes(sorteo.fechaFin)} días restantes`
                          : 'Último día'
                        }
                      </span>
                    </div>
                    <div className="flex items-center text-purple-600">
                      <i className="ri-trophy-line w-5 h-5 flex items-center justify-center mr-3"></i>
                      <span className="text-sm">Ganadores: {formatFecha(sorteo.fechaPublicacionGanadores)}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => handleParticipar(sorteo.id)}
                    className="w-full py-3 px-4 rounded-lg font-semibold transition-all whitespace-nowrap cursor-pointer text-center bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700"
                  >
                    Participar Ahora
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
