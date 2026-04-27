import { useState } from 'react';
import { Search, Filter, Plus, Eye, Edit, X, CheckCircle } from 'lucide-react';
import Badge from './Badge';

const reservasData = [
  {
    id: 'RES-001',
    titular: 'Juan Pérez',
    huespedes: ['Juan Pérez'],
    habitaciones: ['101'],
    tipo: 'Simple',
    checkin: '2026-04-21',
    checkout: '2026-04-23',
    noches: 2,
    total: 'Bs 800',
    estado: 'Confirmada',
    canal: 'Directo',
  },
  {
    id: 'RES-002',
    titular: 'María García',
    huespedes: ['María García', 'Pedro García'],
    habitaciones: ['205'],
    tipo: 'Doble',
    checkin: '2026-04-21',
    checkout: '2026-04-25',
    noches: 4,
    total: 'Bs 2,000',
    estado: 'Check-in',
    canal: 'Booking',
  },
  {
    id: 'RES-003',
    titular: 'Carlos Rodríguez',
    huespedes: ['Carlos Rodríguez', 'Andrea Rodríguez', 'Luis Rodríguez'],
    habitaciones: ['308', '309'],
    tipo: 'Suite',
    checkin: '2026-04-22',
    checkout: '2026-04-24',
    noches: 2,
    total: 'Bs 3,200',
    estado: 'Pendiente',
    canal: 'Airbnb',
  },
  {
    id: 'RES-004',
    titular: 'Ana Martínez',
    huespedes: ['Ana Martínez'],
    habitaciones: ['112'],
    tipo: 'Simple',
    checkin: '2026-04-21',
    checkout: '2026-04-22',
    noches: 1,
    total: 'Bs 400',
    estado: 'Confirmada',
    canal: 'Directo',
  },
  {
    id: 'RES-005',
    titular: 'Pedro Sánchez',
    huespedes: ['Pedro Sánchez', 'Laura Sánchez'],
    habitaciones: ['-'],
    tipo: 'Doble',
    checkin: '2026-04-23',
    checkout: '2026-04-26',
    noches: 3,
    total: 'Bs 1,500',
    estado: 'Pendiente',
    canal: 'Teléfono',
  },
  {
    id: 'RES-006',
    titular: 'Laura Fernández',
    huespedes: ['Laura Fernández'],
    habitaciones: ['401'],
    tipo: 'Suite',
    checkin: '2026-04-20',
    checkout: '2026-04-21',
    noches: 1,
    total: 'Bs 800',
    estado: 'Check-out',
    canal: 'Directo',
  },
  {
    id: 'RES-007',
    titular: 'Diego López',
    huespedes: ['Diego López'],
    habitaciones: ['-'],
    tipo: 'Doble',
    checkin: '2026-04-25',
    checkout: '2026-04-28',
    noches: 3,
    total: 'Bs 1,500',
    estado: 'Cancelada',
    canal: 'Booking',
  },
  {
    id: 'RES-008',
    titular: 'Carmen Ruiz',
    huespedes: ['Carmen Ruiz', 'José Ruiz'],
    habitaciones: ['203'],
    tipo: 'Doble',
    checkin: '2026-04-21',
    checkout: '2026-04-24',
    noches: 3,
    total: 'Bs 1,500',
    estado: 'Check-in',
    canal: 'Airbnb',
  },
];

