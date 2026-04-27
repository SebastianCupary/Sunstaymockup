import { useState } from 'react';
import { Plus, X, Calendar as CalendarIcon } from 'lucide-react';
import Badge from './Badge';

const areasData = [
  { id: 'AREA-001', nombre: 'Piscina Principal', capacidad: 25, disponible: true, imagen: '🏊' },
  { id: 'AREA-002', nombre: 'Salón de Reuniones A', capacidad: 30, disponible: true, imagen: '🏢' },
  { id: 'AREA-003', nombre: 'Salón de Reuniones B', capacidad: 15, disponible: false, imagen: '🏢' },
  { id: 'AREA-004', nombre: 'Gimnasio', capacidad: 10, disponible: true, imagen: '💪' },
];

const reservasAreasData = [
  {
    id: 'RAC-001',
    area: 'Piscina Principal',
    fecha: '2026-04-21',
    horaInicio: '10:00',
    horaFin: '12:00',
    responsable: 'Juan Pérez',
    personas: 15,
    estado: 'Confirmada',
  },
  {
    id: 'RAC-002',
    area: 'Salón de Reuniones A',
    fecha: '2026-04-21',
    horaInicio: '14:00',
    horaFin: '17:00',
    responsable: 'María García',
    personas: 25,
    estado: 'Confirmada',
  },
  {
    id: 'RAC-003',
    area: 'Salón de Reuniones B',
    fecha: '2026-04-21',
    horaInicio: '09:00',
    horaFin: '18:00',
    responsable: 'Carlos Rodríguez',
    personas: 12,
    estado: 'En Uso',
  },
  {
    id: 'RAC-004',
    area: 'Gimnasio',
    fecha: '2026-04-22',
    horaInicio: '06:00',
    horaFin: '08:00',
    responsable: 'Ana Martínez',
    personas: 5,
    estado: 'Confirmada',
  },
  {
    id: 'RAC-005',
    area: 'Piscina Principal',
    fecha: '2026-04-22',
    horaInicio: '15:00',
    horaFin: '17:00',
    responsable: 'Pedro Sánchez',
    personas: 20,
    estado: 'Pendiente',
  },
];

export default function AreasComunes() {
  const [showModal, setShowModal] = useState(false);
  const [selectedArea, setSelectedArea] = useState<typeof areasData[0] | null>(null);

  const getEstadoBadgeVariant = (estado: string) => {
    switch (estado) {
      case 'Confirmada':
        return 'success';
      case 'En Uso':
        return 'info';
      case 'Pendiente':
        return 'warning';
      default:
        return 'default';
    }
  };

  const reservasHoy = reservasAreasData.filter((r) => r.fecha === '2026-04-21');

  return (
    <div className="flex-1 overflow-auto bg-background" style={{ padding: '32px' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Áreas Comunes</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Gestión de reservas de espacios comunes
          </p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center" style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
          <Plus className="w-4 h-4" />
          Nueva Reserva
        </button>
      </div>

      <div className="grid grid-cols-4" style={{ gap: '24px', marginBottom: '32px' }}>
        {areasData.map((area) => (
          <div key={area.id} className="bg-card border border-border hover:border-primary/50 transition-colors cursor-pointer" style={{ padding: '24px', borderRadius: '12px' }} onClick={() => setSelectedArea(area)}>
            <div className="flex items-center justify-center" style={{ fontSize: '48px', marginBottom: '16px' }}>
              {area.imagen}
            </div>
            <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px', textAlign: 'center' }}>{area.nombre}</h3>
            <p className="text-muted-foreground text-center" style={{ fontSize: '12px', marginBottom: '12px' }}>
              Capacidad: {area.capacidad} personas
            </p>
            <div className="flex justify-center">
              <Badge variant={area.disponible ? 'success' : 'error'}>{area.disponible ? 'Disponible' : 'Ocupada'}</Badge>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <div className="flex items-center" style={{ gap: '12px', marginBottom: '20px' }}>
          <CalendarIcon className="w-5 h-5 text-primary" />
          <h3 style={{ fontSize: '16px', fontWeight: 500, margin: 0 }}>Reservas de Hoy</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  ID
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Área
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Horario
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Responsable
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Personas
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Estado
                </th>
              </tr>
            </thead>
            <tbody>
              {reservasHoy.map((reserva) => (
                <tr key={reserva.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500 }}>{reserva.id}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.area}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>
                    {reserva.horaInicio} - {reserva.horaFin}
                  </td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.responsable}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.personas}</td>
                  <td style={{ padding: '16px' }}>
                    <Badge variant={getEstadoBadgeVariant(reserva.estado)}>{reserva.estado}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '20px' }}>Todas las Reservas</h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  ID
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Área
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Fecha
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Horario
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Responsable
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Personas
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Estado
                </th>
              </tr>
            </thead>
            <tbody>
              {reservasAreasData.map((reserva) => (
                <tr key={reserva.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500 }}>{reserva.id}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.area}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.fecha}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>
                    {reserva.horaInicio} - {reserva.horaFin}
                  </td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.responsable}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.personas}</td>
                  <td style={{ padding: '16px' }}>
                    <Badge variant={getEstadoBadgeVariant(reserva.estado)}>{reserva.estado}</Badge>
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
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Nueva Reserva de Área Común</h3>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Área</label>
                <select className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  {areasData.map((area) => (
                    <option key={area.id}>{area.nombre}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Fecha</label>
                <input type="date" className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }} />
              </div>

              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Hora Inicio</label>
                  <input type="time" className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Hora Fin</label>
                  <input type="time" className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Responsable</label>
                <input type="text" placeholder="Nombre del responsable" className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Número de Personas</label>
                <input type="number" placeholder="0" className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }} />
              </div>

              <div className="flex items-center justify-end" style={{ gap: '12px', marginTop: '8px' }}>
                <button onClick={() => setShowModal(false)} className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                  Cancelar
                </button>
                <button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                  Crear Reserva
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedArea && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>{selectedArea.nombre}</h3>
              <button onClick={() => setSelectedArea(null)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-center" style={{ fontSize: '80px', marginBottom: '24px' }}>
              {selectedArea.imagen}
            </div>

            <div className="grid grid-cols-2" style={{ gap: '16px', marginBottom: '24px' }}>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Capacidad
                </p>
                <p style={{ fontSize: '16px', fontWeight: 500 }}>{selectedArea.capacidad} personas</p>
              </div>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Estado Actual
                </p>
                <Badge variant={selectedArea.disponible ? 'success' : 'error'}>{selectedArea.disponible ? 'Disponible' : 'Ocupada'}</Badge>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Próximas Reservas</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {reservasAreasData
                  .filter((r) => r.area === selectedArea.nombre)
                  .map((reserva) => (
                    <div key={reserva.id} className="bg-muted/30" style={{ padding: '12px 16px', borderRadius: '8px' }}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>
                            {reserva.fecha} | {reserva.horaInicio} - {reserva.horaFin}
                          </p>
                          <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
                            {reserva.responsable} - {reserva.personas} personas
                          </p>
                        </div>
                        <Badge variant={getEstadoBadgeVariant(reserva.estado)}>{reserva.estado}</Badge>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="flex items-center justify-end">
              <button onClick={() => setShowModal(true)} className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                Nueva Reserva
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
