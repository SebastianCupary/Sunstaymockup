import { useState } from 'react';
import { Search, Filter, Plus, Eye, X, Phone, Mail, Clock, Calendar, LogIn, LogOut, CheckCircle, AlertCircle } from 'lucide-react';
import Badge from './Badge';

type StaffStatus = 'Activo' | 'Vacaciones' | 'Permiso Médico';
type AttendanceStatus = 'Pendiente' | 'Registrado' | 'Salida Registrada' | 'No Disponible';

interface PersonalRecord {
  id: string;
  nombre: string;
  cargo: string;
  turno: string;
  telefono: string;
  email: string;
  fechaIngreso: string;
  estado: StaffStatus;
  horarioEntrada: string;
  horarioSalida: string;
  asistenciaHoy?: {
    horaEntrada?: string;
    horaSalida?: string;
    estado: AttendanceStatus;
  };
}

const personalData: PersonalRecord[] = [
  {
    id: 'EMP-001',
    nombre: 'Roberto Flores',
    cargo: 'Recepcionista',
    turno: 'Mañana',
    telefono: '+591 7111-1111',
    email: 'roberto@sunstay.com',
    fechaIngreso: '2024-01-15',
    estado: 'Activo',
    horarioEntrada: '08:00',
    horarioSalida: '16:00',
    asistenciaHoy: { horaEntrada: '08:05', estado: 'Registrado' }
  },
  {
    id: 'EMP-002',
    nombre: 'Sandra Méndez',
    cargo: 'Recepcionista',
    turno: 'Tarde',
    telefono: '+591 7222-2222',
    email: 'sandra@sunstay.com',
    fechaIngreso: '2024-02-20',
    estado: 'Activo',
    horarioEntrada: '14:00',
    horarioSalida: '22:00',
    asistenciaHoy: { estado: 'Pendiente' }
  },
  {
    id: 'EMP-003',
    nombre: 'José Vargas',
    cargo: 'Limpieza',
    turno: 'Mañana',
    telefono: '+591 7333-3333',
    email: 'jose@sunstay.com',
    fechaIngreso: '2023-11-10',
    estado: 'Activo',
    horarioEntrada: '08:00',
    horarioSalida: '16:00',
    asistenciaHoy: { horaEntrada: '07:58', estado: 'Registrado' }
  },
  {
    id: 'EMP-004',
    nombre: 'María Castro',
    cargo: 'Limpieza',
    turno: 'Tarde',
    telefono: '+591 7444-4444',
    email: 'maria@sunstay.com',
    fechaIngreso: '2024-03-05',
    estado: 'Activo',
    horarioEntrada: '14:00',
    horarioSalida: '22:00',
    asistenciaHoy: { estado: 'Pendiente' }
  },
  {
    id: 'EMP-005',
    nombre: 'Pedro Gutiérrez',
    cargo: 'Mantenimiento',
    turno: 'Mañana',
    telefono: '+591 7555-5555',
    email: 'pedro@sunstay.com',
    fechaIngreso: '2023-08-20',
    estado: 'Activo',
    horarioEntrada: '08:00',
    horarioSalida: '16:00',
    asistenciaHoy: { horaEntrada: '08:00', estado: 'Registrado' }
  },
  {
    id: 'EMP-006',
    nombre: 'Ana Delgado',
    cargo: 'Cocina',
    turno: 'Mañana',
    telefono: '+591 7666-6666',
    email: 'ana@sunstay.com',
    fechaIngreso: '2024-01-10',
    estado: 'Activo',
    horarioEntrada: '06:00',
    horarioSalida: '14:00',
    asistenciaHoy: { horaEntrada: '06:02', horaSalida: '14:05', estado: 'Salida Registrada' }
  },
  {
    id: 'EMP-007',
    nombre: 'Carlos Vega',
    cargo: 'Administrador',
    turno: 'Mañana',
    telefono: '+591 7777-7777',
    email: 'carlos@sunstay.com',
    fechaIngreso: '2023-06-01',
    estado: 'Permiso Médico',
    horarioEntrada: '08:00',
    horarioSalida: '17:00',
    asistenciaHoy: { estado: 'No Disponible' }
  },
  {
    id: 'EMP-008',
    nombre: 'Laura Morales',
    cargo: 'Limpieza',
    turno: 'Noche',
    telefono: '+591 7888-8888',
    email: 'laura@sunstay.com',
    fechaIngreso: '2024-04-01',
    estado: 'Vacaciones',
    horarioEntrada: '22:00',
    horarioSalida: '06:00',
    asistenciaHoy: { estado: 'No Disponible' }
  },
];

