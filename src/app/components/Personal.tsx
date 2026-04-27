import { useState } from 'react';
import { Search, Filter, Plus, Eye, X, Phone, Mail, Clock, Calendar } from 'lucide-react';
import Badge from './Badge';

const personalData = [
  { id: 'EMP-001', nombre: 'Roberto Flores', cargo: 'Recepcionista', turno: 'Mañana', telefono: '+591 7111-1111', email: 'roberto@sunstay.com', fechaIngreso: '2024-01-15', estado: 'Activo', horarioEntrada: '08:00', horarioSalida: '16:00' },
  { id: 'EMP-002', nombre: 'Sandra Méndez', cargo: 'Recepcionista', turno: 'Tarde', telefono: '+591 7222-2222', email: 'sandra@sunstay.com', fechaIngreso: '2024-02-20', estado: 'Activo', horarioEntrada: '14:00', horarioSalida: '22:00' },
  { id: 'EMP-003', nombre: 'José Vargas', cargo: 'Limpieza', turno: 'Mañana', telefono: '+591 7333-3333', email: 'jose@sunstay.com', fechaIngreso: '2023-11-10', estado: 'Activo', horarioEntrada: '08:00', horarioSalida: '16:00' },
  { id: 'EMP-004', nombre: 'María Castro', cargo: 'Limpieza', turno: 'Tarde', telefono: '+591 7444-4444', email: 'maria@sunstay.com', fechaIngreso: '2024-03-05', estado: 'Activo', horarioEntrada: '14:00', horarioSalida: '22:00' },
  { id: 'EMP-005', nombre: 'Pedro Gutiérrez', cargo: 'Mantenimiento', turno: 'Mañana', telefono: '+591 7555-5555', email: 'pedro@sunstay.com', fechaIngreso: '2023-08-20', estado: 'Activo', horarioEntrada: '08:00', horarioSalida: '16:00' },
  { id: 'EMP-006', nombre: 'Ana Delgado', cargo: 'Cocina', turno: 'Mañana', telefono: '+591 7666-6666', email: 'ana@sunstay.com', fechaIngreso: '2024-01-10', estado: 'Activo', horarioEntrada: '06:00', horarioSalida: '14:00' },
  { id: 'EMP-007', nombre: 'Carlos Vega', cargo: 'Administrador', turno: 'Mañana', telefono: '+591 7777-7777', email: 'carlos@sunstay.com', fechaIngreso: '2023-06-01', estado: 'Activo', horarioEntrada: '08:00', horarioSalida: '17:00' },
  { id: 'EMP-008', nombre: 'Laura Morales', cargo: 'Limpieza', turno: 'Noche', telefono: '+591 7888-8888', email: 'laura@sunstay.com', fechaIngreso: '2024-04-01', estado: 'Vacaciones', horarioEntrada: '22:00', horarioSalida: '06:00' },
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
  const [showModal, setShowModal] = useState(false);
  const [selectedPersonal, setSelectedPersonal] = useState<typeof personalData[0] | null>(null);
  const [vistaActiva, setVistaActiva] = useState<'personal' | 'asistencia'>('personal');

  const filteredPersonal = personalData.filter((persona) => {
    const matchesSearch = persona.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || persona.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCargo = filterCargo === 'Todos' || persona.cargo === filterCargo;
    const matchesTurno = filterTurno === 'Todos' || persona.turno === filterTurno;
    return matchesSearch && matchesCargo && matchesTurno;
  });

  const getEstadoBadgeVariant = (estado: string) => {
    return estado === 'Activo' ? 'success' : 'warning';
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
    activos: personalData.filter((p) => p.estado === 'Activo').length,
    total: personalData.length,
  };

  const estadisticasAsistencia = {
    presentes: asistenciaHoyData.filter((a) => a.estadoAsistencia === 'Presente').length,
    ausentes: asistenciaHoyData.filter((a) => a.estadoAsistencia === 'Ausente').length,
    permisos: asistenciaHoyData.filter((a) => a.estadoAsistencia === 'Permiso').length,
    pendientes: asistenciaHoyData.filter((a) => a.estadoAsistencia === 'Pendiente').length,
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
        <div className="grid grid-cols-2" style={{ gap: '16px', marginBottom: '24px' }}>
          <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
            <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
              Personal Activo
            </p>
            <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-success">
              {estadisticas.activos}
            </p>
          </div>
          <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
            <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
              Total Empleados
            </p>
            <p style={{ fontSize: '28px', fontWeight: 500 }}>{estadisticas.total}</p>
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
            <div className="flex items-center" style={{ gap: '16px' }}>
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
                  <option>Todos</option>
                  <option>Mañana</option>
                  <option>Tarde</option>
                  <option>Noche</option>
                </select>
              </div>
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

            <div className="bg-muted/30" style={{ padding: '12px', borderRadius: '8px', marginBottom: '16px' }}>
              <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                Cargo
              </p>
              <p style={{ fontSize: '14px', fontWeight: 500 }}>{persona.cargo}</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
              <div className="flex items-center text-muted-foreground" style={{ gap: '8px', fontSize: '14px' }}>
                <Phone className="w-4 h-4" />
                <span>{persona.telefono}</span>
              </div>
              <div className="flex items-center text-muted-foreground" style={{ gap: '8px', fontSize: '14px' }}>
                <Mail className="w-4 h-4" />
                <span className="truncate">{persona.email}</span>
              </div>
            </div>

            <div className="border-t border-border" style={{ paddingTop: '12px', marginBottom: '16px' }}>
              <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                Turno
              </p>
              <p style={{ fontSize: '14px' }}>{persona.turno}</p>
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
          <div className="bg-card border border-border" style={{ width: '700px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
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
                  Estado
                </p>
                <Badge variant={getEstadoBadgeVariant(selectedPersonal.estado)}>{selectedPersonal.estado}</Badge>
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
    </div>
  );
}
