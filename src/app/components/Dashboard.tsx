import { Calendar, DollarSign, Bed, Users, AlertCircle, TrendingUp, UserCheck } from 'lucide-react';
import KPICard from './KPICard';
import Badge from './Badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const kpiData = [
  { title: 'Reservas Activas', value: '24', icon: Calendar, trend: { value: '12%', isPositive: true }, variant: 'primary' as const },
  { title: 'Check-ins Hoy', value: '8', icon: Users, variant: 'default' as const },
  { title: 'Habitaciones Disponibles', value: '12', icon: Bed, variant: 'default' as const },
  { title: 'Personal Presente', value: '4/7', icon: UserCheck, variant: 'default' as const },
  { title: 'Ingresos del Mes', value: 'Bs 45,320', icon: DollarSign, trend: { value: '8%', isPositive: true }, variant: 'accent' as const },
];

const chartData = [
  { mes: 'Ene', ocupacion: 65, ingresos: 32000 },
  { mes: 'Feb', ocupacion: 72, ingresos: 38000 },
  { mes: 'Mar', ocupacion: 68, ingresos: 35000 },
  { mes: 'Abr', ocupacion: 82, ingresos: 45320 },
];

const recentReservations = [
  { id: 'RES-001', titular: 'Juan Pérez', huespedes: 1, habitacion: '101', checkin: '21/04/2026', checkout: '23/04/2026', estado: 'Confirmada' },
  { id: 'RES-002', titular: 'María García', huespedes: 2, habitacion: '205', checkin: '21/04/2026', checkout: '25/04/2026', estado: 'Check-in' },
  { id: 'RES-003', titular: 'Carlos Rodríguez', huespedes: 3, habitacion: '308, 309', checkin: '22/04/2026', checkout: '24/04/2026', estado: 'Pendiente' },
  { id: 'RES-004', titular: 'Ana Martínez', huespedes: 1, habitacion: '112', checkin: '21/04/2026', checkout: '22/04/2026', estado: 'Confirmada' },
];

const alerts = [
  { id: 1, tipo: 'Inventario', mensaje: 'Stock bajo en productos de limpieza', nivel: 'warning' as const },
  { id: 2, tipo: 'Mantenimiento', mensaje: 'Habitación 204 requiere mantenimiento', nivel: 'error' as const },
  { id: 3, tipo: 'Pagos', mensaje: '3 pagos pendientes de confirmación', nivel: 'info' as const },
  { id: 4, tipo: 'Personal', mensaje: '1 empleado con permiso médico hoy', nivel: 'info' as const },
];

export default function Dashboard() {
  return (
    <div className="flex-1 overflow-auto bg-background" style={{ padding: '32px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Resumen Operativo</h2>
        <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
          Vista general del estado del hotel - Martes, 21 de Abril 2026
        </p>
      </div>

      <div className="grid grid-cols-5" style={{ gap: '20px', marginBottom: '32px' }}>
        {kpiData.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      {alerts.length > 0 && (
        <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '32px' }}>
          <div className="flex items-center" style={{ gap: '8px', marginBottom: '16px' }}>
            <AlertCircle className="w-5 h-5 text-warning" />
            <h3 style={{ fontSize: '16px', fontWeight: 500, margin: 0 }}>Alertas Operativas</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-start justify-between bg-muted/30" style={{ padding: '12px 16px', borderRadius: '8px' }}>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>{alert.tipo}</p>
                  <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
                    {alert.mensaje}
                  </p>
                </div>
                <Badge variant={alert.nivel}>{alert.nivel === 'warning' ? 'Advertencia' : alert.nivel === 'error' ? 'Urgente' : 'Info'}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2" style={{ gap: '24px', marginBottom: '32px' }}>
        <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 500, margin: 0 }}>Ocupación e Ingresos</h3>
            <TrendingUp className="w-5 h-5 text-success" />
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e4e8" />
              <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="ocupacion" fill="#0d4c6f" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Estado de Habitaciones</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { estado: 'Disponibles', cantidad: 12, color: 'bg-success' },
              { estado: 'Ocupadas', cantidad: 18, color: 'bg-primary' },
              { estado: 'En Limpieza', cantidad: 4, color: 'bg-warning' },
              { estado: 'Mantenimiento', cantidad: 2, color: 'bg-destructive' },
            ].map((item) => (
              <div key={item.estado}>
                <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '14px' }}>{item.estado}</span>
                  <span style={{ fontSize: '14px', fontWeight: 500 }}>{item.cantidad}</span>
                </div>
                <div className="w-full bg-muted" style={{ height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                  <div className={item.color} style={{ width: `${(item.cantidad / 36) * 100}%`, height: '100%' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
        <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 500, margin: 0 }}>Reservas Recientes</h3>
          <button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" style={{ padding: '8px 16px', borderRadius: '10px', fontSize: '14px' }}>
            Ver Todas
          </button>
        </div>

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
                  Huéspedes
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Habitación
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Check-in
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Check-out
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Estado
                </th>
              </tr>
            </thead>
            <tbody>
              {recentReservations.map((reserva) => (
                <tr key={reserva.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500 }}>{reserva.id}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.titular}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.huespedes}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.habitacion}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.checkin}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{reserva.checkout}</td>
                  <td style={{ padding: '16px' }}>
                    <Badge
                      variant={
                        reserva.estado === 'Confirmada'
                          ? 'success'
                          : reserva.estado === 'Pendiente'
                          ? 'warning'
                          : 'info'
                      }
                    >
                      {reserva.estado}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
