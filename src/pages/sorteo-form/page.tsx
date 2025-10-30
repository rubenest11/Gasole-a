
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

interface Sorteo {
  id: string;
  titulo: string;
  descripcion: string;
  premio: string;
  fechaInicio: string;
  fechaFin: string;
  estado: 'activo' | 'finalizado' | 'programado';
  imagen: string;
  participantes: number;
  ganador?: string;
}

interface Participante {
  id: string;
  sorteoId: string;
  nombre: string;
  esCliente: 'si' | 'no';
  telefono: string;
  fechaRegistro: string;
}

export default function SorteoForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sorteo, setSorteo] = useState<Sorteo | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    esCliente: '',
    telefono: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    // Cargar el sorteo específico
    const sorteosSaved = localStorage.getItem('sorteos');
    if (sorteosSaved && id) {
      const allSorteos = JSON.parse(sorteosSaved);
      const sorteoEncontrado = allSorteos.find((s: Sorteo) => s.id === id);
      setSorteo(sorteoEncontrado || null);
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nombre || !formData.esCliente || !formData.telefono) {
      alert('Por favor completa todos los campos');
      return;
    }

    setIsSubmitting(true);

    // Crear nuevo participante
    const nuevoParticipante: Participante = {
      id: Date.now().toString(),
      sorteoId: id!,
      nombre: formData.nombre,
      esCliente: formData.esCliente as 'si' | 'no',
      telefono: formData.telefono,
      fechaRegistro: new Date().toISOString()
    };

    // Guardar participante
    const participantesSaved = localStorage.getItem('participantes');
    const participantesExistentes = participantesSaved ? JSON.parse(participantesSaved) : [];
    const nuevosParticipantes = [...participantesExistentes, nuevoParticipante];
    localStorage.setItem('participantes', JSON.stringify(nuevosParticipantes));

    // Actualizar contador de participantes en el sorteo
    const sorteosSaved = localStorage.getItem('sorteos');
    if (sorteosSaved) {
      const allSorteos = JSON.parse(sorteosSaved);
      const sorteoActualizado = allSorteos.map((s: Sorteo) => 
        s.id === id ? { ...s, participantes: s.participantes + 1 } : s
      );
      localStorage.setItem('sorteos', JSON.stringify(sorteoActualizado));
    }

    setIsSubmitting(false);
    setShowSuccess(true);
    
    // Limpiar formulario
    setFormData({
      nombre: '',
      esCliente: '',
      telefono: ''
    });

    // Redirigir después de 3 segundos
    setTimeout(() => {
      navigate('/sorteos');
    }, 3000);
  };

  if (!sorteo) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center min-h-screen px-4">
          <div className="text-center">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">Sorteo no encontrado</h2>
            <button
              onClick={() => navigate('/sorteos')}
              className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              Volver a Sorteos
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center min-h-screen px-4">
          <div className="text-center bg-white p-6 md:p-8 rounded-xl shadow-lg max-w-md mx-auto">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-check-line text-2xl text-green-600"></i>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">¡Registro Exitoso!</h2>
            <p className="text-gray-600 mb-6 text-sm md:text-base">
              Te has registrado correctamente en el sorteo "{sorteo.titulo}". 
              ¡Mucha suerte!
            </p>
            <p className="text-xs md:text-sm text-gray-500">
              Serás redirigido automáticamente en unos segundos...
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="py-8 md:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header del sorteo */}
          <div className="text-center mb-8 md:mb-12">
            <img
              src={sorteo.imagen}
              alt={sorteo.titulo}
              className="w-full h-48 md:h-64 object-cover object-top rounded-xl mb-4 md:mb-6"
            />
            <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4 px-2">
              {sorteo.titulo}
            </h1>
            <p className="text-base md:text-xl text-gray-600 mb-4 px-2">
              {sorteo.descripcion}
            </p>
            <div className="inline-flex items-center px-3 md:px-4 py-2 bg-orange-100 text-orange-800 rounded-full font-semibold text-sm md:text-base mx-2">
              <i className="ri-gift-line mr-2"></i>
              Premio: {sorteo.premio}
            </div>
          </div>

          {/* Formulario de registro */}
          <div className="bg-white rounded-xl shadow-lg p-4 md:p-8 mx-2 md:mx-0">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6 text-center">
              Regístrate para Participar
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                  className="w-full px-3 md:px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm md:text-base"
                  placeholder="Ingresa tu nombre completo"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ¿Eres cliente de Gasoleña? *
                </label>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="esCliente"
                      value="si"
                      checked={formData.esCliente === 'si'}
                      onChange={(e) => setFormData({...formData, esCliente: e.target.value})}
                      className="mr-3 text-orange-600 focus:ring-orange-500"
                      required
                    />
                    <span className="text-gray-700 text-sm md:text-base">Sí, soy cliente de Gasoleña</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="esCliente"
                      value="no"
                      checked={formData.esCliente === 'no'}
                      onChange={(e) => setFormData({...formData, esCliente: e.target.value})}
                      className="mr-3 text-orange-600 focus:ring-orange-500"
                      required
                    />
                    <span className="text-gray-700 text-sm md:text-base">No, no soy cliente</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Número de Teléfono *
                </label>
                <input
                  type="tel"
                  value={formData.telefono}
                  onChange={(e) => setFormData({...formData, telefono: e.target.value})}
                  className="w-full px-3 md:px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm md:text-base"
                  placeholder="Ej: +52 123 456 7890"
                  required
                />
              </div>

              <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-4">
                <button
                  type="button"
                  onClick={() => navigate('/sorteos')}
                  className="w-full md:flex-1 py-3 px-6 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap text-sm md:text-base"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full md:flex-1 py-3 px-6 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap text-sm md:text-base"
                >
                  {isSubmitting ? 'Registrando...' : 'Participar en el Sorteo'}
                </button>
              </div>
            </form>
          </div>

          {/* Información adicional */}
          <div className="mt-6 md:mt-8 bg-blue-50 rounded-lg p-4 md:p-6 mx-2 md:mx-0">
            <div className="flex items-start">
              <i className="ri-information-line text-blue-600 mt-1 mr-3 flex-shrink-0"></i>
              <div>
                <h3 className="font-semibold text-blue-900 mb-2 text-sm md:text-base">Información del Sorteo</h3>
                <ul className="text-blue-800 space-y-1 text-xs md:text-sm">
                  <li>• El sorteo finaliza el {new Date(sorteo.fechaFin).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</li>
                  <li>• Participantes actuales: {sorteo.participantes.toLocaleString()}</li>
                  <li>• Solo se permite una participación por persona</li>
                  <li>• El ganador será contactado por teléfono</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
