import { useState } from 'react';
import { Search, Filter, Plus, Eye, Edit, X, CheckCircle, Calendar, Users, DoorOpen, DoorClosed, XCircle, Home, ChevronRight, ChevronLeft, AlertCircle } from 'lucide-react';
import Badge from './Badge';
import KPICard from './KPICard';
import { toast } from 'sonner';

type ReservationStatus = 'Pendiente' | 'Confirmada' | 'Check-in' | 'Check-out' | 'Cancelada';
type RoomType = 'Simple' | 'Doble' | 'Suite';
type Channel = 'Directo' | 'Booking' | 'Airbnb' | 'Teléfono' | 'Email';

interface Guest {
  nombre: string;
  documento: string;
  nacionalidad: string;
  añoNacimiento: string;
  sexo: string;
  profesion: string;
  ciudadProcedencia: string;
  motivoViaje: string;
}

interface Reservation {
  id: string;
  titular: string;
  huespedes: string[];
  habitaciones: string[];
  tipo: RoomType;
  checkin: string;
  checkout: string;
  noches: number;
  total: string;
  estado: ReservationStatus;
  canal: Channel;
  guestData?: Record<string, Guest>;
}

const reservasData: Reservation[] = [
  { id: 'RES-001', titular: 'Juan Pérez', huespedes: ['Juan Pérez'], habitaciones: ['101'], tipo: 'Simple', checkin: '2026-05-03', checkout: '2026-05-05', noches: 2, total: 'Bs 800', estado: 'Confirmada', canal: 'Directo' },
  { id: 'RES-002', titular: 'María García', huespedes: ['María García', 'Pedro García'], habitaciones: ['205'], tipo: 'Doble', checkin: '2026-05-03', checkout: '2026-05-07', noches: 4, total: 'Bs 2,000', estado: 'Check-in', canal: 'Booking', guestData: { 'María García': { nombre: 'María García', documento: 'CI 2345678 LP', nacionalidad: 'Boliviana', añoNacimiento: '1990', sexo: 'Femenino', profesion: 'Doctora', ciudadProcedencia: 'La Paz, Bolivia', motivoViaje: 'Turismo' }, 'Pedro García': { nombre: 'Pedro García', documento: 'CI 2345679 LP', nacionalidad: 'Boliviana', añoNacimiento: '1988', sexo: 'Masculino', profesion: 'Arquitecto', ciudadProcedencia: 'La Paz, Bolivia', motivoViaje: 'Turismo' } } },
  { id: 'RES-003', titular: 'Carlos Rodríguez', huespedes: ['Carlos Rodríguez', 'Andrea Rodríguez', 'Luis Rodríguez'], habitaciones: [], tipo: 'Suite', checkin: '2026-05-04', checkout: '2026-05-06', noches: 2, total: 'Bs 3,200', estado: 'Pendiente', canal: 'Airbnb' },
  { id: 'RES-004', titular: 'Ana Martínez', huespedes: ['Ana Martínez'], habitaciones: ['112'], tipo: 'Simple', checkin: '2026-05-03', checkout: '2026-05-04', noches: 1, total: 'Bs 400', estado: 'Confirmada', canal: 'Directo' },
  { id: 'RES-005', titular: 'Pedro Sánchez', huespedes: ['Pedro Sánchez', 'Laura Sánchez'], habitaciones: [], tipo: 'Doble', checkin: '2026-05-05', checkout: '2026-05-08', noches: 3, total: 'Bs 1,500', estado: 'Pendiente', canal: 'Teléfono' },
  { id: 'RES-006', titular: 'Laura Fernández', huespedes: ['Laura Fernández'], habitaciones: ['401'], tipo: 'Suite', checkin: '2026-05-02', checkout: '2026-05-03', noches: 1, total: 'Bs 800', estado: 'Check-out', canal: 'Directo' },
  { id: 'RES-007', titular: 'Diego López', huespedes: ['Diego López'], habitaciones: [], tipo: 'Doble', checkin: '2026-05-07', checkout: '2026-05-10', noches: 3, total: 'Bs 1,500', estado: 'Cancelada', canal: 'Booking' },
  { id: 'RES-008', titular: 'Carmen Ruiz', huespedes: ['Carmen Ruiz', 'José Ruiz'], habitaciones: ['203'], tipo: 'Doble', checkin: '2026-05-03', checkout: '2026-05-06', noches: 3, total: 'Bs 1,500', estado: 'Check-in', canal: 'Airbnb', guestData: { 'Carmen Ruiz': { nombre: 'Carmen Ruiz', documento: 'CI 8901234 CB', nacionalidad: 'Boliviana', añoNacimiento: '1992', sexo: 'Femenino', profesion: 'Abogada', ciudadProcedencia: 'Cochabamba, Bolivia', motivoViaje: 'Trabajo' }, 'José Ruiz': { nombre: 'José Ruiz', documento: 'CI 8901235 CB', nacionalidad: 'Boliviana', añoNacimiento: '1991', sexo: 'Masculino', profesion: 'Contador', ciudadProcedencia: 'Cochabamba, Bolivia', motivoViaje: 'Trabajo' } } },
];