export default function Reservas() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('Todos');
  const [showModal, setShowModal] = useState(false);
  const [selectedReserva, setSelectedReserva] = useState<typeof reservasData[0] | null>(null);

  const filteredReservas = reservasData.filter((reserva) => {
    const matchesSearch =
      reserva.titular.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reserva.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reserva.huespedes.some((h) => h.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = filterEstado === 'Todos' || reserva.estado === filterEstado;
    return matchesSearch && matchesFilter;
  });

  const getEstadoBadgeVariant = (estado: string) => {
    switch (estado) {
      case 'Confirmada':
        return 'success';
      case 'Check-in':
        return 'info';
      case 'Pendiente':
        return 'warning';
      case 'Cancelada':
        return 'error';
      case 'Check-out':
        return 'default';
      default:
        return 'default';
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-background" style={{ padding: '32px' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Gestión de Reservas</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Administra todas las reservas del hotel
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
          style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
        >
          <Plus className="w-4 h-4" />
          Nueva Reserva
        </button>
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <div className="flex items-center" style={{ gap: '16px' }}>
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar por nombre de huésped o ID de reserva..."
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
            <select
              value={filterEstado}
              onChange={(e) => setFilterEstado(e.target.value)}
              className="bg-input-background border border-border text-foreground"
              style={{
                padding: '10px 16px',
                borderRadius: '10px',
                fontSize: '14px',
                minWidth: '160px',
              }}
            >
              <option>Todos</option>
              <option>Pendiente</option>
              <option>Confirmada</option>
              <option>Check-in</option>
              <option>Check-out</option>
              <option>Cancelada</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  ID
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Titular
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Habitación
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Tipo
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Check-in
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Check-out
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Noches
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Total
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Estado
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredReservas.map((reserva) => (
                <tr key={reserva.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500 }}>{reserva.id}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>
                    <div>
                      <p style={{ marginBottom: '2px' }}>{reserva.titular}</p>
                      {reserva.huespedes.length > 1 && (
                        <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
                          +{reserva.huespedes.length - 1} huésped{reserva.huespedes.length - 1 > 1 ? 'es' : ''}
                        </p>
                      )}
                    </div>
                  </td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.habitaciones.join(', ')}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.tipo}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.checkin}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.checkout}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.noches}</td>
                  <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500 }}>{reserva.total}</td>
                  <td style={{ padding: '16px' }}>
                    <Badge variant={getEstadoBadgeVariant(reserva.estado)}>{reserva.estado}</Badge>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <div className="flex items-center" style={{ gap: '8px' }}>
                      <button
                        onClick={() => setSelectedReserva(reserva)}
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                        title="Ver detalle"
                      >
                        <Eye className="w-4 h-4 text-foreground" />
                      </button>
                      <button className="p-2 hover:bg-muted rounded-lg transition-colors" title="Editar">
                        <Edit className="w-4 h-4 text-foreground" />
                      </button>
                      {reserva.estado === 'Confirmada' && (
                        <button className="p-2 hover:bg-success/10 rounded-lg transition-colors" title="Check-in">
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
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Nueva Reserva</h3>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Huésped</label>
                <input
                  type="text"
                  placeholder="Nombre del huésped"
                  className="w-full bg-input-background border border-border"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                />
              </div>

              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Check-in</label>
                  <input
                    type="date"
                    className="w-full bg-input-background border border-border"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Check-out</label>
                  <input
                    type="date"
                    className="w-full bg-input-background border border-border"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Tipo de Habitación</label>
                <select className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  <option>Simple</option>
                  <option>Doble</option>
                  <option>Suite</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Canal de Reserva</label>
                <select className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  <option>Directo</option>
                  <option>Booking</option>
                  <option>Airbnb</option>
                  <option>Teléfono</option>
                  <option>Email</option>
                </select>
              </div>

              <div className="flex items-center justify-end" style={{ gap: '12px', marginTop: '8px' }}>
                <button
                  onClick={() => setShowModal(false)}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Cancelar
                </button>
                <button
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

      {selectedReserva && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Detalle de Reserva</h3>
              <button onClick={() => setSelectedReserva(null)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                    ID de Reserva
                  </p>
                  <p style={{ fontSize: '16px', fontWeight: 500 }}>{selectedReserva.id}</p>
                </div>
                <Badge variant={getEstadoBadgeVariant(selectedReserva.estado)}>{selectedReserva.estado}</Badge>
              </div>

              <div className="bg-primary/10 border border-primary/20" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Titular de la Reserva
                </p>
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
                <div className="flex flex-wrap" style={{ gap: '8px' }}>
                  {selectedReserva.habitaciones.map((hab, index) => (
                    <div key={index} className="bg-accent/10 text-accent border border-accent/20" style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: 500 }}>
                      {hab === '-' ? 'Pendiente asignación' : `Hab. ${hab}`}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                    Tipo
                  </p>
                  <p style={{ fontSize: '14px' }}>{selectedReserva.tipo}</p>
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                    Canal
                  </p>
                  <p style={{ fontSize: '14px' }}>{selectedReserva.canal}</p>
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                    Check-in
                  </p>
                  <p style={{ fontSize: '14px' }}>{selectedReserva.checkin}</p>
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                    Check-out
                  </p>
                  <p style={{ fontSize: '14px' }}>{selectedReserva.checkout}</p>
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                    Noches
                  </p>
                  <p style={{ fontSize: '14px' }}>{selectedReserva.noches}</p>
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                    Total
                  </p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedReserva.total}</p>
                </div>
              </div>

              <div className="flex items-center" style={{ gap: '12px', marginTop: '8px' }}>
                <button
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Editar
                </button>
                {selectedReserva.estado === 'Pendiente' && (
                  <button
                    className="flex-1 bg-success text-success-foreground hover:bg-success/90 transition-colors"
                    style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                  >
                    Confirmar
                  </button>
                )}
                {selectedReserva.estado === 'Confirmada' && (
                  <button
                    className="flex-1 bg-info text-info-foreground hover:bg-info/90 transition-colors"
                    style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                  >
                    Check-in
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
