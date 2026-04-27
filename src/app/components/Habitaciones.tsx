import { useState } from 'react';
import { Bed, Filter, Eye, X } from 'lucide-react';
import Badge from './Badge';

const habitacionesData = [
  { numero: '101', tipo: 'Simple', piso: 1, estado: 'Disponible', huesped: null, precio: 'Bs 400/noche', caracteristicas: ['1 cama', 'Baño privado', 'TV'] },
  { numero: '102', tipo: 'Simple', piso: 1, estado: 'Ocupada', huesped: 'Juan Pérez', precio: 'Bs 400/noche', caracteristicas: ['1 cama', 'Baño privado', 'TV'] },
  { numero: '103', tipo: 'Simple', piso: 1, estado: 'Limpieza', huesped: null, precio: 'Bs 400/noche', caracteristicas: ['1 cama', 'Baño privado', 'TV'] },
  { numero: '112', tipo: 'Simple', piso: 1, estado: 'Ocupada', huesped: 'Ana Martínez', precio: 'Bs 400/noche', caracteristicas: ['1 cama', 'Baño privado', 'TV'] },
  { numero: '203', tipo: 'Doble', piso: 2, estado: 'Ocupada', huesped: 'Carmen Ruiz', precio: 'Bs 500/noche', caracteristicas: ['2 camas', 'Baño privado', 'TV', 'Wi-Fi'] },
  { numero: '204', tipo: 'Doble', piso: 2, estado: 'Mantenimiento', huesped: null, precio: 'Bs 500/noche', caracteristicas: ['2 camas', 'Baño privado', 'TV', 'Wi-Fi'] },
  { numero: '205', tipo: 'Doble', piso: 2, estado: 'Ocupada', huesped: 'María García', precio: 'Bs 500/noche', caracteristicas: ['2 camas', 'Baño privado', 'TV', 'Wi-Fi'] },
  { numero: '206', tipo: 'Doble', piso: 2, estado: 'Disponible', huesped: null, precio: 'Bs 500/noche', caracteristicas: ['2 camas', 'Baño privado', 'TV', 'Wi-Fi'] },
  { numero: '207', tipo: 'Doble', piso: 2, estado: 'Reservada', huesped: 'Pedro Sánchez', precio: 'Bs 500/noche', caracteristicas: ['2 camas', 'Baño privado', 'TV', 'Wi-Fi'] },
  { numero: '308', tipo: 'Suite', piso: 3, estado: 'Ocupada', huesped: 'Carlos Rodríguez', precio: 'Bs 800/noche', caracteristicas: ['Cama king', 'Baño privado', 'TV', 'Wi-Fi', 'Minibar', 'Sala'] },
  { numero: '401', tipo: 'Suite', piso: 4, estado: 'Disponible', huesped: null, precio: 'Bs 800/noche', caracteristicas: ['Cama king', 'Baño privado', 'TV', 'Wi-Fi', 'Minibar', 'Sala'] },
  { numero: '402', tipo: 'Suite', piso: 4, estado: 'Limpieza', huesped: null, precio: 'Bs 800/noche', caracteristicas: ['Cama king', 'Baño privado', 'TV', 'Wi-Fi', 'Minibar', 'Sala'] },
];

