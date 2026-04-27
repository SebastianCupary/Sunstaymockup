import { useState } from 'react';
import { Search, Plus, Eye, Edit, X, Phone, Mail, MapPin } from 'lucide-react';
import Badge from './Badge';

const huespedesData = [
  {
    id: 'H-001',
    nombre: 'Juan Pérez',
    email: 'juan.perez@email.com',
    telefono: '+591 7123-4567',
    documento: 'CI 1234567 SC',
    ciudad: 'Santa Cruz, Bolivia',
    totalReservas: 5,
    ultimaVisita: '2026-04-21',
    estado: 'Activo',
    historial: [
      { fecha: '2026-04-21', habitacion: '101', noches: 2, total: 'Bs 800' },
      { fecha: '2026-03-15', habitacion: '205', noches: 3, total: 'Bs 1,500' },
      { fecha: '2026-02-10', habitacion: '101', noches: 1, total: 'Bs 400' },
    ],
  },
  {
    id: 'H-002',
    nombre: 'María García',
    email: 'maria.garcia@email.com',
    telefono: '+591 7234-5678',
    documento: 'CI 2345678 LP',
    ciudad: 'La Paz, Bolivia',
    totalReservas: 3,
    ultimaVisita: '2026-04-21',
    estado: 'Activo',
    historial: [
      { fecha: '2026-04-21', habitacion: '205', noches: 4, total: 'Bs 2,000' },
      { fecha: '2026-01-20', habitacion: '112', noches: 2, total: 'Bs 800' },
    ],
  },
  {
    id: 'H-003',
    nombre: 'Carlos Rodríguez',
    email: 'carlos.rodriguez@email.com',
    telefono: '+591 7345-6789',
    documento: 'CI 3456789 CB',
    ciudad: 'Cochabamba, Bolivia',
    totalReservas: 8,
    ultimaVisita: '2026-04-22',
    estado: 'VIP',
    historial: [
      { fecha: '2026-04-22', habitacion: '308', noches: 2, total: 'Bs 1,600' },
      { fecha: '2026-03-10', habitacion: '401', noches: 5, total: 'Bs 4,000' },
    ],
  },
  {
    id: 'H-004',
    nombre: 'Ana Martínez',
    email: 'ana.martinez@email.com',
    telefono: '+591 7456-7890',
    documento: 'CI 4567890 TJ',
    ciudad: 'Tarija, Bolivia',
    totalReservas: 2,
    ultimaVisita: '2026-04-21',
    estado: 'Activo',
    historial: [{ fecha: '2026-04-21', habitacion: '112', noches: 1, total: 'Bs 400' }],
  },
  {
    id: 'H-005',
    nombre: 'Pedro Sánchez',
    email: 'pedro.sanchez@email.com',
    telefono: '+591 7567-8901',
    documento: 'CI 5678901 OR',
    ciudad: 'Oruro, Bolivia',
    totalReservas: 1,
    ultimaVisita: '2026-04-23',
    estado: 'Nuevo',
    historial: [],
  },
];

