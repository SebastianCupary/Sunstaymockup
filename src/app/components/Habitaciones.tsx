import { useState } from 'react';
import { Bed, Filter, Eye, X, Plus, Edit, Home, RefreshCw, Search } from 'lucide-react';
import Badge from './Badge';
import { toast } from 'sonner';

type RoomStatus = 'Disponible' | 'Ocupada' | 'Limpieza' | 'Mantenimiento' | 'Reservada';
type RoomType = 'Simple' | 'Doble' | 'Suite';

interface Room {
  numero: string;
  tipo: RoomType;
  piso: number;
  estado: RoomStatus;
  huesped: string | null;
  precio: number;
  caracteristicas: string[];
}

const habitacionesData: Room[] = [
  { numero: '101', tipo: 'Simple', piso: 1, estado: 'Disponible', huesped: null, precio: 400, caracteristicas: ['1 cama', 'Baño privado', 'TV'] },
  { numero: '102', tipo: 'Simple', piso: 1, estado: 'Ocupada', huesped: 'Juan Pérez', precio: 400, caracteristicas: ['1 cama', 'Baño privado', 'TV'] },
  { numero: '103', tipo: 'Simple', piso: 1, estado: 'Limpieza', huesped: null, precio: 400, caracteristicas: ['1 cama', 'Baño privado', 'TV'] },
  { numero: '112', tipo: 'Simple', piso: 1, estado: 'Ocupada', huesped: 'Ana Martínez', precio: 400, caracteristicas: ['1 cama', 'Baño privado', 'TV'] },
  { numero: '203', tipo: 'Doble', piso: 2, estado: 'Ocupada', huesped: 'Carmen Ruiz', precio: 500, caracteristicas: ['2 camas', 'Baño privado', 'TV', 'Wi-Fi'] },
  { numero: '204', tipo: 'Doble', piso: 2, estado: 'Mantenimiento', huesped: null, precio: 500, caracteristicas: ['2 camas', 'Baño privado', 'TV', 'Wi-Fi'] },
  { numero: '205', tipo: 'Doble', piso: 2, estado: 'Ocupada', huesped: 'María García', precio: 500, caracteristicas: ['2 camas', 'Baño privado', 'TV', 'Wi-Fi'] },
  { numero: '206', tipo: 'Doble', piso: 2, estado: 'Disponible', huesped: null, precio: 500, caracteristicas: ['2 camas', 'Baño privado', 'TV', 'Wi-Fi'] },
  { numero: '207', tipo: 'Doble', piso: 2, estado: 'Reservada', huesped: 'Pedro Sánchez', precio: 500, caracteristicas: ['2 camas', 'Baño privado', 'TV', 'Wi-Fi'] },
  { numero: '308', tipo: 'Suite', piso: 3, estado: 'Ocupada', huesped: 'Carlos Rodríguez', precio: 800, caracteristicas: ['Cama king', 'Baño privado', 'TV', 'Wi-Fi', 'Minibar', 'Sala'] },
  { numero: '401', tipo: 'Suite', piso: 4, estado: 'Disponible', huesped: null, precio: 800, caracteristicas: ['Cama king', 'Baño privado', 'TV', 'Wi-Fi', 'Minibar', 'Sala'] },
  { numero: '402', tipo: 'Suite', piso: 4, estado: 'Limpieza', huesped: null, precio: 800, caracteristicas: ['Cama king', 'Baño privado', 'TV', 'Wi-Fi', 'Minibar', 'Sala'] },
];

const availableFeatures = [
  '1 cama', '2 camas', 'Cama king', 'Cama queen',
  'Baño privado', 'TV', 'Wi-Fi', 'Minibar',
  'Sala', 'Aire acondicionado', 'Balcón', 'Escritorio',
  'Caja fuerte', 'Cafetera', 'Jacuzzi', 'Vista al mar'
];

