
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface Participante {
  id: string;
  sorteoId: string;
  nombre: string;
  esCliente: 'si' | 'no';
  telefono: string;
  fechaRegistro: string;
}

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

export default function SorteosManager() {
  const navigate = useNavigate();
  const handleViewPublicPage = () => {
    navigate('/sorteos');
  };

  const [sorteos, setSorteos] = useState<Sorteo[]>([]);
  const [participantes, setParticipantes] = useState<Participante[]>([]);
  const [selectedSorteo, setSelectedSorteo] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingSorteo, setEditingSorteo] = useState<Sorteo | null>(null);
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    premio: '',
    fechaInicio: '',
    fechaFin: '',
    fechaPublicacionGanadores: '',
    estado: 'programado' as const,
    imagen: ''
  });
  const [showGanadoresModal, setShowGanadoresModal] = useState(false);
  const [sorteoGanadores, setSorteoGanadores] = useState<Sorteo | null>(null);
  const [nuevoGanador, setNuevoGanador] = useState({
    nombre: '',
    premio: ''
  });

  // Cargar sorteos del localStorage al iniciar
  useEffect(() => {
    const sorteosSaved = localStorage.getItem('sorteos');
    if (sorteosSaved) {
      setSorteos(JSON.parse(sorteosSaved));
    } else {
      // Datos iniciales por defecto
      const defaultSorteos = [
        {
          id: '1',
          titulo: 'Gran Sorteo de Fin de Año',
          descripcion: 'Participa y gana un tanque estacionario de 120 litros completamente instalado',
          premio: 'Tanque Estacionario 120L + Instalación',
          fechaInicio: '2024-12-01',
          fechaFin: '2024-12-31',
          fechaPublicacionGanadores: '2025-01-05',
          estado: 'activo' as const,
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
          estado: 'activo' as const,
          imagen: 'https://readdy.ai/api/search-image?query=gas%20delivery%20truck%20professional%20service%20clean%20background%20modern%20equipment&width=400&height=300&seq=sorteo2&orientation=landscape',
          participantes: 89
        },
        {
          id: '3',
          titulo: 'Sorteo Especial San Valentín',
          descripcion: 'Parrilla premium para disfrutar en pareja',
          premio: 'Parrilla Premium + Kit de Accesorios',
          fechaInicio: '2024-02-01',
          fechaFin: '2024-02-14',
          fechaPublicacionGanadores: '2024-02-20',
          estado: 'programado' as const,
          imagen: 'https://readdy.ai/api/search-image?query=premium%20gas%20grill%20barbecue%20equipment%20clean%20background%20modern%20design&width=400&height=300&seq=sorteo3&orientation=landscape',
          participantes: 0
        }
      ];
      setSorteos(defaultSorteos);
      localStorage.setItem('sorteos', JSON.stringify(defaultSorteos));
    }

    // Cargar participantes
    const participantesSaved = localStorage.getItem('participantes');
    if (participantesSaved) {
      setParticipantes(JSON.parse(participantesSaved));
    }
  }, []);

  // Guardar sorteos en localStorage cada vez que cambien
  useEffect(() => {
    if (sorteos.length > 0) {
      localStorage.setItem('sorteos', JSON.stringify(sorteos));
    }
  }, [sorteos]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageDataUrl = event.target?.result as string;
        setFormData({ ...formData, imagen: imageDataUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleViewForm = (sorteo: Sorteo) => {
    navigate(`/sorteo/${sorteo.id}`);
  };

  const handleEdit = (sorteo: Sorteo) => {
    setEditingSorteo(sorteo);
    setFormData({
      titulo: sorteo.titulo,
      descripcion: sorteo.descripcion,
      premio: sorteo.premio,
      fechaInicio: sorteo.fechaInicio,
      fechaFin: sorteo.fechaFin,
      fechaPublicacionGanadores: sorteo.fechaPublicacionGanadores,
      estado: sorteo.estado,
      imagen: sorteo.imagen
    });
    setShowModal(true);
  };

  const handleEditSorteo = (sorteo: Sorteo) => {
    handleEdit(sorteo);
  };

  const handleViewParticipants = (sorteoId: string) => {
    setSelectedSorteo(selectedSorteo === sorteoId ? null : sorteoId);
  };

  const handleCreate = () => {
    setEditingSorteo(null);
    setFormData({
      titulo: '',
      descripcion: '',
      premio: '',
      fechaInicio: '',
      fechaFin: '',
      fechaPublicacionGanadores: '',
      estado: 'programado',
      imagen: ''
    });
    setShowModal(true);
  };

  const handleSave = () => {
    try {
      if (editingSorteo) {
        const updatedSorteos = sorteos.map(s =>
          s.id === editingSorteo.id
            ? { ...s, ...formData }
            : s
        );
        setSorteos(updatedSorteos);
      } else {
        const newSorteo: Sorteo = {
          id: Date.now().toString(),
          ...formData,
          participantes: 0
        };
        setSorteos([...sorteos, newSorteo]);
      }
      setShowModal(false);
    } catch (error) {
      console.error('Error al guardar el sorteo:', error);
      alert('Hubo un error al guardar el sorteo. Por favor, inténtalo de nuevo.');
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar este sorteo?')) {
      const updatedSorteos = sorteos.filter(s => s.id !== id);
      setSorteos(updatedSorteos);
    }
  };

  const handleDeleteSorteo = (id: string) => {
    handleDelete(id);
  };

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'activo': return 'bg-green-100 text-green-800';
      case 'finalizado': return 'bg-gray-100 text-gray-800';
      case 'programado': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getParticipantesBySorteo = (sorteoId: string) => {
    return participantes.filter(p => p.sorteoId === sorteoId);
  };

  const handleVerGanadores = (sorteo: Sorteo) => {
    setSorteoGanadores(sorteo);
    setShowGanadoresModal(true);
  };

  const handleAgregarGanador = () => {
    if (!nuevoGanador.nombre || !nuevoGanador.premio || !sorteoGanadores) {
      alert('Por favor completa todos los campos');
      return;
    }

    const ganador: Ganador = {
      id: Date.now().toString(),
      nombre: nuevoGanador.nombre,
      fechaGanador: new Date().toISOString(),
      premio: nuevoGanador.premio
    };

    const sorteoActualizado = {
      ...sorteoGanadores,
      ganadores: [...(sorteoGanadores.ganadores || []), ganador]
    };

    try {
      const sorteosSaved = localStorage.getItem('sorteos');
      if (sorteosSaved) {
        const allSorteos = JSON.parse(sorteosSaved);
        const sorteoIndex = allSorteos.findIndex((s: Sorteo) => s.id === sorteoGanadores.id);
        if (sorteoIndex !== -1) {
          allSorteos[sorteoIndex] = sorteoActualizado;
          localStorage.setItem('sorteos', JSON.stringify(allSorteos));
          setSorteos(allSorteos);
          setSorteoGanadores(sorteoActualizado);
        }
      }
    } catch (error) {
      console.error('Error al agregar ganador:', error);
      alert('Hubo un error al agregar el ganador. Por favor, inténtalo de nuevo.');
      return;
    }

    setNuevoGanador({ nombre: '', premio: '' });
  };

  const handleEliminarGanador = (ganadorId: string) => {
    if (!sorteoGanadores) return;

    const ganadoresActualizados = sorteoGanadores.ganadores?.filter(g => g.id !== ganadorId) || [];
    const sorteoActualizado = {
      ...sorteoGanadores,
      ganadores: ganadoresActualizados
    };

    try {
      const sorteosSaved = localStorage.getItem('sorteos');
      if (sorteosSaved) {
        const allSorteos = JSON.parse(sorteosSaved);
        const sorteoIndex = allSorteos.findIndex((s: Sorteo) => s.id === sorteoGanadores.id);
        if (sorteoIndex !== -1) {
          allSorteos[sorteoIndex] = sorteoActualizado;
          localStorage.setItem('sorteos', JSON.stringify(allSorteos));
          setSorteos(allSorteos);
          setSorteoGanadores(sorteoActualizado);
        }
      }
    } catch (error) {
      console.error('Error al eliminar ganador:', error);
      alert('Hubo un error al eliminar el ganador. Por favor, inténtalo de nuevo.');
    }
  };

  const downloadExcel = () => {
    try {
      const excelData = participantes.map(participante => {
        const sorteo = sorteos.find(s => s.id === participante.sorteoId);
        return {
          'Nombre': participante.nombre,
          'Teléfono': participante.telefono,
          'Es Cliente': participante.esCliente === 'si' ? 'Sí' : 'No',
          'Sorteo': sorteo?.titulo || 'Sorteo no encontrado',
          'Premio': sorteo?.premio || '',
          'Fecha de Registro': new Date(participante.fechaRegistro).toLocaleDateString('es-ES'),
          'Estado del Sorteo': sorteo?.estado || ''
        };
      });

      const headers = Object.keys(excelData[0] || {});
      const csvContent = [
        headers.join(','),
        ...excelData.map(row =>
          headers.map(header => {
            const value = row[header as keyof typeof row] || '';
            return typeof value === 'string' && value.includes(',')
              ? `"${value.replace(/"/g, '""')}"`
              : value;
          }).join(',')
        )
      ].join('\n');

      const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `participantes_sorteos_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error al descargar Excel:', error);
      alert('Hubo un error al generar el archivo. Por favor, inténtalo de nuevo.');
    }
  };

  const downloadExcelBySorteo = (sorteoId: string) => {
    try {
      const participantesSorteo = participantes.filter(p => p.sorteoId === sorteoId);
      const sorteo = sorteos.find(s => s.id === sorteoId);
      
      if (participantesSorteo.length === 0) {
        alert('No hay participantes para este sorteo.');
        return;
      }

      const excelData = participantesSorteo.map(participante => ({
        'Nombre': participante.nombre,
        'Teléfono': participante.telefono,
        'Es Cliente': participante.esCliente === 'si' ? 'Sí' : 'No',
        'Fecha de Registro': new Date(participante.fechaRegistro).toLocaleDateString('es-ES')
      }));

      const headers = Object.keys(excelData[0]);
      const csvContent = [
        headers.join(','),
        ...excelData.map(row =>
          headers.map(header => {
            const value = row[header as keyof typeof row] || '';
            return typeof value === 'string' && value.includes(',')
              ? `"${value.replace(/"/g, '""')}"`
              : value;
          }).join(',')
        )
      ].join('\n');

      const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `participantes_${sorteo?.titulo.replace(/[^a-zA-Z0-9]/g, '_')}_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error al descargar Excel:', error);
      alert('Hubo un error al generar el archivo. Por favor, inténtalo de nuevo.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Gestión de Sorteos</h2>
        <div className="flex space-x-3">
          <button
            onClick={downloadExcel}
            className="inline-flex items-center px-4 py-2 border border-green-300 text-sm font-medium rounded-md text-green-700 bg-white hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 whitespace-nowrap cursor-pointer"
          >
            <i className="ri-file-excel-line mr-2"></i>
            Descargar Excel
          </button>
          <button
            onClick={handleViewPublicPage}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 whitespace-nowrap cursor-pointer"
          >
            <i className="ri-external-link-line mr-2"></i>
            Ver Página Pública
          </button>
          <button
            onClick={handleCreate}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 whitespace-nowrap cursor-pointer"
          >
            <i className="ri-add-line mr-2"></i>
            Nuevo Sorteo
          </button>
        </div>
      </div>

      {/* Original Sorteos List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {sorteos.map((sorteo) => (
            <li key={sorteo.id} className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img
                    src={sorteo.imagen}
                    alt={sorteo.titulo}
                    className="h-16 w-20 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{sorteo.titulo}</h3>
                    <p className="text-sm text-gray-500">{sorteo.descripcion}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getEstadoColor(sorteo.estado)}`}>
                        {sorteo.estado.charAt(0).toUpperCase() + sorteo.estado.slice(1)}
                      </span>
                      <span className="text-sm text-gray-500">
                        {sorteo.participantes} participantes
                      </span>
                      <span className="text-sm text-gray-500">
                        {sorteo.fechaInicio} - {sorteo.fechaFin}
                      </span>
                      <span className="text-sm text-gray-500">
                        Ganadores: {new Date(sorteo.fechaPublicacionGanadores).toLocaleDateString('es-ES')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => downloadExcelBySorteo(sorteo.id)}
                    className="inline-flex items-center p-2 border border-gray-300 rounded-md text-green-700 bg-white hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 cursor-pointer"
                    title="Descargar participantes en Excel"
                  >
                    <i className="ri-file-excel-line"></i>
                  </button>
                  <button
                    onClick={() => handleViewParticipants(sorteo.id)}
                    className="inline-flex items-center p-2 border border-gray-300 rounded-md text-blue-700 bg-white hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer"
                    title="Ver participantes"
                  >
                    <i className="ri-group-line"></i>
                  </button>
                  <button
                    onClick={() => handleEdit(sorteo)}
                    className="inline-flex items-center p-2 border border-gray-300 rounded-md text-orange-700 bg-white hover:bg-orange-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 cursor-pointer"
                    title="Editar sorteo"
                  >
                    <i className="ri-edit-line"></i>
                  </button>
                  <button
                    onClick={() => handleViewForm(sorteo)}
                    className="inline-flex items-center p-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 cursor-pointer"
                    title="Ver formulario de registro"
                  >
                    <i className="ri-external-link-line"></i>
                  </button>
                  <button
                    onClick={() => handleDelete(sorteo.id)}
                    className="inline-flex items-center p-2 border border-gray-300 rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 cursor-pointer"
                  >
                    <i className="ri-delete-bin-line"></i>
                  </button>
                </div>
              </div>

              {/* Lista de participantes */}
              {selectedSorteo === sorteo.id && (
                <div className="mt-4 bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-semibold text-gray-900">
                      Participantes ({getParticipantesBySorteo(sorteo.id).length})
                    </h4>
                    {getParticipantesBySorteo(sorteo.id).length > 0 && (
                      <button
                        onClick={() => downloadExcelBySorteo(sorteo.id)}
                        className="inline-flex items-center px-3 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full hover:bg-green-200 cursor-pointer"
                      >
                        <i className="ri-file-excel-line mr-1"></i>
                        Descargar Excel
                      </button>
                    )}
                  </div>
                  {getParticipantesBySorteo(sorteo.id).length === 0 ? (
                    <p className="text-gray-500 text-sm">No hay participantes registrados aún.</p>
                  ) : (
                    <div className="space-y-2">
                      {getParticipantesBySorteo(sorteo.id).map((participante) => (
                        <div key={participante.id} className="bg-white p-3 rounded border">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-medium text-gray-900">{participante.nombre}</p>
                              <p className="text-sm text-gray-600">Tel: {participante.telefono}</p>
                              <p className="text-sm text-gray-600">
                                Cliente: {participante.esCliente === 'si' ? 'Sí' : 'No'}
                              </p>
                            </div>
                            <span className="text-xs text-gray-500">
                              {new Date(participante.fechaRegistro).toLocaleDateString('es-ES')}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Nueva Lista de Sorteos con Botones de Ganadores */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Sorteos Existentes</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {sorteos.map((sorteo) => (
            <div key={sorteo.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">{sorteo.titulo}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      sorteo.estado === 'activo' ? 'bg-green-100 text-green-800' :
                      sorteo.estado === 'finalizado' ? 'bg-gray-100 text-gray-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {sorteo.estado.charAt(0).toUpperCase() + sorteo.estado.slice(1)}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">{sorteo.descripcion}</p>
                  <div className="text-sm text-gray-500 space-y-1">
                    <p><strong>Premio:</strong> {sorteo.premio}</p>
                    <p><strong>Participantes:</strong> {sorteo.participantes}</p>
                    <p><strong>Ganadores:</strong> {sorteo.ganadores?.length || 0}</p>
                    <p><strong>Fecha fin:</strong> {new Date(sorteo.fechaFin).toLocaleDateString('es-ES')}</p>
                    <p><strong>Publicación ganadores:</strong> {new Date(sorteo.fechaPublicacionGanadores).toLocaleDateString('es-ES')}</p>
                  </div>
                </div>
                <div className="flex flex-col space-y-2 ml-4">
                  <button
                    onClick={() => handleEditSorteo(sorteo)}
                    className="px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-edit-line mr-1"></i>
                    Editar
                  </button>
                  <button
                    onClick={() => handleVerGanadores(sorteo)}
                    className="px-3 py-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-trophy-line mr-1"></i>
                    Ganadores
                  </button>
                  <button
                    onClick={() => handleDeleteSorteo(sorteo.id)}
                    className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-delete-bin-line mr-1"></i>
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de Crear/Editar Sorteo */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingSorteo ? 'Editar Sorteo' : 'Nuevo Sorteo'}
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Título</label>
                  <input
                    type="text"
                    value={formData.titulo}
                    onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Descripción</label>
                  <textarea
                    value={formData.descripcion}
                    onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                    rows={3}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Premio</label>
                  <input
                    type="text"
                    value={formData.premio}
                    onChange={(e) => setFormData({ ...formData, premio: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Fecha Inicio</label>
                    <input
                      type="date"
                      value={formData.fechaInicio}
                      onChange={(e) => setFormData({ ...formData, fechaInicio: e.target.value })}
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Fecha Fin</label>
                    <input
                      type="date"
                      value={formData.fechaFin}
                      onChange={(e) => setFormData({ ...formData, fechaFin: e.target.value })}
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Fecha Publicación Ganadores</label>
                    <input
                      type="date"
                      value={formData.fechaPublicacionGanadores}
                      onChange={(e) => setFormData({ ...formData, fechaPublicacionGanadores: e.target.value })}
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Estado</label>
                    <select
                      value={formData.estado}
                      onChange={(e) => setFormData({ ...formData, estado: e.target.value as any })}
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    >
                      <option value="programado">Programado</option>
                      <option value="activo">Activo</option>
                      <option value="finalizado">Finalizado</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Imagen del sorteo</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
                  />
                  {formData.imagen && (
                    <img
                      src={formData.imagen}
                      alt="Preview"
                      className="mt-2 h-32 w-full object-cover rounded-md"
                    />
                  )}
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 text-sm font-medium text-white bg-orange-600 rounded-md hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                >
                  Guardar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Ganadores */}
      {showGanadoresModal && sorteoGanadores && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Ganadores del Sorteo: {sorteoGanadores.titulo}
              </h3>

              {/* Formulario para agregar ganador */}
              <div className="bg-orange-50 p-4 rounded-lg mb-6">
                <h4 className="font-medium text-orange-800 mb-3">Agregar Nuevo Ganador</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-orange-700">Nombre</label>
                    <input
                      type="text"
                      value={nuevoGanador.nombre}
                      onChange={(e) => setNuevoGanador({ ...nuevoGanador, nombre: e.target.value })}
                      className="mt-1 block w-full border border-orange-300 rounded-md px-3 py-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-orange-700">Premio</label>
                    <input
                      type="text"
                      value={nuevoGanador.premio}
                      onChange={(e) => setNuevoGanador({ ...nuevoGanador, premio: e.target.value })}
                      className="mt-1 block w-full border border-orange-300 rounded-md px-3 py-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      onClick={handleAgregarGanador}
                      className="w-full px-4 py-2 text-sm font-medium text-white bg-orange-600 rounded-md hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                    >
                      Agregar Ganador
                    </button>
                  </div>
                </div>
              </div>

              {/* Lista de ganadores */}
              {sorteoGanadores.ganadores && sorteoGanadores.ganadores.length > 0 ? (
                <div className="space-y-3">
                  {sorteoGanadores.ganadores.map((ganador) => (
                    <div key={ganador.id} className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{ganador.nombre}</p>
                        <p className="text-sm text-gray-600">Premio: {ganador.premio}</p>
                        <p className="text-xs text-gray-500">
                          Fecha: {new Date(ganador.fechaGanador).toLocaleDateString('es-ES')}
                        </p>
                      </div>
                      <button
                        onClick={() => handleEliminarGanador(ganador.id)}
                        className="text-red-600 hover:text-red-800 focus:outline-none"
                      >
                        <i className="ri-delete-bin-line"></i>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <i className="ri-trophy-line text-4xl text-gray-300 mb-2"></i>
                  <p className="text-gray-500">Aún no hay ganadores registrados para este sorteo</p>
                </div>
              )}

              <div className="flex justify-end mt-6">
                <button
                  onClick={() => setShowGanadoresModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