const asistenciaHoyData = [
  { empleadoId: 'EMP-001', nombre: 'Roberto Flores', cargo: 'Recepcionista', turno: 'Mañana', horaEntrada: '08:05', horaSalida: '-', estadoAsistencia: 'Presente', observacion: 'Retraso 5 min' },
  { empleadoId: 'EMP-003', nombre: 'José Vargas', cargo: 'Limpieza', turno: 'Mañana', horaEntrada: '07:58', horaSalida: '-', estadoAsistencia: 'Presente', observacion: '' },
  { empleadoId: 'EMP-005', nombre: 'Pedro Gutiérrez', cargo: 'Mantenimiento', turno: 'Mañana', horaEntrada: '08:00', horaSalida: '-', estadoAsistencia: 'Presente', observacion: '' },
  { empleadoId: 'EMP-006', nombre: 'Ana Delgado', cargo: 'Cocina', turno: 'Mañana', horaEntrada: '06:02', horaSalida: '14:05', estadoAsistencia: 'Presente', observacion: '' },
  { empleadoId: 'EMP-007', nombre: 'Carlos Vega', cargo: 'Administrador', turno: 'Mañana', horaEntrada: '-', horaSalida: '-', estadoAsistencia: 'Permiso', observacion: 'Permiso médico' },
  { empleadoId: 'EMP-002', nombre: 'Sandra Méndez', cargo: 'Recepcionista', turno: 'Tarde', horaEntrada: '-', horaSalida: '-', estadoAsistencia: 'Pendiente', observacion: '' },
  { empleadoId: 'EMP-004', nombre: 'María Castro', cargo: 'Limpieza', turno: 'Tarde', horaEntrada: '-', horaSalida: '-', estadoAsistencia: 'Pendiente', observacion: '' },
];

