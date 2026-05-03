import { useState } from 'react';
import { Calendar, DollarSign, Bed, Users, AlertCircle, TrendingUp, UserCheck, Plus, LogIn, CreditCard, Package, Eye, Edit, X, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import KPICard from './KPICard';
import Badge from './Badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

interface DashboardProps {
  onNavigate: (module: string) => void;
}

const kpiData = [
  { title: 'Reservas Activas', value: '24', icon: Calendar, trend: { value: '12%', isPositive: true }, variant: 'primary' as const, module: 'reservas' },
  { title: 'Check-ins Hoy', value: '8', icon: Users, variant: 'default' as const, module: 'reservas' },
  { title: 'Habitaciones Disponibles', value: '12', icon: Bed, variant: 'default' as const, module: 'habitaciones' },
  { title: 'Personal Presente', value: '4/7', icon: UserCheck, variant: 'default' as const, module: 'personal' },
  { title: 'Ingresos del Mes', value: 'Bs 45,320', icon: DollarSign, trend: { value: '8%', isPositive: true }, variant: 'accent' as const, module: 'reportes' },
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

type DatePeriod = 'today' | 'week' | 'month';
type AlertPriority = 'high' | 'medium' | 'low';

interface Alert {
  id: number;
  tipo: string;
  mensaje: string;
  nivel: 'warning' | 'error' | 'info';
  prioridad: AlertPriority;
  modulo: string;
  accion?: string;
  dismissed?: boolean;
}

const alertsData: Alert[] = [
  { id: 1, tipo: 'Inventario', mensaje: 'Stock bajo en productos de limpieza', nivel: 'warning', prioridad: 'medium', modulo: 'inventario', accion: 'Ver Inventario' },
  { id: 2, tipo: 'Mantenimiento', mensaje: 'Habitación 204 requiere mantenimiento', nivel: 'error', prioridad: 'high', modulo: 'habitaciones', accion: 'Ver Habitación' },
  { id: 3, tipo: 'Pagos', mensaje: '3 pagos pendientes de confirmación', nivel: 'info', prioridad: 'medium', modulo: 'facturacion', accion: 'Ver Pagos' },
  { id: 4, tipo: 'Personal', mensaje: '1 empleado con permiso médico hoy', nivel: 'info', prioridad: 'low', modulo: 'personal', accion: 'Ver Personal' },
];

const todayData = {
  checkIns: [
    { id: 'RES-001', titular: 'Juan Pérez', habitacion: '101', hora: '14:00' },
    { id: 'RES-002', titular: 'María García', habitacion: '205', hora: '15:30' },
  ],
  checkOuts: [
    { id: 'RES-005', titular: 'Pedro López', habitacion: '308', hora: '11:00' },
  ],
  pendingPayments: [
    { id: 'FACT-012', huesped: 'Ana Martínez', monto: 'Bs 450', estado: 'Pendiente' },
    { id: 'FACT-015', huesped: 'Carlos Ruiz', monto: 'Bs 680', estado: 'Parcial' },
  ],
  lowStock: [
    { producto: 'Toallas', stock: 12, minimo: 30, area: 'Habitaciones' },
    { producto: 'Shampoo', stock: 5, minimo: 20, area: 'Habitaciones' },
  ],
  staffAttendance: { presente: 6, total: 8, ausentes: ['María López', 'Juan Díaz'] },
};

export default function Dashboard({ onNavigate }: DashboardProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<DatePeriod>('today');
  const [alerts, setAlerts] = useState<Alert[]>(alertsData);
  const [isLoading] = useState(false);

  const activeAlerts = alerts.filter(a => !a.dismissed);
  const highPriorityAlerts = activeAlerts.filter(a => a.prioridad === 'high');

  const handleDismissAlert = (id: number) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, dismissed: true } : a));
    toast.success('Alerta descartada');
  };

  const handleResolveAlert = (id: number, modulo: string) => {
    handleDismissAlert(id);
    onNavigate(modulo);
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'new-reservation':
        toast.success('Abriendo nueva reserva...');
        onNavigate('reservas');
        break;
      case 'check-in':
        toast.success('Abriendo check-in...');
        onNavigate('reservas');
        break;
      case 'payment':
        toast.success('Abriendo registro de pago...');
        onNavigate('facturacion');
        break;
      case 'inventory':
        toast.success('Abriendo movimiento de inventario...');
        onNavigate('inventario');
        break;
    }
  };

  const handleRoomStatusClick = (estado: string) => {
    toast.success(`Filtrando habitaciones: ${estado}`);
    onNavigate('habitaciones');
  };

  const handleReservationAction = (action: string, id: string) => {
    switch (action) {
      case 'view':
        toast.success(`Viendo detalles de ${id}`);
        onNavigate('reservas');
        break;
      case 'check-in':
        toast.success(`Procesando check-in de ${id}`);
        onNavigate('reservas');
        break;
      case 'edit':
        toast.success(`Editando ${id}`);
        onNavigate('reservas');
        break;
    }
  };

  const getPeriodText = () => {
    switch (selectedPeriod) {
      case 'today': return 'Hoy - Martes, 21 de Abril 2026';
      case 'week': return 'Esta Semana - 21 al 27 de Abril 2026';
      case 'month': return 'Este Mes - Abril 2026';
    }
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background" style={{ padding: '32px' }}>
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" style={{ marginBottom: '16px' }}></div>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto bg-background" style={{ padding: '32px' }}>
      {/* Header with Quick Actions and Date Selector */}
      <div className="flex items-start justify-between flex-wrap" style={{ marginBottom: '24px', gap: '16px' }}>
        <div style={{ flex: '1 1 auto', minWidth: '200px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Resumen Operativo</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            {getPeriodText()}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center flex-wrap" style={{ gap: '8px' }}>
          <button
            onClick={() => handleQuickAction('new-reservation')}
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
            style={{ gap: '6px', padding: '8px 14px', borderRadius: '8px', fontSize: '13px' }}
          >
            <Plus className="w-4 h-4" />
            Nueva Reserva
          </button>
          <button
            onClick={() => handleQuickAction('check-in')}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center"
            style={{ gap: '6px', padding: '8px 14px', borderRadius: '8px', fontSize: '13px' }}
          >
            <LogIn className="w-4 h-4" />
            Check-in
          </button>
          <button
            onClick={() => handleQuickAction('payment')}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center"
            style={{ gap: '6px', padding: '8px 14px', borderRadius: '8px', fontSize: '13px' }}
          >
            <CreditCard className="w-4 h-4" />
            Registrar Pago
          </button>
          <button
            onClick={() => handleQuickAction('inventory')}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center"
            style={{ gap: '6px', padding: '8px 14px', borderRadius: '8px', fontSize: '13px' }}
          >
            <Package className="w-4 h-4" />
            Movimiento
          </button>
        </div>
      </div>

      {/* Date Period Selector */}
      <div className="flex items-center" style={{ gap: '8px', marginBottom: '24px' }}>
        {(['today', 'week', 'month'] as DatePeriod[]).map((period) => (
          <button
            key={period}
            onClick={() => setSelectedPeriod(period)}
            className={`${
              selectedPeriod === period
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            } transition-colors`}
            style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: 500 }}
          >
            {period === 'today' ? 'Hoy' : period === 'week' ? 'Semana' : 'Mes'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-5" style={{ gap: '20px', marginBottom: '32px' }}>
        {kpiData.map((kpi, index) => (
          <KPICard key={index} {...kpi} onClick={() => onNavigate(kpi.module)} />
        ))}
      </div>

      {/* Improved Alerts Section */}
      {activeAlerts.length > 0 && (
        <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '32px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
            <div className="flex items-center" style={{ gap: '8px' }}>
              <AlertCircle className="w-5 h-5 text-warning" />
              <h3 style={{ fontSize: '16px', fontWeight: 500, margin: 0 }}>Alertas Operativas</h3>
              {highPriorityAlerts.length > 0 && (
                <Badge variant="error">{highPriorityAlerts.length} Urgentes</Badge>
              )}
            </div>
            <span className="text-muted-foreground" style={{ fontSize: '12px' }}>
              {activeAlerts.length} {activeAlerts.length === 1 ? 'alerta activa' : 'alertas activas'}
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {activeAlerts
              .sort((a, b) => {
                const prioridadOrder = { high: 0, medium: 1, low: 2 };
                return prioridadOrder[a.prioridad] - prioridadOrder[b.prioridad];
              })
              .map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start justify-between bg-muted/30"
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    borderLeft: `4px solid ${
                      alert.prioridad === 'high' ? 'hsl(var(--destructive))' : alert.prioridad === 'medium' ? 'hsl(var(--warning))' : 'hsl(var(--info))'
                    }`,
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div className="flex items-center" style={{ gap: '8px', marginBottom: '6px' }}>
                      {alert.prioridad === 'high' && <AlertTriangle className="w-4 h-4 text-destructive" />}
                      <p style={{ fontSize: '14px', fontWeight: 500 }}>{alert.tipo}</p>
                      <Badge variant="default" style={{ fontSize: '11px', padding: '2px 8px' }}>
                        {alert.modulo}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground" style={{ fontSize: '13px', marginBottom: '8px' }}>
                      {alert.mensaje}
                    </p>
                    <div className="flex items-center" style={{ gap: '8px' }}>
                      {alert.accion && (
                        <button
                          onClick={() => handleResolveAlert(alert.id, alert.modulo)}
                          className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
                          style={{ gap: '4px', padding: '4px 10px', borderRadius: '6px', fontSize: '12px' }}
                        >
                          <CheckCircle className="w-3 h-3" />
                          {alert.accion}
                        </button>
                      )}
                      <button
                        onClick={() => handleDismissAlert(alert.id)}
                        className="text-muted-foreground hover:text-foreground transition-colors flex items-center"
                        style={{ gap: '4px', padding: '4px 8px', fontSize: '12px' }}
                      >
                        <X className="w-3 h-3" />
                        Descartar
                      </button>
                    </div>
                  </div>
                  <Badge variant={alert.nivel === 'error' ? 'error' : alert.nivel === 'warning' ? 'warning' : 'info'}>
                    {alert.nivel === 'error' ? 'Urgente' : alert.nivel === 'warning' ? 'Advertencia' : 'Info'}
                  </Badge>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Today Section - Operational Data */}
      <div className="grid grid-cols-3" style={{ gap: '20px', marginBottom: '32px' }}>
        {/* Check-ins Hoy */}
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 500, margin: 0 }}>Check-ins Hoy</h3>
            <LogIn className="w-4 h-4 text-primary" />
          </div>
          {todayData.checkIns.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {todayData.checkIns.map((item) => (
                <div key={item.id} className="flex items-center justify-between bg-muted/30" style={{ padding: '10px 12px', borderRadius: '6px' }}>
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: 500 }}>{item.titular}</p>
                    <p className="text-muted-foreground" style={{ fontSize: '11px' }}>Hab. {item.habitacion}</p>
                  </div>
                  <div className="flex items-center text-muted-foreground" style={{ gap: '4px', fontSize: '12px' }}>
                    <Clock className="w-3 h-3" />
                    {item.hora}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground" style={{ fontSize: '13px' }}>No hay check-ins programados</p>
          )}
        </div>

        {/* Check-outs Hoy */}
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 500, margin: 0 }}>Check-outs Hoy</h3>
            <Users className="w-4 h-4 text-accent" />
          </div>
          {todayData.checkOuts.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {todayData.checkOuts.map((item) => (
                <div key={item.id} className="flex items-center justify-between bg-muted/30" style={{ padding: '10px 12px', borderRadius: '6px' }}>
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: 500 }}>{item.titular}</p>
                    <p className="text-muted-foreground" style={{ fontSize: '11px' }}>Hab. {item.habitacion}</p>
                  </div>
                  <div className="flex items-center text-muted-foreground" style={{ gap: '4px', fontSize: '12px' }}>
                    <Clock className="w-3 h-3" />
                    {item.hora}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground" style={{ fontSize: '13px' }}>No hay check-outs programados</p>
          )}
        </div>

        {/* Pagos Pendientes */}
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 500, margin: 0 }}>Pagos Pendientes</h3>
            <CreditCard className="w-4 h-4 text-warning" />
          </div>
          {todayData.pendingPayments.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {todayData.pendingPayments.map((item) => (
                <div key={item.id} className="flex items-center justify-between bg-muted/30" style={{ padding: '10px 12px', borderRadius: '6px' }}>
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: 500 }}>{item.huesped}</p>
                    <p className="text-muted-foreground" style={{ fontSize: '11px' }}>{item.id}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: 500 }}>{item.monto}</p>
                    <Badge variant={item.estado === 'Pendiente' ? 'warning' : 'info'} style={{ fontSize: '10px', marginTop: '2px' }}>
                      {item.estado}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground" style={{ fontSize: '13px' }}>No hay pagos pendientes</p>
          )}
        </div>
      </div>

      {/* Stock Bajo y Asistencia Personal */}
      <div className="grid grid-cols-2" style={{ gap: '20px', marginBottom: '32px' }}>
        {/* Stock Bajo */}
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 500, margin: 0 }}>Stock Bajo</h3>
            <Package className="w-4 h-4 text-destructive" />
          </div>
          {todayData.lowStock.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {todayData.lowStock.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between bg-muted/30" style={{ padding: '10px 12px', borderRadius: '6px' }}>
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: 500 }}>{item.producto}</p>
                    <p className="text-muted-foreground" style={{ fontSize: '11px' }}>{item.area}</p>
                  </div>
                  <div className="text-right">
                    <p style={{ fontSize: '13px', fontWeight: 500, color: 'hsl(var(--destructive))' }}>
                      {item.stock} / {item.minimo}
                    </p>
                    <p className="text-muted-foreground" style={{ fontSize: '10px' }}>Stock / Mínimo</p>
                  </div>
                </div>
              ))}
              <button
                onClick={() => onNavigate('inventario')}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-center"
                style={{ padding: '8px', borderRadius: '6px', fontSize: '12px', marginTop: '4px' }}
              >
                Ver Inventario Completo
              </button>
            </div>
          ) : (
            <p className="text-muted-foreground" style={{ fontSize: '13px' }}>Todo el stock está en niveles óptimos</p>
          )}
        </div>

        {/* Asistencia Personal */}
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 500, margin: 0 }}>Asistencia Personal</h3>
            <UserCheck className="w-4 h-4 text-success" />
          </div>
          <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '8px', marginBottom: '12px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
              <span style={{ fontSize: '13px' }}>Presente</span>
              <span style={{ fontSize: '20px', fontWeight: 500, color: 'hsl(var(--success))' }}>
                {todayData.staffAttendance.presente}/{todayData.staffAttendance.total}
              </span>
            </div>
            <div className="w-full bg-muted" style={{ height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
              <div
                className="bg-success"
                style={{ width: `${(todayData.staffAttendance.presente / todayData.staffAttendance.total) * 100}%`, height: '100%' }}
              ></div>
            </div>
          </div>
          {todayData.staffAttendance.ausentes.length > 0 && (
            <div>
              <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>Ausentes hoy:</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {todayData.staffAttendance.ausentes.map((nombre, idx) => (
                  <div key={idx} className="bg-muted/30" style={{ padding: '6px 10px', borderRadius: '4px' }}>
                    <p style={{ fontSize: '12px' }}>{nombre}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          <button
            onClick={() => onNavigate('personal')}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors text-center w-full"
            style={{ padding: '8px', borderRadius: '6px', fontSize: '12px', marginTop: '12px' }}
          >
            Ver Asistencia Completa
          </button>
        </div>
      </div>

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
              <button
                key={item.estado}
                onClick={() => handleRoomStatusClick(item.estado)}
                className="hover:bg-muted/30 transition-colors text-left w-full"
                style={{ padding: '8px', borderRadius: '8px' }}
              >
                <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '14px' }}>{item.estado}</span>
                  <span style={{ fontSize: '14px', fontWeight: 500 }}>{item.cantidad}</span>
                </div>
                <div className="w-full bg-muted" style={{ height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                  <div className={item.color} style={{ width: `${(item.cantidad / 36) * 100}%`, height: '100%' }}></div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
        <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 500, margin: 0 }}>Reservas Recientes</h3>
          <button onClick={() => onNavigate('reservas')} className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" style={{ padding: '8px 16px', borderRadius: '10px', fontSize: '14px' }}>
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
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Acciones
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
                  <td style={{ padding: '16px' }}>
                    <div className="flex items-center" style={{ gap: '8px' }}>
                      <button
                        onClick={() => handleReservationAction('view', reserva.id)}
                        className="text-muted-foreground hover:text-primary transition-colors"
                        title="Ver detalles"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {reserva.estado === 'Confirmada' && (
                        <button
                          onClick={() => handleReservationAction('check-in', reserva.id)}
                          className="text-muted-foreground hover:text-success transition-colors"
                          title="Realizar check-in"
                        >
                          <LogIn className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleReservationAction('edit', reserva.id)}
                        className="text-muted-foreground hover:text-accent transition-colors"
                        title="Editar reserva"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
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
