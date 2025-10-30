
import { useState, useEffect } from 'react';

interface Ganador {
  id: string;
  nombre: string;
  fechaGanador: string;
  premio: string;
}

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
  ganadores?: Ganador[];
}

export default function SorteosFinalizados() {
  const [sorteos, setSorteos] = useState<Sorteo[]>([]);

  useEffect(() => {
    const sorteosSaved = localStorage.getItem('sorteos');
    if (sorteosSaved) {
      const allSorteos = JSON.parse(sorteosSaved);
      setSorteos(allSorteos);
    }
  }, []);

  const formatFecha = (fecha: string) => {
    const date = new Date(fecha);
    return date.toLocaleDateString('es-ES', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  // Obtener todos los ganadores de todos los sorteos
  const todosLosGanadores = sorteos.reduce((acc: Array<Ganador & { sorteoTitulo: string }>, sorteo) => {
    if (sorteo.ganadores && sorteo.ganadores.length > 0) {
      const ganadoresConSorteo = sorteo.ganadores.map(ganador => ({
        ...ganador,
        sorteoTitulo: sorteo.titulo
      }));
      return [...acc, ...ganadoresConSorteo];
    }
    return acc;
  }, []);

  // Ordenar ganadores por fecha más reciente
  const ganadoresOrdenados = todosLosGanadores.sort((a, b) => 
    new Date(b.fechaGanador).getTime() - new Date(a.fechaGanador).getTime()
  );

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Ganadores Anteriores
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conoce a nuestros afortunados ganadores y los increíbles premios que se han llevado. 
            ¡Tú podrías ser el próximo!
          </p>
        </div>

        {ganadoresOrdenados.length === 0 ? (
          <div className="text-center py-12">
            <i className="ri-trophy-line text-6xl text-gray-400 mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Aún no hay ganadores</h3>
            <p className="text-gray-500">Los ganadores de nuestros sorteos aparecerán aquí.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ganadoresOrdenados.map((ganador) => (
              <div key={ganador.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-6">
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto mb-4">
                    <i className="ri-trophy-fill text-2xl text-white"></i>
                  </div>
                  
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {ganador.nombre}
                    </h3>
                    <p className="text-orange-600 font-semibold mb-3">
                      {ganador.premio}
                    </p>
                    <p className="text-gray-600 text-sm mb-4">
                      Sorteo: {ganador.sorteoTitulo}
                    </p>
                    
                    <div className="flex items-center justify-center text-gray-500 text-sm">
                      <i className="ri-calendar-line w-4 h-4 flex items-center justify-center mr-2"></i>
                      <span>{formatFecha(ganador.fechaGanador)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
