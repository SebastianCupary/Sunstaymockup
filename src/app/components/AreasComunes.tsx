import { useState } from 'react';
import { Plus, X, Calendar as CalendarIcon, Users, Clock, Eye, Edit, Ban, Play, CheckCircle, AlertCircle, Filter, Search, Wrench } from 'lucide-react';
import Badge from './Badge';
import { toast } from 'sonner';

type AreaStatus = 'Disponible' | 'Ocupada' | 'Mantenimiento' | 'Reservada';
type ReservationStatus = 'Confirmada' | 'En Uso' | 'Finalizada' | 'Cancelada';

interface CommonArea {
  id: string;
  nombre: string;
  capacidad: number;
  estado: AreaStatus;
  imagen: string;
  descripcion: string;
}

interface AreaReservation {
  id: string;
  areaId: string;
  areaNombre: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  responsable: string;
  personas: number;
  estado: ReservationStatus;
  notas?: string;
}

export default function AreasComunes() {
  // Areas data
  const [areasData, setAreasData] = useState<CommonArea[]>([
    { id: 'AREA-001', nombre: 'Piscina Principal', capacidad: 25, estado: 'Disponible', imagen: '🏊', descripcion: 'Piscina climatizada con jacuzzi' },
    { id: 'AREA-002', nombre: 'Salón de Reuniones A', capacidad: 30, estado: 'Reservada', imagen: '🏢', descripcion: 'Sala de conferencias con proyector' },
    { id: 'AREA-003', nombre: 'Salón de Reuniones B', capacidad: 15, estado: 'Ocupada', imagen: '🏢', descripcion: 'Sala de reuniones ejecutiva' },
    { id: 'AREA-004', nombre: 'Gimnasio', capacidad: 10, estado: 'Disponible', imagen: '💪', descripcion: 'Gimnasio equipado 24/7' },
    { id: 'AREA-005', nombre: 'Terraza Jardín', capacidad: 40, estado: 'Disponible', imagen: '🌳', descripcion: 'Terraza al aire libre con jardín' },
    { id: 'AREA-006', nombre: 'Salón de Eventos', capacidad: 100, estado: 'Mantenimiento', imagen: '🎉', descripcion: 'Salón para eventos y celebraciones' },
  ]);

  // Reservations data
  const [reservationsData, setReservationsData] = useState<AreaReservation[]>([
    {
      id: 'RAC-001',
      areaId: 'AREA-001',
      areaNombre: 'Piscina Principal',
      fecha: '2026-05-03',
      horaInicio: '10:00',
      horaFin: '12:00',
      responsable: 'Juan Pérez',
      personas: 15,
      estado: 'Confirmada',
      notas: 'Evento familiar',
    },
    {
      id: 'RAC-002',
      areaId: 'AREA-002',
      areaNombre: 'Salón de Reuniones A',
      fecha: '2026-05-03',
      horaInicio: '14:00',
      horaFin: '17:00',
      responsable: 'María García',
      personas: 25,
      estado: 'En Uso',
      notas: 'Conferencia de negocios',
    },
    {
      id: 'RAC-003',
      areaId: 'AREA-003',
      areaNombre: 'Salón de Reuniones B',
      fecha: '2026-05-03',
      horaInicio: '09:00',
      horaFin: '18:00',
      responsable: 'Carlos Rodríguez',
      personas: 12,
      estado: 'En Uso',
    },
    {
      id: 'RAC-004',
      areaId: 'AREA-004',
      areaNombre: 'Gimnasio',
      fecha: '2026-05-04',
      horaInicio: '06:00',
      horaFin: '08:00',
      responsable: 'Ana Martínez',
      personas: 5,
      estado: 'Confirmada',
    },
    {
      id: 'RAC-005',
      areaId: 'AREA-001',
      areaNombre: 'Piscina Principal',
      fecha: '2026-05-04',
      horaInicio: '15:00',
      horaFin: '17:00',
      responsable: 'Pedro Sánchez',
      personas: 20,
      estado: 'Confirmada',
    },
    {
      id: 'RAC-006',
      areaId: 'AREA-005',
      areaNombre: 'Terraza Jardín',
      fecha: '2026-05-01',
      horaInicio: '18:00',
      horaFin: '22:00',
      responsable: 'Laura González',
      personas: 35,
      estado: 'Finalizada',
      notas: 'Cena de aniversario',
    },
  ]);

  // Filters
  const [filterFecha, setFilterFecha] = useState('');
  const [filterArea, setFilterArea] = useState<string>('Todas');
  const [filterEstado, setFilterEstado] = useState<string>('Todos');
  const [filterHoraInicio, setFilterHoraInicio] = useState('');
  const [filterHoraFin, setFilterHoraFin] = useState('');
  const [filterResponsable, setFilterResponsable] = useState('');

  // Modals visibility
  const [showNewModal, setShowNewModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showAreaDetailModal, setShowAreaDetailModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showNewAreaModal, setShowNewAreaModal] = useState(false);

  // Selected items
  const [selectedReservation, setSelectedReservation] = useState<AreaReservation | null>(null);
  const [selectedArea, setSelectedArea] = useState<CommonArea | null>(null);
  const [editingReservation, setEditingReservation] = useState<AreaReservation | null>(null);

  // New Reservation form state
  const [newAreaId, setNewAreaId] = useState('');
  const [newFecha, setNewFecha] = useState('');
  const [newHoraInicio, setNewHoraInicio] = useState('');
  const [newHoraFin, setNewHoraFin] = useState('');
  const [newResponsable, setNewResponsable] = useState('');
  const [newPersonas, setNewPersonas] = useState<number | ''>('');
  const [newNotas, setNewNotas] = useState('');
  const [newError, setNewError] = useState('');

  // Edit Reservation form state
  const [editFecha, setEditFecha] = useState('');
  const [editHoraInicio, setEditHoraInicio] = useState('');
  const [editHoraFin, setEditHoraFin] = useState('');
  const [editResponsable, setEditResponsable] = useState('');
  const [editPersonas, setEditPersonas] = useState<number | ''>('');
  const [editNotas, setEditNotas] = useState('');
  const [editError, setEditError] = useState('');

  // New Area form state
  const [newAreaNombre, setNewAreaNombre] = useState('');
  const [newAreaTipo, setNewAreaTipo] = useState('');
  const [newAreaCapacidad, setNewAreaCapacidad] = useState<number | ''>('');
  const [newAreaEstado, setNewAreaEstado] = useState<AreaStatus>('Disponible');
  const [newAreaDescripcion, setNewAreaDescripcion] = useState('');
  const [newAreaError, setNewAreaError] = useState('');

  // Get today's date
  const today = new Date().toISOString().split('T')[0];

  // Get today's reservations
  const todayReservations = reservationsData.filter(r => r.fecha === today);

  // Helper functions
  const getAreaStatus = (areaId: string): AreaStatus => {
    const area = areasData.find(a => a.id === areaId);
    return area?.estado || 'Disponible';
  };

  const getAreaBadgeVariant = (estado: AreaStatus) => {
    switch (estado) {
      case 'Disponible': return 'success';
      case 'Ocupada': return 'info';
      case 'Mantenimiento': return 'error';
      case 'Reservada': return 'warning';
    }
  };

  const getReservationBadgeVariant = (estado: ReservationStatus) => {
    switch (estado) {
      case 'Confirmada': return 'success';
      case 'En Uso': return 'info';
      case 'Finalizada': return 'default';
      case 'Cancelada': return 'error';
    }
  };

  const getNextReservation = (areaId: string): AreaReservation | null => {
    const now = new Date();
    const upcomingReservations = reservationsData
      .filter(r => r.areaId === areaId && r.estado !== 'Finalizada' && r.estado !== 'Cancelada')
      .filter(r => {
        const resDate = new Date(`${r.fecha}T${r.horaInicio}`);
        return resDate > now;
      })
      .sort((a, b) => {
        const dateA = new Date(`${a.fecha}T${a.horaInicio}`);
        const dateB = new Date(`${b.fecha}T${b.horaInicio}`);
        return dateA.getTime() - dateB.getTime();
      });

    return upcomingReservations[0] || null;
  };

  // Check for time conflicts
  const checkTimeConflict = (areaId: string, fecha: string, horaInicio: string, horaFin: string, excludeId?: string): boolean => {
    return reservationsData.some(r => {
      if (r.id === excludeId) return false;
      if (r.areaId !== areaId) return false;
      if (r.fecha !== fecha) return false;
      if (r.estado === 'Cancelada' || r.estado === 'Finalizada') return false;

      const existingStart = r.horaInicio;
      const existingEnd = r.horaFin;

      // Check for overlap
      return (
        (horaInicio >= existingStart && horaInicio < existingEnd) ||
        (horaFin > existingStart && horaFin <= existingEnd) ||
        (horaInicio <= existingStart && horaFin >= existingEnd)
      );
    });
  };

  // Validations
  const validateNewReservation = (): boolean => {
    if (!newAreaId) {
      setNewError('Debe seleccionar un área');
      return false;
    }
    if (!newFecha) {
      setNewError('La fecha es requerida');
      return false;
    }
    const resDate = new Date(newFecha);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (resDate < today) {
      setNewError('La fecha no puede ser anterior a hoy');
      return false;
    }
    if (!newHoraInicio || !newHoraFin) {
      setNewError('Las horas de inicio y fin son requeridas');
      return false;
    }
    if (newHoraFin <= newHoraInicio) {
      setNewError('La hora de fin debe ser posterior a la hora de inicio');
      return false;
    }
    if (!newResponsable.trim()) {
      setNewError('El nombre del responsable es requerido');
      return false;
    }
    if (!newPersonas || newPersonas < 1) {
      setNewError('El número de personas debe ser al menos 1');
      return false;
    }
    const area = areasData.find(a => a.id === newAreaId);
    if (area && newPersonas > area.capacidad) {
      setNewError(`El número de personas excede la capacidad del área (máx: ${area.capacidad})`);
      return false;
    }
    if (area && area.estado === 'Mantenimiento') {
      setNewError('El área seleccionada está en mantenimiento y no está disponible');
      return false;
    }
    if (checkTimeConflict(newAreaId, newFecha, newHoraInicio, newHoraFin)) {
      setNewError('Ya existe una reserva en ese horario para esta área');
      return false;
    }
    return true;
  };

  const validateEditReservation = (): boolean => {
    if (!editingReservation) return false;
    if (!editFecha) {
      setEditError('La fecha es requerida');
      return false;
    }
    if (!editHoraInicio || !editHoraFin) {
      setEditError('Las horas de inicio y fin son requeridas');
      return false;
    }
    if (editHoraFin <= editHoraInicio) {
      setEditError('La hora de fin debe ser posterior a la hora de inicio');
      return false;
    }
    if (!editResponsable.trim()) {
      setEditError('El nombre del responsable es requerido');
      return false;
    }
    if (!editPersonas || editPersonas < 1) {
      setEditError('El número de personas debe ser al menos 1');
      return false;
    }
    const area = areasData.find(a => a.id === editingReservation.areaId);
    if (area && editPersonas > area.capacidad) {
      setEditError(`El número de personas excede la capacidad del área (máx: ${area.capacidad})`);
      return false;
    }
    if (checkTimeConflict(editingReservation.areaId, editFecha, editHoraInicio, editHoraFin, editingReservation.id)) {
      setEditError('Ya existe una reserva en ese horario para esta área');
      return false;
    }
    return true;
  };

  // Modal handlers
  const openDetailModal = (reservation: AreaReservation) => {
    setSelectedReservation(reservation);
    setShowDetailModal(true);
  };

  const openAreaDetailModal = (area: CommonArea) => {
    setSelectedArea(area);
    setShowAreaDetailModal(true);
  };

  const openEditModal = (reservation: AreaReservation) => {
    if (reservation.estado === 'Finalizada' || reservation.estado === 'Cancelada') {
      toast.error('No se puede editar una reserva finalizada o cancelada');
      return;
    }
    setEditingReservation(reservation);
    setEditFecha(reservation.fecha);
    setEditHoraInicio(reservation.horaInicio);
    setEditHoraFin(reservation.horaFin);
    setEditResponsable(reservation.responsable);
    setEditPersonas(reservation.personas);
    setEditNotas(reservation.notas || '');
    setEditError('');
    setShowEditModal(true);
  };

  const openNewReservationFromArea = (area: CommonArea) => {
    if (area.estado === 'Mantenimiento') {
      toast.error('Esta área está en mantenimiento y no está disponible');
      return;
    }
    setNewAreaId(area.id);
    setShowAreaDetailModal(false);
    setShowNewModal(true);
  };

  // Form handlers
  const handleCreateReservation = () => {
    if (!validateNewReservation()) return;

    const area = areasData.find(a => a.id === newAreaId);
    if (!area) return;

    const newReservation: AreaReservation = {
      id: `RAC-${String(reservationsData.length + 1).padStart(3, '0')}`,
      areaId: newAreaId,
      areaNombre: area.nombre,
      fecha: newFecha,
      horaInicio: newHoraInicio,
      horaFin: newHoraFin,
      responsable: newResponsable.trim(),
      personas: newPersonas as number,
      estado: 'Confirmada',
      notas: newNotas.trim() || undefined,
    };

    setReservationsData([...reservationsData, newReservation]);
    toast.success(`Reserva ${newReservation.id} creada para ${area.nombre}`);
    resetNewForm();
    setShowNewModal(false);
  };

  const handleEditReservation = () => {
    if (!validateEditReservation() || !editingReservation) return;

    const updatedReservations = reservationsData.map(r =>
      r.id === editingReservation.id
        ? {
            ...r,
            fecha: editFecha,
            horaInicio: editHoraInicio,
            horaFin: editHoraFin,
            responsable: editResponsable.trim(),
            personas: editPersonas as number,
            notas: editNotas.trim() || undefined,
          }
        : r
    );

    setReservationsData(updatedReservations);
    toast.success(`Reserva ${editingReservation.id} actualizada`);
    setShowEditModal(false);
    resetEditForm();

    // Update detail modal if open
    if (selectedReservation && selectedReservation.id === editingReservation.id) {
      setSelectedReservation(updatedReservations.find(r => r.id === editingReservation.id) || null);
    }
  };

  const handleCancelReservation = (reservation: AreaReservation) => {
    if (reservation.estado === 'Finalizada' || reservation.estado === 'Cancelada') {
      toast.error('Esta reserva ya está finalizada o cancelada');
      return;
    }

    const updatedReservations = reservationsData.map(r =>
      r.id === reservation.id ? { ...r, estado: 'Cancelada' as ReservationStatus } : r
    );

    setReservationsData(updatedReservations);
    toast.success(`Reserva ${reservation.id} cancelada`);

    // Update detail modal if open
    if (selectedReservation && selectedReservation.id === reservation.id) {
      setSelectedReservation({ ...reservation, estado: 'Cancelada' });
    }
  };

  const handleMarkInUse = (reservation: AreaReservation) => {
    if (reservation.estado !== 'Confirmada') {
      toast.error('Solo se pueden marcar como En Uso las reservas Confirmadas');
      return;
    }

    const updatedReservations = reservationsData.map(r =>
      r.id === reservation.id ? { ...r, estado: 'En Uso' as ReservationStatus } : r
    );

    setReservationsData(updatedReservations);
    toast.success(`Reserva ${reservation.id} marcada como En Uso`);

    // Update detail modal if open
    if (selectedReservation && selectedReservation.id === reservation.id) {
      setSelectedReservation({ ...reservation, estado: 'En Uso' });
    }
  };

  const handleMarkFinished = (reservation: AreaReservation) => {
    if (reservation.estado !== 'En Uso') {
      toast.error('Solo se pueden finalizar las reservas En Uso');
      return;
    }

    const updatedReservations = reservationsData.map(r =>
      r.id === reservation.id ? { ...r, estado: 'Finalizada' as ReservationStatus } : r
    );

    setReservationsData(updatedReservations);
    toast.success(`Reserva ${reservation.id} finalizada`);

    // Update detail modal if open
    if (selectedReservation && selectedReservation.id === reservation.id) {
      setSelectedReservation({ ...reservation, estado: 'Finalizada' });
    }
  };

  const handleChangeAreaStatus = (area: CommonArea, newStatus: AreaStatus) => {
    const updatedAreas = areasData.map(a =>
      a.id === area.id ? { ...a, estado: newStatus } : a
    );

    setAreasData(updatedAreas);
    toast.success(`${area.nombre} marcada como ${newStatus}`);

    // Update area detail modal if open
    if (selectedArea && selectedArea.id === area.id) {
      setSelectedArea({ ...area, estado: newStatus });
    }
  };

  // Reset form functions
  const resetNewForm = () => {
    setNewAreaId('');
    setNewFecha('');
    setNewHoraInicio('');
    setNewHoraFin('');
    setNewResponsable('');
    setNewPersonas('');
    setNewNotas('');
    setNewError('');
  };

  const resetEditForm = () => {
    setEditingReservation(null);
    setEditFecha('');
    setEditHoraInicio('');
    setEditHoraFin('');
    setEditResponsable('');
    setEditPersonas('');
    setEditNotas('');
    setEditError('');
  };

  const resetNewAreaForm = () => {
    setNewAreaNombre('');
    setNewAreaTipo('');
    setNewAreaCapacidad('');
    setNewAreaEstado('Disponible');
    setNewAreaDescripcion('');
    setNewAreaError('');
  };

  const validateNewArea = (): boolean => {
    if (!newAreaNombre.trim()) {
      setNewAreaError('El nombre del área es requerido');
      return false;
    }
    if (!newAreaTipo.trim()) {
      setNewAreaError('El tipo de área es requerido');
      return false;
    }
    if (!newAreaCapacidad || newAreaCapacidad <= 0) {
      setNewAreaError('La capacidad debe ser mayor a 0');
      return false;
    }

    // Check for duplicate area name
    const duplicateArea = areasData.find(
      a => a.nombre.toLowerCase().trim() === newAreaNombre.toLowerCase().trim()
    );
    if (duplicateArea) {
      setNewAreaError(`Ya existe un área con el nombre "${newAreaNombre}"`);
      return false;
    }

    return true;
  };

  const handleCreateArea = () => {
    if (!validateNewArea()) return;

    const emojiMap: Record<string, string> = {
      'Piscina': '🏊',
      'Salón': '🏢',
      'Gimnasio': '💪',
      'Terraza': '🌳',
      'Eventos': '🎉',
      'Spa': '💆',
      'Restaurante': '🍽️',
      'Bar': '🍸',
      'Biblioteca': '📚',
      'Juegos': '🎮',
    };

    const emoji = emojiMap[newAreaTipo] || '🏢';

    const newArea: CommonArea = {
      id: `AREA-${String(areasData.length + 1).padStart(3, '0')}`,
      nombre: newAreaNombre.trim(),
      capacidad: newAreaCapacidad as number,
      estado: newAreaEstado,
      imagen: emoji,
      descripcion: newAreaDescripcion.trim() || `Área ${newAreaTipo.toLowerCase()}`,
    };

    setAreasData([...areasData, newArea]);
    toast.success(`Área "${newArea.nombre}" creada exitosamente`);
    resetNewAreaForm();
    setShowNewAreaModal(false);
  };

  const clearFilters = () => {
    setFilterFecha('');
    setFilterArea('Todas');
    setFilterEstado('Todos');
    setFilterHoraInicio('');
    setFilterHoraFin('');
    setFilterResponsable('');
  };

  const hasActiveFilters = filterFecha !== '' || filterArea !== 'Todas' || filterEstado !== 'Todos' || filterHoraInicio !== '' || filterHoraFin !== '' || filterResponsable !== '';

  // Filtering logic
  const filteredReservations = reservationsData.filter(reservation => {
    // Filter by fecha
    if (filterFecha && reservation.fecha !== filterFecha) {
      return false;
    }

    // Filter by area
    if (filterArea !== 'Todas' && reservation.areaNombre !== filterArea) {
      return false;
    }

    // Filter by estado
    if (filterEstado !== 'Todos' && reservation.estado !== filterEstado) {
      return false;
    }

    // Filter by time range
    if (filterHoraInicio && reservation.horaInicio < filterHoraInicio) {
      return false;
    }
    if (filterHoraFin && reservation.horaFin > filterHoraFin) {
      return false;
    }

    // Filter by responsable
    if (filterResponsable && !reservation.responsable.toLowerCase().includes(filterResponsable.toLowerCase())) {
      return false;
    }

    return true;
  });

  const getSelectedAreaInfo = () => {
    if (!newAreaId) return null;
    return areasData.find(a => a.id === newAreaId);
  };

  return (
    <div className="flex-1 overflow-x-hidden overflow-y-auto bg-background" style={{ padding: '32px', maxWidth: '100%' }}>
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap" style={{ marginBottom: '24px', gap: '16px' }}>
        <div style={{ minWidth: 0, flex: '1 1 auto' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Áreas Comunes</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Gestión de reservas de espacios comunes
          </p>
        </div>
        <div className="flex items-center" style={{ gap: '12px' }}>
          <button
            onClick={() => setShowNewAreaModal(true)}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center"
            style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px', flexShrink: 0 }}
          >
            <Plus className="w-4 h-4" />
            Nueva Área Común
          </button>
          <button
            onClick={() => setShowNewModal(true)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
            style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px', flexShrink: 0 }}
          >
            <Plus className="w-4 h-4" />
            Nueva Reserva
          </button>
        </div>
      </div>

      {/* Area Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" style={{ gap: '20px', marginBottom: '32px' }}>
        {areasData.map((area) => {
          const nextRes = getNextReservation(area.id);
          return (
            <div
              key={area.id}
              className="bg-card border border-border hover:shadow-lg transition-shadow cursor-pointer"
              style={{ padding: '20px', borderRadius: '12px' }}
              onClick={() => openAreaDetailModal(area)}
            >
              {/* Area Icon */}
              <div className="flex items-center justify-center" style={{ fontSize: '48px', marginBottom: '16px' }}>
                {area.imagen}
              </div>

              {/* Area Name & Capacity */}
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '4px', textAlign: 'center' }}>{area.nombre}</h3>
              <p className="text-muted-foreground text-center" style={{ fontSize: '12px', marginBottom: '12px' }}>
                <Users className="w-3 h-3 inline" style={{ marginRight: '4px' }} />
                Capacidad: {area.capacidad} personas
              </p>

              {/* Status Badge */}
              <div className="flex justify-center" style={{ marginBottom: '12px' }}>
                <Badge variant={getAreaBadgeVariant(area.estado)}>{area.estado}</Badge>
              </div>

              {/* Next Reservation */}
              {nextRes && (
                <div className="bg-muted/30 text-center" style={{ padding: '8px', borderRadius: '8px', marginBottom: '12px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '11px', marginBottom: '2px' }}>Próxima reserva:</p>
                  <p style={{ fontSize: '12px', fontWeight: 500 }}>
                    <Clock className="w-3 h-3 inline" style={{ marginRight: '4px' }} />
                    {nextRes.fecha} {nextRes.horaInicio}
                  </p>
                </div>
              )}

              {/* Quick Reserve Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openNewReservationFromArea(area);
                }}
                disabled={area.estado === 'Mantenimiento'}
                className={`w-full ${area.estado === 'Mantenimiento' ? 'bg-muted text-muted-foreground cursor-not-allowed' : 'bg-primary text-primary-foreground hover:bg-primary/90'} transition-colors`}
                style={{ padding: '8px 12px', borderRadius: '8px', fontSize: '13px' }}
              >
                <Plus className="w-3 h-3 inline" style={{ marginRight: '4px' }} />
                Reservar
              </button>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <div className="flex items-center flex-wrap" style={{ gap: '12px' }}>
          <Filter className="w-5 h-5 text-muted-foreground" style={{ flexShrink: 0 }} />

          <input
            type="date"
            value={filterFecha}
            onChange={(e) => setFilterFecha(e.target.value)}
            className="bg-input-background border border-border text-foreground"
            style={{ padding: '8px 12px', borderRadius: '10px', fontSize: '14px', minWidth: '140px' }}
          />

          <select
            value={filterArea}
            onChange={(e) => setFilterArea(e.target.value)}
            className="bg-input-background border border-border text-foreground"
            style={{ padding: '8px 12px', borderRadius: '10px', fontSize: '14px', minWidth: '180px' }}
          >
            <option value="Todas">Todas las áreas</option>
            {areasData.map(area => (
              <option key={area.id} value={area.nombre}>{area.nombre}</option>
            ))}
          </select>

          <select
            value={filterEstado}
            onChange={(e) => setFilterEstado(e.target.value)}
            className="bg-input-background border border-border text-foreground"
            style={{ padding: '8px 12px', borderRadius: '10px', fontSize: '14px', minWidth: '140px' }}
          >
            <option value="Todos">Todos los estados</option>
            <option value="Confirmada">Confirmada</option>
            <option value="En Uso">En Uso</option>
            <option value="Finalizada">Finalizada</option>
            <option value="Cancelada">Cancelada</option>
          </select>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label className="text-muted-foreground" style={{ fontSize: '14px', whiteSpace: 'nowrap' }}>
              Hora desde:
            </label>
            <input
              type="time"
              value={filterHoraInicio}
              onChange={(e) => setFilterHoraInicio(e.target.value)}
              className="bg-input-background border border-border text-foreground"
              style={{ padding: '8px 12px', borderRadius: '10px', fontSize: '14px', minWidth: '100px' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label className="text-muted-foreground" style={{ fontSize: '14px', whiteSpace: 'nowrap' }}>
              Hasta:
            </label>
            <input
              type="time"
              value={filterHoraFin}
              onChange={(e) => setFilterHoraFin(e.target.value)}
              className="bg-input-background border border-border text-foreground"
              style={{ padding: '8px 12px', borderRadius: '10px', fontSize: '14px', minWidth: '100px' }}
            />
          </div>

          <div className="relative" style={{ flex: '1 1 auto', minWidth: '150px' }}>
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar responsable..."
              value={filterResponsable}
              onChange={(e) => setFilterResponsable(e.target.value)}
              className="w-full bg-input-background border border-border text-foreground placeholder:text-muted-foreground"
              style={{
                paddingLeft: '40px',
                paddingRight: '16px',
                paddingTop: '8px',
                paddingBottom: '8px',
                borderRadius: '10px',
                fontSize: '14px',
              }}
            />
          </div>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
              style={{ padding: '8px 16px', borderRadius: '10px', fontSize: '14px', whiteSpace: 'nowrap' }}
            >
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {/* Today's Reservations */}
      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <div className="flex items-center" style={{ gap: '12px', marginBottom: '20px' }}>
          <CalendarIcon className="w-5 h-5 text-primary" />
          <h3 style={{ fontSize: '16px', fontWeight: 500, margin: 0 }}>Reservas de Hoy ({today})</h3>
        </div>

        {todayReservations.length === 0 ? (
          <div className="text-center" style={{ padding: '32px' }}>
            <CalendarIcon className="w-12 h-12 text-muted-foreground mx-auto" style={{ marginBottom: '12px' }} />
            <p className="text-muted-foreground" style={{ fontSize: '14px' }}>No hay reservas para hoy</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto', width: '100%' }}>
            <table style={{ width: '100%', minWidth: '900px' }}>
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>ID</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Área</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Horario</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Responsable</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Personas</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Estado</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {todayReservations.map((reservation) => (
                  <tr key={reservation.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500, whiteSpace: 'nowrap' }}>{reservation.id}</td>
                    <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{reservation.areaNombre}</td>
                    <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>
                      {reservation.horaInicio} - {reservation.horaFin}
                    </td>
                    <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{reservation.responsable}</td>
                    <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{reservation.personas}</td>
                    <td style={{ padding: '16px', whiteSpace: 'nowrap' }}>
                      <Badge variant={getReservationBadgeVariant(reservation.estado)}>{reservation.estado}</Badge>
                    </td>
                    <td style={{ padding: '16px', whiteSpace: 'nowrap' }}>
                      <div className="flex items-center" style={{ gap: '8px' }}>
                        <button
                          onClick={() => openDetailModal(reservation)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                          title="Ver detalle"
                        >
                          <Eye className="w-4 h-4 text-foreground" />
                        </button>
                        {reservation.estado !== 'Finalizada' && reservation.estado !== 'Cancelada' && (
                          <button
                            onClick={() => openEditModal(reservation)}
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                            title="Editar"
                          >
                            <Edit className="w-4 h-4 text-foreground" />
                          </button>
                        )}
                        {reservation.estado === 'Confirmada' && (
                          <button
                            onClick={() => handleMarkInUse(reservation)}
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                            title="Marcar En Uso"
                          >
                            <Play className="w-4 h-4 text-info" />
                          </button>
                        )}
                        {reservation.estado === 'En Uso' && (
                          <button
                            onClick={() => handleMarkFinished(reservation)}
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                            title="Marcar Finalizada"
                          >
                            <CheckCircle className="w-4 h-4 text-success" />
                          </button>
                        )}
                        {reservation.estado !== 'Finalizada' && reservation.estado !== 'Cancelada' && (
                          <button
                            onClick={() => handleCancelReservation(reservation)}
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                            title="Cancelar"
                          >
                            <Ban className="w-4 h-4 text-destructive" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* All Reservations (History) */}
      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', maxWidth: '100%' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '20px' }}>
          {hasActiveFilters ? 'Resultados de Búsqueda' : 'Todas las Reservas'}
        </h3>

        {filteredReservations.length === 0 ? (
          <div className="text-center" style={{ padding: '32px' }}>
            <CalendarIcon className="w-12 h-12 text-muted-foreground mx-auto" style={{ marginBottom: '12px' }} />
            <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
              {hasActiveFilters ? 'No se encontraron reservas con los filtros aplicados' : 'No hay reservas registradas'}
            </p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto', width: '100%' }}>
            <table style={{ width: '100%', minWidth: '1000px' }}>
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>ID</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Área</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Fecha</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Horario</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Responsable</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Personas</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Estado</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredReservations.map((reservation) => (
                  <tr key={reservation.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500, whiteSpace: 'nowrap' }}>{reservation.id}</td>
                    <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{reservation.areaNombre}</td>
                    <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{reservation.fecha}</td>
                    <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>
                      {reservation.horaInicio} - {reservation.horaFin}
                    </td>
                    <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{reservation.responsable}</td>
                    <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{reservation.personas}</td>
                    <td style={{ padding: '16px', whiteSpace: 'nowrap' }}>
                      <Badge variant={getReservationBadgeVariant(reservation.estado)}>{reservation.estado}</Badge>
                    </td>
                    <td style={{ padding: '16px', whiteSpace: 'nowrap' }}>
                      <div className="flex items-center" style={{ gap: '8px' }}>
                        <button
                          onClick={() => openDetailModal(reservation)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                          title="Ver detalle"
                        >
                          <Eye className="w-4 h-4 text-foreground" />
                        </button>
                        {reservation.estado !== 'Finalizada' && reservation.estado !== 'Cancelada' && (
                          <>
                            <button
                              onClick={() => openEditModal(reservation)}
                              className="p-2 hover:bg-muted rounded-lg transition-colors"
                              title="Editar"
                            >
                              <Edit className="w-4 h-4 text-foreground" />
                            </button>
                            <button
                              onClick={() => handleCancelReservation(reservation)}
                              className="p-2 hover:bg-muted rounded-lg transition-colors"
                              title="Cancelar"
                            >
                              <Ban className="w-4 h-4 text-destructive" />
                            </button>
                          </>
                        )}
                        {reservation.estado === 'Confirmada' && (
                          <button
                            onClick={() => handleMarkInUse(reservation)}
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                            title="Marcar En Uso"
                          >
                            <Play className="w-4 h-4 text-info" />
                          </button>
                        )}
                        {reservation.estado === 'En Uso' && (
                          <button
                            onClick={() => handleMarkFinished(reservation)}
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                            title="Marcar Finalizada"
                          >
                            <CheckCircle className="w-4 h-4 text-success" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* New Reservation Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '700px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Nueva Reserva de Área Común</h3>
              <button
                onClick={() => { setShowNewModal(false); resetNewForm(); }}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Area Selection */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Área *
                </label>
                <select
                  value={newAreaId}
                  onChange={(e) => setNewAreaId(e.target.value)}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                >
                  <option value="">Seleccionar área...</option>
                  {areasData.map((area) => (
                    <option key={area.id} value={area.id} disabled={area.estado === 'Mantenimiento'}>
                      {area.nombre} - Cap. {area.capacidad} {area.estado === 'Mantenimiento' ? '(En mantenimiento)' : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Area Info */}
              {getSelectedAreaInfo() && (
                <div className="bg-primary/10 border border-primary/20" style={{ padding: '16px', borderRadius: '10px' }}>
                  <div className="grid grid-cols-2" style={{ gap: '12px' }}>
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Capacidad Máxima</p>
                      <p style={{ fontSize: '16px', fontWeight: 500 }}>
                        <Users className="w-4 h-4 inline" style={{ marginRight: '4px' }} />
                        {getSelectedAreaInfo()!.capacidad} personas
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Estado Actual</p>
                      <Badge variant={getAreaBadgeVariant(getSelectedAreaInfo()!.estado)}>
                        {getSelectedAreaInfo()!.estado}
                      </Badge>
                    </div>
                  </div>
                </div>
              )}

              {/* Date */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Fecha *
                </label>
                <input
                  type="date"
                  value={newFecha}
                  onChange={(e) => setNewFecha(e.target.value)}
                  min={today}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                />
              </div>

              {/* Time Range */}
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Hora Inicio *
                  </label>
                  <input
                    type="time"
                    value={newHoraInicio}
                    onChange={(e) => setNewHoraInicio(e.target.value)}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Hora Fin *
                  </label>
                  <input
                    type="time"
                    value={newHoraFin}
                    onChange={(e) => setNewHoraFin(e.target.value)}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
              </div>

              {/* Responsible and People */}
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Responsable *
                  </label>
                  <input
                    type="text"
                    placeholder="Nombre del huésped"
                    value={newResponsable}
                    onChange={(e) => setNewResponsable(e.target.value)}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Número de Personas *
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    min="1"
                    value={newPersonas}
                    onChange={(e) => setNewPersonas(e.target.value ? parseInt(e.target.value) : '')}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
              </div>

              {/* Capacity Warning */}
              {getSelectedAreaInfo() && newPersonas && newPersonas > getSelectedAreaInfo()!.capacidad && (
                <div className="bg-destructive/10 border border-destructive/20 flex items-center" style={{ padding: '12px 16px', borderRadius: '10px', gap: '12px' }}>
                  <AlertCircle className="w-5 h-5 text-destructive" style={{ flexShrink: 0 }} />
                  <p className="text-destructive" style={{ fontSize: '14px' }}>
                    El número de personas excede la capacidad máxima del área ({getSelectedAreaInfo()!.capacidad} personas)
                  </p>
                </div>
              )}

              {/* Notes */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Notas (Opcional)
                </label>
                <textarea
                  placeholder="Notas adicionales sobre la reserva..."
                  value={newNotas}
                  onChange={(e) => setNewNotas(e.target.value)}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px', minHeight: '80px', resize: 'vertical' }}
                />
              </div>

              {newError && (
                <div className="text-destructive" style={{ fontSize: '14px', marginTop: '8px' }}>
                  {newError}
                </div>
              )}

              <div className="flex items-center justify-end" style={{ gap: '12px', marginTop: '8px' }}>
                <button
                  onClick={() => { setShowNewModal(false); resetNewForm(); }}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Cancelar
                </button>
                <button
                  onClick={handleCreateReservation}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Crear Reserva
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Reservation Modal */}
      {showEditModal && editingReservation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '700px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Editar Reserva - {editingReservation.id}</h3>
              <button
                onClick={() => { setShowEditModal(false); resetEditForm(); }}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Area Info (Read-only) */}
              <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Área</p>
                <p style={{ fontSize: '16px', fontWeight: 500 }}>{editingReservation.areaNombre}</p>
              </div>

              {/* Date */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Fecha *
                </label>
                <input
                  type="date"
                  value={editFecha}
                  onChange={(e) => setEditFecha(e.target.value)}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                />
              </div>

              {/* Time Range */}
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Hora Inicio *
                  </label>
                  <input
                    type="time"
                    value={editHoraInicio}
                    onChange={(e) => setEditHoraInicio(e.target.value)}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Hora Fin *
                  </label>
                  <input
                    type="time"
                    value={editHoraFin}
                    onChange={(e) => setEditHoraFin(e.target.value)}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
              </div>

              {/* Responsible and People */}
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Responsable *
                  </label>
                  <input
                    type="text"
                    placeholder="Nombre del huésped"
                    value={editResponsable}
                    onChange={(e) => setEditResponsable(e.target.value)}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Número de Personas *
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    min="1"
                    value={editPersonas}
                    onChange={(e) => setEditPersonas(e.target.value ? parseInt(e.target.value) : '')}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Notas (Opcional)
                </label>
                <textarea
                  placeholder="Notas adicionales sobre la reserva..."
                  value={editNotas}
                  onChange={(e) => setEditNotas(e.target.value)}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px', minHeight: '80px', resize: 'vertical' }}
                />
              </div>

              {editError && (
                <div className="text-destructive" style={{ fontSize: '14px', marginTop: '8px' }}>
                  {editError}
                </div>
              )}

              <div className="flex items-center justify-end" style={{ gap: '12px', marginTop: '8px' }}>
                <button
                  onClick={() => { setShowEditModal(false); resetEditForm(); }}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Cancelar
                </button>
                <button
                  onClick={handleEditReservation}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Guardar Cambios
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reservation Detail Modal */}
      {showDetailModal && selectedReservation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '4px' }}>{selectedReservation.id}</h3>
                <Badge variant={getReservationBadgeVariant(selectedReservation.estado)}>
                  {selectedReservation.estado}
                </Badge>
              </div>
              <button
                onClick={() => { setShowDetailModal(false); setSelectedReservation(null); }}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Reservation Info */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Información de Reserva</h4>
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Área</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedReservation.areaNombre}</p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Fecha</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedReservation.fecha}</p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Horario</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>
                    {selectedReservation.horaInicio} - {selectedReservation.horaFin}
                  </p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Personas</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>
                    <Users className="w-4 h-4 inline" style={{ marginRight: '4px' }} />
                    {selectedReservation.personas}
                  </p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px', gridColumn: 'span 2' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Responsable</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedReservation.responsable}</p>
                </div>
              </div>
            </div>

            {/* Notes */}
            {selectedReservation.notas && (
              <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px', marginBottom: '24px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>Notas</p>
                <p style={{ fontSize: '14px' }}>{selectedReservation.notas}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end" style={{ gap: '12px' }}>
              {selectedReservation.estado !== 'Finalizada' && selectedReservation.estado !== 'Cancelada' && (
                <button
                  onClick={() => {
                    setShowDetailModal(false);
                    openEditModal(selectedReservation);
                  }}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center"
                  style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  <Edit className="w-4 h-4" />
                  Editar
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Area Detail Modal */}
      {showAreaDetailModal && selectedArea && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '700px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>{selectedArea.nombre}</h3>
              <button
                onClick={() => { setShowAreaDetailModal(false); setSelectedArea(null); }}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Area Icon */}
            <div className="flex items-center justify-center" style={{ fontSize: '80px', marginBottom: '24px' }}>
              {selectedArea.imagen}
            </div>

            {/* Area Info */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Información del Área</h4>
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Capacidad</p>
                  <p style={{ fontSize: '16px', fontWeight: 500 }}>
                    <Users className="w-4 h-4 inline" style={{ marginRight: '4px' }} />
                    {selectedArea.capacidad} personas
                  </p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Estado Actual</p>
                  <Badge variant={getAreaBadgeVariant(selectedArea.estado)} style={{ fontSize: '14px' }}>
                    {selectedArea.estado}
                  </Badge>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px', gridColumn: 'span 2' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Descripción</p>
                  <p style={{ fontSize: '14px' }}>{selectedArea.descripcion}</p>
                </div>
              </div>
            </div>

            {/* Change Status */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Cambiar Estado del Área</h4>
              <div className="grid grid-cols-4" style={{ gap: '8px' }}>
                {(['Disponible', 'Ocupada', 'Mantenimiento', 'Reservada'] as AreaStatus[]).map((status) => (
                  <button
                    key={status}
                    onClick={() => handleChangeAreaStatus(selectedArea, status)}
                    className={`border ${selectedArea.estado === status ? 'border-primary bg-primary/10' : 'border-border bg-card'} hover:border-primary/50 transition-colors`}
                    style={{ padding: '8px 12px', borderRadius: '8px', fontSize: '13px' }}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Upcoming Reservations */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Próximas Reservas</h4>
              {reservationsData
                .filter((r) => r.areaId === selectedArea.id && r.estado !== 'Finalizada' && r.estado !== 'Cancelada')
                .sort((a, b) => {
                  const dateA = new Date(`${a.fecha}T${a.horaInicio}`);
                  const dateB = new Date(`${b.fecha}T${b.horaInicio}`);
                  return dateA.getTime() - dateB.getTime();
                })
                .slice(0, 5)
                .length === 0 ? (
                <div className="bg-muted/30 text-center" style={{ padding: '24px', borderRadius: '10px' }}>
                  <CalendarIcon className="w-10 h-10 text-muted-foreground mx-auto" style={{ marginBottom: '8px' }} />
                  <p className="text-muted-foreground" style={{ fontSize: '14px' }}>No hay reservas próximas</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {reservationsData
                    .filter((r) => r.areaId === selectedArea.id && r.estado !== 'Finalizada' && r.estado !== 'Cancelada')
                    .sort((a, b) => {
                      const dateA = new Date(`${a.fecha}T${a.horaInicio}`);
                      const dateB = new Date(`${b.fecha}T${b.horaInicio}`);
                      return dateA.getTime() - dateB.getTime();
                    })
                    .slice(0, 5)
                    .map((reserva) => (
                      <div key={reserva.id} className="bg-muted/30 border border-border" style={{ padding: '12px 16px', borderRadius: '8px' }}>
                        <div className="flex items-center justify-between">
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <p style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>
                              {reserva.fecha} | {reserva.horaInicio} - {reserva.horaFin}
                            </p>
                            <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
                              {reserva.responsable} - {reserva.personas} personas
                            </p>
                          </div>
                          <Badge variant={getReservationBadgeVariant(reserva.estado)} style={{ flexShrink: 0, marginLeft: '12px' }}>
                            {reserva.estado}
                          </Badge>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end">
              <button
                onClick={() => openNewReservationFromArea(selectedArea)}
                disabled={selectedArea.estado === 'Mantenimiento'}
                className={`${selectedArea.estado === 'Mantenimiento' ? 'bg-muted text-muted-foreground cursor-not-allowed' : 'bg-primary text-primary-foreground hover:bg-primary/90'} transition-colors flex items-center`}
                style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
              >
                <Plus className="w-4 h-4" />
                Nueva Reserva
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Area Modal */}
      {showNewAreaModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxWidth: '90vw', borderRadius: '16px', maxHeight: '90vh', overflow: 'auto' }}>
            <div className="flex items-center justify-between border-b border-border" style={{ padding: '24px 32px' }}>
              <div className="flex items-center" style={{ gap: '16px' }}>
                <div className="bg-primary/10 flex items-center justify-center" style={{ width: '48px', height: '48px', borderRadius: '50%' }}>
                  <Plus className="w-6 h-6 text-primary" />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Nueva Área Común</h3>
              </div>
              <button
                onClick={() => {
                  setShowNewAreaModal(false);
                  resetNewAreaForm();
                }}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Area Name */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Nombre del Área *
                </label>
                <input
                  type="text"
                  placeholder="Ej: Sala de Conferencias"
                  value={newAreaNombre}
                  onChange={(e) => {
                    setNewAreaNombre(e.target.value);
                    setNewAreaError('');
                  }}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                />
              </div>

              {/* Type and Capacity */}
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Tipo *
                  </label>
                  <select
                    value={newAreaTipo}
                    onChange={(e) => {
                      setNewAreaTipo(e.target.value);
                      setNewAreaError('');
                    }}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  >
                    <option value="">Seleccionar tipo...</option>
                    <option value="Piscina">Piscina</option>
                    <option value="Salón">Salón</option>
                    <option value="Gimnasio">Gimnasio</option>
                    <option value="Terraza">Terraza</option>
                    <option value="Eventos">Eventos</option>
                    <option value="Spa">Spa</option>
                    <option value="Restaurante">Restaurante</option>
                    <option value="Bar">Bar</option>
                    <option value="Biblioteca">Biblioteca</option>
                    <option value="Juegos">Juegos</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Capacidad (personas) *
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    min="1"
                    value={newAreaCapacidad}
                    onChange={(e) => {
                      setNewAreaCapacidad(e.target.value ? parseInt(e.target.value) : '');
                      setNewAreaError('');
                    }}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
              </div>

              {/* Status */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Estado Inicial
                </label>
                <select
                  value={newAreaEstado}
                  onChange={(e) => setNewAreaEstado(e.target.value as AreaStatus)}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                >
                  <option value="Disponible">Disponible</option>
                  <option value="Ocupada">Ocupada</option>
                  <option value="Reservada">Reservada</option>
                  <option value="Mantenimiento">Mantenimiento</option>
                </select>
              </div>

              {/* Description */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Descripción / Notas
                </label>
                <textarea
                  placeholder="Descripción del área o notas adicionales..."
                  value={newAreaDescripcion}
                  onChange={(e) => setNewAreaDescripcion(e.target.value)}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px', minHeight: '80px', resize: 'vertical' }}
                />
              </div>

              {/* Error Message */}
              {newAreaError && (
                <div className="bg-destructive/10 border border-destructive/20 flex items-center" style={{ padding: '12px 16px', borderRadius: '10px', gap: '12px' }}>
                  <X className="w-4 h-4 text-destructive" style={{ flexShrink: 0 }} />
                  <p className="text-destructive" style={{ fontSize: '14px' }}>{newAreaError}</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end border-t border-border" style={{ padding: '24px 32px', gap: '12px' }}>
              <button
                onClick={() => {
                  setShowNewAreaModal(false);
                  resetNewAreaForm();
                }}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
              >
                Cancelar
              </button>
              <button
                onClick={handleCreateArea}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
                style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
              >
                <Plus className="w-4 h-4" />
                Crear Área
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
