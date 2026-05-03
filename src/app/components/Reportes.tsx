import { useState } from 'react';
import { TrendingUp, Download, FileText, Users, Home, DollarSign, Package, UserCheck, Building2, CheckCircle, AlertCircle, FileSpreadsheet } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

const ocupacionData = [
  { mes: 'Nov', ocupacion: 68, disponibles: 32 },
  { mes: 'Dic', ocupacion: 75, disponibles: 25 },
  { mes: 'Ene', ocupacion: 65, disponibles: 35 },
  { mes: 'Feb', ocupacion: 72, disponibles: 28 },
  { mes: 'Mar', ocupacion: 68, disponibles: 32 },
  { mes: 'Abr', ocupacion: 82, disponibles: 18 },
];

const ingresosData = [
  { mes: 'Nov', ingresos: 28000, gastos: 15000 },
  { mes: 'Dic', ingresos: 35000, gastos: 16000 },
  { mes: 'Ene', ingresos: 32000, gastos: 14000 },
  { mes: 'Feb', ingresos: 38000, gastos: 17000 },
  { mes: 'Mar', ingresos: 35000, gastos: 15000 },
  { mes: 'Abr', ingresos: 45320, gastos: 18000 },
];

const distribucionReservasData = [
  { name: 'Directo', value: 45, color: '#0d4c6f' },
  { name: 'Booking', value: 28, color: '#f5a623' },
  { name: 'Airbnb', value: 18, color: '#10b981' },
  { name: 'Teléfono', value: 9, color: '#8b5cf6' },
];

const tipoHabitacionData = [
  { tipo: 'Simple', reservas: 42 },
  { tipo: 'Doble', reservas: 65 },
  { tipo: 'Suite', reservas: 28 },
];

const asistenciaData = [
  { mes: 'Nov', presentes: 95, ausentes: 5 },
  { mes: 'Dic', presentes: 92, ausentes: 8 },
  { mes: 'Ene', presentes: 96, ausentes: 4 },
  { mes: 'Feb', presentes: 94, ausentes: 6 },
  { mes: 'Mar', presentes: 97, ausentes: 3 },
  { mes: 'Abr', presentes: 93, ausentes: 7 },
];

type ReportType = 'general' | 'reservations' | 'guests' | 'rooms' | 'billing' | 'inventory' | 'staff' | 'common-areas';
type ExportFormat = 'pdf' | 'excel';