const availableRooms: Record<RoomType, string[]> = {
  'Simple': ['101', '102', '103', '112', '113', '114'],
  'Doble': ['201', '202', '203', '205', '206', '207'],
  'Suite': ['301', '302', '401', '402'],
};

export default function Reservas() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState<ReservationStatus | 'Todos'>('Todos');
  const [filterTipo, setFilterTipo] = useState<RoomType | 'Todos'>('Todos');
  const [filterCanal, setFilterCanal] = useState<Channel | 'Todos'>('Todos');
  const [filterFecha, setFilterFecha] = useState('');

  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedReserva, setSelectedReserva] = useState<Reservation | null>(null);

  const [showNewModal, setShowNewModal] = useState(false);
  const [newStep, setNewStep] = useState(1);
  const [newHolderName, setNewHolderName] = useState('');
  const [newHolderEmail, setNewHolderEmail] = useState('');
  const [newHolderPhone, setNewHolderPhone] = useState('');
  const [newCheckin, setNewCheckin] = useState('');
  const [newCheckout, setNewCheckout] = useState('');
  const [newTipo, setNewTipo] = useState<RoomType>('Simple');
  const [newCanal, setNewCanal] = useState<Channel>('Directo');
  const [newGuests, setNewGuests] = useState<string[]>([]);
  const [newGuestName, setNewGuestName] = useState('');
  const [holderIsGuest, setHolderIsGuest] = useState(true);
  const [selectedRooms, setSelectedRooms] = useState<string[]>([]);
  const [newError, setNewError] = useState('');

  const [showEditModal, setShowEditModal] = useState(false);
  const [editingReserva, setEditingReserva] = useState<Reservation | null>(null);

  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assigningReserva, setAssigningReserva] = useState<Reservation | null>(null);
  const [assignRooms, setAssignRooms] = useState<string[]>([]);

  const [showCheckinModal, setShowCheckinModal] = useState(false);
  const [checkinReserva, setCheckinReserva] = useState<Reservation | null>(null);
  const [currentGuestIndex, setCurrentGuestIndex] = useState(0);
  const [guestFormsData, setGuestFormsData] = useState<Record<string, Partial<Guest>>>({});
  const [checkinError, setCheckinError] = useState('');

  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelingReserva, setCancelingReserva] = useState<Reservation | null>(null);

  const filteredReservas = reservasData.filter((reserva) => {
    const matchesSearch = reserva.titular.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reserva.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reserva.huespedes.some((h) => h.toLowerCase().includes(searchTerm.toLowerCase())) ||
      reserva.habitaciones.join(',').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEstado = filterEstado === 'Todos' || reserva.estado === filterEstado;
    const matchesTipo = filterTipo === 'Todos' || reserva.tipo === filterTipo;
    const matchesCanal = filterCanal === 'Todos' || reserva.canal === filterCanal;
    const matchesFecha = !filterFecha || reserva.checkin === filterFecha;
    return matchesSearch && matchesEstado && matchesTipo && matchesCanal && matchesFecha;
  });

  const kpiData = [
    { title: 'Total Reservas', value: reservasData.length.toString(), icon: Calendar, variant: 'primary' as const },
    { title: 'Pendientes', value: reservasData.filter(r => r.estado === 'Pendiente').length.toString(), icon: AlertCircle, variant: 'default' as const },
    { title: 'Confirmadas', value: reservasData.filter(r => r.estado === 'Confirmada').length.toString(), icon: CheckCircle, variant: 'default' as const },
    { title: 'Check-ins Hoy', value: reservasData.filter(r => r.estado === 'Check-in' && r.checkin === '2026-05-03').length.toString(), icon: DoorOpen, variant: 'default' as const },
    { title: 'Check-outs Hoy', value: reservasData.filter(r => r.estado === 'Check-out' && r.checkout === '2026-05-03').length.toString(), icon: DoorClosed, variant: 'default' as const },
    { title: 'Canceladas', value: reservasData.filter(r => r.estado === 'Cancelada').length.toString(), icon: XCircle, variant: 'default' as const },
  ];

  const getEstadoBadgeVariant = (estado: ReservationStatus) => {
    switch (estado) {
      case 'Confirmada': return 'success';
      case 'Check-in': return 'info';
      case 'Pendiente': return 'warning';
      case 'Cancelada': return 'error';
      case 'Check-out': return 'default';
      default: return 'default';
    }
  };

  const resetNewForm = () => {
    setNewStep(1);
    setNewHolderName('');
    setNewHolderEmail('');
    setNewHolderPhone('');
    setNewCheckin('');
    setNewCheckout('');
    setNewTipo('Simple');
    setNewCanal('Directo');
    setNewGuests([]);
    setNewGuestName('');
    setHolderIsGuest(true);
    setSelectedRooms([]);
    setNewError('');
  };

  const validateStep1 = (): boolean => {
    if (!newHolderName.trim()) {
      setNewError('El nombre del titular es requerido');
      return false;
    }
    if (!newHolderEmail.trim()) {
      setNewError('El email es requerido');
      return false;
    }
    if (!newHolderPhone.trim()) {
      setNewError('El teléfono es requerido');
      return false;
    }
    setNewError('');
    return true;
  };

  const validateStep2 = (): boolean => {
    if (!newCheckin) {
      setNewError('La fecha de check-in es requerida');
      return false;
    }
    if (!newCheckout) {
      setNewError('La fecha de check-out es requerida');
      return false;
    }
    if (new Date(newCheckout) <= new Date(newCheckin)) {
      setNewError('La fecha de check-out debe ser posterior al check-in');
      return false;
    }
    setNewError('');
    return true;
  };

  const validateStep3 = (): boolean => {
    if (newGuests.length === 0) {
      setNewError('Debe agregar al menos un huésped');
      return false;
    }
    setNewError('');
    return true;
  };

  const validateStep4 = (): boolean => {
    if (selectedRooms.length === 0) {
      setNewError('Debe seleccionar al menos una habitación');
      return false;
    }
    setNewError('');
    return true;
  };

  const handleNextStep = () => {
    let isValid = false;
    if (newStep === 1) isValid = validateStep1();
    else if (newStep === 2) isValid = validateStep2();
    else if (newStep === 3) isValid = validateStep3();
    else if (newStep === 4) isValid = validateStep4();

    if (isValid && newStep < 5) {
      setNewStep(newStep + 1);
      setNewError('');
    }
  };

  const handlePrevStep = () => {
    if (newStep > 1) {
      setNewStep(newStep - 1);
      setNewError('');
    }
  };

  const handleAddGuest = () => {
    if (newGuestName.trim()) {
      setNewGuests([...newGuests, newGuestName.trim()]);
      setNewGuestName('');
    }
  };

  const handleRemoveGuest = (index: number) => {
    setNewGuests(newGuests.filter((_, i) => i !== index));
  };

  const handleCreateReservation = () => {
    toast.success('Reserva creada exitosamente');
    setShowNewModal(false);
    resetNewForm();
  };

  const handleAssignRooms = () => {
    toast.success('Habitaciones asignadas exitosamente');
    setShowAssignModal(false);
    setAssigningReserva(null);
    setAssignRooms([]);
  };

  const validateGuestData = (guestName: string): boolean => {
    const data = guestFormsData[guestName] || {};
    if (!data.documento?.trim()) {
      setCheckinError('El documento es requerido');
      return false;
    }
    if (!data.nacionalidad?.trim()) {
      setCheckinError('La nacionalidad es requerida');
      return false;
    }
    if (!data.añoNacimiento?.trim()) {
      setCheckinError('El año de nacimiento es requerido');
      return false;
    }
    if (!data.sexo) {
      setCheckinError('El sexo es requerido');
      return false;
    }
    if (!data.ciudadProcedencia?.trim()) {
      setCheckinError('La ciudad de procedencia es requerida');
      return false;
    }
    if (!data.motivoViaje) {
      setCheckinError('El motivo de viaje es requerido');
      return false;
    }
    setCheckinError('');
    return true;
  };

  const handleNextGuest = () => {
    if (!checkinReserva) return;
    const currentGuestName = checkinReserva.huespedes[currentGuestIndex];
    if (validateGuestData(currentGuestName)) {
      if (currentGuestIndex < checkinReserva.huespedes.length - 1) {
        setCurrentGuestIndex(currentGuestIndex + 1);
        setCheckinError('');
      } else {
        toast.success('Check-in completado exitosamente');
        setShowCheckinModal(false);
        setCheckinReserva(null);
        setCurrentGuestIndex(0);
        setGuestFormsData({});
        setCheckinError('');
      }
    }
  };

  const handlePrevGuest = () => {
    if (currentGuestIndex > 0) {
      setCurrentGuestIndex(currentGuestIndex - 1);
      setCheckinError('');
    }
  };

  const updateGuestField = (guestName: string, field: keyof Guest, value: string) => {
    setGuestFormsData(prev => ({
      ...prev,
      [guestName]: {
        ...prev[guestName],
        nombre: guestName,
        [field]: value,
      }
    }));
  };

  const handleCancelReservation = () => {
    toast.success('Reserva cancelada');
    setShowCancelModal(false);
    setCancelingReserva(null);
  };

  const handleToggleRoom = (room: string) => {
    if (selectedRooms.includes(room)) {
      setSelectedRooms(selectedRooms.filter(r => r !== room));
    } else {
      setSelectedRooms([...selectedRooms, room]);
    }
  };

  const handleToggleAssignRoom = (room: string) => {
    if (assignRooms.includes(room)) {
      setAssignRooms(assignRooms.filter(r => r !== room));
    } else {
      setAssignRooms([...assignRooms, room]);
    }
  };

  const calculateNights = () => {
    if (newCheckin && newCheckout) {
      const diff = Math.ceil((new Date(newCheckout).getTime() - new Date(newCheckin).getTime()) / (1000 * 3600 * 24));
      return diff > 0 ? diff : 0;
    }
    return 0;
  };

  const calculateTotal = () => {
    const nights = calculateNights();
    const pricePerNight = newTipo === 'Suite' ? 800 : newTipo === 'Doble' ? 500 : 400;
    return nights * pricePerNight * selectedRooms.length;
  };

  return (
    <div className="flex-1 overflow-x-hidden overflow-y-auto bg-background" style={{ padding: '32px', maxWidth: '100%' }}>
      <div className="flex items-center justify-between flex-wrap" style={{ marginBottom: '24px', gap: '16px' }}>
        <div style={{ minWidth: 0, flex: '1 1 auto' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Gestión de Reservas</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Administra todas las reservas del hotel
          </p>
        </div>
        <button
          onClick={() => setShowNewModal(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
          style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px', flexShrink: 0 }}
        >
          <Plus className="w-4 h-4" />
          Nueva Reserva
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6" style={{ gap: '20px', marginBottom: '24px' }}>
        {kpiData.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="flex items-center" style={{ gap: '16px' }}>
            <div className="relative" style={{ flex: '1 1 auto', minWidth: '200px' }}>
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar por ID, titular, huésped o habitación..."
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
              onChange={(e) => setFilterEstado(e.target.value as ReservationStatus | 'Todos')}
              className="bg-input-background border border-border text-foreground"
              style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px', minWidth: '140px' }}
            >
              <option>Todos</option>
              <option>Pendiente</option>
              <option>Confirmada</option>
              <option>Check-in</option>
              <option>Check-out</option>
              <option>Cancelada</option>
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
              value={filterCanal}
              onChange={(e) => setFilterCanal(e.target.value as Channel | 'Todos')}
              className="bg-input-background border border-border text-foreground"
              style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px', minWidth: '140px' }}
            >
              <option>Todos</option>
              <option>Directo</option>
              <option>Booking</option>
              <option>Airbnb</option>
              <option>Teléfono</option>
              <option>Email</option>
            </select>

            <input
              type="date"
              value={filterFecha}
              onChange={(e) => setFilterFecha(e.target.value)}
              className="bg-input-background border border-border text-foreground"
              style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px', minWidth: '160px' }}
            />

            {(filterEstado !== 'Todos' || filterTipo !== 'Todos' || filterCanal !== 'Todos' || filterFecha) && (
              <button
                onClick={() => {
                  setFilterEstado('Todos');
                  setFilterTipo('Todos');
                  setFilterCanal('Todos');
                  setFilterFecha('');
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

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', maxWidth: '100%' }}>
        <div style={{ overflowX: 'auto', width: '100%' }}>
          <table style={{ width: '100%', minWidth: '1000px' }}>
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>ID</th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Titular</th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Huéspedes</th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Habitación</th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Tipo</th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Check-in</th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Check-out</th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Noches</th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Canal</th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Estado</th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredReservas.map((reserva) => (
                <tr key={reserva.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500, whiteSpace: 'nowrap' }}>{reserva.id}</td>
                  <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{reserva.titular}</td>
                  <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{reserva.huespedes.length}</td>
                  <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>
                    {reserva.habitaciones.length > 0 ? reserva.habitaciones.join(', ') : '-'}
                  </td>
                  <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{reserva.tipo}</td>
                  <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{reserva.checkin}</td>
                  <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{reserva.checkout}</td>
                  <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{reserva.noches}</td>
                  <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{reserva.canal}</td>
                  <td style={{ padding: '16px', whiteSpace: 'nowrap' }}>
                    <Badge variant={getEstadoBadgeVariant(reserva.estado)}>{reserva.estado}</Badge>
                  </td>
                  <td style={{ padding: '16px', whiteSpace: 'nowrap' }}>
                    <div className="flex items-center" style={{ gap: '8px' }}>
                      <button
                        onClick={() => { setSelectedReserva(reserva); setShowDetailModal(true); }}
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                        title="Ver detalle"
                      >
                        <Eye className="w-4 h-4 text-foreground" />
                      </button>
                      {reserva.estado !== 'Cancelada' && reserva.estado !== 'Check-out' && (
                        <button
                          onClick={() => { setEditingReserva(reserva); setShowEditModal(true); }}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4 text-foreground" />
                        </button>
                      )}
                      {(reserva.estado === 'Pendiente' || reserva.estado === 'Confirmada') && reserva.habitaciones.length === 0 && (
                        <button
                          onClick={() => { setAssigningReserva(reserva); setShowAssignModal(true); }}
                          className="p-2 hover:bg-accent/10 rounded-lg transition-colors"
                          title="Asignar habitaciones"
                        >
                          <Home className="w-4 h-4 text-accent" />
                        </button>
                      )}
                      {reserva.estado === 'Confirmada' && reserva.habitaciones.length > 0 && (
                        <button
                          onClick={() => { setCheckinReserva(reserva); setShowCheckinModal(true); setCurrentGuestIndex(0); }}
                          className="p-2 hover:bg-success/10 rounded-lg transition-colors"
                          title="Check-in"
                        >
                          <CheckCircle className="w-4 h-4 text-success" />
                        </button>
                      )}
                      {reserva.estado !== 'Cancelada' && reserva.estado !== 'Check-out' && (
                        <button
                          onClick={() => { setCancelingReserva(reserva); setShowCancelModal(true); }}
                          className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                          title="Cancelar reserva"
                        >
                          <X className="w-4 h-4 text-destructive" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredReservas.length === 0 && (
            <div className="text-center text-muted-foreground" style={{ padding: '48px' }}>
              No se encontraron reservas
            </div>
          )}
        </div>
      </div>

      {showNewModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '700px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '4px' }}>Nueva Reserva</h3>
                <p className="text-muted-foreground" style={{ fontSize: '14px' }}>Paso {newStep} de 5</p>
              </div>
              <button onClick={() => { setShowNewModal(false); resetNewForm(); }} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              {[1, 2, 3, 4, 5].map((step) => (
                <div key={step} className="flex items-center" style={{ flex: 1 }}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${newStep >= step ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`} style={{ fontSize: '14px', fontWeight: 500 }}>
                    {step}
                  </div>
                  {step < 5 && <div className={`h-1 flex-1 ${newStep > step ? 'bg-primary' : 'bg-muted'}`} style={{ marginLeft: '8px', marginRight: '8px' }}></div>}
                </div>
              ))}
            </div>

            {newStep === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Datos del Titular</h4>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Nombre completo *</label>
                  <input
                    type="text"
                    value={newHolderName}
                    onChange={(e) => setNewHolderName(e.target.value)}
                    placeholder="Nombre del titular"
                    className="w-full bg-input-background border border-border"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Email *</label>
                  <input
                    type="email"
                    value={newHolderEmail}
                    onChange={(e) => setNewHolderEmail(e.target.value)}
                    placeholder="correo@ejemplo.com"
                    className="w-full bg-input-background border border-border"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Teléfono *</label>
                  <input
                    type="tel"
                    value={newHolderPhone}
                    onChange={(e) => setNewHolderPhone(e.target.value)}
                    placeholder="+591 XXXXXXXX"
                    className="w-full bg-input-background border border-border"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
              </div>
            )}

            {newStep === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Detalles de la Estadía</h4>
                <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Check-in *</label>
                    <input
                      type="date"
                      value={newCheckin}
                      onChange={(e) => setNewCheckin(e.target.value)}
                      className="w-full bg-input-background border border-border"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Check-out *</label>
                    <input
                      type="date"
                      value={newCheckout}
                      onChange={(e) => setNewCheckout(e.target.value)}
                      className="w-full bg-input-background border border-border"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Tipo de Habitación *</label>
                  <select
                    value={newTipo}
                    onChange={(e) => setNewTipo(e.target.value as RoomType)}
                    className="w-full bg-input-background border border-border"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  >
                    <option value="Simple">Simple - Bs 400/noche</option>
                    <option value="Doble">Doble - Bs 500/noche</option>
                    <option value="Suite">Suite - Bs 800/noche</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Canal de Reserva *</label>
                  <select
                    value={newCanal}
                    onChange={(e) => setNewCanal(e.target.value as Channel)}
                    className="w-full bg-input-background border border-border"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  >
                    <option value="Directo">Directo</option>
                    <option value="Booking">Booking</option>
                    <option value="Airbnb">Airbnb</option>
                    <option value="Teléfono">Teléfono</option>
                    <option value="Email">Email</option>
                  </select>
                </div>
              </div>
            )}

            {newStep === 3 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Huéspedes</h4>
                <div className="flex items-center" style={{ gap: '8px', marginBottom: '8px' }}>
                  <input
                    type="checkbox"
                    id="holderIsGuest"
                    checked={holderIsGuest}
                    onChange={(e) => {
                      setHolderIsGuest(e.target.checked);
                      if (e.target.checked && !newGuests.includes(newHolderName)) {
                        setNewGuests([newHolderName, ...newGuests]);
                      } else if (!e.target.checked) {
                        setNewGuests(newGuests.filter(g => g !== newHolderName));
                      }
                    }}
                    className="w-4 h-4"
                  />
                  <label htmlFor="holderIsGuest" style={{ fontSize: '14px' }}>El titular es huésped</label>
                </div>
                <div className="flex items-center" style={{ gap: '8px' }}>
                  <input
                    type="text"
                    value={newGuestName}
                    onChange={(e) => setNewGuestName(e.target.value)}
                    onKeyPress={(e) => { if (e.key === 'Enter') handleAddGuest(); }}
                    placeholder="Nombre del huésped"
                    className="flex-1 bg-input-background border border-border"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                  <button
                    onClick={handleAddGuest}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
                    style={{ gap: '6px', padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  >
                    <Plus className="w-4 h-4" />
                    Agregar
                  </button>
                </div>
                <div className="border border-border" style={{ borderRadius: '10px', overflow: 'hidden', maxHeight: '200px', overflowY: 'auto' }}>
                  {newGuests.map((guest, index) => (
                    <div key={index} className={`flex items-center justify-between bg-muted/30 ${index > 0 ? 'border-t border-border' : ''}`} style={{ padding: '12px 16px' }}>
                      <span style={{ fontSize: '14px' }}>{guest}</span>
                      {guest !== newHolderName && (
                        <button
                          onClick={() => handleRemoveGuest(index)}
                          className="p-1 hover:bg-destructive/10 rounded transition-colors"
                        >
                          <X className="w-4 h-4 text-destructive" />
                        </button>
                      )}
                    </div>
                  ))}
                  {newGuests.length === 0 && (
                    <div className="text-center text-muted-foreground" style={{ padding: '24px' }}>
                      No hay huéspedes agregados
                    </div>
                  )}
                </div>
              </div>
            )}

            {newStep === 4 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Seleccionar Habitaciones ({newTipo})</h4>
                <div className="grid grid-cols-4" style={{ gap: '12px' }}>
                  {availableRooms[newTipo].map((room) => (
                    <button
                      key={room}
                      onClick={() => handleToggleRoom(room)}
                      className={`border-2 transition-all ${selectedRooms.includes(room) ? 'border-primary bg-primary/10' : 'border-border bg-card hover:border-primary/50'}`}
                      style={{ padding: '16px', borderRadius: '10px', fontSize: '14px', fontWeight: 500 }}
                    >
                      {room}
                    </button>
                  ))}
                </div>
                <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
                  Habitaciones seleccionadas: {selectedRooms.length}
                </p>
              </div>
            )}

            {newStep === 5 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Resumen de la Reserva</h4>
                <div className="bg-primary/10 border border-primary/20" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Titular</p>
                  <p style={{ fontSize: '16px', fontWeight: 500 }}>{newHolderName}</p>
                  <p style={{ fontSize: '14px', marginTop: '4px' }}>{newHolderEmail} · {newHolderPhone}</p>
                </div>
                <div className="grid grid-cols-2" style={{ gap: '12px' }}>
                  <div className="bg-muted/30" style={{ padding: '12px 16px', borderRadius: '8px' }}>
                    <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Check-in</p>
                    <p style={{ fontSize: '14px' }}>{newCheckin}</p>
                  </div>
                  <div className="bg-muted/30" style={{ padding: '12px 16px', borderRadius: '8px' }}>
                    <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Check-out</p>
                    <p style={{ fontSize: '14px' }}>{newCheckout}</p>
                  </div>
                </div>
                <div className="bg-muted/30" style={{ padding: '12px 16px', borderRadius: '8px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Tipo · Canal</p>
                  <p style={{ fontSize: '14px' }}>{newTipo} · {newCanal}</p>
                </div>
                <div className="bg-muted/30" style={{ padding: '12px 16px', borderRadius: '8px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Huéspedes ({newGuests.length})</p>
                  <p style={{ fontSize: '14px' }}>{newGuests.join(', ')}</p>
                </div>
                <div className="bg-muted/30" style={{ padding: '12px 16px', borderRadius: '8px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Habitaciones</p>
                  <p style={{ fontSize: '14px' }}>{selectedRooms.join(', ')}</p>
                </div>
                <div className="bg-accent/10 border border-accent/20" style={{ padding: '16px', borderRadius: '10px' }}>
                  <div className="flex items-center justify-between">
                    <span style={{ fontSize: '14px' }}>{calculateNights()} noches × {selectedRooms.length} hab.</span>
                    <span style={{ fontSize: '20px', fontWeight: 500 }}>Bs {calculateTotal().toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}

            {newError && (
              <div className="bg-destructive/10 border border-destructive/20 text-destructive" style={{ padding: '12px 16px', borderRadius: '10px', marginTop: '16px', fontSize: '14px' }}>
                {newError}
              </div>
            )}

            <div className="flex items-center justify-between" style={{ gap: '12px', marginTop: '24px' }}>
              <button
                onClick={handlePrevStep}
                disabled={newStep === 1}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </button>
              <div className="flex items-center" style={{ gap: '12px' }}>
                <button
                  onClick={() => { setShowNewModal(false); resetNewForm(); }}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Cancelar
                </button>
                {newStep < 5 ? (
                  <button
                    onClick={handleNextStep}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
                    style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                  >
                    Siguiente
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleCreateReservation}
                    className="bg-success text-success-foreground hover:bg-success/90 transition-colors"
                    style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                  >
                    Crear Reserva
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {showDetailModal && selectedReserva && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Detalle de Reserva</h3>
              <button onClick={() => setShowDetailModal(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>ID de Reserva</p>
                  <p style={{ fontSize: '16px', fontWeight: 500 }}>{selectedReserva.id}</p>
                </div>
                <Badge variant={getEstadoBadgeVariant(selectedReserva.estado)}>{selectedReserva.estado}</Badge>
              </div>

              <div className="bg-primary/10 border border-primary/20" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>Titular de la Reserva</p>
                <p style={{ fontSize: '16px', fontWeight: 500 }}>{selectedReserva.titular}</p>
              </div>

              <div>
                <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Huéspedes ({selectedReserva.huespedes.length})</h4>
                <div className="border border-border" style={{ borderRadius: '10px', overflow: 'hidden' }}>
                  {selectedReserva.huespedes.map((huesped, index) => (
                    <div key={index} className={`bg-muted/30 ${index > 0 ? 'border-t border-border' : ''}`} style={{ padding: '12px 16px' }}>
                      <p style={{ fontSize: '14px' }}>{huesped}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Habitaciones Asignadas</h4>
                {selectedReserva.habitaciones.length > 0 ? (
                  <div className="flex flex-wrap" style={{ gap: '8px' }}>
                    {selectedReserva.habitaciones.map((hab, index) => (
                      <div key={index} className="bg-accent/10 text-accent border border-accent/20" style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Hab. {hab}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground" style={{ fontSize: '14px' }}>Pendiente de asignación</p>
                )}
              </div>

              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Tipo</p>
                  <p style={{ fontSize: '14px' }}>{selectedReserva.tipo}</p>
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Canal</p>
                  <p style={{ fontSize: '14px' }}>{selectedReserva.canal}</p>
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Check-in</p>
                  <p style={{ fontSize: '14px' }}>{selectedReserva.checkin}</p>
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Check-out</p>
                  <p style={{ fontSize: '14px' }}>{selectedReserva.checkout}</p>
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Noches</p>
                  <p style={{ fontSize: '14px' }}>{selectedReserva.noches}</p>
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Total</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedReserva.total}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showEditModal && editingReserva && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Editar Reserva</h3>
              <button onClick={() => setShowEditModal(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Titular</label>
                <input
                  type="text"
                  defaultValue={editingReserva.titular}
                  className="w-full bg-input-background border border-border"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                />
              </div>
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Check-in</label>
                  <input
                    type="date"
                    defaultValue={editingReserva.checkin}
                    className="w-full bg-input-background border border-border"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Check-out</label>
                  <input
                    type="date"
                    defaultValue={editingReserva.checkout}
                    className="w-full bg-input-background border border-border"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Tipo</label>
                <select defaultValue={editingReserva.tipo} className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  <option>Simple</option>
                  <option>Doble</option>
                  <option>Suite</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Estado</label>
                <select defaultValue={editingReserva.estado} className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  <option>Pendiente</option>
                  <option>Confirmada</option>
                  <option>Check-in</option>
                  <option>Check-out</option>
                  <option>Cancelada</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Canal</label>
                <select defaultValue={editingReserva.canal} className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  <option>Directo</option>
                  <option>Booking</option>
                  <option>Airbnb</option>
                  <option>Teléfono</option>
                  <option>Email</option>
                </select>
              </div>
              <div className="flex items-center justify-end" style={{ gap: '12px', marginTop: '8px' }}>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Cancelar
                </button>
                <button
                  onClick={() => { toast.success('Reserva actualizada'); setShowEditModal(false); }}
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

      {showAssignModal && assigningReserva && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '4px' }}>Asignar Habitaciones</h3>
                <p className="text-muted-foreground" style={{ fontSize: '14px' }}>{assigningReserva.id} - {assigningReserva.titular}</p>
              </div>
              <button onClick={() => { setShowAssignModal(false); setAssignRooms([]); }} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="bg-primary/10 border border-primary/20" style={{ padding: '16px', borderRadius: '10px' }}>
                <p style={{ fontSize: '14px', marginBottom: '4px' }}>Tipo de habitación: <strong>{assigningReserva.tipo}</strong></p>
                <p style={{ fontSize: '14px' }}>Huéspedes: <strong>{assigningReserva.huespedes.length}</strong></p>
              </div>

              <h4 style={{ fontSize: '14px', fontWeight: 500 }}>Habitaciones Disponibles</h4>
              <div className="grid grid-cols-4" style={{ gap: '12px' }}>
                {availableRooms[assigningReserva.tipo].map((room) => (
                  <button
                    key={room}
                    onClick={() => handleToggleAssignRoom(room)}
                    className={`border-2 transition-all ${assignRooms.includes(room) ? 'border-primary bg-primary/10' : 'border-border bg-card hover:border-primary/50'}`}
                    style={{ padding: '16px', borderRadius: '10px', fontSize: '14px', fontWeight: 500 }}
                  >
                    {room}
                  </button>
                ))}
              </div>

              <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
                Habitaciones seleccionadas: {assignRooms.length}
              </p>

              <div className="flex items-center justify-end" style={{ gap: '12px', marginTop: '16px' }}>
                <button
                  onClick={() => { setShowAssignModal(false); setAssignRooms([]); }}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Cancelar
                </button>
                <button
                  onClick={handleAssignRooms}
                  disabled={assignRooms.length === 0}
                  className="bg-success text-success-foreground hover:bg-success/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Asignar Habitaciones
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showCheckinModal && checkinReserva && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '700px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '4px' }}>Check-in</h3>
                <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                  {checkinReserva.id} - {checkinReserva.titular}
                </p>
              </div>
              <button onClick={() => { setShowCheckinModal(false); setCurrentGuestIndex(0); setCheckinError(''); }} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              {checkinReserva.huespedes.map((_, index) => (
                <div key={index} className="flex items-center" style={{ flex: 1 }}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentGuestIndex >= index ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`} style={{ fontSize: '14px', fontWeight: 500 }}>
                    {index + 1}
                  </div>
                  {index < checkinReserva.huespedes.length - 1 && <div className={`h-1 flex-1 ${currentGuestIndex > index ? 'bg-primary' : 'bg-muted'}`} style={{ marginLeft: '8px', marginRight: '8px' }}></div>}
                </div>
              ))}
            </div>

            {checkinReserva.huespedes.map((huesped, index) => (
              currentGuestIndex === index && (
                <div key={index}>
                  <div className="bg-primary/10 border border-primary/20" style={{ padding: '16px', borderRadius: '10px', marginBottom: '24px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: 500 }}>Huésped {index + 1}: {huesped}</h4>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                      <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>CI / Pasaporte *</label>
                        <input
                          type="text"
                          value={guestFormsData[huesped]?.documento || ''}
                          onChange={(e) => updateGuestField(huesped, 'documento', e.target.value)}
                          placeholder="Número de documento"
                          className="w-full bg-input-background border border-border"
                          style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Nacionalidad *</label>
                        <input
                          type="text"
                          value={guestFormsData[huesped]?.nacionalidad || ''}
                          onChange={(e) => updateGuestField(huesped, 'nacionalidad', e.target.value)}
                          placeholder="Ej: Boliviana"
                          className="w-full bg-input-background border border-border"
                          style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3" style={{ gap: '16px' }}>
                      <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Año Nacimiento *</label>
                        <input
                          type="number"
                          value={guestFormsData[huesped]?.añoNacimiento || ''}
                          onChange={(e) => updateGuestField(huesped, 'añoNacimiento', e.target.value)}
                          placeholder="1990"
                          className="w-full bg-input-background border border-border"
                          style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Sexo *</label>
                        <select
                          value={guestFormsData[huesped]?.sexo || ''}
                          onChange={(e) => updateGuestField(huesped, 'sexo', e.target.value)}
                          className="w-full bg-input-background border border-border"
                          style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                        >
                          <option value="">Seleccionar</option>
                          <option>Masculino</option>
                          <option>Femenino</option>
                          <option>Otro</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Profesión</label>
                        <input
                          type="text"
                          value={guestFormsData[huesped]?.profesion || ''}
                          onChange={(e) => updateGuestField(huesped, 'profesion', e.target.value)}
                          placeholder="Profesión"
                          className="w-full bg-input-background border border-border"
                          style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                      <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Ciudad Procedencia *</label>
                        <input
                          type="text"
                          value={guestFormsData[huesped]?.ciudadProcedencia || ''}
                          onChange={(e) => updateGuestField(huesped, 'ciudadProcedencia', e.target.value)}
                          placeholder="Ej: Santa Cruz, Bolivia"
                          className="w-full bg-input-background border border-border"
                          style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Motivo Viaje *</label>
                        <select
                          value={guestFormsData[huesped]?.motivoViaje || ''}
                          onChange={(e) => updateGuestField(huesped, 'motivoViaje', e.target.value)}
                          className="w-full bg-input-background border border-border"
                          style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                        >
                          <option value="">Seleccionar</option>
                          <option>Turismo</option>
                          <option>Trabajo</option>
                          <option>Negocios</option>
                          <option>Familiar</option>
                          <option>Otro</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )
            ))}

            {checkinError && (
              <div className="bg-destructive/10 border border-destructive/20 text-destructive" style={{ padding: '12px 16px', borderRadius: '10px', marginTop: '16px', fontSize: '14px' }}>
                {checkinError}
              </div>
            )}

            <div className="flex items-center justify-between" style={{ gap: '12px', marginTop: '24px' }}>
              <button
                onClick={handlePrevGuest}
                disabled={currentGuestIndex === 0}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </button>
              <div className="flex items-center" style={{ gap: '12px' }}>
                <button
                  onClick={() => { setShowCheckinModal(false); setCurrentGuestIndex(0); setCheckinError(''); }}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Cancelar
                </button>
                <button
                  onClick={handleNextGuest}
                  className="bg-success text-success-foreground hover:bg-success/90 transition-colors flex items-center"
                  style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  {currentGuestIndex < checkinReserva.huespedes.length - 1 ? 'Siguiente' : 'Completar Check-in'}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showCancelModal && cancelingReserva && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '500px', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Cancelar Reserva</h3>
              <button onClick={() => setShowCancelModal(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-destructive/10 border border-destructive/20" style={{ padding: '16px', borderRadius: '10px', marginBottom: '24px' }}>
              <p style={{ fontSize: '14px' }}>
                ¿Está seguro de que desea cancelar la reserva <strong>{cancelingReserva.id}</strong> de <strong>{cancelingReserva.titular}</strong>?
              </p>
              <p className="text-muted-foreground" style={{ fontSize: '12px', marginTop: '8px' }}>
                Esta acción no se puede deshacer.
              </p>
            </div>

            <div className="flex items-center justify-end" style={{ gap: '12px' }}>
              <button
                onClick={() => setShowCancelModal(false)}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
              >
                No, mantener
              </button>
              <button
                onClick={handleCancelReservation}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors"
                style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
              >
                Sí, cancelar reserva
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