export default function Personal() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCargo, setFilterCargo] = useState('Todos');
  const [filterTurno, setFilterTurno] = useState('Todos');
  const [filterEstado, setFilterEstado] = useState<string>('Todos');
  const [filterAsistencia, setFilterAsistencia] = useState<string>('Todos');
  const [showModal, setShowModal] = useState(false);
  const [selectedPersonal, setSelectedPersonal] = useState<PersonalRecord | null>(null);
  const [vistaActiva, setVistaActiva] = useState<'personal' | 'asistencia'>('personal');
  const [checkInOutModal, setCheckInOutModal] = useState<{ show: boolean; employee: PersonalRecord | null; type: 'checkin' | 'checkout' | null }>({ show: false, employee: null, type: null });
  const [editStatusModal, setEditStatusModal] = useState<{ show: boolean; employee: PersonalRecord | null }>({ show: false, employee: null });

  const filteredPersonal = personalData.filter((persona) => {
    const matchesSearch = persona.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || persona.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCargo = filterCargo === 'Todos' || persona.cargo === filterCargo;
    const matchesTurno = filterTurno === 'Todos' || persona.turno === filterTurno;
    const matchesEstado = filterEstado === 'Todos' || persona.estado === filterEstado;
    const matchesAsistencia = filterAsistencia === 'Todos' ||
      (filterAsistencia === 'Pendiente' && persona.asistenciaHoy?.estado === 'Pendiente') ||
      (filterAsistencia === 'Registrado' && persona.asistenciaHoy?.estado === 'Registrado') ||
      (filterAsistencia === 'Salida Registrada' && persona.asistenciaHoy?.estado === 'Salida Registrada') ||
      (filterAsistencia === 'No Disponible' && persona.asistenciaHoy?.estado === 'No Disponible');
    return matchesSearch && matchesCargo && matchesTurno && matchesEstado && matchesAsistencia;
  });

  const getEstadoBadgeVariant = (estado: StaffStatus): 'success' | 'warning' | 'error' => {
    switch (estado) {
      case 'Activo':
        return 'success';
      case 'Vacaciones':
        return 'warning';
      case 'Permiso Médico':
        return 'error';
      default:
        return 'success';
    }
  };

  const getAttendanceBadgeVariant = (estado: AttendanceStatus): 'default' | 'success' | 'warning' | 'error' => {
    switch (estado) {
      case 'Registrado':
        return 'success';
      case 'Salida Registrada':
        return 'success';
      case 'Pendiente':
        return 'warning';
      case 'No Disponible':
        return 'default';
      default:
        return 'default';
    }
  };

  const getAsistenciaBadgeVariant = (estado: string) => {
    switch (estado) {
      case 'Presente':
        return 'success';
      case 'Ausente':
        return 'error';
      case 'Retraso':
        return 'warning';
      case 'Permiso':
        return 'info';
      default:
        return 'default';
    }
  };

  const estadisticas = {
    total: personalData.length,
    activos: personalData.filter((p) => p.estado === 'Activo').length,
    checkedInToday: personalData.filter((p) => p.asistenciaHoy?.estado === 'Registrado').length,
    checkedOutToday: personalData.filter((p) => p.asistenciaHoy?.estado === 'Salida Registrada').length,
    onVacation: personalData.filter((p) => p.estado === 'Vacaciones').length,
    medicalLeave: personalData.filter((p) => p.estado === 'Permiso Médico').length,
  };

  const estadisticasAsistencia = {
    presentes: asistenciaHoyData.filter((a) => a.estadoAsistencia === 'Presente').length,
    ausentes: asistenciaHoyData.filter((a) => a.estadoAsistencia === 'Ausente').length,
    permisos: asistenciaHoyData.filter((a) => a.estadoAsistencia === 'Permiso').length,
    pendientes: asistenciaHoyData.filter((a) => a.estadoAsistencia === 'Pendiente').length,
  };

  const handleCheckInOut = (employee: PersonalRecord, type: 'checkin' | 'checkout') => {
    setCheckInOutModal({ show: true, employee, type });
  };

  const confirmCheckInOut = () => {
    // Here would be the logic to register check-in/out
    setCheckInOutModal({ show: false, employee: null, type: null });
  };

  const handleEditStatus = (employee: PersonalRecord) => {
    setEditStatusModal({ show: true, employee });
  };

  const confirmEditStatus = (newStatus: StaffStatus) => {
    // Here would be the logic to update staff status
    setEditStatusModal({ show: false, employee: null });
  };

  const getAttendanceText = (attendance?: { horaEntrada?: string; horaSalida?: string; estado: AttendanceStatus }) => {
    if (!attendance) return 'Hoy: No registrado';
    switch (attendance.estado) {
      case 'Pendiente':
        return 'Hoy: Pendiente de registro';
      case 'Registrado':
        return `Hoy: Entrada ${attendance.horaEntrada}`;
      case 'Salida Registrada':
        return `Hoy: Salida ${attendance.horaSalida}`;
      case 'No Disponible':
        return 'Hoy: No disponible';
      default:
        return 'Hoy: No registrado';
    }
  };

  const canCheckIn = (employee: PersonalRecord) => {
    return employee.estado === 'Activo' && employee.asistenciaHoy?.estado === 'Pendiente';
  };

  const canCheckOut = (employee: PersonalRecord) => {
    return employee.estado === 'Activo' && employee.asistenciaHoy?.estado === 'Registrado';
  };

  return (
    <div className="flex-1 overflow-auto bg-background" style={{ padding: '32px' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Control de Personal</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Gestión del equipo de trabajo y asistencia
          </p>
        </div>
        <div className="flex items-center" style={{ gap: '12px' }}>
          <div className="flex items-center bg-card border border-border" style={{ borderRadius: '10px', padding: '4px' }}>
            <button
              onClick={() => setVistaActiva('personal')}
              className={`flex items-center transition-colors ${vistaActiva === 'personal' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
              style={{ gap: '6px', padding: '6px 12px', borderRadius: '8px', fontSize: '14px' }}
            >
              <Phone className="w-4 h-4" />
              Personal
            </button>
            <button
              onClick={() => setVistaActiva('asistencia')}
              className={`flex items-center transition-colors ${vistaActiva === 'asistencia' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
              style={{ gap: '6px', padding: '6px 12px', borderRadius: '8px', fontSize: '14px' }}
            >
              <Clock className="w-4 h-4" />
              Asistencia
            </button>
          </div>
          {vistaActiva === 'personal' && (
            <button onClick={() => setShowModal(true)} className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center" style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
              <Plus className="w-4 h-4" />
              Registrar Empleado
            </button>
          )}
        </div>
      </div>

      {vistaActiva === 'personal' ? (
        <div className="grid grid-cols-6" style={{ gap: '16px', marginBottom: '24px' }}>
          <div className="bg-card border border-border" style={{ padding: '16px', borderRadius: '12px' }}>
            <p className="text-muted-foreground" style={{ fontSize: '11px', marginBottom: '6px' }}>
              Total Empleados
            </p>
            <p style={{ fontSize: '24px', fontWeight: 500 }}>{estadisticas.total}</p>
          </div>
          <div className="bg-card border border-border" style={{ padding: '16px', borderRadius: '12px' }}>
            <p className="text-muted-foreground" style={{ fontSize: '11px', marginBottom: '6px' }}>
              Personal Activo
            </p>
            <p style={{ fontSize: '24px', fontWeight: 500 }} className="text-success">
              {estadisticas.activos}
            </p>
          </div>
          <div className="bg-card border border-border" style={{ padding: '16px', borderRadius: '12px' }}>
            <p className="text-muted-foreground" style={{ fontSize: '11px', marginBottom: '6px' }}>
              Registrados Hoy
            </p>
            <p style={{ fontSize: '24px', fontWeight: 500 }} className="text-info">
              {estadisticas.checkedInToday}
            </p>
          </div>
          <div className="bg-card border border-border" style={{ padding: '16px', borderRadius: '12px' }}>
            <p className="text-muted-foreground" style={{ fontSize: '11px', marginBottom: '6px' }}>
              Salidas Hoy
            </p>
            <p style={{ fontSize: '24px', fontWeight: 500 }} className="text-success">
              {estadisticas.checkedOutToday}
            </p>
          </div>
          <div className="bg-card border border-border" style={{ padding: '16px', borderRadius: '12px' }}>
            <p className="text-muted-foreground" style={{ fontSize: '11px', marginBottom: '6px' }}>
              Vacaciones
            </p>
            <p style={{ fontSize: '24px', fontWeight: 500 }} className="text-warning">
              {estadisticas.onVacation}
            </p>
          </div>
          <div className="bg-card border border-border" style={{ padding: '16px', borderRadius: '12px' }}>
            <p className="text-muted-foreground" style={{ fontSize: '11px', marginBottom: '6px' }}>
              Permiso Médico
            </p>
            <p style={{ fontSize: '24px', fontWeight: 500 }} className="text-destructive">
              {estadisticas.medicalLeave}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-4" style={{ gap: '16px', marginBottom: '24px' }}>
          <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
            <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
              Presentes
            </p>
            <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-success">
              {estadisticasAsistencia.presentes}
            </p>
          </div>
          <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
            <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
              Ausentes
            </p>
            <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-destructive">
              {estadisticasAsistencia.ausentes}
            </p>
          </div>
          <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
            <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
              Permisos
            </p>
            <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-info">
              {estadisticasAsistencia.permisos}
            </p>
          </div>
          <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
            <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
              Pendientes
            </p>
            <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-warning">
              {estadisticasAsistencia.pendientes}
            </p>
          </div>
        </div>
      )}

      {vistaActiva === 'personal' ? (
        <>
          <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
            <div className="flex items-center" style={{ gap: '16px', marginBottom: '16px' }}>
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Buscar por nombre o ID..."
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

            <div className="flex items-center" style={{ gap: '8px' }}>
              <Filter className="w-4 h-4 text-muted-foreground" />
              <select value={filterCargo} onChange={(e) => setFilterCargo(e.target.value)} className="bg-input-background border border-border text-foreground" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                <option>Todos</option>
                <option>Recepcionista</option>
                <option>Limpieza</option>
                <option>Mantenimiento</option>
                <option>Cocina</option>
                <option>Administrador</option>
              </select>

              <select value={filterTurno} onChange={(e) => setFilterTurno(e.target.value)} className="bg-input-background border border-border text-foreground" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                <option value="Todos">Todos los turnos</option>
                <option value="Mañana">Mañana</option>
                <option value="Tarde">Tarde</option>
                <option value="Noche">Noche</option>
              </select>

              <select value={filterEstado} onChange={(e) => setFilterEstado(e.target.value)} className="bg-input-background border border-border text-foreground" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                <option value="Todos">Todos los estados</option>
                <option value="Activo">Activo</option>
                <option value="Vacaciones">Vacaciones</option>
                <option value="Permiso Médico">Permiso Médico</option>
              </select>

              <select value={filterAsistencia} onChange={(e) => setFilterAsistencia(e.target.value)} className="bg-input-background border border-border text-foreground" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                <option value="Todos">Toda asistencia</option>
                <option value="Pendiente">Pendiente</option>
                <option value="Registrado">Entrada registrada</option>
                <option value="Salida Registrada">Salida registrada</option>
                <option value="No Disponible">No disponible</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3" style={{ gap: '24px' }}>
        {filteredPersonal.map((persona) => (
          <div key={persona.id} className="bg-card border border-border hover:border-primary/50 transition-colors" style={{ padding: '24px', borderRadius: '12px' }}>
            <div className="flex items-start justify-between" style={{ marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '4px' }}>{persona.nombre}</h3>
                <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
                  {persona.id}
                </p>
              </div>
              <Badge variant={getEstadoBadgeVariant(persona.estado)}>{persona.estado}</Badge>
            </div>

            <div className="bg-muted/30" style={{ padding: '12px', borderRadius: '8px', marginBottom: '12px' }}>
              <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                Cargo
              </p>
              <p style={{ fontSize: '14px', fontWeight: 500 }}>{persona.cargo}</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '12px' }}>
              <div className="flex items-center text-muted-foreground" style={{ gap: '8px', fontSize: '13px' }}>
                <Phone className="w-4 h-4" />
                <span>{persona.telefono}</span>
              </div>
              <div className="flex items-center text-muted-foreground" style={{ gap: '8px', fontSize: '13px' }}>
                <Mail className="w-4 h-4" />
                <span className="truncate">{persona.email}</span>
              </div>
            </div>

            <div className="border-t border-border" style={{ paddingTop: '12px', marginBottom: '12px' }}>
              <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                Turno
              </p>
              <p style={{ fontSize: '14px' }}>{persona.turno}</p>
            </div>

            <div className="bg-info/10 border border-info/20 flex items-center" style={{ gap: '8px', padding: '10px 12px', borderRadius: '8px', marginBottom: '12px' }}>
              <Clock className="w-4 h-4 text-info" />
              <span style={{ fontSize: '13px' }}>{getAttendanceText(persona.asistenciaHoy)}</span>
            </div>

            <div className="flex items-center" style={{ gap: '8px', marginBottom: '12px' }}>
              <button
                onClick={() => handleCheckInOut(persona, 'checkin')}
                disabled={!canCheckIn(persona)}
                className={`flex-1 flex items-center justify-center transition-colors ${canCheckIn(persona) ? 'bg-success text-success-foreground hover:bg-success/90' : 'bg-muted text-muted-foreground cursor-not-allowed opacity-50'}`}
                style={{ gap: '6px', padding: '8px 12px', borderRadius: '8px', fontSize: '13px' }}
              >
                <LogIn className="w-4 h-4" />
                Check In
              </button>
              <button
                onClick={() => handleCheckInOut(persona, 'checkout')}
                disabled={!canCheckOut(persona)}
                className={`flex-1 flex items-center justify-center transition-colors ${canCheckOut(persona) ? 'bg-warning text-warning-foreground hover:bg-warning/90' : 'bg-muted text-muted-foreground cursor-not-allowed opacity-50'}`}
                style={{ gap: '6px', padding: '8px 12px', borderRadius: '8px', fontSize: '13px' }}
              >
                <LogOut className="w-4 h-4" />
                Check Out
              </button>
            </div>

            <button onClick={() => setSelectedPersonal(persona)} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center justify-center" style={{ gap: '6px', padding: '8px 12px', borderRadius: '8px', fontSize: '14px' }}>
              <Eye className="w-4 h-4" />
              Ver Detalle
            </button>
          </div>
        ))}
      </div>
        </>
      ) : (
        <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '20px' }}>
            <div className="flex items-center" style={{ gap: '12px' }}>
              <Calendar className="w-5 h-5 text-primary" />
              <h3 style={{ fontSize: '16px', fontWeight: 500, margin: 0 }}>Asistencia del Día - Sábado, 27 de Abril 2026</h3>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                    ID
                  </th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                    Empleado
                  </th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                    Cargo
                  </th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                    Turno
                  </th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                    Hora Entrada
                  </th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                    Hora Salida
                  </th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                    Estado
                  </th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                    Observación
                  </th>
                </tr>
              </thead>
              <tbody>
                {asistenciaHoyData.map((asistencia) => (
                  <tr key={asistencia.empleadoId} className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500 }}>{asistencia.empleadoId}</td>
                    <td style={{ padding: '16px', fontSize: '14px' }}>{asistencia.nombre}</td>
                    <td style={{ padding: '16px', fontSize: '14px' }}>{asistencia.cargo}</td>
                    <td style={{ padding: '16px', fontSize: '14px' }}>{asistencia.turno}</td>
                    <td style={{ padding: '16px', fontSize: '14px' }}>
                      <span className={asistencia.observacion.includes('Retraso') ? 'text-warning' : ''}>{asistencia.horaEntrada}</span>
                    </td>
                    <td style={{ padding: '16px', fontSize: '14px' }}>{asistencia.horaSalida}</td>
                    <td style={{ padding: '16px' }}>
                      <Badge variant={getAsistenciaBadgeVariant(asistencia.estadoAsistencia)}>{asistencia.estadoAsistencia}</Badge>
                    </td>
                    <td style={{ padding: '16px', fontSize: '14px' }} className="text-muted-foreground">
                      {asistencia.observacion}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Registrar Empleado</h3>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Nombre Completo</label>
                <input type="text" placeholder="Nombre completo" className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }} />
              </div>

              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Cargo</label>
                  <select className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                    <option>Recepcionista</option>
                    <option>Limpieza</option>
                    <option>Mantenimiento</option>
                    <option>Cocina</option>
                    <option>Administrador</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Turno</label>
                  <select className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                    <option>Mañana</option>
                    <option>Tarde</option>
                    <option>Noche</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Teléfono</label>
                  <input type="tel" placeholder="+591 7123-4567" className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Email</label>
                  <input type="email" placeholder="empleado@sunstay.com" className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }} />
                </div>
              </div>

              <div className="flex items-center justify-end" style={{ gap: '12px', marginTop: '8px' }}>
                <button onClick={() => setShowModal(false)} className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                  Cancelar
                </button>
                <button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                  Registrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedPersonal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '800px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <div className="flex items-center" style={{ gap: '16px' }}>
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center" style={{ fontSize: '24px', fontWeight: 500 }}>
                  {selectedPersonal.nombre.charAt(0)}
                </div>
                <div>
                  <h3 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '4px' }}>{selectedPersonal.nombre}</h3>
                  <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                    {selectedPersonal.id}
                  </p>
                </div>
              </div>
              <button onClick={() => setSelectedPersonal(null)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2" style={{ gap: '24px', marginBottom: '24px' }}>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Cargo
                </p>
                <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedPersonal.cargo}</p>
              </div>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Turno
                </p>
                <p style={{ fontSize: '14px' }}>{selectedPersonal.turno}</p>
              </div>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Teléfono
                </p>
                <p style={{ fontSize: '14px' }}>{selectedPersonal.telefono}</p>
              </div>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Email
                </p>
                <p style={{ fontSize: '14px' }}>{selectedPersonal.email}</p>
              </div>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Fecha de Ingreso
                </p>
                <p style={{ fontSize: '14px' }}>{selectedPersonal.fechaIngreso}</p>
              </div>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Estado del Personal
                </p>
                <div className="flex items-center justify-between">
                  <Badge variant={getEstadoBadgeVariant(selectedPersonal.estado)}>{selectedPersonal.estado}</Badge>
                  <button onClick={() => handleEditStatus(selectedPersonal)} className="text-primary hover:underline" style={{ fontSize: '12px' }}>
                    Cambiar
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px', marginBottom: '24px' }}>
              <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Asistencia de Hoy</h4>
              <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                <span className="text-muted-foreground" style={{ fontSize: '13px' }}>Última entrada:</span>
                <span style={{ fontSize: '13px', fontWeight: 500 }}>{selectedPersonal.asistenciaHoy?.horaEntrada || '-'}</span>
              </div>
              <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                <span className="text-muted-foreground" style={{ fontSize: '13px' }}>Última salida:</span>
                <span style={{ fontSize: '13px', fontWeight: 500 }}>{selectedPersonal.asistenciaHoy?.horaSalida || '-'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground" style={{ fontSize: '13px' }}>Estado:</span>
                <Badge variant={getAttendanceBadgeVariant(selectedPersonal.asistenciaHoy?.estado || 'Pendiente')}>
                  {selectedPersonal.asistenciaHoy?.estado || 'Pendiente'}
                </Badge>
              </div>
            </div>

            <div className="flex items-center justify-end" style={{ gap: '12px' }}>
              <button className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                Editar Información
              </button>
            </div>
          </div>
        </div>
      )}

      {checkInOutModal.show && checkInOutModal.employee && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '500px', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <div className="flex items-center" style={{ gap: '12px' }}>
                {checkInOutModal.type === 'checkin' ? (
                  <div className="bg-success/10 text-success rounded-full flex items-center justify-center" style={{ width: '48px', height: '48px' }}>
                    <LogIn className="w-6 h-6" />
                  </div>
                ) : (
                  <div className="bg-warning/10 text-warning rounded-full flex items-center justify-center" style={{ width: '48px', height: '48px' }}>
                    <LogOut className="w-6 h-6" />
                  </div>
                )}
                <h3 style={{ fontSize: '20px', fontWeight: 500 }}>
                  {checkInOutModal.type === 'checkin' ? 'Registrar Entrada' : 'Registrar Salida'}
                </h3>
              </div>
              <button onClick={() => setCheckInOutModal({ show: false, employee: null, type: null })} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-muted/30" style={{ padding: '20px', borderRadius: '10px', marginBottom: '24px' }}>
              <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
                <span className="text-muted-foreground" style={{ fontSize: '14px' }}>Empleado:</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>{checkInOutModal.employee.nombre}</span>
              </div>
              <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
                <span className="text-muted-foreground" style={{ fontSize: '14px' }}>Código:</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>{checkInOutModal.employee.id}</span>
              </div>
              <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
                <span className="text-muted-foreground" style={{ fontSize: '14px' }}>Fecha:</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>3 de Mayo, 2026</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground" style={{ fontSize: '14px' }}>Hora:</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>{new Date().toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>

            <div className="bg-info/10 border border-info/20 flex items-start" style={{ gap: '12px', padding: '16px', borderRadius: '10px', marginBottom: '24px' }}>
              <AlertCircle className="text-info flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} />
              <div>
                <p style={{ fontSize: '14px', marginBottom: '4px' }}>
                  {checkInOutModal.type === 'checkin' ? 'Confirmar registro de entrada' : 'Confirmar registro de salida'}
                </p>
                <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
                  {checkInOutModal.type === 'checkin'
                    ? 'Se registrará la hora de entrada del empleado en el sistema.'
                    : 'Se registrará la hora de salida del empleado en el sistema.'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end" style={{ gap: '12px' }}>
              <button onClick={() => setCheckInOutModal({ show: false, employee: null, type: null })} className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                Cancelar
              </button>
              <button onClick={confirmCheckInOut} className={`${checkInOutModal.type === 'checkin' ? 'bg-success' : 'bg-warning'} text-white hover:opacity-90 transition-opacity flex items-center`} style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                <CheckCircle className="w-4 h-4" />
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}

      {editStatusModal.show && editStatusModal.employee && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '500px', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500 }}>Cambiar Estado del Personal</h3>
              <button onClick={() => setEditStatusModal({ show: false, employee: null })} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px', marginBottom: '20px' }}>
              <p style={{ fontSize: '14px', marginBottom: '4px' }}>{editStatusModal.employee.nombre}</p>
              <p className="text-muted-foreground" style={{ fontSize: '13px' }}>{editStatusModal.employee.id}</p>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: 500 }}>
                Nuevo Estado
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button onClick={() => confirmEditStatus('Activo')} className="w-full bg-success/10 hover:bg-success/20 border border-success/30 text-success transition-colors flex items-center" style={{ gap: '12px', padding: '14px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  <CheckCircle className="w-5 h-5" />
                  <span>Activo</span>
                </button>
                <button onClick={() => confirmEditStatus('Vacaciones')} className="w-full bg-warning/10 hover:bg-warning/20 border border-warning/30 text-warning transition-colors flex items-center" style={{ gap: '12px', padding: '14px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  <Calendar className="w-5 h-5" />
                  <span>Vacaciones</span>
                </button>
                <button onClick={() => confirmEditStatus('Permiso Médico')} className="w-full bg-destructive/10 hover:bg-destructive/20 border border-destructive/30 text-destructive transition-colors flex items-center" style={{ gap: '12px', padding: '14px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  <AlertCircle className="w-5 h-5" />
                  <span>Permiso Médico</span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-end" style={{ gap: '12px' }}>
              <button onClick={() => setEditStatusModal({ show: false, employee: null })} className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