export default function Reportes() {
  const [selectedReportType, setSelectedReportType] = useState<ReportType>('general');
  const [periodoInicio, setPeriodoInicio] = useState('2025-11-01');
  const [periodoFin, setPeriodoFin] = useState('2026-04-30');
  const [reportGenerated, setReportGenerated] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [dateError, setDateError] = useState('');

  const reportTypes = [
    { id: 'general' as ReportType, name: 'General', icon: FileText, description: 'Vista completa de todos los módulos' },
    { id: 'reservations' as ReportType, name: 'Reservas', icon: Home, description: 'Análisis de reservas y ocupación' },
    { id: 'guests' as ReportType, name: 'Huéspedes', icon: Users, description: 'Estadísticas de huéspedes' },
    { id: 'rooms' as ReportType, name: 'Habitaciones', icon: Building2, description: 'Rendimiento por habitación' },
    { id: 'billing' as ReportType, name: 'Facturación', icon: DollarSign, description: 'Ingresos y pagos' },
    { id: 'inventory' as ReportType, name: 'Inventario', icon: Package, description: 'Control de stock' },
    { id: 'staff' as ReportType, name: 'Personal', icon: UserCheck, description: 'Asistencia y desempeño' },
    { id: 'common-areas' as ReportType, name: 'Áreas Comunes', icon: Building2, description: 'Uso de espacios comunes' },
  ];

  const validateDates = (): boolean => {
    setDateError('');

    if (!periodoInicio || !periodoFin) {
      setDateError('Debe seleccionar ambas fechas');
      return false;
    }

    const inicio = new Date(periodoInicio);
    const fin = new Date(periodoFin);

    if (fin < inicio) {
      setDateError('La fecha de fin debe ser posterior a la fecha de inicio');
      return false;
    }

    return true;
  };

  const handleGenerateReport = () => {
    if (!validateDates()) return;

    setReportGenerated(true);
    toast.success('Reporte generado exitosamente');
  };

  const handleExport = (format: ExportFormat) => {
    if (!reportGenerated) {
      toast.error('Debe generar el reporte antes de exportar');
      return;
    }

    const formatText = format === 'pdf' ? 'PDF' : 'Excel';
    toast.success(`Reporte exportado como ${formatText}`);
    setShowExportMenu(false);
  };

  const getReportTitle = () => {
    const report = reportTypes.find(r => r.id === selectedReportType);
    return report ? `Reporte de ${report.name}` : 'Reporte General';
  };

  return (
    <div className="flex-1 overflow-x-hidden overflow-y-auto bg-background" style={{ padding: '32px', maxWidth: '100%' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Reportes y Análisis</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Indicadores de rendimiento y análisis operativo
          </p>
        </div>
        <div className="flex items-center" style={{ gap: '12px' }}>
          <button
            onClick={handleGenerateReport}
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
            style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
          >
            <FileText className="w-4 h-4" />
            Generar Reporte
          </button>
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              disabled={!reportGenerated}
              className={`${!reportGenerated ? 'bg-muted text-muted-foreground cursor-not-allowed opacity-50' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'} transition-colors flex items-center`}
              style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
            >
              <Download className="w-4 h-4" />
              Exportar
            </button>
            {showExportMenu && reportGenerated && (
              <div className="bg-card border border-border" style={{ position: 'absolute', top: '100%', right: 0, marginTop: '8px', borderRadius: '10px', overflow: 'hidden', minWidth: '160px', zIndex: 10, boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <button
                  onClick={() => handleExport('pdf')}
                  className="w-full hover:bg-muted transition-colors flex items-center text-left"
                  style={{ padding: '12px 16px', gap: '12px', fontSize: '14px' }}
                >
                  <FileText className="w-4 h-4" />
                  Exportar como PDF
                </button>
                <button
                  onClick={() => handleExport('excel')}
                  className="w-full hover:bg-muted transition-colors flex items-center text-left border-t border-border"
                  style={{ padding: '12px 16px', gap: '12px', fontSize: '14px' }}
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  Exportar como Excel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Report Type Selection */}
      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Tipo de Reporte</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4" style={{ gap: '16px' }}>
          {reportTypes.map((type) => {
            const Icon = type.icon;
            const isSelected = selectedReportType === type.id;
            return (
              <button
                key={type.id}
                onClick={() => {
                  setSelectedReportType(type.id);
                  setReportGenerated(false);
                }}
                className={`${isSelected ? 'bg-primary/10 border-primary' : 'bg-card border-border hover:bg-muted'} border transition-colors text-left`}
                style={{ padding: '16px', borderRadius: '10px' }}
              >
                <div className="flex items-center" style={{ gap: '12px', marginBottom: '8px' }}>
                  <Icon className={`w-5 h-5 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                  <span style={{ fontSize: '14px', fontWeight: 500 }}>{type.name}</span>
                  {isSelected && <CheckCircle className="w-4 h-4 text-primary ml-auto" />}
                </div>
                <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
                  {type.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Period Selection */}
      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Período de Análisis</h3>
        <div className="flex items-center flex-wrap" style={{ gap: '16px' }}>
          <div className="flex items-center flex-1" style={{ gap: '12px', minWidth: '200px' }}>
            <label style={{ fontSize: '14px', fontWeight: 500 }}>Desde:</label>
            <input
              type="date"
              value={periodoInicio}
              onChange={(e) => {
                setPeriodoInicio(e.target.value);
                setDateError('');
                setReportGenerated(false);
              }}
              className="flex-1 bg-input-background border border-border"
              style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
            />
          </div>
          <div className="flex items-center flex-1" style={{ gap: '12px', minWidth: '200px' }}>
            <label style={{ fontSize: '14px', fontWeight: 500 }}>Hasta:</label>
            <input
              type="date"
              value={periodoFin}
              onChange={(e) => {
                setPeriodoFin(e.target.value);
                setDateError('');
                setReportGenerated(false);
              }}
              className="flex-1 bg-input-background border border-border"
              style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
            />
          </div>
        </div>
        {dateError && (
          <div className="bg-destructive/10 border border-destructive/20 flex items-center" style={{ marginTop: '16px', padding: '12px 16px', borderRadius: '10px', gap: '12px' }}>
            <AlertCircle className="w-4 h-4 text-destructive" style={{ flexShrink: 0 }} />
            <p className="text-destructive" style={{ fontSize: '14px' }}>{dateError}</p>
          </div>
        )}
      </div>

      {/* Preview/Generated State */}
      {!reportGenerated && (
        <div className="bg-muted/30 border border-border text-center" style={{ padding: '64px 32px', borderRadius: '12px', marginBottom: '24px' }}>
          <FileText className="w-16 h-16 text-muted-foreground mx-auto" style={{ marginBottom: '16px' }} />
          <h3 style={{ fontSize: '18px', fontWeight: 500, marginBottom: '8px' }}>
            {getReportTitle()}
          </h3>
          <p className="text-muted-foreground" style={{ fontSize: '14px', marginBottom: '24px' }}>
            Seleccione el período y haga clic en "Generar Reporte" para visualizar los datos
          </p>
          <div className="flex items-center justify-center" style={{ gap: '8px' }}>
            <div className="bg-info/10 border border-info/20" style={{ padding: '8px 12px', borderRadius: '8px' }}>
              <span className="text-info" style={{ fontSize: '12px', fontWeight: 500 }}>
                Tipo: {reportTypes.find(r => r.id === selectedReportType)?.name}
              </span>
            </div>
            <div className="bg-info/10 border border-info/20" style={{ padding: '8px 12px', borderRadius: '8px' }}>
              <span className="text-info" style={{ fontSize: '12px', fontWeight: 500 }}>
                Período: {periodoInicio} al {periodoFin}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Report Content (only shown when generated) */}
      {reportGenerated && (
        <>
          {/* Success Banner */}
          <div className="bg-success/10 border border-success/20 flex items-center" style={{ padding: '16px 20px', borderRadius: '10px', marginBottom: '24px' }}>
            <CheckCircle className="w-5 h-5 text-success" style={{ marginRight: '12px', flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>
                Reporte generado exitosamente
              </p>
              <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
                {getReportTitle()} • {periodoInicio} al {periodoFin} • Use el botón "Exportar" para descargar
              </p>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-4" style={{ gap: '16px', marginBottom: '32px' }}>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            Ocupación Promedio
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }}>72%</p>
          <div className="flex items-center" style={{ gap: '4px', marginTop: '8px' }}>
            <TrendingUp className="w-4 h-4 text-success" />
            <span className="text-success" style={{ fontSize: '12px', fontWeight: 500 }}>
              +8%
            </span>
          </div>
        </div>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            Ingresos Totales
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }}>Bs 213,320</p>
          <div className="flex items-center" style={{ gap: '4px', marginTop: '8px' }}>
            <TrendingUp className="w-4 h-4 text-success" />
            <span className="text-success" style={{ fontSize: '12px', fontWeight: 500 }}>
              +15%
            </span>
          </div>
        </div>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            Total Reservas
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }}>135</p>
          <div className="flex items-center" style={{ gap: '4px', marginTop: '8px' }}>
            <TrendingUp className="w-4 h-4 text-success" />
            <span className="text-success" style={{ fontSize: '12px', fontWeight: 500 }}>
              +12%
            </span>
          </div>
        </div>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            Tasa de Cancelación
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }}>5%</p>
          <div className="flex items-center" style={{ gap: '4px', marginTop: '8px' }}>
            <span className="text-success" style={{ fontSize: '12px', fontWeight: 500 }}>
              -2%
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2" style={{ gap: '24px', marginBottom: '32px' }}>
        <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '20px' }}>Tendencia de Ocupación</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={ocupacionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e4e8" />
              <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="ocupacion" stroke="#0d4c6f" strokeWidth={2} name="Ocupación %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '20px' }}>Ingresos y Gastos</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={ingresosData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e4e8" />
              <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="ingresos" fill="#10b981" radius={[8, 8, 0, 0]} name="Ingresos" />
              <Bar dataKey="gastos" fill="#ef4444" radius={[8, 8, 0, 0]} name="Gastos" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '20px' }}>Asistencia del Personal</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={asistenciaData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e4e8" />
            <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="presentes" fill="#10b981" radius={[8, 8, 0, 0]} name="Presentes %" />
            <Bar dataKey="ausentes" fill="#ef4444" radius={[8, 8, 0, 0]} name="Ausentes %" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2" style={{ gap: '24px', marginBottom: '32px' }}>
        <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '20px' }}>Distribución por Canal de Reserva</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={distribucionReservasData} cx="50%" cy="50%" labelLine={false} label={(entry) => `${entry.name}: ${entry.value}%`} outerRadius={90} fill="#8884d8" dataKey="value">
                {distribucionReservasData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '20px' }}>Reservas por Tipo de Habitación</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={tipoHabitacionData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e4e8" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis dataKey="tipo" type="category" tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="reservas" fill="#f5a623" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '20px' }}>Resumen Ejecutivo</h3>
        <div className="grid grid-cols-4" style={{ gap: '24px' }}>
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }} className="text-muted-foreground">
              Métricas de Ocupación
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: '14px' }}>Noches vendidas</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>842</span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: '14px' }}>Noches disponibles</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>1,080</span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: '14px' }}>RevPAR</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>Bs 197.52</span>
              </div>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }} className="text-muted-foreground">
              Métricas de Ingresos
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: '14px' }}>Tarifa promedio</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>Bs 253</span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: '14px' }}>Margen operativo</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>62%</span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: '14px' }}>Ingresos adicionales</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>Bs 8,420</span>
              </div>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }} className="text-muted-foreground">
              Métricas Operativas
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: '14px' }}>Duración promedio</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>2.4 noches</span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: '14px' }}>Tasa de no-show</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>3%</span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: '14px' }}>Check-in promedio</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>8.5 diarios</span>
              </div>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }} className="text-muted-foreground">
              Métricas de Personal
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: '14px' }}>Asistencia promedio</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>94.5%</span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: '14px' }}>Empleados activos</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>8</span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: '14px' }}>Tasa de ausentismo</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>5.5%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
        </>
      )}
    </div>
  );
}
