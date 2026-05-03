import { useState } from 'react';
import { Search, Plus, Eye, Edit, Home, X, Phone, Mail, MapPin, Users, UserPlus, Sparkles, Calendar, Filter, IdCard } from 'lucide-react';
import Badge from './Badge';
import { toast } from 'sonner';

type GuestStatus = 'Hospedado' | 'Anterior' | 'Frecuente' | 'Nuevo';
type Gender = 'Masculino' | 'Femenino' | 'Otro';
type RoomType = 'Simple' | 'Doble' | 'Suite';

interface StayHistory {
  fecha: string;
  habitacion: string;
  noches: number;
  total: number;
}

interface Guest {
  id: string;
  nombre: string;
  documento: string;
  telefono: string;
  email: string;
  nacionalidad: string;
  añoNacimiento: number;
  sexo: Gender;
  profesion: string;
  ciudadOrigen: string;
  estado: GuestStatus;
  totalEstadias: number;
  ultimaVisita: string | null;
  historial: StayHistory[];
}

export default function Huespedes() {
  // Initial data with expanded fields
  const [huespedesData, setHuespedesData] = useState<Guest[]>([
    {
      id: 'H-001',
      nombre: 'Juan Pérez',
      documento: 'CI 1234567 SC',
      telefono: '+591 71234567',
      email: 'juan.perez@email.com',
      nacionalidad: 'Bolivia',
      añoNacimiento: 1985,
      sexo: 'Masculino',
      profesion: 'Ingeniero',
      ciudadOrigen: 'Santa Cruz',
      estado: 'Hospedado',
      totalEstadias: 5,
      ultimaVisita: '2026-05-01',
      historial: [
        { fecha: '2026-05-01', habitacion: '101', noches: 2, total: 800 },
        { fecha: '2026-03-15', habitacion: '205', noches: 3, total: 1500 },
        { fecha: '2026-02-10', habitacion: '101', noches: 1, total: 400 },
      ],
    },
    {
      id: 'H-002',
      nombre: 'María García',
      documento: 'CI 2345678 LP',
      telefono: '+591 72345678',
      email: 'maria.garcia@email.com',
      nacionalidad: 'Bolivia',
      añoNacimiento: 1990,
      sexo: 'Femenino',
      profesion: 'Médico',
      ciudadOrigen: 'La Paz',
      estado: 'Frecuente',
      totalEstadias: 8,
      ultimaVisita: '2026-04-20',
      historial: [
        { fecha: '2026-04-20', habitacion: '205', noches: 4, total: 2000 },
        { fecha: '2026-01-20', habitacion: '112', noches: 2, total: 800 },
      ],
    },
    {
      id: 'H-003',
      nombre: 'Carlos Rodríguez',
      documento: 'PASS AB123456',
      telefono: '+54 91123456789',
      email: 'carlos.rodriguez@email.com',
      nacionalidad: 'Argentina',
      añoNacimiento: 1978,
      sexo: 'Masculino',
      profesion: 'Empresario',
      ciudadOrigen: 'Buenos Aires',
      estado: 'Anterior',
      totalEstadias: 3,
      ultimaVisita: '2026-03-10',
      historial: [
        { fecha: '2026-03-10', habitacion: '308', noches: 2, total: 1600 },
        { fecha: '2025-12-15', habitacion: '401', noches: 5, total: 4000 },
      ],
    },
    {
      id: 'H-004',
      nombre: 'Ana Martínez',
      documento: 'CI 4567890 TJ',
      telefono: '+591 74567890',
      email: 'ana.martinez@email.com',
      nacionalidad: 'Bolivia',
      añoNacimiento: 1995,
      sexo: 'Femenino',
      profesion: 'Abogada',
      ciudadOrigen: 'Tarija',
      estado: 'Anterior',
      totalEstadias: 2,
      ultimaVisita: '2026-04-15',
      historial: [{ fecha: '2026-04-15', habitacion: '112', noches: 1, total: 400 }],
    },
    {
      id: 'H-005',
      nombre: 'Pedro Sánchez',
      documento: 'CI 5678901 OR',
      telefono: '+591 75678901',
      email: 'pedro.sanchez@email.com',
      nacionalidad: 'Bolivia',
      añoNacimiento: 2000,
      sexo: 'Masculino',
      profesion: 'Estudiante',
      ciudadOrigen: 'Oruro',
      estado: 'Nuevo',
      totalEstadias: 0,
      ultimaVisita: null,
      historial: [],
    },
  ]);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState<string>('Todos');
  const [filterNacionalidad, setFilterNacionalidad] = useState<string>('Todas');
  const [filterUltimaVisita, setFilterUltimaVisita] = useState<string>('');

  // Modals visibility
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showReservationModal, setShowReservationModal] = useState(false);

  // Selected guests for modals
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const [reservationGuest, setReservationGuest] = useState<Guest | null>(null);

  // Register form state (9 fields)
  const [regNombre, setRegNombre] = useState('');
  const [regDocumento, setRegDocumento] = useState('');
  const [regTelefono, setRegTelefono] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regNacionalidad, setRegNacionalidad] = useState('Bolivia');
  const [regAñoNacimiento, setRegAñoNacimiento] = useState<number | ''>('');
  const [regSexo, setRegSexo] = useState<Gender>('Masculino');
  const [regProfesion, setRegProfesion] = useState('');
  const [regCiudadOrigen, setRegCiudadOrigen] = useState('');
  const [regError, setRegError] = useState('');

  // Edit form state (9 fields, same as register)
  const [editNombre, setEditNombre] = useState('');
  const [editDocumento, setEditDocumento] = useState('');
  const [editTelefono, setEditTelefono] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editNacionalidad, setEditNacionalidad] = useState('');
  const [editAñoNacimiento, setEditAñoNacimiento] = useState<number | ''>('');
  const [editSexo, setEditSexo] = useState<Gender>('Masculino');
  const [editProfesion, setEditProfesion] = useState('');
  const [editCiudadOrigen, setEditCiudadOrigen] = useState('');
  const [editError, setEditError] = useState('');

  // New Reservation form state (6 fields)
  const [resCheckin, setResCheckin] = useState('');
  const [resCheckout, setResCheckout] = useState('');
  const [resTipoHabitacion, setResTipoHabitacion] = useState<RoomType>('Simple');
  const [resHuespedes, setResHuespedes] = useState<number | ''>(1);
  const [resCanal, setResCanal] = useState('Directo');
  const [resHabitacion, setResHabitacion] = useState('');
  const [resError, setResError] = useState('');

  // Available rooms for reservation (mock data)
  const availableRooms = [
    { numero: '101', tipo: 'Simple', precio: 400 },
    { numero: '102', tipo: 'Simple', precio: 400 },
    { numero: '201', tipo: 'Doble', precio: 600 },
    { numero: '202', tipo: 'Doble', precio: 600 },
    { numero: '301', tipo: 'Suite', precio: 1000 },
    { numero: '302', tipo: 'Suite', precio: 1000 },
  ];

  // Calculate KPIs
  const totalGuests = huespedesData.length;
  const currentGuests = huespedesData.filter(g => g.estado === 'Hospedado').length;
  const frequentGuests = huespedesData.filter(g => g.estado === 'Frecuente' || g.totalEstadias >= 5).length;
  const newThisMonth = huespedesData.filter(g => g.estado === 'Nuevo').length;

  // Get unique nationalities for filter
  const uniqueNationalities = Array.from(new Set(huespedesData.map(g => g.nacionalidad))).sort();

  // Filtering logic
  const filteredGuests = huespedesData.filter(guest => {
    // Search term (nombre, email, documento, id)
    if (searchTerm &&
        !guest.nombre.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !guest.email.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !guest.documento.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !guest.id.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }

    // Filter by estado
    if (filterEstado !== 'Todos') {
      if (filterEstado === 'Hospedado' && guest.estado !== 'Hospedado') return false;
      if (filterEstado === 'Anterior' && guest.estado !== 'Anterior') return false;
      if (filterEstado === 'Frecuente' && guest.estado !== 'Frecuente') return false;
      if (filterEstado === 'Nuevo' && guest.estado !== 'Nuevo') return false;
    }

    // Filter by nacionalidad
    if (filterNacionalidad !== 'Todas' && guest.nacionalidad !== filterNacionalidad) {
      return false;
    }

    // Filter by last visit
    if (filterUltimaVisita && guest.ultimaVisita) {
      const visitDate = new Date(guest.ultimaVisita);
      const filterDate = new Date(filterUltimaVisita);
      if (visitDate < filterDate) return false;
    }

    return true;
  });

  // Helper function for badge variant
  const getEstadoBadgeVariant = (estado: GuestStatus) => {
    switch (estado) {
      case 'Hospedado': return 'info';
      case 'Anterior': return 'default';
      case 'Frecuente': return 'accent';
      case 'Nuevo': return 'success';
    }
  };

  // Validation functions
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    // Simple validation: at least 8 digits
    const digitsOnly = phone.replace(/\D/g, '');
    return digitsOnly.length >= 8;
  };

  const validateRegisterGuest = (): boolean => {
    if (!regNombre.trim()) {
      setRegError('El nombre completo es requerido');
      return false;
    }
    if (!regDocumento.trim()) {
      setRegError('El documento es requerido');
      return false;
    }
    // Check duplicate document
    if (huespedesData.some(g => g.documento.toLowerCase() === regDocumento.trim().toLowerCase())) {
      setRegError(`Ya existe un huésped con el documento ${regDocumento}`);
      return false;
    }
    if (!regTelefono.trim()) {
      setRegError('El teléfono es requerido');
      return false;
    }
    if (!validatePhone(regTelefono)) {
      setRegError('El teléfono debe tener al menos 8 dígitos');
      return false;
    }
    if (!regEmail.trim()) {
      setRegError('El email es requerido');
      return false;
    }
    if (!validateEmail(regEmail)) {
      setRegError('El email no es válido');
      return false;
    }
    if (!regNacionalidad.trim()) {
      setRegError('La nacionalidad es requerida');
      return false;
    }
    if (!regAñoNacimiento || regAñoNacimiento < 1900 || regAñoNacimiento > new Date().getFullYear()) {
      setRegError('El año de nacimiento debe estar entre 1900 y el año actual');
      return false;
    }
    if (!regCiudadOrigen.trim()) {
      setRegError('La ciudad de origen es requerida');
      return false;
    }
    return true;
  };

  const validateEditGuest = (): boolean => {
    if (!editNombre.trim()) {
      setEditError('El nombre completo es requerido');
      return false;
    }
    if (!editDocumento.trim()) {
      setEditError('El documento es requerido');
      return false;
    }
    // Check duplicate document (excluding current guest)
    if (editingGuest && editDocumento.trim().toLowerCase() !== editingGuest.documento.toLowerCase() &&
        huespedesData.some(g => g.documento.toLowerCase() === editDocumento.trim().toLowerCase())) {
      setEditError(`Ya existe un huésped con el documento ${editDocumento}`);
      return false;
    }
    if (!editTelefono.trim()) {
      setEditError('El teléfono es requerido');
      return false;
    }
    if (!validatePhone(editTelefono)) {
      setEditError('El teléfono debe tener al menos 8 dígitos');
      return false;
    }
    if (!editEmail.trim()) {
      setEditError('El email es requerido');
      return false;
    }
    if (!validateEmail(editEmail)) {
      setEditError('El email no es válido');
      return false;
    }
    if (!editNacionalidad.trim()) {
      setEditError('La nacionalidad es requerida');
      return false;
    }
    if (!editAñoNacimiento || editAñoNacimiento < 1900 || editAñoNacimiento > new Date().getFullYear()) {
      setEditError('El año de nacimiento debe estar entre 1900 y el año actual');
      return false;
    }
    if (!editCiudadOrigen.trim()) {
      setEditError('La ciudad de origen es requerida');
      return false;
    }
    return true;
  };

  const validateReservation = (): boolean => {
    if (!resCheckin) {
      setResError('La fecha de check-in es requerida');
      return false;
    }
    if (!resCheckout) {
      setResError('La fecha de check-out es requerida');
      return false;
    }
    const checkin = new Date(resCheckin);
    const checkout = new Date(resCheckout);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkin < today) {
      setResError('La fecha de check-in no puede ser anterior a hoy');
      return false;
    }
    if (checkout <= checkin) {
      setResError('La fecha de check-out debe ser posterior al check-in');
      return false;
    }
    if (!resHuespedes || resHuespedes < 1) {
      setResError('La cantidad de huéspedes debe ser al menos 1');
      return false;
    }
    if (!resHabitacion) {
      setResError('Debe seleccionar una habitación');
      return false;
    }
    return true;
  };

  // Modal handlers
  const openDetailModal = (guest: Guest) => {
    setSelectedGuest(guest);
    setShowDetailModal(true);
  };

  const openEditModal = (guest: Guest) => {
    setEditingGuest(guest);
    setEditNombre(guest.nombre);
    setEditDocumento(guest.documento);
    setEditTelefono(guest.telefono);
    setEditEmail(guest.email);
    setEditNacionalidad(guest.nacionalidad);
    setEditAñoNacimiento(guest.añoNacimiento);
    setEditSexo(guest.sexo);
    setEditProfesion(guest.profesion);
    setEditCiudadOrigen(guest.ciudadOrigen);
    setEditError('');
    setShowEditModal(true);
  };

  const openReservationModal = (guest: Guest) => {
    setReservationGuest(guest);
    setResCheckin('');
    setResCheckout('');
    setResTipoHabitacion('Simple');
    setResHuespedes(1);
    setResCanal('Directo');
    setResHabitacion('');
    setResError('');
    setShowReservationModal(true);
  };

  // Form handlers
  const handleRegisterGuest = () => {
    if (!validateRegisterGuest()) return;

    const newGuest: Guest = {
      id: `H-${String(huespedesData.length + 1).padStart(3, '0')}`,
      nombre: regNombre.trim(),
      documento: regDocumento.trim(),
      telefono: regTelefono.trim(),
      email: regEmail.trim(),
      nacionalidad: regNacionalidad.trim(),
      añoNacimiento: regAñoNacimiento as number,
      sexo: regSexo,
      profesion: regProfesion.trim(),
      ciudadOrigen: regCiudadOrigen.trim(),
      estado: 'Nuevo',
      totalEstadias: 0,
      ultimaVisita: null,
      historial: [],
    };

    setHuespedesData([...huespedesData, newGuest]);
    toast.success(`Huésped ${regNombre} registrado exitosamente`);
    resetRegisterForm();
    setShowRegisterModal(false);
  };

  const handleEditGuest = () => {
    if (!validateEditGuest() || !editingGuest) return;

    const updatedGuests = huespedesData.map(g =>
      g.id === editingGuest.id
        ? {
            ...g,
            nombre: editNombre.trim(),
            documento: editDocumento.trim(),
            telefono: editTelefono.trim(),
            email: editEmail.trim(),
            nacionalidad: editNacionalidad.trim(),
            añoNacimiento: editAñoNacimiento as number,
            sexo: editSexo,
            profesion: editProfesion.trim(),
            ciudadOrigen: editCiudadOrigen.trim(),
          }
        : g
    );

    setHuespedesData(updatedGuests);
    toast.success(`Información de ${editNombre} actualizada exitosamente`);
    setShowEditModal(false);
    resetEditForm();

    // Update detail modal if open
    if (selectedGuest && selectedGuest.id === editingGuest.id) {
      setSelectedGuest(updatedGuests.find(g => g.id === editingGuest.id) || null);
    }
  };

  const handleCreateReservation = () => {
    if (!validateReservation() || !reservationGuest) return;

    const checkin = new Date(resCheckin);
    const checkout = new Date(resCheckout);
    const nights = Math.ceil((checkout.getTime() - checkin.getTime()) / (1000 * 60 * 60 * 24));
    const selectedRoom = availableRooms.find(r => r.numero === resHabitacion);
    const total = selectedRoom ? selectedRoom.precio * nights : 0;

    toast.success(`Reserva creada para ${reservationGuest.nombre} - Habitación ${resHabitacion} - ${nights} noches - Total: Bs ${total}`);
    setShowReservationModal(false);
    resetReservationForm();
  };

  // Reset form functions
  const resetRegisterForm = () => {
    setRegNombre('');
    setRegDocumento('');
    setRegTelefono('');
    setRegEmail('');
    setRegNacionalidad('Bolivia');
    setRegAñoNacimiento('');
    setRegSexo('Masculino');
    setRegProfesion('');
    setRegCiudadOrigen('');
    setRegError('');
  };

  const resetEditForm = () => {
    setEditingGuest(null);
    setEditNombre('');
    setEditDocumento('');
    setEditTelefono('');
    setEditEmail('');
    setEditNacionalidad('');
    setEditAñoNacimiento('');
    setEditSexo('Masculino');
    setEditProfesion('');
    setEditCiudadOrigen('');
    setEditError('');
  };

  const resetReservationForm = () => {
    setReservationGuest(null);
    setResCheckin('');
    setResCheckout('');
    setResTipoHabitacion('Simple');
    setResHuespedes(1);
    setResCanal('Directo');
    setResHabitacion('');
    setResError('');
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilterEstado('Todos');
    setFilterNacionalidad('Todas');
    setFilterUltimaVisita('');
  };

  const hasActiveFilters = searchTerm !== '' || filterEstado !== 'Todos' || filterNacionalidad !== 'Todas' || filterUltimaVisita !== '';

  return (
    <div className="flex-1 overflow-x-hidden overflow-y-auto bg-background" style={{ padding: '32px', maxWidth: '100%' }}>
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap" style={{ marginBottom: '24px', gap: '16px' }}>
        <div style={{ minWidth: 0, flex: '1 1 auto' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Gestión de Huéspedes</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Administra la información y estadías de los huéspedes
          </p>
        </div>
        <button
          onClick={() => setShowRegisterModal(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
          style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px', flexShrink: 0 }}
        >
          <Plus className="w-4 h-4" />
          Registrar Huésped
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4" style={{ gap: '20px', marginBottom: '24px' }}>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
            <div className="bg-primary/10 text-primary" style={{ width: '48px', height: '48px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Users className="w-6 h-6" />
            </div>
          </div>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Total Huéspedes</p>
          <p style={{ fontSize: '28px', fontWeight: 500 }}>{totalGuests}</p>
        </div>

        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
            <div className="bg-info/10 text-info" style={{ width: '48px', height: '48px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Home className="w-6 h-6" />
            </div>
          </div>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Hospedados Actualmente</p>
          <p style={{ fontSize: '28px', fontWeight: 500 }}>{currentGuests}</p>
        </div>

        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
            <div className="bg-accent/10 text-accent" style={{ width: '48px', height: '48px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Sparkles className="w-6 h-6" />
            </div>
          </div>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Huéspedes Frecuentes</p>
          <p style={{ fontSize: '28px', fontWeight: 500 }}>{frequentGuests}</p>
        </div>

        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
            <div className="bg-success/10 text-success" style={{ width: '48px', height: '48px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UserPlus className="w-6 h-6" />
            </div>
          </div>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Nuevos Este Mes</p>
          <p style={{ fontSize: '28px', fontWeight: 500 }}>{newThisMonth}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <div className="flex items-center flex-wrap" style={{ gap: '12px' }}>
          <Filter className="w-5 h-5 text-muted-foreground" style={{ flexShrink: 0 }} />

          <div className="relative" style={{ flex: '1 1 auto', minWidth: '200px' }}>
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar por nombre, email, documento o ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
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

          <select
            value={filterEstado}
            onChange={(e) => setFilterEstado(e.target.value)}
            className="bg-input-background border border-border text-foreground"
            style={{ padding: '8px 12px', borderRadius: '10px', fontSize: '14px', minWidth: '140px' }}
          >
            <option value="Todos">Todos los estados</option>
            <option value="Hospedado">Hospedado</option>
            <option value="Anterior">Huésped Anterior</option>
            <option value="Frecuente">Frecuente</option>
            <option value="Nuevo">Nuevo</option>
          </select>

          <select
            value={filterNacionalidad}
            onChange={(e) => setFilterNacionalidad(e.target.value)}
            className="bg-input-background border border-border text-foreground"
            style={{ padding: '8px 12px', borderRadius: '10px', fontSize: '14px', minWidth: '140px' }}
          >
            <option value="Todas">Todas las nacionalidades</option>
            {uniqueNationalities.map(nat => (
              <option key={nat} value={nat}>{nat}</option>
            ))}
          </select>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label className="text-muted-foreground" style={{ fontSize: '14px', whiteSpace: 'nowrap' }}>
              Última visita desde:
            </label>
            <input
              type="date"
              value={filterUltimaVisita}
              onChange={(e) => setFilterUltimaVisita(e.target.value)}
              className="bg-input-background border border-border text-foreground"
              style={{ padding: '8px 12px', borderRadius: '10px', fontSize: '14px', minWidth: '160px' }}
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

      {/* Guest Cards Grid */}
      {filteredGuests.length === 0 ? (
        <div className="bg-card border border-border text-center" style={{ padding: '48px', borderRadius: '12px' }}>
          <Users className="w-16 h-16 text-muted-foreground mx-auto" style={{ marginBottom: '16px' }} />
          <h3 style={{ fontSize: '18px', fontWeight: 500, marginBottom: '8px' }}>
            {hasActiveFilters ? 'No se encontraron huéspedes' : 'No hay huéspedes registrados'}
          </h3>
          <p className="text-muted-foreground" style={{ fontSize: '14px', marginBottom: '24px' }}>
            {hasActiveFilters
              ? 'Intenta ajustar los filtros de búsqueda'
              : 'Registra el primer huésped para comenzar'}
          </p>
          {!hasActiveFilters && (
            <button
              onClick={() => setShowRegisterModal(true)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center mx-auto"
              style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
            >
              <Plus className="w-4 h-4" />
              Registrar Huésped
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" style={{ gap: '20px' }}>
          {filteredGuests.map((guest) => (
            <div
              key={guest.id}
              className="bg-card border border-border hover:shadow-lg transition-shadow"
              style={{ padding: '20px', borderRadius: '12px' }}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between" style={{ marginBottom: '16px' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '4px' }}>{guest.nombre}</h3>
                  <p className="text-muted-foreground" style={{ fontSize: '12px' }}>{guest.id}</p>
                </div>
                <Badge variant={getEstadoBadgeVariant(guest.estado)} style={{ flexShrink: 0, marginLeft: '8px' }}>
                  {guest.estado}
                </Badge>
              </div>

              {/* Contact Info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                <div className="flex items-center text-muted-foreground" style={{ gap: '8px', fontSize: '13px' }}>
                  <IdCard className="w-4 h-4" style={{ flexShrink: 0 }} />
                  <span className="truncate">{guest.documento}</span>
                </div>
                <div className="flex items-center text-muted-foreground" style={{ gap: '8px', fontSize: '13px' }}>
                  <Mail className="w-4 h-4" style={{ flexShrink: 0 }} />
                  <span className="truncate">{guest.email}</span>
                </div>
                <div className="flex items-center text-muted-foreground" style={{ gap: '8px', fontSize: '13px' }}>
                  <Phone className="w-4 h-4" style={{ flexShrink: 0 }} />
                  <span>{guest.telefono}</span>
                </div>
                <div className="flex items-center text-muted-foreground" style={{ gap: '8px', fontSize: '13px' }}>
                  <MapPin className="w-4 h-4" style={{ flexShrink: 0 }} />
                  <span className="truncate">{guest.ciudadOrigen}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="border-t border-border" style={{ paddingTop: '16px', marginBottom: '16px' }}>
                <div className="grid grid-cols-2" style={{ gap: '12px' }}>
                  <div>
                    <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                      Total Estadías
                    </p>
                    <p style={{ fontSize: '16px', fontWeight: 500 }}>{guest.totalEstadias}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                      Última Visita
                    </p>
                    <p style={{ fontSize: '13px' }}>{guest.ultimaVisita || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center flex-wrap" style={{ gap: '8px' }}>
                <button
                  onClick={() => openDetailModal(guest)}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center justify-center"
                  style={{ gap: '6px', padding: '8px 12px', borderRadius: '8px', fontSize: '13px', flex: '1 1 auto' }}
                  title="Ver detalle"
                >
                  <Eye className="w-4 h-4" />
                  Ver
                </button>
                <button
                  onClick={() => openEditModal(guest)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors border border-border"
                  style={{ flexShrink: 0 }}
                  title="Editar huésped"
                >
                  <Edit className="w-4 h-4 text-foreground" />
                </button>
                <button
                  onClick={() => openReservationModal(guest)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors border border-border"
                  style={{ flexShrink: 0 }}
                  title="Nueva reserva"
                >
                  <Home className="w-4 h-4 text-primary" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Register Guest Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '700px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Registrar Nuevo Huésped</h3>
              <button
                onClick={() => { setShowRegisterModal(false); resetRegisterForm(); }}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Section 1: Personal Information */}
              <div>
                <h4 className="text-muted-foreground" style={{ fontSize: '14px', fontWeight: 500, marginBottom: '16px' }}>
                  Información Personal
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      placeholder="Juan Pérez"
                      value={regNombre}
                      onChange={(e) => setRegNombre(e.target.value)}
                      className="w-full bg-input-background border border-border text-foreground"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    />
                  </div>

                  <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Documento / Pasaporte *
                      </label>
                      <input
                        type="text"
                        placeholder="CI 1234567 SC"
                        value={regDocumento}
                        onChange={(e) => setRegDocumento(e.target.value)}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Año de Nacimiento *
                      </label>
                      <input
                        type="number"
                        placeholder="1990"
                        min="1900"
                        max={new Date().getFullYear()}
                        value={regAñoNacimiento}
                        onChange={(e) => setRegAñoNacimiento(e.target.value ? parseInt(e.target.value) : '')}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Sexo *
                      </label>
                      <select
                        value={regSexo}
                        onChange={(e) => setRegSexo(e.target.value as Gender)}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      >
                        <option value="Masculino">Masculino</option>
                        <option value="Femenino">Femenino</option>
                        <option value="Otro">Otro</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Profesión
                      </label>
                      <input
                        type="text"
                        placeholder="Ingeniero"
                        value={regProfesion}
                        onChange={(e) => setRegProfesion(e.target.value)}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2: Contact Information */}
              <div>
                <h4 className="text-muted-foreground" style={{ fontSize: '14px', fontWeight: 500, marginBottom: '16px' }}>
                  Información de Contacto
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Teléfono *
                      </label>
                      <input
                        type="tel"
                        placeholder="+591 71234567"
                        value={regTelefono}
                        onChange={(e) => setRegTelefono(e.target.value)}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Email *
                      </label>
                      <input
                        type="email"
                        placeholder="correo@ejemplo.com"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Origin Information */}
              <div>
                <h4 className="text-muted-foreground" style={{ fontSize: '14px', fontWeight: 500, marginBottom: '16px' }}>
                  Información de Origen
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Nacionalidad *
                      </label>
                      <input
                        type="text"
                        placeholder="Bolivia"
                        value={regNacionalidad}
                        onChange={(e) => setRegNacionalidad(e.target.value)}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Ciudad de Origen *
                      </label>
                      <input
                        type="text"
                        placeholder="Santa Cruz"
                        value={regCiudadOrigen}
                        onChange={(e) => setRegCiudadOrigen(e.target.value)}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {regError && (
                <div className="text-destructive" style={{ fontSize: '14px', marginTop: '8px' }}>
                  {regError}
                </div>
              )}

              <div className="flex items-center justify-end" style={{ gap: '12px', marginTop: '8px' }}>
                <button
                  onClick={() => { setShowRegisterModal(false); resetRegisterForm(); }}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Cancelar
                </button>
                <button
                  onClick={handleRegisterGuest}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Registrar Huésped
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedGuest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '800px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <div className="flex items-center" style={{ gap: '16px' }}>
                <div
                  className="bg-primary text-primary-foreground rounded-full flex items-center justify-center"
                  style={{ width: '64px', height: '64px', fontSize: '24px', fontWeight: 500 }}
                >
                  {selectedGuest.nombre.charAt(0)}
                </div>
                <div>
                  <h3 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '4px' }}>{selectedGuest.nombre}</h3>
                  <div className="flex items-center" style={{ gap: '12px' }}>
                    <p className="text-muted-foreground" style={{ fontSize: '14px' }}>{selectedGuest.id}</p>
                    <Badge variant={getEstadoBadgeVariant(selectedGuest.estado)}>{selectedGuest.estado}</Badge>
                  </div>
                </div>
              </div>
              <button
                onClick={() => { setShowDetailModal(false); setSelectedGuest(null); }}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Personal Information */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Información Personal</h4>
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Documento</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedGuest.documento}</p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Nacionalidad</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedGuest.nacionalidad}</p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Año de Nacimiento</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedGuest.añoNacimiento}</p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Sexo</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedGuest.sexo}</p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Profesión</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedGuest.profesion || 'N/A'}</p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Ciudad de Origen</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedGuest.ciudadOrigen}</p>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Información de Contacto</h4>
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Email</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedGuest.email}</p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Teléfono</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedGuest.telefono}</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Estadísticas</h4>
              <div className="grid grid-cols-3" style={{ gap: '16px' }}>
                <div className="bg-primary/10 border border-primary/20" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Total Estadías</p>
                  <p className="text-primary" style={{ fontSize: '24px', fontWeight: 500 }}>{selectedGuest.totalEstadias}</p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Última Visita</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedGuest.ultimaVisita || 'N/A'}</p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Estado</p>
                  <Badge variant={getEstadoBadgeVariant(selectedGuest.estado)} style={{ fontSize: '13px' }}>
                    {selectedGuest.estado}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Stay History */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Historial de Estadías</h4>
              {selectedGuest.historial.length > 0 ? (
                <div className="border border-border" style={{ borderRadius: '10px', overflow: 'hidden' }}>
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr className="border-b border-border">
                        <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                          Fecha
                        </th>
                        <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                          Habitación
                        </th>
                        <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                          Noches
                        </th>
                        <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                          Total
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedGuest.historial.map((stay, index) => (
                        <tr key={index} className="border-b border-border last:border-0 hover:bg-muted/30">
                          <td style={{ padding: '12px 16px', fontSize: '14px' }}>{stay.fecha}</td>
                          <td style={{ padding: '12px 16px', fontSize: '14px' }}>{stay.habitacion}</td>
                          <td style={{ padding: '12px 16px', fontSize: '14px' }}>{stay.noches}</td>
                          <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: 500 }}>Bs {stay.total}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="bg-muted/30 text-center border border-border" style={{ padding: '32px', borderRadius: '10px' }}>
                  <Calendar className="w-12 h-12 text-muted-foreground mx-auto" style={{ marginBottom: '12px' }} />
                  <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                    No hay historial de estadías registrado
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end" style={{ gap: '12px' }}>
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  openEditModal(selectedGuest);
                }}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center"
                style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
              >
                <Edit className="w-4 h-4" />
                Editar Información
              </button>
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  openReservationModal(selectedGuest);
                }}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
                style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
              >
                <Home className="w-4 h-4" />
                Nueva Reserva
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Guest Modal */}
      {showEditModal && editingGuest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '700px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Editar Huésped - {editingGuest.nombre}</h3>
              <button
                onClick={() => { setShowEditModal(false); resetEditForm(); }}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Section 1: Personal Information */}
              <div>
                <h4 className="text-muted-foreground" style={{ fontSize: '14px', fontWeight: 500, marginBottom: '16px' }}>
                  Información Personal
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      placeholder="Juan Pérez"
                      value={editNombre}
                      onChange={(e) => setEditNombre(e.target.value)}
                      className="w-full bg-input-background border border-border text-foreground"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    />
                  </div>

                  <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Documento / Pasaporte *
                      </label>
                      <input
                        type="text"
                        placeholder="CI 1234567 SC"
                        value={editDocumento}
                        onChange={(e) => setEditDocumento(e.target.value)}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Año de Nacimiento *
                      </label>
                      <input
                        type="number"
                        placeholder="1990"
                        min="1900"
                        max={new Date().getFullYear()}
                        value={editAñoNacimiento}
                        onChange={(e) => setEditAñoNacimiento(e.target.value ? parseInt(e.target.value) : '')}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Sexo *
                      </label>
                      <select
                        value={editSexo}
                        onChange={(e) => setEditSexo(e.target.value as Gender)}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      >
                        <option value="Masculino">Masculino</option>
                        <option value="Femenino">Femenino</option>
                        <option value="Otro">Otro</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Profesión
                      </label>
                      <input
                        type="text"
                        placeholder="Ingeniero"
                        value={editProfesion}
                        onChange={(e) => setEditProfesion(e.target.value)}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2: Contact Information */}
              <div>
                <h4 className="text-muted-foreground" style={{ fontSize: '14px', fontWeight: 500, marginBottom: '16px' }}>
                  Información de Contacto
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Teléfono *
                      </label>
                      <input
                        type="tel"
                        placeholder="+591 71234567"
                        value={editTelefono}
                        onChange={(e) => setEditTelefono(e.target.value)}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Email *
                      </label>
                      <input
                        type="email"
                        placeholder="correo@ejemplo.com"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Origin Information */}
              <div>
                <h4 className="text-muted-foreground" style={{ fontSize: '14px', fontWeight: 500, marginBottom: '16px' }}>
                  Información de Origen
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Nacionalidad *
                      </label>
                      <input
                        type="text"
                        placeholder="Bolivia"
                        value={editNacionalidad}
                        onChange={(e) => setEditNacionalidad(e.target.value)}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                        Ciudad de Origen *
                      </label>
                      <input
                        type="text"
                        placeholder="Santa Cruz"
                        value={editCiudadOrigen}
                        onChange={(e) => setEditCiudadOrigen(e.target.value)}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                      />
                    </div>
                  </div>
                </div>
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
                  onClick={handleEditGuest}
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

      {/* New Reservation Modal */}
      {showReservationModal && reservationGuest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '700px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Nueva Reserva - {reservationGuest.nombre}</h3>
              <button
                onClick={() => { setShowReservationModal(false); resetReservationForm(); }}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Guest Summary */}
              <div className="bg-primary/10 border border-primary/20" style={{ padding: '16px', borderRadius: '10px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Huésped</h4>
                <div className="grid grid-cols-3" style={{ gap: '16px' }}>
                  <div>
                    <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Nombre</p>
                    <p style={{ fontSize: '14px', fontWeight: 500 }}>{reservationGuest.nombre}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Email</p>
                    <p style={{ fontSize: '14px', fontWeight: 500 }}>{reservationGuest.email}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Teléfono</p>
                    <p style={{ fontSize: '14px', fontWeight: 500 }}>{reservationGuest.telefono}</p>
                  </div>
                </div>
              </div>

              {/* Dates */}
              <div>
                <h4 className="text-muted-foreground" style={{ fontSize: '14px', fontWeight: 500, marginBottom: '16px' }}>
                  Fechas de Estadía
                </h4>
                <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                      Check-in *
                    </label>
                    <input
                      type="date"
                      value={resCheckin}
                      onChange={(e) => setResCheckin(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full bg-input-background border border-border text-foreground"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                      Check-out *
                    </label>
                    <input
                      type="date"
                      value={resCheckout}
                      onChange={(e) => setResCheckout(e.target.value)}
                      min={resCheckin || new Date().toISOString().split('T')[0]}
                      className="w-full bg-input-background border border-border text-foreground"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    />
                  </div>
                </div>
              </div>

              {/* Room Details */}
              <div>
                <h4 className="text-muted-foreground" style={{ fontSize: '14px', fontWeight: 500, marginBottom: '16px' }}>
                  Detalles de la Habitación
                </h4>
                <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                      Tipo de Habitación *
                    </label>
                    <select
                      value={resTipoHabitacion}
                      onChange={(e) => { setResTipoHabitacion(e.target.value as RoomType); setResHabitacion(''); }}
                      className="w-full bg-input-background border border-border text-foreground"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    >
                      <option value="Simple">Simple - Bs 400/noche</option>
                      <option value="Doble">Doble - Bs 600/noche</option>
                      <option value="Suite">Suite - Bs 1000/noche</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                      Cantidad de Huéspedes *
                    </label>
                    <input
                      type="number"
                      placeholder="1"
                      min="1"
                      value={resHuespedes}
                      onChange={(e) => setResHuespedes(e.target.value ? parseInt(e.target.value) : '')}
                      className="w-full bg-input-background border border-border text-foreground"
                      style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                    />
                  </div>
                </div>
              </div>

              {/* Channel and Room Selection */}
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Canal de Reserva *
                  </label>
                  <select
                    value={resCanal}
                    onChange={(e) => setResCanal(e.target.value)}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  >
                    <option value="Directo">Directo</option>
                    <option value="Booking">Booking.com</option>
                    <option value="Airbnb">Airbnb</option>
                    <option value="Teléfono">Teléfono</option>
                    <option value="Email">Email</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Habitación *
                  </label>
                  <select
                    value={resHabitacion}
                    onChange={(e) => setResHabitacion(e.target.value)}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  >
                    <option value="">Seleccionar habitación</option>
                    {availableRooms
                      .filter(r => r.tipo === resTipoHabitacion)
                      .map(room => (
                        <option key={room.numero} value={room.numero}>
                          {room.numero} - Bs {room.precio}/noche
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              {/* Summary */}
              {resCheckin && resCheckout && resHabitacion && (
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Resumen</h4>
                  <div className="grid grid-cols-3" style={{ gap: '12px' }}>
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: '12px' }}>Noches</p>
                      <p style={{ fontSize: '16px', fontWeight: 500 }}>
                        {Math.ceil((new Date(resCheckout).getTime() - new Date(resCheckin).getTime()) / (1000 * 60 * 60 * 24))}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: '12px' }}>Precio/noche</p>
                      <p style={{ fontSize: '16px', fontWeight: 500 }}>
                        Bs {availableRooms.find(r => r.numero === resHabitacion)?.precio}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: '12px' }}>Total</p>
                      <p className="text-primary" style={{ fontSize: '18px', fontWeight: 500 }}>
                        Bs {(availableRooms.find(r => r.numero === resHabitacion)?.precio || 0) *
                             Math.ceil((new Date(resCheckout).getTime() - new Date(resCheckin).getTime()) / (1000 * 60 * 60 * 24))}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {resError && (
                <div className="text-destructive" style={{ fontSize: '14px', marginTop: '8px' }}>
                  {resError}
                </div>
              )}

              <div className="flex items-center justify-end" style={{ gap: '12px', marginTop: '8px' }}>
                <button
                  onClick={() => { setShowReservationModal(false); resetReservationForm(); }}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Cancelar
                </button>
                <button
                  onClick={handleCreateReservation}
                  className="bg-success text-white hover:bg-success/90 transition-colors flex items-center"
                  style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  <Home className="w-4 h-4" />
                  Crear Reserva
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
