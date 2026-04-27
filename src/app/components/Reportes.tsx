import { useState } from 'react';
import { TrendingUp, Download } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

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

export default function Reportes() {
  const [periodoInicio, setPeriodoInicio] = useState('2025-11-01');
  const [periodoFin, setPeriodoFin] = useState('2026-04-30');

  return (
    <div className="flex-1 overflow-auto bg-background" style={{ padding: '32px' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Reportes y Análisis</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Indicadores de rendimiento y análisis operativo
          </p>
        </div>
        <button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center" style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
          <Download className="w-4 h-4" />
          Exportar Reporte
        </button>
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Período de Análisis</h3>
        <div className="flex items-center" style={{ gap: '16px' }}>
          <div className="flex items-center flex-1" style={{ gap: '12px' }}>
            <label style={{ fontSize: '14px', fontWeight: 500 }}>Desde:</label>
            <input type="date" value={periodoInicio} onChange={(e) => setPeriodoInicio(e.target.value)} className="bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }} />
          </div>
          <div className="flex items-center flex-1" style={{ gap: '12px' }}>
            <label style={{ fontSize: '14px', fontWeight: 500 }}>Hasta:</label>
            <input type="date" value={periodoFin} onChange={(e) => setPeriodoFin(e.target.value)} className="bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }} />
          </div>
          <button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
            Aplicar
          </button>
        </div>
      </div>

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
    </div>
  );
}