export default function Habitaciones() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState<RoomStatus | 'Todos'>('Todos');
  const [filterTipo, setFilterTipo] = useState<RoomType | 'Todos'>('Todos');
  const [filterPiso, setFilterPiso] = useState<number | 'Todos'>('Todos');

  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const [showNewModal, setShowNewModal] = useState(false);
  const [newNumero, setNewNumero] = useState('');
  const [newPiso, setNewPiso] = useState('');
  const [newTipo, setNewTipo] = useState<RoomType | ''>('');
  const [newPrecio, setNewPrecio] = useState('');
  const [newFeatures, setNewFeatures] = useState<string[]>([]);
  const [newError, setNewError] = useState('');

  const [showEditModal, setShowEditModal] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [editNumero, setEditNumero] = useState('');
  const [editPiso, setEditPiso] = useState('');
  const [editTipo, setEditTipo] = useState<RoomType | ''>('');
  const [editPrecio, setEditPrecio] = useState('');
  const [editEstado, setEditEstado] = useState<RoomStatus | ''>('');
  const [editFeatures, setEditFeatures] = useState<string[]>([]);
  const [editError, setEditError] = useState('');

  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assigningRoom, setAssigningRoom] = useState<Room | null>(null);
  const [assignHolder, setAssignHolder] = useState('');
  const [assignPhone, setAssignPhone] = useState('');
  const [assignArrival, setAssignArrival] = useState('');
  const [assignNights, setAssignNights] = useState('');
  const [assignChannel, setAssignChannel] = useState('');
  const [assignGuests, setAssignGuests] = useState('');
  const [assignError, setAssignError] = useState('');

  const [showStatusModal, setShowStatusModal] = useState(false);
  const [statusRoom, setStatusRoom] = useState<Room | null>(null);
  const [newStatus, setNewStatus] = useState<RoomStatus | ''>('');

  const filteredRooms = habitacionesData.filter((room) => {
    const matchesSearch = room.numero.includes(searchTerm) ||
      (room.huesped?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
    const matchesEstado = filterEstado === 'Todos' || room.estado === filterEstado;
    const matchesTipo = filterTipo === 'Todos' || room.tipo === filterTipo;
    const matchesPiso = filterPiso === 'Todos' || room.piso === filterPiso;
    return matchesSearch && matchesEstado && matchesTipo && matchesPiso;
  });

  const stats = {
    disponibles: habitacionesData.filter((h) => h.estado === 'Disponible').length,
    ocupadas: habitacionesData.filter((h) => h.estado === 'Ocupada').length,
    limpieza: habitacionesData.filter((h) => h.estado === 'Limpieza').length,
    mantenimiento: habitacionesData.filter((h) => h.estado === 'Mantenimiento').length,
  };

  const getEstadoBadgeVariant = (estado: RoomStatus) => {
    switch (estado) {
      case 'Disponible': return 'success';
      case 'Ocupada': return 'info';
      case 'Limpieza': return 'warning';
      case 'Mantenimiento': return 'error';
      case 'Reservada': return 'default';
      default: return 'default';
    }
  };

  const getEstadoColor = (estado: RoomStatus) => {
    switch (estado) {
      case 'Disponible': return 'border-success';
      case 'Ocupada': return 'border-info';
      case 'Limpieza': return 'border-warning';
      case 'Mantenimiento': return 'border-destructive';
      case 'Reservada': return 'border-muted-foreground';
      default: return 'border-border';
    }
  };

  const validateNewRoom = (): boolean => {
    if (!newNumero.trim()) {
      setNewError('El número de habitación es requerido');
      return false;
    }
    if (habitacionesData.some(r => r.numero === newNumero.trim())) {
      setNewError(`La habitación ${newNumero} ya existe`);
      return false;
    }
    if (!newPiso || parseInt(newPiso) < 1) {
      setNewError('El piso debe ser un número válido');
      return false;
    }
    if (!newTipo) {
      setNewError('Debe seleccionar el tipo de habitación');
      return false;
    }
    if (!newPrecio || parseInt(newPrecio) <= 0) {
      setNewError('El precio debe ser mayor a 0');
      return false;
    }
    if (newFeatures.length === 0) {
      setNewError('Debe seleccionar al menos una característica');
      return false;
    }
    setNewError('');
    return true;
  };

  const handleCreateRoom = () => {
    if (validateNewRoom()) {
      toast.success(`Habitación ${newNumero} creada exitosamente`);
      setShowNewModal(false);
      resetNewForm();
    }
  };

  const resetNewForm = () => {
    setNewNumero('');
    setNewPiso('');
    setNewTipo('');
    setNewPrecio('');
    setNewFeatures([]);
    setNewError('');
  };

  const validateEditRoom = (): boolean => {
    if (!editNumero.trim()) {
      setEditError('El número de habitación es requerido');
      return false;
    }
    if (editingRoom && editNumero.trim() !== editingRoom.numero && habitacionesData.some(r => r.numero === editNumero.trim())) {
      setEditError(`La habitación ${editNumero} ya existe`);
      return false;
    }
    if (!editPiso || parseInt(editPiso) < 1) {
      setEditError('El piso debe ser un número válido');
      return false;
    }
    if (!editTipo) {
      setEditError('Debe seleccionar el tipo de habitación');
      return false;
    }
    if (!editPrecio || parseInt(editPrecio) <= 0) {
      setEditError('El precio debe ser mayor a 0');
      return false;
    }
    if (!editEstado) {
      setEditError('Debe seleccionar el estado');
      return false;
    }
    if (editFeatures.length === 0) {
      setEditError('Debe seleccionar al menos una característica');
      return false;
    }
    setEditError('');
    return true;
  };

  const handleUpdateRoom = () => {
    if (validateEditRoom()) {
      toast.success(`Habitación ${editNumero} actualizada`);
      setShowEditModal(false);
      setEditingRoom(null);
    }
  };

  const openEditModal = (room: Room) => {
    setEditingRoom(room);
    setEditNumero(room.numero);
    setEditPiso(room.piso.toString());
    setEditTipo(room.tipo);
    setEditPrecio(room.precio.toString());
    setEditEstado(room.estado);
    setEditFeatures([...room.caracteristicas]);
    setEditError('');
    setShowEditModal(true);
  };

  const validateAssignReservation = (): boolean => {
    if (!assignHolder.trim()) {
      setAssignError('El nombre del titular es requerido');
      return false;
    }
    if (!assignPhone.trim()) {
      setAssignError('El teléfono es requerido');
      return false;
    }
    if (!assignArrival) {
      setAssignError('La fecha de llegada es requerida');
      return false;
    }
    if (!assignNights || parseInt(assignNights) < 1) {
      setAssignError('La cantidad de noches debe ser al menos 1');
      return false;
    }
    if (!assignChannel) {
      setAssignError('Debe seleccionar el canal de reserva');
      return false;
    }
    setAssignError('');
    return true;
  };

  const handleAssignReservation = () => {
    if (validateAssignReservation()) {
      toast.success(`Reserva asignada a habitación ${assigningRoom?.numero}`);
      setShowAssignModal(false);
      resetAssignForm();
    }
  };

  const resetAssignForm = () => {
    setAssigningRoom(null);
    setAssignHolder('');
    setAssignPhone('');
    setAssignArrival('');
    setAssignNights('');
    setAssignChannel('');
    setAssignGuests('');
    setAssignError('');
  };

  const openAssignModal = (room: Room) => {
    if (room.estado !== 'Disponible') {
      toast.error('Solo se pueden asignar reservas a habitaciones disponibles');
      return;
    }
    setAssigningRoom(room);
    setShowAssignModal(true);
  };

  const handleChangeStatus = () => {
    if (!newStatus) {
      return;
    }

    if (statusRoom?.estado === 'Ocupada' && newStatus === 'Disponible') {
      toast.error('No se puede marcar como disponible una habitación ocupada sin hacer check-out');
      return;
    }

    toast.success(`Estado cambiado a ${newStatus}`);
    setShowStatusModal(false);
    setStatusRoom(null);
    setNewStatus('');
  };

  const openStatusModal = (room: Room) => {
    setStatusRoom(room);
    setNewStatus(room.estado);
    setShowStatusModal(true);
  };

  const toggleFeature = (feature: string, features: string[], setFeatures: (features: string[]) => void) => {
    if (features.includes(feature)) {
      setFeatures(features.filter(f => f !== feature));
    } else {
      setFeatures([...features, feature]);
    }
  };

  return (
    <div className="flex-1 overflow-x-hidden overflow-y-auto bg-background" style={{ padding: '32px', maxWidth: '100%' }}>
      <div className="flex items-center justify-between flex-wrap" style={{ marginBottom: '24px', gap: '16px' }}>
        <div style={{ minWidth: 0, flex: '1 1 auto' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Gestión de Habitaciones</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Estado y disponibilidad de habitaciones
          </p>
        </div>
        <button
          onClick={() => setShowNewModal(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
          style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px', flexShrink: 0 }}
        >
          <Plus className="w-4 h-4" />
          Nueva Habitación
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4" style={{ gap: '16px', marginBottom: '24px' }}>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>Disponibles</p>
          <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-success">{stats.disponibles}</p>
        </div>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>Ocupadas</p>
          <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-info">{stats.ocupadas}</p>
        </div>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>En Limpieza</p>
          <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-warning">{stats.limpieza}</p>
        </div>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>Mantenimiento</p>
          <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-destructive">{stats.mantenimiento}</p>
        </div>
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="flex items-center" style={{ gap: '16px' }}>
            <div className="relative" style={{ flex: '1 1 auto', minWidth: '200px' }}>
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar por número o huésped..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-input-background border border-border text-foreground placeholder:text-muted-foreground"
                style={{
                  paddingLeft: '40px',
                  paddingRight: '16px',
                  paddingTop: '10px',
                  paddingBottom: '10px',
                  borderRadius: '10px',
                  fontSize: '14px',
                }}
              />
            </div>
          </div>

          <div className="flex items-center flex-wrap" style={{ gap: '12px' }}>
            <Filter className="w-4 h-4 text-muted-foreground" style={{ flexShrink: 0 }} />
            <select
              value={filterEstado}
              onChange={(e) => setFilterEstado(e.target.value as RoomStatus | 'Todos')}
              className="bg-input-background border border-border text-foreground"
              style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px', minWidth: '140px' }}
            >
              <option>Todos</option>
              <option>Disponible</option>
              <option>Ocupada</option>
              <option>Limpieza</option>
              <option>Mantenimiento</option>
              <option>Reservada</option>
            </select>

            <select
              value={filterTipo}
              onChange={(e) => setFilterTipo(e.target.value as RoomType | 'Todos')}
              className="bg-input-background border border-border text-foreground"
              style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px', minWidth: '140px' }}
            >
              <option>Todos</option>
              <option>Simple</option>
              <option>Doble</option>
              <option>Suite</option>
            </select>

            <select
              value={filterPiso}
              onChange={(e) => setFilterPiso(e.target.value === 'Todos' ? 'Todos' : parseInt(e.target.value))}
              className="bg-input-background border border-border text-foreground"
              style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px', minWidth: '120px' }}
            >
              <option>Todos</option>
              <option value="1">Piso 1</option>
              <option value="2">Piso 2</option>
              <option value="3">Piso 3</option>
              <option value="4">Piso 4</option>
            </select>

            {(filterEstado !== 'Todos' || filterTipo !== 'Todos' || filterPiso !== 'Todos' || searchTerm) && (
              <button
                onClick={() => {
                  setFilterEstado('Todos');
                  setFilterTipo('Todos');
                  setFilterPiso('Todos');
                  setSearchTerm('');
                }}
                className="text-muted-foreground hover:text-foreground transition-colors"
                style={{ padding: '10px 16px', fontSize: '14px', whiteSpace: 'nowrap' }}
              >
                Limpiar filtros
              </button>
            )}
          </div>
        </div>
      </div>

      {filteredRooms.length === 0 ? (
        <div className="bg-card border border-border text-center" style={{ padding: '48px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            {searchTerm || filterEstado !== 'Todos' || filterTipo !== 'Todos' || filterPiso !== 'Todos'
              ? 'No se encontraron habitaciones con los filtros aplicados'
              : 'No hay habitaciones registradas'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" style={{ gap: '20px' }}>
          {filteredRooms.map((room) => (
            <div key={room.numero} className={`bg-card border-2 hover:shadow-lg transition-all ${getEstadoColor(room.estado)}`} style={{ padding: '20px', borderRadius: '12px' }}>
              <div className="flex items-start justify-between" style={{ marginBottom: '12px' }}>
                <div className="flex items-center" style={{ gap: '12px' }}>
                  <div className="bg-primary/10 text-primary flex items-center justify-center" style={{ width: '40px', height: '40px', borderRadius: '8px' }}>
                    <Bed className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: 500, marginBottom: '2px' }}>{room.numero}</h3>
                    <p className="text-muted-foreground" style={{ fontSize: '12px' }}>{room.tipo} · Piso {room.piso}</p>
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '12px' }}>
                <Badge variant={getEstadoBadgeVariant(room.estado)}>{room.estado}</Badge>
              </div>

              {room.huesped && (
                <div className="bg-muted/30" style={{ padding: '8px 12px', borderRadius: '8px', marginBottom: '12px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '11px', marginBottom: '2px' }}>Huésped</p>
                  <p style={{ fontSize: '13px', fontWeight: 500 }}>{room.huesped}</p>
                </div>
              )}

              <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '16px' }}>
                Bs {room.precio}/noche
              </p>

              <div className="flex items-center flex-wrap" style={{ gap: '8px' }}>
                <button
                  onClick={() => { setSelectedRoom(room); setShowDetailModal(true); }}
                  className="flex-1 p-2 hover:bg-muted rounded-lg transition-colors flex items-center justify-center"
                  title="Ver detalle"
                  style={{ minWidth: '40px' }}
                >
                  <Eye className="w-4 h-4 text-foreground" />
                </button>
                <button
                  onClick={() => openEditModal(room)}
                  className="flex-1 p-2 hover:bg-muted rounded-lg transition-colors flex items-center justify-center"
                  title="Editar"
                  style={{ minWidth: '40px' }}
                >
                  <Edit className="w-4 h-4 text-foreground" />
                </button>
                {room.estado === 'Disponible' && (
                  <button
                    onClick={() => openAssignModal(room)}
                    className="flex-1 p-2 hover:bg-accent/10 rounded-lg transition-colors flex items-center justify-center"
                    title="Asignar reserva"
                    style={{ minWidth: '40px' }}
                  >
                    <Home className="w-4 h-4 text-accent" />
                  </button>
                )}
                <button
                  onClick={() => openStatusModal(room)}
                  className="flex-1 p-2 hover:bg-info/10 rounded-lg transition-colors flex items-center justify-center"
                  title="Cambiar estado"
                  style={{ minWidth: '40px' }}
                >
                  <RefreshCw className="w-4 h-4 text-info" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showDetailModal && selectedRoom && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <div>
                <h3 style={{ fontSize: '24px', fontWeight: 500, marginBottom: '4px' }}>Habitación {selectedRoom.numero}</h3>
                <p className="text-muted-foreground" style={{ fontSize: '14px' }}>{selectedRoom.tipo} · Piso {selectedRoom.piso}</p>
              </div>
              <button onClick={() => setShowDetailModal(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <Badge variant={getEstadoBadgeVariant(selectedRoom.estado)}>{selectedRoom.estado}</Badge>
            </div>

            <div className="grid grid-cols-2" style={{ gap: '16px', marginBottom: '24px' }}>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Tipo</p>
                <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedRoom.tipo}</p>
              </div>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Piso</p>
                <p style={{ fontSize: '14px', fontWeight: 500 }}>Piso {selectedRoom.piso}</p>
              </div>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Precio</p>
                <p style={{ fontSize: '14px', fontWeight: 500 }}>Bs {selectedRoom.precio}/noche</p>
              </div>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Estado</p>
                <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedRoom.estado}</p>
              </div>
            </div>

            {selectedRoom.huesped && (
              <div className="bg-primary/10 border border-primary/20" style={{ padding: '16px', borderRadius: '10px', marginBottom: '24px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Huésped Actual</p>
                <p style={{ fontSize: '16px', fontWeight: 500 }}>{selectedRoom.huesped}</p>
              </div>
            )}

            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Características</h4>
              <div className="flex flex-wrap" style={{ gap: '8px' }}>
                {selectedRoom.caracteristicas.map((carac, index) => (
                  <span key={index} className="bg-muted text-foreground" style={{ padding: '6px 12px', borderRadius: '6px', fontSize: '12px' }}>
                    {carac}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center flex-wrap" style={{ gap: '12px' }}>
              {selectedRoom.estado === 'Disponible' && (
                <button
                  onClick={() => { openAssignModal(selectedRoom); setShowDetailModal(false); }}
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px', minWidth: '150px' }}
                >
                  Asignar Reserva
                </button>
              )}
              <button
                onClick={() => { openEditModal(selectedRoom); setShowDetailModal(false); }}
                className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px', minWidth: '120px' }}
              >
                Editar
              </button>
              <button
                onClick={() => { openStatusModal(selectedRoom); setShowDetailModal(false); }}
                className="flex-1 bg-info text-info-foreground hover:bg-info/90 transition-colors"
                style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px', minWidth: '150px' }}
              >
                Cambiar Estado
              </button>
            </div>
          </div>
        </div>
      )}

      {showNewModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '700px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Nueva Habitación</h3>
              <button onClick={() => { setShowNewModal(false); resetNewForm(); }} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Información Básica</h4>
                <div className="grid grid-cols-2" style={{ gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Número *</label>
                    <input
                      type="text"
                      value={newNumero}
                      onChange={(e) => setNewNumero(e.target.value)}
                      placeholder="Ej: 101"
                      className="w-full bg-input-background border border-border"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Piso *</label>
                    <input
                      type="number"
                      value={newPiso}
                      onChange={(e) => setNewPiso(e.target.value)}
                      placeholder="1"
                      min="1"
                      className="w-full bg-input-background border border-border"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Tipo *</label>
                    <select
                      value={newTipo}
                      onChange={(e) => setNewTipo(e.target.value as RoomType)}
                      className="w-full bg-input-background border border-border"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    >
                      <option value="">Seleccionar</option>
                      <option value="Simple">Simple</option>
                      <option value="Doble">Doble</option>
                      <option value="Suite">Suite</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Precio/noche (Bs) *</label>
                    <input
                      type="number"
                      value={newPrecio}
                      onChange={(e) => setNewPrecio(e.target.value)}
                      placeholder="400"
                      min="1"
                      className="w-full bg-input-background border border-border"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    />
                  </div>
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Características *</h4>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px', maxHeight: '250px', overflowY: 'auto' }}>
                  <div className="grid grid-cols-2" style={{ gap: '8px' }}>
                    {availableFeatures.map((feature) => (
                      <label key={feature} className="flex items-center cursor-pointer hover:bg-muted/50 transition-colors" style={{ gap: '8px', padding: '6px 8px', borderRadius: '6px' }}>
                        <input
                          type="checkbox"
                          checked={newFeatures.includes(feature)}
                          onChange={() => toggleFeature(feature, newFeatures, setNewFeatures)}
                          className="w-4 h-4"
                        />
                        <span style={{ fontSize: '13px' }}>{feature}</span>
                      </label>
                    ))}
                  </div>
                </div>
                {newFeatures.length > 0 && (
                  <div className="bg-primary/10 border border-primary/20" style={{ padding: '12px', borderRadius: '8px', marginTop: '12px' }}>
                    <p className="text-muted-foreground" style={{ fontSize: '11px', marginBottom: '6px' }}>
                      Seleccionadas: {newFeatures.length}
                    </p>
                    <div className="flex flex-wrap" style={{ gap: '6px' }}>
                      {newFeatures.map((feature) => (
                        <span key={feature} className="bg-primary/20 text-primary" style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '11px' }}>
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {newError && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive" style={{ padding: '12px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  {newError}
                </div>
              )}

              <div className="flex items-center justify-end" style={{ gap: '12px' }}>
                <button
                  onClick={() => { setShowNewModal(false); resetNewForm(); }}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Cancelar
                </button>
                <button
                  onClick={handleCreateRoom}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Crear Habitación
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showEditModal && editingRoom && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '700px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '2px' }}>Editar Habitación</h3>
                <p className="text-muted-foreground" style={{ fontSize: '14px' }}>Habitación {editingRoom.numero}</p>
              </div>
              <button onClick={() => { setShowEditModal(false); setEditingRoom(null); }} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Información Básica</h4>
                <div className="grid grid-cols-2" style={{ gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Número *</label>
                    <input
                      type="text"
                      value={editNumero}
                      onChange={(e) => setEditNumero(e.target.value)}
                      className="w-full bg-input-background border border-border"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Piso *</label>
                    <input
                      type="number"
                      value={editPiso}
                      onChange={(e) => setEditPiso(e.target.value)}
                      min="1"
                      className="w-full bg-input-background border border-border"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Tipo *</label>
                    <select
                      value={editTipo}
                      onChange={(e) => setEditTipo(e.target.value as RoomType)}
                      className="w-full bg-input-background border border-border"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    >
                      <option value="">Seleccionar</option>
                      <option value="Simple">Simple</option>
                      <option value="Doble">Doble</option>
                      <option value="Suite">Suite</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Precio/noche (Bs) *</label>
                    <input
                      type="number"
                      value={editPrecio}
                      onChange={(e) => setEditPrecio(e.target.value)}
                      min="1"
                      className="w-full bg-input-background border border-border"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Estado *</label>
                <select
                  value={editEstado}
                  onChange={(e) => setEditEstado(e.target.value as RoomStatus)}
                  className="w-full bg-input-background border border-border"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                >
                  <option value="">Seleccionar</option>
                  <option value="Disponible">Disponible</option>
                  <option value="Ocupada">Ocupada</option>
                  <option value="Limpieza">Limpieza</option>
                  <option value="Mantenimiento">Mantenimiento</option>
                  <option value="Reservada">Reservada</option>
                </select>
              </div>

              <div>
                <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Características *</h4>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px', maxHeight: '200px', overflowY: 'auto' }}>
                  <div className="grid grid-cols-2" style={{ gap: '8px' }}>
                    {availableFeatures.map((feature) => (
                      <label key={feature} className="flex items-center cursor-pointer hover:bg-muted/50 transition-colors" style={{ gap: '8px', padding: '6px 8px', borderRadius: '6px' }}>
                        <input
                          type="checkbox"
                          checked={editFeatures.includes(feature)}
                          onChange={() => toggleFeature(feature, editFeatures, setEditFeatures)}
                          className="w-4 h-4"
                        />
                        <span style={{ fontSize: '13px' }}>{feature}</span>
                      </label>
                    ))}
                  </div>
                </div>
                {editFeatures.length > 0 && (
                  <div className="bg-primary/10 border border-primary/20" style={{ padding: '12px', borderRadius: '8px', marginTop: '12px' }}>
                    <p className="text-muted-foreground" style={{ fontSize: '11px', marginBottom: '6px' }}>
                      Seleccionadas: {editFeatures.length}
                    </p>
                    <div className="flex flex-wrap" style={{ gap: '6px' }}>
                      {editFeatures.map((feature) => (
                        <span key={feature} className="bg-primary/20 text-primary" style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '11px' }}>
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {editError && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive" style={{ padding: '12px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  {editError}
                </div>
              )}

              <div className="flex items-center justify-end" style={{ gap: '12px' }}>
                <button
                  onClick={() => { setShowEditModal(false); setEditingRoom(null); }}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Cancelar
                </button>
                <button
                  onClick={handleUpdateRoom}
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

      {showAssignModal && assigningRoom && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Asignar Reserva</h3>
              <button onClick={() => { setShowAssignModal(false); resetAssignForm(); }} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-primary/10 border border-primary/20" style={{ padding: '16px', borderRadius: '10px', marginBottom: '24px' }}>
              <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Habitación Seleccionada</h4>
              <div className="grid grid-cols-3" style={{ gap: '12px' }}>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Número</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{assigningRoom.numero}</p>
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Tipo</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{assigningRoom.tipo}</p>
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Precio</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>Bs {assigningRoom.precio}/noche</p>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Titular *</label>
                <input
                  type="text"
                  value={assignHolder}
                  onChange={(e) => setAssignHolder(e.target.value)}
                  placeholder="Nombre completo"
                  className="w-full bg-input-background border border-border"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                />
              </div>

              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Teléfono *</label>
                  <input
                    type="tel"
                    value={assignPhone}
                    onChange={(e) => setAssignPhone(e.target.value)}
                    placeholder="+591 XXXXXXXX"
                    className="w-full bg-input-background border border-border"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Canal *</label>
                  <select
                    value={assignChannel}
                    onChange={(e) => setAssignChannel(e.target.value)}
                    className="w-full bg-input-background border border-border"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  >
                    <option value="">Seleccionar</option>
                    <option>Directo</option>
                    <option>Booking</option>
                    <option>Airbnb</option>
                    <option>Teléfono</option>
                    <option>Email</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Fecha de Llegada *</label>
                  <input
                    type="date"
                    value={assignArrival}
                    onChange={(e) => setAssignArrival(e.target.value)}
                    className="w-full bg-input-background border border-border"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Noches *</label>
                  <input
                    type="number"
                    value={assignNights}
                    onChange={(e) => setAssignNights(e.target.value)}
                    placeholder="1"
                    min="1"
                    className="w-full bg-input-background border border-border"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Cantidad de Huéspedes (opcional)</label>
                <input
                  type="number"
                  value={assignGuests}
                  onChange={(e) => setAssignGuests(e.target.value)}
                  placeholder="1"
                  min="1"
                  className="w-full bg-input-background border border-border"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                />
              </div>

              {assignError && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive" style={{ padding: '12px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  {assignError}
                </div>
              )}

              <div className="flex items-center justify-end" style={{ gap: '12px', marginTop: '8px' }}>
                <button
                  onClick={() => { setShowAssignModal(false); resetAssignForm(); }}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Cancelar
                </button>
                <button
                  onClick={handleAssignReservation}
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

      {showStatusModal && statusRoom && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '500px', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '2px' }}>Cambiar Estado</h3>
                <p className="text-muted-foreground" style={{ fontSize: '14px' }}>Habitación {statusRoom.numero}</p>
              </div>
              <button onClick={() => { setShowStatusModal(false); setStatusRoom(null); setNewStatus(''); }} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '12px' }}>Estado actual: <strong>{statusRoom.estado}</strong></p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {(['Disponible', 'Ocupada', 'Limpieza', 'Mantenimiento', 'Reservada'] as RoomStatus[]).map((status) => (
                  <button
                    key={status}
                    onClick={() => setNewStatus(status)}
                    className={`text-left border-2 transition-all ${newStatus === status ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}`}
                    style={{ padding: '12px 16px', borderRadius: '10px' }}
                  >
                    <div className="flex items-center justify-between">
                      <span style={{ fontSize: '14px', fontWeight: 500 }}>{status}</span>
                      <Badge variant={getEstadoBadgeVariant(status)}>{status}</Badge>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end" style={{ gap: '12px' }}>
              <button
                onClick={() => { setShowStatusModal(false); setStatusRoom(null); setNewStatus(''); }}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
              >
                Cancelar
              </button>
              <button
                onClick={handleChangeStatus}
                disabled={!newStatus || newStatus === statusRoom.estado}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
              >
                Cambiar Estado
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