export default function Huespedes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedHuesped, setSelectedHuesped] = useState<typeof huespedesData[0] | null>(null);

  const filteredHuespedes = huespedesData.filter(
    (huesped) =>
      huesped.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      huesped.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      huesped.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getEstadoBadgeVariant = (estado: string) => {
    switch (estado) {
      case 'VIP':
        return 'accent' as const;
      case 'Activo':
        return 'success' as const;
      case 'Nuevo':
        return 'info' as const;
      default:
        return 'default' as const;
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-background" style={{ padding: '32px' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Gestión de Huéspedes</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Administra la información de los huéspedes
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
          style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
        >
          <Plus className="w-4 h-4" />
          Registrar Huésped
        </button>
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar por nombre, email o ID..."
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

      <div className="grid grid-cols-3" style={{ gap: '24px', marginBottom: '24px' }}>
        {filteredHuespedes.map((huesped) => (
          <div key={huesped.id} className="bg-card border border-border hover:border-primary/50 transition-colors" style={{ padding: '24px', borderRadius: '12px' }}>
            <div className="flex items-start justify-between" style={{ marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '4px' }}>{huesped.nombre}</h3>
                <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
                  {huesped.id}
                </p>
              </div>
              <Badge variant={getEstadoBadgeVariant(huesped.estado)}>{huesped.estado}</Badge>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
              <div className="flex items-center text-muted-foreground" style={{ gap: '8px', fontSize: '14px' }}>
                <Mail className="w-4 h-4" />
                <span className="truncate">{huesped.email}</span>
              </div>
              <div className="flex items-center text-muted-foreground" style={{ gap: '8px', fontSize: '14px' }}>
                <Phone className="w-4 h-4" />
                <span>{huesped.telefono}</span>
              </div>
              <div className="flex items-center text-muted-foreground" style={{ gap: '8px', fontSize: '14px' }}>
                <MapPin className="w-4 h-4" />
                <span className="truncate">{huesped.ciudad}</span>
              </div>
            </div>

            <div className="border-t border-border" style={{ paddingTop: '16px', marginBottom: '16px' }}>
              <div className="grid grid-cols-2" style={{ gap: '12px' }}>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                    Total Reservas
                  </p>
                  <p style={{ fontSize: '16px', fontWeight: 500 }}>{huesped.totalReservas}</p>
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                    Última Visita
                  </p>
                  <p style={{ fontSize: '14px' }}>{huesped.ultimaVisita}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center" style={{ gap: '8px' }}>
              <button
                onClick={() => setSelectedHuesped(huesped)}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center justify-center"
                style={{ gap: '6px', padding: '8px 12px', borderRadius: '8px', fontSize: '14px' }}
              >
                <Eye className="w-4 h-4" />
                Ver Detalle
              </button>
              <button className="p-2 hover:bg-muted rounded-lg transition-colors" title="Editar">
                <Edit className="w-4 h-4 text-foreground" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Registrar Huésped</h3>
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
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Email</label>
                  <input type="email" placeholder="correo@ejemplo.com" className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Teléfono</label>
                  <input type="tel" placeholder="+591 7123-4567" className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Documento de Identidad</label>
                <input type="text" placeholder="CI 1234567 SC" className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Ciudad de Origen</label>
                <input type="text" placeholder="Santa Cruz, Bolivia" className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }} />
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

      {selectedHuesped && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '800px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <div className="flex items-center" style={{ gap: '16px' }}>
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center" style={{ fontSize: '24px', fontWeight: 500 }}>
                  {selectedHuesped.nombre.charAt(0)}
                </div>
                <div>
                  <h3 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '4px' }}>{selectedHuesped.nombre}</h3>
                  <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                    {selectedHuesped.id}
                  </p>
                </div>
              </div>
              <button onClick={() => setSelectedHuesped(null)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2" style={{ gap: '24px', marginBottom: '32px' }}>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Email
                </p>
                <p style={{ fontSize: '14px' }}>{selectedHuesped.email}</p>
              </div>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Teléfono
                </p>
                <p style={{ fontSize: '14px' }}>{selectedHuesped.telefono}</p>
              </div>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Documento
                </p>
                <p style={{ fontSize: '14px' }}>{selectedHuesped.documento}</p>
              </div>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Ciudad
                </p>
                <p style={{ fontSize: '14px' }}>{selectedHuesped.ciudad}</p>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Historial de Estadías</h4>
              {selectedHuesped.historial.length > 0 ? (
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
                      {selectedHuesped.historial.map((estadía, index) => (
                        <tr key={index} className="border-b border-border last:border-0">
                          <td style={{ padding: '12px 16px', fontSize: '14px' }}>{estadía.fecha}</td>
                          <td style={{ padding: '12px 16px', fontSize: '14px' }}>{estadía.habitacion}</td>
                          <td style={{ padding: '12px 16px', fontSize: '14px' }}>{estadía.noches}</td>
                          <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: 500 }}>{estadía.total}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="bg-muted/30 text-center" style={{ padding: '32px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                    No hay historial de estadías
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end" style={{ gap: '12px' }}>
              <button className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                Editar Información
              </button>
              <button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                Nueva Reserva
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