export default function Habitaciones() {
  const [filterEstado, setFilterEstado] = useState('Todos');
  const [filterTipo, setFilterTipo] = useState('Todos');
  const [selectedHabitacion, setSelectedHabitacion] = useState<typeof habitacionesData[0] | null>(null);

  const filteredHabitaciones = habitacionesData.filter((habitacion) => {
    const matchesEstado = filterEstado === 'Todos' || habitacion.estado === filterEstado;
    const matchesTipo = filterTipo === 'Todos' || habitacion.tipo === filterTipo;
    return matchesEstado && matchesTipo;
  });

  const getEstadoBadgeVariant = (estado: string) => {
    switch (estado) {
      case 'Disponible':
        return 'success';
      case 'Ocupada':
        return 'info';
      case 'Limpieza':
        return 'warning';
      case 'Mantenimiento':
        return 'error';
      case 'Reservada':
        return 'default';
      default:
        return 'default';
    }
  };

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'Disponible':
        return 'border-success';
      case 'Ocupada':
        return 'border-info';
      case 'Limpieza':
        return 'border-warning';
      case 'Mantenimiento':
        return 'border-destructive';
      case 'Reservada':
        return 'border-muted-foreground';
      default:
        return 'border-border';
    }
  };

  const estadisticas = {
    disponibles: habitacionesData.filter((h) => h.estado === 'Disponible').length,
    ocupadas: habitacionesData.filter((h) => h.estado === 'Ocupada').length,
    limpieza: habitacionesData.filter((h) => h.estado === 'Limpieza').length,
    mantenimiento: habitacionesData.filter((h) => h.estado === 'Mantenimiento').length,
  };

  return (
    <div className="flex-1 overflow-auto bg-background" style={{ padding: '32px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Gestión de Habitaciones</h2>
        <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
          Estado y disponibilidad de habitaciones
        </p>
      </div>

      <div className="grid grid-cols-4" style={{ gap: '16px', marginBottom: '24px' }}>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            Disponibles
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-success">
            {estadisticas.disponibles}
          </p>
        </div>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            Ocupadas
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-info">
            {estadisticas.ocupadas}
          </p>
        </div>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            En Limpieza
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-warning">
            {estadisticas.limpieza}
          </p>
        </div>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            Mantenimiento
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-destructive">
            {estadisticas.mantenimiento}
          </p>
        </div>
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <div className="flex items-center" style={{ gap: '16px' }}>
          <Filter className="w-4 h-4 text-muted-foreground" />

          <select value={filterEstado} onChange={(e) => setFilterEstado(e.target.value)} className="bg-input-background border border-border text-foreground" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
            <option>Todos</option>
            <option>Disponible</option>
            <option>Ocupada</option>
            <option>Limpieza</option>
            <option>Mantenimiento</option>
            <option>Reservada</option>
          </select>

          <select value={filterTipo} onChange={(e) => setFilterTipo(e.target.value)} className="bg-input-background border border-border text-foreground" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
            <option>Todos</option>
            <option>Simple</option>
            <option>Doble</option>
            <option>Suite</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-4" style={{ gap: '20px' }}>
        {filteredHabitaciones.map((habitacion) => (
          <div key={habitacion.numero} className={`bg-card border-2 hover:shadow-lg transition-all cursor-pointer ${getEstadoColor(habitacion.estado)}`} style={{ padding: '20px', borderRadius: '12px' }} onClick={() => setSelectedHabitacion(habitacion)}>
            <div className="flex items-start justify-between" style={{ marginBottom: '12px' }}>
              <div className="flex items-center" style={{ gap: '12px' }}>
                <div className="bg-primary/10 text-primary flex items-center justify-center" style={{ width: '40px', height: '40px', borderRadius: '8px' }}>
                  <Bed className="w-5 h-5" />
                </div>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: 500, marginBottom: '2px' }}>{habitacion.numero}</h3>
                  <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
                    {habitacion.tipo}
                  </p>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '12px' }}>
              <Badge variant={getEstadoBadgeVariant(habitacion.estado)}>{habitacion.estado}</Badge>
            </div>

            {habitacion.huesped && (
              <div className="bg-muted/30" style={{ padding: '8px 12px', borderRadius: '8px', marginBottom: '12px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '11px', marginBottom: '2px' }}>
                  Huésped
                </p>
                <p style={{ fontSize: '13px', fontWeight: 500 }}>{habitacion.huesped}</p>
              </div>
            )}

            <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
              {habitacion.precio}
            </p>
          </div>
        ))}
      </div>

      {selectedHabitacion && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <div className="flex items-center" style={{ gap: '16px' }}>
                <div className="bg-primary text-primary-foreground flex items-center justify-center" style={{ width: '56px', height: '56px', borderRadius: '12px' }}>
                  <Bed className="w-7 h-7" />
                </div>
                <div>
                  <h3 style={{ fontSize: '24px', fontWeight: 500, marginBottom: '4px' }}>Habitación {selectedHabitacion.numero}</h3>
                  <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                    {selectedHabitacion.tipo} - Piso {selectedHabitacion.piso}
                  </p>
                </div>
              </div>
              <button onClick={() => setSelectedHabitacion(null)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <Badge variant={getEstadoBadgeVariant(selectedHabitacion.estado)}>{selectedHabitacion.estado}</Badge>
            </div>

            <div className="grid grid-cols-2" style={{ gap: '16px', marginBottom: '24px' }}>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Tipo
                </p>
                <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedHabitacion.tipo}</p>
              </div>
              <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Precio
                </p>
                <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedHabitacion.precio}</p>
              </div>
            </div>

            {selectedHabitacion.huesped && (
              <div className="bg-primary/10 border border-primary/20" style={{ padding: '16px', borderRadius: '10px', marginBottom: '24px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
                  Huésped Actual
                </p>
                <p style={{ fontSize: '16px', fontWeight: 500 }}>{selectedHabitacion.huesped}</p>
              </div>
            )}

            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Características</h4>
              <div className="flex flex-wrap" style={{ gap: '8px' }}>
                {selectedHabitacion.caracteristicas.map((carac, index) => (
                  <span key={index} className="bg-muted text-foreground" style={{ padding: '6px 12px', borderRadius: '6px', fontSize: '12px' }}>
                    {carac}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center" style={{ gap: '12px' }}>
              {selectedHabitacion.estado === 'Disponible' && (
                <button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                  Asignar Reserva
                </button>
              )}
              {selectedHabitacion.estado === 'Limpieza' && (
                <button className="flex-1 bg-success text-success-foreground hover:bg-success/90 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                  Marcar como Disponible
                </button>
              )}
              {selectedHabitacion.estado === 'Ocupada' && (
                <button className="flex-1 bg-warning text-warning-foreground hover:bg-warning/90 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                  Check-out
                </button>
              )}
              <button className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                Editar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
