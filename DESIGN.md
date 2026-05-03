# SunStay - Sistema de Gestión Hotelera
## Documentación de Diseño e Implementación

---

## 📋 Descripción General

**SunStay** es un sistema integral de gestión hotelera de uso interno para el **Hotel Tropical Sun**, ubicado en Trinidad, Beni, Bolivia.

### Tipo de Sistema
- **Panel administrativo** de uso interno
- **NO es una plataforma pública** ni de reservas para clientes finales
- Diseñado para operación hotelera profesional

### Usuarios del Sistema
- Recepcionista
- Administrador
- Encargado de inventario
- Gerencia

Los huéspedes **NO** interactúan directamente con el sistema.

---

## 🎨 Sistema de Diseño

### Paleta de Colores

#### Colores Principales
- **Primario**: `#0d4c6f` (Azul oscuro corporativo)
- **Acento**: `#f5a623` (Naranja)
- **Fondo**: `#f8f9fa` (Gris claro)
- **Card**: `#ffffff` (Blanco)

#### Colores Semánticos
- **Éxito**: `#10b981` (Verde)
- **Advertencia**: `#f59e0b` (Amarillo/Naranja)
- **Error**: `#dc2626` (Rojo)
- **Info**: `#3b82f6` (Azul)

#### Colores de Estado
```css
--success: #10b981        /* Disponible, Pagado, Presente */
--warning: #f59e0b        /* Pendiente, Limpieza, Stock bajo */
--info: #3b82f6           /* Check-in, En uso */
--error: #dc2626          /* Cancelada, Mantenimiento, Ausente */
```

### Tipografía

#### Jerarquía
- **Página principal**: 24-28px (h1)
- **Sección**: 18-20px (h2)
- **Card/Módulo**: 16px (h3)
- **Base**: 14px (body)
- **Metadata**: 12px (small)

#### Familia Tipográfica
- Sans-serif moderna y legible
- Font weight: 400 (normal), 500 (medium)

### Espaciado

**Sistema de 8px**:
- 4px, 8px, 12px, 16px, 24px, 32px

### Bordes y Elevación

#### Border Radius
- **Cards**: 12px
- **Inputs**: 10px
- **Buttons**: 10px
- **Modals**: 16px
- **Badges**: 6px

#### Elevación
- Sombras sutiles solo donde es necesario
- Sin efectos pesados o gradientes intensos

---

## 🏗️ Arquitectura de Componentes

### Layout Principal

```
┌─────────────────────────────────────────┐
│           Header (64px)                 │
├──────────┬──────────────────────────────┤
│          │                              │
│ Sidebar  │      Contenido Principal    │
│ (256px)  │                              │
│          │                              │
└──────────┴──────────────────────────────┘
```

#### Sidebar
- Ancho: 64px (256px)
- Navegación principal con iconos + texto
- Logo de SunStay en la parte superior
- Estados: activo/hover/default
- **Filtrado por rol**: Los módulos mostrados se filtran según los permisos del rol del usuario
- **RBAC implementado**: Solo se muestran los módulos a los que el usuario tiene acceso
- Módulos disponibles:
  - Dashboard (LayoutDashboard)
  - Reservas (Calendar)
  - Huéspedes (Users)
  - Habitaciones (Bed)
  - Facturación (FileText)
  - Inventario (Package)
  - Personal (UserCog)
  - Áreas comunes (Home)
  - Reportes (BarChart3)
  - Usuarios (Shield) - **Solo Administrador**

#### Header
- Altura: 64px (16px)
- Título del módulo actual
- Barra de búsqueda global
- Notificaciones
- Perfil de usuario

#### Área de Contenido
- Padding: 32px
- Grid system: 12 columnas con Tailwind CSS
- Responsive: mobile-first approach
- Overflow control: No horizontal scroll en página completa

### 📱 Responsive Layout System

**IMPORTANTE**: Todos los módulos implementan control de overflow para prevenir scroll horizontal en la página completa.

#### Contenedor Principal (Todos los Módulos)
```tsx
className="flex-1 overflow-x-hidden overflow-y-auto bg-background"
style={{ padding: '32px', maxWidth: '100%' }}
```

**Reglas**:
- `overflow-x: hidden` - Previene scroll horizontal en toda la página
- `overflow-y: auto` - Permite scroll vertical normal
- `maxWidth: 100%` - Limita ancho al viewport disponible
- Sidebar permanece fijo, contenido se adapta al espacio disponible

#### Tailwind CSS Breakpoints
```css
sm: 640px   /* Small devices */
md: 768px   /* Medium devices (tablets) */
lg: 1024px  /* Large devices */
xl: 1280px  /* Extra large (standard desktop) */
2xl: 1536px /* 2X large */
```

#### Grids Responsivos de KPIs

**Dashboard (5 KPIs)**:
```tsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
```

**Reservas / Personal (6 KPIs)**:
```tsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
```

**Inventario (5 KPIs)**:
```tsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
```

**Habitaciones (4 KPIs + Cards)**:
```tsx
// KPIs stats
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"

// Room cards
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
```

#### Headers de Página

**Estructura Responsive**:
```tsx
<div className="flex items-center justify-between flex-wrap" 
     style={{ marginBottom: '24px', gap: '16px' }}>
  <div style={{ minWidth: 0, flex: '1 1 auto' }}>
    {/* Título y descripción */}
  </div>
  <button style={{ flexShrink: 0 }}>
    {/* Botón de acción principal */}
  </button>
</div>
```

**Comportamiento**:
- En pantallas amplias: título y botón en la misma línea
- En pantallas pequeñas: botón se mueve a segunda línea
- Título nunca se comprime excesivamente
- Botón siempre visible y clickeable

#### Secciones de Filtros

**Búsqueda Principal**:
```tsx
<div className="relative" style={{ flex: '1 1 auto', minWidth: '200px' }}>
  {/* Input de búsqueda */}
</div>
```

**Filtros Dropdown**:
```tsx
<div className="flex items-center flex-wrap" style={{ gap: '12px' }}>
  <Filter style={{ flexShrink: 0 }} />
  <select style={{ minWidth: '140px' }} />
  <select style={{ minWidth: '140px' }} />
  <input type="date" style={{ minWidth: '160px' }} />
  <button style={{ whiteSpace: 'nowrap' }}>Limpiar filtros</button>
</div>
```

**Comportamiento**:
- `flex-wrap` permite que filtros se agrupen en múltiples líneas
- Cada filtro mantiene su ancho mínimo legible
- Icono de filtro no se comprime
- Botón "Limpiar" mantiene texto en una línea

#### Tablas con Scroll Horizontal

**Estructura de 3 Niveles**:
```tsx
{/* Nivel 1: Card contenedor */}
<div className="bg-card border border-border" 
     style={{ padding: '24px', borderRadius: '12px', maxWidth: '100%' }}>
  
  {/* Nivel 2: Contenedor de scroll */}
  <div style={{ overflowX: 'auto', width: '100%' }}>
    
    {/* Nivel 3: Tabla con ancho mínimo */}
    <table style={{ width: '100%', minWidth: '1000px' }}>
      {/* Contenido de tabla */}
    </table>
  </div>
</div>
```

**Reglas Críticas**:
1. Card contenedor: `maxWidth: 100%` previene que card exceda viewport
2. Div de scroll: `overflowX: auto` crea scroll horizontal solo aquí
3. Tabla: `minWidth` según cantidad de columnas (ej: 1000px para 11 columnas)
4. Celdas: `whiteSpace: nowrap` previene quiebre de texto

**Comportamiento**:
- En pantallas amplias (≥1536px): tabla completamente visible
- En pantallas medianas (1366-1536px): scroll horizontal dentro del card
- **NUNCA** scroll horizontal en la página completa

#### Ancho Mínimo de Tablas por Módulo

| Módulo | Columnas | minWidth |
|--------|----------|----------|
| Reservas | 11 | 1000px |
| Personal | 9 | 900px |
| Inventario | 8 | 800px |
| Habitaciones | Grid cards | N/A |

#### Viewports Soportados

**Certificados para**:
- ✓ 1536px+ (2xl) - Experiencia completa
- ✓ 1440px (xl) - Experiencia estándar
- ✓ 1366px (xl) - Laptop común, tablas con scroll
- ✓ 1024-1279px (lg) - Tablets landscape
- ✓ 768-1023px (md) - Tablets portrait
- ✓ < 768px (mobile) - Móviles (parcialmente soportado)

**Puntos de Quiebre Importantes**:
- 1280px: Transición de 3 a 5-6 KPIs
- 1024px: Transición de 2 a 3 KPIs
- 768px: Transición de 1 a 2 KPIs

---

## 📦 Componentes Reutilizables

### 1. Badge
**Uso**: Estados visuales en todo el sistema

**Variantes**:
```tsx
- success: Verde (Confirmada, Disponible, Presente)
- warning: Amarillo (Pendiente, Limpieza, Stock bajo)
- error: Rojo (Cancelada, Mantenimiento, Ausente)
- info: Azul (Check-in, En uso)
- default: Gris (Neutro)
```

**Estilo**:
- Padding: 4px 12px
- Border-radius: 6px
- Font-size: 12px
- Font-weight: 500

### 2. KPICard
**Uso**: Métricas en dashboards

**Estructura**:
- Icono (48x48px, background con opacidad 10%)
- Título descriptivo (12px, muted)
- Valor principal (28px, bold)
- Tendencia opcional (↑/↓ con porcentaje)

**Variantes**:
- default: Fondo blanco
- primary: Fondo azul primario
- accent: Fondo naranja

### 3. Tabla Administrativa
**Características**:
- Row hover con bg-muted/30
- Encabezados en 12px, muted-foreground
- Contenido en 14px
- Acciones agrupadas al final
- Paginación cuando sea necesario

### 4. Modal
**Dimensiones**:
- Pequeño: 600px
- Mediano: 700px
- Grande: 800px
- Max-height: 90vh con scroll

**Estructura**:
- Header con título y botón cerrar
- Contenido con padding 32px
- Footer con botones alineados a la derecha

### 5. Formularios
**Estilo**:
- Labels arriba del input
- Inputs con border-radius 10px
- Background: input-background (#ffffff)
- Padding: 10px 16px
- Grid de 2 columnas cuando sea apropiado
- Validación clara y directa

---

## 📍 Módulos del Sistema

### 1. Dashboard

**Archivo**: `src/app/components/Dashboard.tsx`

**Propósito**: Panel de control operativo diseñado para uso diario del personal hotelero. Centraliza información crítica, acciones rápidas y métricas en tiempo real para facilitar la gestión del hotel.

#### 📊 Header - Acciones Rápidas y Selector de Período

**Quick Actions** (4 botones):
- **Nueva Reserva** (primary, icono Plus): Abre módulo de Reservas y modal de nueva reserva
- **Check-in** (secondary, icono LogIn): Abre módulo de Reservas filtrado para check-ins
- **Registrar Pago** (secondary, icono CreditCard): Abre módulo de Facturación
- **Movimiento** (secondary, icono Package): Abre módulo de Inventario para registrar movimiento

**Date Period Selector** (3 toggle buttons):
- **Hoy**: Vista de operaciones del día actual (default)
- **Semana**: Vista de la semana actual (21 al 27 de Abril)
- **Mes**: Vista del mes actual (Abril 2026)

**Comportamiento**:
- Muestra texto dinámico según período seleccionado
- Botones con estado activo visual (bg-primary + texto blanco)
- `handleQuickAction()`: Navega al módulo correspondiente y muestra toast de confirmación
- `getPeriodText()`: Retorna texto descriptivo del período

#### 📈 KPIs Principales (5 cards clickables en grid de 5 columnas)

Todas las KPI cards son **interactivas** y navegan al módulo correspondiente al hacer click:

- **Reservas Activas**: 24 (trend: +12%) → navega a `reservas`
- **Check-ins Hoy**: 8 → navega a `reservas`
- **Habitaciones Disponibles**: 12 → navega a `habitaciones`
- **Personal Presente**: 4/7 → navega a `personal`
- **Ingresos del Mes**: Bs 45,320 (trend: +8%) → navega a `reportes`

**Implementación**:
```tsx
{kpiData.map((kpi, index) => (
  <KPICard key={index} {...kpi} onClick={() => onNavigate(kpi.module)} />
))}
```

#### 🚨 Alertas Operativas - Sistema Mejorado de Gestión

**Funcionalidades**:
- Ordenamiento automático por prioridad (high → medium → low)
- Contador de alertas urgentes en badge rojo
- Filtrado de alertas activas (excluye dismissed)
- Borde lateral de color según prioridad (rojo/amarillo/azul)

**Estructura de Alerta**:
```tsx
interface Alert {
  id: number;
  tipo: string;          // "Inventario", "Mantenimiento", "Pagos", "Personal"
  mensaje: string;       // Descripción de la alerta
  nivel: 'warning' | 'error' | 'info';
  prioridad: 'high' | 'medium' | 'low';
  modulo: string;        // Módulo destino para navegación
  accion?: string;       // Texto del botón de acción
  dismissed?: boolean;   // Estado de descarte
}
```

**Elementos Visuales por Alerta**:
- **Indicador de prioridad**: Icono AlertTriangle rojo para alertas `high`
- **Badge de módulo**: Identifica origen de la alerta (ej: "inventario", "habitaciones")
- **Badge de nivel**: Color según nivel (Urgente/Advertencia/Info)
- **Botón de acción** (si existe `accion`):
  - Primary button con icono CheckCircle
  - Ejecuta `handleResolveAlert(id, modulo)`: Descarta alerta + navega al módulo
  - Texto dinámico según alerta (ej: "Ver Inventario", "Ver Habitación")
- **Botón "Descartar"**:
  - Secondary button con icono X
  - Ejecuta `handleDismissAlert(id)`: Marca alerta como dismissed + toast success

**Ejemplo de alertas**:
1. **Mantenimiento** (prioridad: high, nivel: error): "Habitación 204 requiere mantenimiento" → "Ver Habitación"
2. **Inventario** (prioridad: medium, nivel: warning): "Stock bajo en productos de limpieza" → "Ver Inventario"
3. **Pagos** (prioridad: medium, nivel: info): "3 pagos pendientes de confirmación" → "Ver Pagos"
4. **Personal** (prioridad: low, nivel: info): "1 empleado con permiso médico hoy" → "Ver Personal"

**Estados**:
- **Activas**: Alertas visibles con acciones disponibles
- **Descartadas**: Filtradas de la vista (dismissed: true)

#### 🏨 Sección "Today" - Datos Operativos del Día (5 cards)

**Grid 1: Check-ins, Check-outs y Pagos Pendientes** (grid de 3 columnas):

**1. Check-ins Hoy**:
- Icono: LogIn (text-primary)
- Lista de check-ins programados: titular, habitación, hora
- Empty state: "No hay check-ins programados"
- Formato:
  ```tsx
  {titular} (13px, font-500)
  Hab. {habitacion} (11px, muted)
  {hora} (12px, muted, con icono Clock)
  ```

**2. Check-outs Hoy**:
- Icono: Users (text-accent)
- Lista de check-outs programados: titular, habitación, hora
- Empty state: "No hay check-outs programados"
- Mismo formato que check-ins

**3. Pagos Pendientes**:
- Icono: CreditCard (text-warning)
- Lista de pagos: huésped, ID factura, monto, estado
- Badge de estado: Pendiente (warning) / Parcial (info)
- Empty state: "No hay pagos pendientes"
- Formato:
  ```tsx
  {huesped} (13px, font-500)
  {id} (11px, muted)
  {monto} (13px, font-500, derecha)
  Badge: {estado} (10px)
  ```

**Grid 2: Stock Bajo y Asistencia Personal** (grid de 2 columnas):

**4. Stock Bajo**:
- Icono: Package (text-destructive)
- Lista de productos con stock crítico: producto, área, stock/mínimo
- Botón "Ver Inventario Completo" (primary) al final
- Empty state: "Todo el stock está en niveles óptimos"
- Formato:
  ```tsx
  {producto} (13px, font-500)
  {area} (11px, muted)
  {stock} / {minimo} (13px, font-500, text-destructive, derecha)
  "Stock / Mínimo" (10px, muted)
  ```

**5. Asistencia Personal**:
- Icono: UserCheck (text-success)
- Indicador grande: "{presente}/{total}" (20px, text-success)
- Barra de progreso verde
- Lista de ausentes (si hay): nombres en cards pequeñas
- Botón "Ver Asistencia Completa" (secondary) al final
- Formato:
  ```tsx
  Presente: {presente}/{total} (20px, font-500, success)
  Barra de progreso: {(presente/total) * 100}%
  Ausentes hoy: (12px, muted)
  {nombre} (12px, en card gris)
  ```

**Datos de ejemplo**:
```tsx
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
```

#### 📊 Gráficos y Métricas (grid de 2 columnas)

**1. Ocupación e Ingresos** (BarChart de recharts):
- Título: "Ocupación e Ingresos"
- Icono: TrendingUp (text-success)
- Datos históricos por mes (Ene-Abr 2026)
- Eje X: Mes, Eje Y: % ocupación
- Barras azules (#0d4c6f) con border-radius 8px
- Altura: 240px

**2. Estado de Habitaciones** (barras de progreso **clickables**):
- 4 categorías: Disponibles (success), Ocupadas (primary), En Limpieza (warning), Mantenimiento (destructive)
- Cada fila es un **botón interactivo**:
  - Hover: bg-muted/30
  - Click: Ejecuta `handleRoomStatusClick(estado)` → toast + navega a `habitaciones`
  - Propósito: Filtrar habitaciones por estado en el módulo correspondiente
- Formato por fila:
  ```tsx
  <button onClick={() => handleRoomStatusClick(item.estado)} className="hover:bg-muted/30">
    {estado} - {cantidad}
    Barra de progreso: {(cantidad/36) * 100}%
  </button>
  ```

#### 📋 Tabla de Reservas Recientes (con acciones)

**Columnas** (8 columnas):
- ID, Titular, Huéspedes, Habitación, Check-in, Check-out, Estado, **Acciones**

**Columna "Acciones"** (nuevo):
- Iconos de acción (14px) con hover states
- **Eye** (Ver detalles): Siempre disponible, navega a reservas con vista de detalle
  - Hover: text-primary
  - Ejecuta: `handleReservationAction('view', id)`
- **LogIn** (Check-in): Solo para estado "Confirmada"
  - Hover: text-success
  - Ejecuta: `handleReservationAction('check-in', id)`
  - Propósito: Iniciar proceso de check-in
- **Edit** (Editar): Siempre disponible
  - Hover: text-accent
  - Ejecuta: `handleReservationAction('edit', id)`

**Implementación de acciones**:
```tsx
<div className="flex items-center" style={{ gap: '8px' }}>
  <button onClick={() => handleReservationAction('view', reserva.id)} title="Ver detalles">
    <Eye className="w-4 h-4" />
  </button>
  {reserva.estado === 'Confirmada' && (
    <button onClick={() => handleReservationAction('check-in', reserva.id)} title="Realizar check-in">
      <LogIn className="w-4 h-4" />
    </button>
  )}
  <button onClick={() => handleReservationAction('edit', reserva.id)} title="Editar reserva">
    <Edit className="w-4 h-4" />
  </button>
</div>
```

**Botón "Ver Todas"**: Navega al módulo de Reservas completo

#### 🎯 Estados del Dashboard

**1. Estado de Carga (isLoading: true)**:
```tsx
<div className="flex items-center justify-center">
  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
  <p className="text-muted-foreground">Cargando dashboard...</p>
</div>
```

**2. Estado Normal**: Muestra todas las secciones con datos

**3. Estados Empty** (por sección):
- **Check-ins vacíos**: "No hay check-ins programados"
- **Check-outs vacíos**: "No hay check-outs programados"
- **Pagos vacíos**: "No hay pagos pendientes"
- **Stock óptimo**: "Todo el stock está en niveles óptimos"
- **Sin alertas**: La sección completa se oculta (`activeAlerts.length === 0`)

#### 🔧 Handlers y Funciones Principales

```tsx
// Gestión de alertas
const handleDismissAlert = (id: number) => {
  setAlerts(alerts.map(a => a.id === id ? { ...a, dismissed: true } : a));
  toast.success('Alerta descartada');
};

const handleResolveAlert = (id: number, modulo: string) => {
  handleDismissAlert(id);
  onNavigate(modulo);
};

// Acciones rápidas
const handleQuickAction = (action: string) => {
  switch (action) {
    case 'new-reservation': toast.success('...'); onNavigate('reservas'); break;
    case 'check-in': toast.success('...'); onNavigate('reservas'); break;
    case 'payment': toast.success('...'); onNavigate('facturacion'); break;
    case 'inventory': toast.success('...'); onNavigate('inventario'); break;
  }
};

// Filtrado de habitaciones
const handleRoomStatusClick = (estado: string) => {
  toast.success(`Filtrando habitaciones: ${estado}`);
  onNavigate('habitaciones');
};

// Acciones de reservas
const handleReservationAction = (action: string, id: string) => {
  switch (action) {
    case 'view': toast.success(`Viendo detalles de ${id}`); onNavigate('reservas'); break;
    case 'check-in': toast.success(`Procesando check-in de ${id}`); onNavigate('reservas'); break;
    case 'edit': toast.success(`Editando ${id}`); onNavigate('reservas'); break;
  }
};

// Texto del período
const getPeriodText = () => {
  switch (selectedPeriod) {
    case 'today': return 'Hoy - Martes, 21 de Abril 2026';
    case 'week': return 'Esta Semana - 21 al 27 de Abril 2026';
    case 'month': return 'Este Mes - Abril 2026';
  }
};
```

#### 🎨 Jerarquía Visual

**Botones**:
- **Primary**: Nueva Reserva (acción operativa principal)
- **Secondary**: Check-in, Registrar Pago, Movimiento, Ver Inventario Completo, Ver Asistencia Completa
- **Icon buttons**: Acciones de tabla (Eye, LogIn, Edit), botones de alerta (CheckCircle, X)

**Espaciado**:
- Sections: 32px de margen inferior
- Cards internas: 20-24px de padding
- Gaps entre elementos: 8-16px según contexto

**Colores según prioridad/estado**:
- **High priority**: Borde rojo (destructive), icono AlertTriangle rojo
- **Medium priority**: Borde amarillo (warning)
- **Low priority**: Borde azul (info)
- **Success**: Verde para asistencia, check-ins exitosos, stock óptimo
- **Warning**: Amarillo para pagos pendientes, limpieza
- **Destructive**: Rojo para stock bajo, mantenimiento

#### 🚀 Mejoras Futuras (pendientes de implementación)

1. **Datos en tiempo real**: Actualización automática de KPIs y alertas cada 30 segundos
2. **Notificaciones push**: Alertas de alta prioridad con sonido/notificación del navegador
3. **Configuración de período personalizado**: Selector de rango de fechas custom
4. **Filtros en Today**: Filtrar check-ins/check-outs por habitación o piso
5. **Exportación de reportes diarios**: Botón para exportar resumen del día en PDF
6. **Dashboard personalizable**: Drag & drop para reordenar secciones según preferencias del usuario
7. **Gráficos adicionales**: Tasa de ocupación por tipo de habitación, ingresos por canal
8. **Integración con calendario**: Vista de calendario con eventos importantes del día/semana/mes
9. **Métricas de rendimiento**: KPIs de eficiencia operativa (tiempo promedio de check-in, tasa de cancelación)
10. **Modo oscuro**: Toggle para alternar entre tema claro y oscuro
11. **Vista móvil optimizada**: Layout responsivo para tablets y smartphones
12. **Historial de alertas**: Log de alertas descartadas y resueltas con timestamps

---

### 2. Reservas

**Archivo**: `src/app/components/Reservas.tsx`

#### 📊 KPIs (6 cards en grid de 6 columnas)

- **Total Reservas**: Total de reservas en el sistema (variant: primary)
- **Pendientes**: Reservas pendientes de confirmación (variant: default, icon: AlertCircle)
- **Confirmadas**: Reservas confirmadas (variant: default, icon: CheckCircle)
- **Check-ins Hoy**: Reservas con check-in hoy (variant: default, icon: DoorOpen)
- **Check-outs Hoy**: Reservas con check-out hoy (variant: default, icon: DoorClosed)
- **Canceladas**: Reservas canceladas (variant: default, icon: XCircle)

#### 🔍 Filtros Avanzados

**Búsqueda**:
- Por ID de reserva
- Por nombre de titular
- Por nombre de huésped
- Por número de habitación

**Filtros por Dropdown**:
1. **Estado**: Todos, Pendiente, Confirmada, Check-in, Check-out, Cancelada
2. **Tipo de Habitación**: Todos, Simple, Doble, Suite
3. **Canal**: Todos, Directo, Booking, Airbnb, Teléfono, Email
4. **Fecha de Check-in**: Selector de fecha

**Botón "Limpiar filtros"**: Aparece cuando hay filtros activos

#### 📋 Tabla de Reservas (11 columnas)

| Columna | Tipo | Descripción |
|---------|------|-------------|
| ID | String | ID de reserva (RES-XXX) |
| Titular | String | Nombre del titular |
| Huéspedes | Number | Cantidad de huéspedes |
| Habitación | String | Habitaciones asignadas (o "-") |
| Tipo | String | Simple / Doble / Suite |
| Check-in | Date | Fecha de entrada |
| Check-out | Date | Fecha de salida |
| Noches | Number | Cantidad de noches |
| Canal | String | Canal de reserva |
| Estado | Badge | Badge con color semántico |
| Acciones | Buttons | Botones de acción |

#### 🎬 Acciones por Fila (según estado)

**Todas las reservas**:
- **Ver** (Eye): Abre modal de detalle

**Reservas NO canceladas ni completadas**:
- **Editar** (Edit): Abre modal de edición
- **Cancelar** (X rojo): Abre confirmación de cancelación

**Reservas Pendientes/Confirmadas sin habitación asignada**:
- **Asignar habitaciones** (Home naranja): Abre modal de asignación

**Reservas Confirmadas con habitación asignada**:
- **Check-in** (CheckCircle verde): Inicia proceso de check-in

#### ➕ Nueva Reserva - Wizard de 5 Pasos

**Paso 1: Datos del Titular**
- Nombre completo * (required)
- Email * (required)
- Teléfono * (required)
- Validación: campos no vacíos

**Paso 2: Detalles de la Estadía**
- Check-in * (date picker, required)
- Check-out * (date picker, required)
- Tipo de Habitación * (dropdown: Simple, Doble, Suite con precios)
- Canal de Reserva * (dropdown: Directo, Booking, Airbnb, Teléfono, Email)
- Validación: check-out > check-in

**Paso 3: Huéspedes**
- Checkbox: "El titular es huésped" (auto-agrega titular a la lista)
- Input + botón "Agregar": Agregar huéspedes adicionales
- Lista de huéspedes con botón eliminar (excepto titular)
- Validación: al menos 1 huésped

**Paso 4: Selección de Habitaciones**
- Grid 4x4 de habitaciones disponibles del tipo seleccionado
- Click para seleccionar/deseleccionar (border primary + bg primary/10)
- Contador de habitaciones seleccionadas
- Validación: al menos 1 habitación seleccionada

**Paso 5: Resumen y Confirmación**
- Card con datos del titular (nombre, email, teléfono)
- Check-in / Check-out
- Tipo · Canal
- Lista de huéspedes
- Habitaciones seleccionadas
- **Cálculo automático**: {noches} × {habitaciones} = Bs {total}
- Botón "Crear Reserva" (success)

**Navegación del Wizard**:
- Indicador de progreso visual (5 círculos + barras)
- Botón "Anterior" (disabled en paso 1)
- Botón "Siguiente" (pasos 1-4, valida antes de avanzar)
- Botón "Crear Reserva" (paso 5, crea y muestra toast success)
- Botón "Cancelar" en todos los pasos
- Mensajes de error en rojo debajo del contenido

#### 🏠 Modal de Asignación de Habitaciones

**Mostrado cuando**: Reserva Pendiente/Confirmada sin habitaciones asignadas

**Contenido**:
- Header: ID de reserva, titular
- Info card: Tipo de habitación, cantidad de huéspedes
- Grid 4x4: Habitaciones disponibles del tipo de la reserva
- Click para seleccionar/deseleccionar (border primary + bg primary/10)
- Contador de habitaciones seleccionadas
- Botón "Asignar Habitaciones" (success, disabled si 0 seleccionadas)
- Toast success al confirmar

#### ✅ Modal de Check-in

**Mostrado cuando**: Reserva Confirmada con habitaciones asignadas

**Flujo**:
1. **Header**: ID, titular, cantidad de huéspedes
2. **Indicador de progreso**: Círculos numerados por cada huésped
3. **Formulario por huésped**: Se muestra 1 huésped a la vez
   - Título: "Huésped {N}: {Nombre}"
   - CI / Pasaporte * (required)
   - Nacionalidad * (required)
   - Año de Nacimiento * (required, type: number)
   - Sexo * (required, dropdown: Masculino, Femenino, Otro)
   - Profesión (optional, text)
   - Ciudad de Procedencia * (required)
   - Motivo de Viaje * (required, dropdown: Turismo, Trabajo, Negocios, Familiar, Otro)
4. **Validación por huésped**: Todos los campos requeridos deben estar llenos
5. **Navegación**:
   - Botón "Anterior" (vuelve al huésped previo, disabled en huésped 1)
   - Botón "Cancelar" (cierra modal)
   - Botón "Siguiente" (avanza al siguiente huésped, valida antes)
   - Botón "Completar Check-in" (último huésped, valida y muestra toast success)
6. **Mensajes de error**: Se muestran en rojo debajo del formulario

**Estado del formulario**:
- Los datos se guardan en `guestFormsData` (Record<string, Partial<Guest>>)
- Al navegar entre huéspedes, los datos ya ingresados se mantienen
- La validación solo ocurre al intentar avanzar/completar

#### 📄 Modal de Detalle

**Contenido**:
- ID de reserva + Badge de estado
- Card destacado: Titular de la reserva
- **Sección Huéspedes**:
  - Contador: "Huéspedes ({cantidad})"
  - Lista en cards con nombres
- **Sección Habitaciones**:
  - Chips naranjas con "Hab. {número}"
  - O "Pendiente de asignación" si no hay
- **Grid 2×3 con información**:
  - Tipo
  - Canal
  - Check-in
  - Check-out
  - Noches
  - Total (resaltado)

#### ✏️ Modal de Edición

**Contenido**:
- Titular (input)
- Check-in / Check-out (date inputs)
- Tipo (dropdown)
- Estado (dropdown: Pendiente, Confirmada, Check-in, Check-out, Cancelada)
- Canal (dropdown)
- Botón "Guardar Cambios" (muestra toast success)

#### ❌ Modal de Cancelación

**Confirmación destructiva**:
- Warning card rojo: Pregunta de confirmación con ID y titular
- Mensaje: "Esta acción no se puede deshacer"
- Botón "No, mantener" (secondary)
- Botón "Sí, cancelar reserva" (destructive)
- Toast success al confirmar

#### 📊 Estructura de Datos

```typescript
type ReservationStatus = 'Pendiente' | 'Confirmada' | 'Check-in' | 'Check-out' | 'Cancelada';
type RoomType = 'Simple' | 'Doble' | 'Suite';
type Channel = 'Directo' | 'Booking' | 'Airbnb' | 'Teléfono' | 'Email';

interface Guest {
  nombre: string;
  documento: string;
  nacionalidad: string;
  añoNacimiento: string;
  sexo: string;
  profesion: string;
  ciudadProcedencia: string;
  motivoViaje: string;
}

interface Reservation {
  id: string;
  titular: string;
  huespedes: string[];
  habitaciones: string[];
  tipo: RoomType;
  checkin: string;
  checkout: string;
  noches: number;
  total: string;
  estado: ReservationStatus;
  canal: Channel;
  guestData?: Record<string, Guest>;
}
```

**Habitaciones disponibles por tipo**:
```typescript
const availableRooms: Record<RoomType, string[]> = {
  'Simple': ['101', '102', '103', '112', '113', '114'],
  'Doble': ['201', '202', '203', '205', '206', '207'],
  'Suite': ['301', '302', '401', '402'],
};
```

#### 🎨 Estados y Badges

| Estado | Variant | Color | Descripción |
|--------|---------|-------|-------------|
| Pendiente | warning | Amarillo | Esperando confirmación |
| Confirmada | success | Verde | Confirmada, pre check-in |
| Check-in | info | Azul | Huésped en hotel |
| Check-out | default | Gris | Completada |
| Cancelada | error | Rojo | Reserva cancelada |

#### ✅ Validaciones Implementadas

**Paso 1 - Titular**:
- ✓ Nombre no vacío
- ✓ Email no vacío
- ✓ Teléfono no vacío

**Paso 2 - Estadía**:
- ✓ Check-in requerido
- ✓ Check-out requerido
- ✓ Check-out > Check-in

**Paso 3 - Huéspedes**:
- ✓ Al menos 1 huésped

**Paso 4 - Habitaciones**:
- ✓ Al menos 1 habitación seleccionada

**Check-in - Por cada huésped**:
- ✓ Documento requerido
- ✓ Nacionalidad requerida
- ✓ Año nacimiento requerido
- ✓ Sexo requerido
- ✓ Ciudad procedencia requerida
- ✓ Motivo viaje requerido

#### 🎯 Estados de Feedback

**Toast Success**:
- "Reserva creada exitosamente" (al crear)
- "Habitaciones asignadas exitosamente" (al asignar)
- "Check-in completado exitosamente" (al completar check-in)
- "Reserva actualizada" (al editar)
- "Reserva cancelada" (al cancelar)

**Mensajes de Error** (mostrados en card rojo):
- Validaciones de cada paso del wizard
- Validaciones de cada huésped en check-in
- Formato: texto claro y específico del error

**Estado Vacío**:
- "No se encontraron reservas" (cuando filtros no coinciden)

#### 🔄 Flujos de Usuario Completos

**Crear Reserva**:
1. Click "Nueva Reserva"
2. Completar datos titular → "Siguiente"
3. Completar detalles estadía → "Siguiente"
4. Agregar huéspedes → "Siguiente"
5. Seleccionar habitaciones → "Siguiente"
6. Revisar resumen → "Crear Reserva"
7. Ver toast success
8. Modal se cierra, formulario se resetea

**Asignar Habitaciones**:
1. Click icono Home (naranja) en reserva sin habitaciones
2. Seleccionar habitaciones disponibles
3. Click "Asignar Habitaciones"
4. Ver toast success
5. Modal se cierra

**Realizar Check-in**:
1. Click icono CheckCircle (verde) en reserva confirmada con habitaciones
2. Completar formulario huésped 1 → "Siguiente"
3. Completar formulario huésped 2 → "Siguiente"
4. ... (repetir por cada huésped)
5. Completar último huésped → "Completar Check-in"
6. Ver toast success
7. Modal se cierra, estado cambia a Check-in

**Cancelar Reserva**:
1. Click icono X (rojo) en reserva activa
2. Leer confirmación
3. Click "Sí, cancelar reserva"
4. Ver toast success
5. Modal se cierra, estado cambia a Cancelada

#### 📝 Notas Pendientes

- [ ] Integración con sistema de habitaciones real (actualmente usa mock de availableRooms)
- [ ] Persistencia de datos (actualmente todo es mock)
- [ ] Validación de disponibilidad real de habitaciones por fechas
- [ ] Cálculo de precio dinámico basado en tarifas del sistema
- [ ] Impresión de comprobante de reserva
- [ ] Notificaciones por email/SMS al crear/modificar reserva
- [ ] Gestión de depósitos/anticipos
- [ ] Historial de cambios de estado de la reserva
- [ ] Integración con módulo de facturación
- [ ] Exportación de datos de check-in (libro de registro)
- [ ] Validación de formato de documentos por país
- [ ] Auto-asignación inteligente de habitaciones

---

### 3. Huéspedes

**Archivo**: `src/app/components/Huespedes.tsx`

#### 📊 KPIs (4 cards en grid de 4 columnas)

- **Total Huéspedes**: Total de huéspedes registrados en el sistema (icon: Users, variant: default)
- **Hospedados Actualmente**: Huéspedes con estadía activa (icon: Home, variant: default, color: info)
- **Huéspedes Frecuentes**: Huéspedes con 5+ estadías o estado Frecuente (icon: Sparkles, variant: default, color: accent)
- **Nuevos Este Mes**: Huéspedes con estado Nuevo (icon: UserPlus, variant: default, color: success)

#### 🔍 Filtros Avanzados

**Búsqueda Principal** (con icono Search):
- Por nombre completo
- Por email
- Por documento/pasaporte
- Por ID de huésped
- Placeholder: "Buscar por nombre, email, documento o ID..."
- Flex: `1 1 auto`, minWidth: 200px

**Filtros por Dropdown**:
1. **Estado**: Todos, Hospedado, Huésped Anterior, Frecuente, Nuevo
2. **Nacionalidad**: Todas, [lista dinámica de nacionalidades únicas]
3. **Última visita desde**: Date picker (filtra huéspedes con visita >= fecha seleccionada)

**Botón "Limpiar filtros"**: Aparece cuando hay filtros activos (searchTerm !== '' || filterEstado !== 'Todos' || filterNacionalidad !== 'Todas' || filterUltimaVisita !== '')

#### 👤 Vista Principal: Guest Cards Grid

**Grid Responsive**:
```tsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
style={{ gap: '20px' }}
```

**Estructura de Cada Card**:
```tsx
<div className="bg-card border border-border hover:shadow-lg transition-shadow">
  {/* Header con nombre, ID y badge de estado */}
  <div className="flex items-start justify-between">
    <div>
      <h3>{guest.nombre}</h3>
      <p className="text-muted-foreground">{guest.id}</p>
    </div>
    <Badge variant={getEstadoBadgeVariant(guest.estado)}>{guest.estado}</Badge>
  </div>
  
  {/* Contact Info con iconos */}
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
    <IdCard /> {guest.documento}
    <Mail /> {guest.email}
    <Phone /> {guest.telefono}
    <MapPin /> {guest.ciudadOrigen}
  </div>
  
  {/* Stats */}
  <div className="grid grid-cols-2">
    <div>Total Estadías: {guest.totalEstadias}</div>
    <div>Última Visita: {guest.ultimaVisita || 'N/A'}</div>
  </div>
  
  {/* Quick Actions (3 botones) */}
  <div className="flex items-center flex-wrap">
    <button onClick={openDetailModal}>Ver <Eye /></button>
    <button onClick={openEditModal}>Editar <Edit /></button>
    <button onClick={openReservationModal}>Nueva Reserva <Home /></button>
  </div>
</div>
```

**Quick Actions Explicados**:
1. **Ver** (Eye, botón principal): Abre modal de detalle con info completa y historial
2. **Editar** (Edit, botón icono): Abre modal de edición del huésped
3. **Nueva Reserva** (Home, botón icono primary): Abre flujo rápido de creación de reserva

#### 📝 TypeScript Types

```typescript
type GuestStatus = 'Hospedado' | 'Anterior' | 'Frecuente' | 'Nuevo';
type Gender = 'Masculino' | 'Femenino' | 'Otro';
type RoomType = 'Simple' | 'Doble' | 'Suite';

interface StayHistory {
  fecha: string;
  habitacion: string;
  noches: number;
  total: number;
}

interface Guest {
  id: string;
  nombre: string;
  documento: string;
  telefono: string;
  email: string;
  nacionalidad: string;
  añoNacimiento: number;
  sexo: Gender;
  profesion: string;
  ciudadOrigen: string;
  estado: GuestStatus;
  totalEstadias: number;
  ultimaVisita: string | null;
  historial: StayHistory[];
}
```

#### 🎨 Estados y Badges

**Estados de Huésped** (GuestStatus):
- **Hospedado** (info, border-info): Huésped con estadía activa actual
- **Anterior** (default, border-muted): Huésped con estadías pasadas, sin estadía activa
- **Frecuente** (accent, border-accent): Huésped con 5+ estadías o marcado como VIP
- **Nuevo** (success, border-success): Huésped recién registrado sin estadías

**Función de Mapeo**:
```tsx
const getEstadoBadgeVariant = (estado: GuestStatus) => {
  switch (estado) {
    case 'Hospedado': return 'info';
    case 'Anterior': return 'default';
    case 'Frecuente': return 'accent';
    case 'Nuevo': return 'success';
  }
};
```

#### ➕ Modal: Registrar Nuevo Huésped (700px)

**Estructura Agrupada en 3 Secciones**:

**Sección 1: Información Personal**:
- **Nombre Completo** * (required, text, placeholder: "Juan Pérez")
- **Documento / Pasaporte** * (required, text, placeholder: "CI 1234567 SC")
- **Año de Nacimiento** * (required, number, min: 1900, max: año actual, placeholder: "1990")
- **Sexo** * (required, select: Masculino, Femenino, Otro)
- **Profesión** (optional, text, placeholder: "Ingeniero")

**Sección 2: Información de Contacto**:
- **Teléfono** * (required, tel, placeholder: "+591 71234567")
- **Email** * (required, email, placeholder: "correo@ejemplo.com")

**Sección 3: Información de Origen**:
- **Nacionalidad** * (required, text, placeholder: "Bolivia")
- **Ciudad de Origen** * (required, text, placeholder: "Santa Cruz")

**Validaciones**:
```tsx
const validateRegisterGuest = (): boolean => {
  if (!regNombre.trim()) {
    setRegError('El nombre completo es requerido');
    return false;
  }
  if (!regDocumento.trim()) {
    setRegError('El documento es requerido');
    return false;
  }
  // Check duplicate document
  if (huespedesData.some(g => g.documento.toLowerCase() === regDocumento.trim().toLowerCase())) {
    setRegError(`Ya existe un huésped con el documento ${regDocumento}`);
    return false;
  }
  if (!regTelefono.trim()) {
    setRegError('El teléfono es requerido');
    return false;
  }
  if (!validatePhone(regTelefono)) {
    setRegError('El teléfono debe tener al menos 8 dígitos');
    return false;
  }
  if (!regEmail.trim()) {
    setRegError('El email es requerido');
    return false;
  }
  if (!validateEmail(regEmail)) {
    setRegError('El email no es válido');
    return false;
  }
  if (!regNacionalidad.trim()) {
    setRegError('La nacionalidad es requerida');
    return false;
  }
  if (!regAñoNacimiento || regAñoNacimiento < 1900 || regAñoNacimiento > new Date().getFullYear()) {
    setRegError('El año de nacimiento debe estar entre 1900 y el año actual');
    return false;
  }
  if (!regCiudadOrigen.trim()) {
    setRegError('La ciudad de origen es requerida');
    return false;
  }
  return true;
};

// Email validation regex
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Phone validation (at least 8 digits)
const validatePhone = (phone: string): boolean => {
  const digitsOnly = phone.replace(/\D/g, '');
  return digitsOnly.length >= 8;
};
```

**Footer**:
- Botón "Cancelar" (secondary, cierra modal y resetea formulario)
- Botón "Registrar Huésped" (primary, valida y crea)
- Toast success: "Huésped {nombre} registrado exitosamente"

**Efecto al Registrar**:
- Nuevo huésped se agrega con estado 'Nuevo'
- `totalEstadias` = 0
- `ultimaVisita` = null
- `historial` = []
- ID auto-generado: "H-{número con padding}"

#### 👁️ Modal: Detalle de Huésped (800px)

**Estructura**:

**Header**:
- Avatar circular con inicial del nombre (64x64px, bg-primary)
- Nombre del huésped (h3, 20px)
- ID del huésped (muted-foreground, 14px)
- Badge de estado

**Sección 1: Información Personal** (grid 2 columnas con cards):
- **Documento**: {documento}
- **Nacionalidad**: {nacionalidad}
- **Año de Nacimiento**: {añoNacimiento}
- **Sexo**: {sexo}
- **Profesión**: {profesion || 'N/A'}
- **Ciudad de Origen**: {ciudadOrigen}

**Sección 2: Información de Contacto** (grid 2 columnas):
- **Email**: {email}
- **Teléfono**: {telefono}

**Sección 3: Estadísticas** (grid 3 columnas):
- **Total Estadías**: {totalEstadias} (con fondo primary/10, texto primary)
- **Última Visita**: {ultimaVisita || 'N/A'}
- **Estado**: Badge con color semántico

**Sección 4: Historial de Estadías**:
- Título: "Historial de Estadías" (h4, 16px)
- Tabla con columnas: Fecha, Habitación, Noches, Total
- Row hover: bg-muted/30
- Si historial.length === 0: Empty state con icono Calendar y mensaje "No hay historial de estadías registrado"

**Footer**:
- Botón "Editar Información" (secondary, abre Edit modal)
- Botón "Nueva Reserva" (primary, abre Reservation modal)

#### ✏️ Modal: Editar Huésped (700px)

**Estructura** (idéntica a Registrar, pero con valores pre-cargados):

**Header**:
- Título: "Editar Huésped - {nombre actual}"

**Secciones 1-3**: Igual que Registrar con campos pre-llenados

**Validaciones**:
```tsx
const validateEditGuest = (): boolean => {
  // Same validations as register
  
  // Check duplicate document (excluding current guest)
  if (editingGuest && editDocumento.trim().toLowerCase() !== editingGuest.documento.toLowerCase() &&
      huespedesData.some(g => g.documento.toLowerCase() === editDocumento.trim().toLowerCase())) {
    setEditError(`Ya existe un huésped con el documento ${editDocumento}`);
    return false;
  }
  
  // ... rest of validations
  return true;
};
```

**Footer**:
- Botón "Cancelar" (secondary)
- Botón "Guardar Cambios" (primary, valida y actualiza)
- Toast success: "Información de {nombre} actualizada exitosamente"

**Efecto al Editar**:
- Los datos del huésped se actualizan en el array
- Si el Detail modal está abierto para ese huésped, se actualiza automáticamente
- Estado, totalEstadias, ultimaVisita e historial NO se modifican (son de solo lectura)

#### 🏠 Modal: Nueva Reserva desde Huésped (700px)

**Mostrado cuando**: Click en botón "Nueva Reserva" en card o detail modal

**Header**:
- Título: "Nueva Reserva - {nombre del huésped}"

**Sección 1: Resumen de Huésped** (card destacado):
```tsx
<div className="bg-primary/10 border border-primary/20">
  <h4>Huésped</h4>
  <div className="grid grid-cols-3">
    <div>Nombre: {guest.nombre}</div>
    <div>Email: {guest.email}</div>
    <div>Teléfono: {guest.telefono}</div>
  </div>
</div>
```

**Sección 2: Fechas de Estadía** (grid 2 columnas):
- **Check-in** * (required, date, min: hoy)
- **Check-out** * (required, date, min: check-in)

**Sección 3: Detalles de la Habitación** (grid 2 columnas):
- **Tipo de Habitación** * (required, select con precios):
  - Simple - Bs 400/noche
  - Doble - Bs 600/noche
  - Suite - Bs 1000/noche
- **Cantidad de Huéspedes** * (required, number, min: 1, placeholder: "1")

**Sección 4: Canal y Habitación** (grid 2 columnas):
- **Canal de Reserva** * (required, select: Directo, Booking, Airbnb, Teléfono, Email)
- **Habitación** * (required, select dinámico):
  - Filtra habitaciones disponibles por tipo seleccionado
  - Muestra: "{numero} - Bs {precio}/noche"
  - Actualiza cuando cambia tipo de habitación

**Sección 5: Resumen** (aparece cuando todos los campos están completos):
```tsx
<div className="bg-muted/20 border border-border">
  <h4>Resumen</h4>
  <div className="grid grid-cols-3">
    <div>Noches: {calculatedNights}</div>
    <div>Precio/noche: Bs {roomPrice}</div>
    <div>Total: Bs {total} (text-primary, 18px)</div>
  </div>
</div>
```

**Validaciones**:
```tsx
const validateReservation = (): boolean => {
  if (!resCheckin) {
    setResError('La fecha de check-in es requerida');
    return false;
  }
  if (!resCheckout) {
    setResError('La fecha de check-out es requerida');
    return false;
  }
  const checkin = new Date(resCheckin);
  const checkout = new Date(resCheckout);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (checkin < today) {
    setResError('La fecha de check-in no puede ser anterior a hoy');
    return false;
  }
  if (checkout <= checkin) {
    setResError('La fecha de check-out debe ser posterior al check-in');
    return false;
  }
  if (!resHuespedes || resHuespedes < 1) {
    setResError('La cantidad de huéspedes debe ser al menos 1');
    return false;
  }
  if (!resHabitacion) {
    setResError('Debe seleccionar una habitación');
    return false;
  }
  return true;
};
```

**Footer**:
- Botón "Cancelar" (secondary, cierra y resetea)
- Botón "Crear Reserva" (success con icono Home, valida y ejecuta)
- Toast success: "Reserva creada para {nombre} - Habitación {numero} - {noches} noches - Total: Bs {total}"

**Comportamiento Especial**:
- El huésped ya está pre-seleccionado como titular y huésped principal
- No se muestra selector de titular (se usa el huésped actual)
- Al seleccionar tipo de habitación, el dropdown de habitación se resetea y actualiza opciones
- Cálculo automático de noches y total cuando hay check-in + check-out + habitación

#### 🎯 Estados de Feedback

**Toast Notifications** (usando 'sonner'):
- "Huésped {nombre} registrado exitosamente" (success, al registrar)
- "Información de {nombre} actualizada exitosamente" (success, al editar)
- "Reserva creada para {nombre} - Habitación {numero} - {noches} noches - Total: Bs {total}" (success, al crear reserva)

**Empty State** (cuando filteredGuests.length === 0):
```tsx
<div className="bg-card border border-border text-center">
  <Users className="w-16 h-16 text-muted-foreground mx-auto" />
  <h3>
    {hasActiveFilters ? 'No se encontraron huéspedes' : 'No hay huéspedes registrados'}
  </h3>
  <p className="text-muted-foreground">
    {hasActiveFilters
      ? 'Intenta ajustar los filtros de búsqueda'
      : 'Registra el primer huésped para comenzar'}
  </p>
  {!hasActiveFilters && (
    <button onClick={() => setShowRegisterModal(true)}>
      <Plus /> Registrar Huésped
    </button>
  )}
</div>
```

**Mensajes de Error** (en modales):
- Color: text-destructive (#dc2626)
- Font-size: 14px
- Margin-top: 8px
- Se muestran debajo del contenido del modal
- Se limpian al resetear el formulario

#### 🔄 Filtering Logic

```tsx
const filteredGuests = huespedesData.filter(guest => {
  // Search term (nombre, email, documento, id)
  if (searchTerm &&
      !guest.nombre.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !guest.email.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !guest.documento.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !guest.id.toLowerCase().includes(searchTerm.toLowerCase())) {
    return false;
  }

  // Filter by estado
  if (filterEstado !== 'Todos') {
    if (filterEstado === 'Hospedado' && guest.estado !== 'Hospedado') return false;
    if (filterEstado === 'Anterior' && guest.estado !== 'Anterior') return false;
    if (filterEstado === 'Frecuente' && guest.estado !== 'Frecuente') return false;
    if (filterEstado === 'Nuevo' && guest.estado !== 'Nuevo') return false;
  }

  // Filter by nacionalidad
  if (filterNacionalidad !== 'Todas' && guest.nacionalidad !== filterNacionalidad) {
    return false;
  }

  // Filter by last visit
  if (filterUltimaVisita && guest.ultimaVisita) {
    const visitDate = new Date(guest.ultimaVisita);
    const filterDate = new Date(filterUltimaVisita);
    if (visitDate < filterDate) return false;
  }

  return true;
});
```

#### 📌 State Management (Variables de Estado)

**Data**:
```tsx
const [huespedesData, setHuespedesData] = useState<Guest[]>([...]);
```

**Filters** (4 variables):
```tsx
const [searchTerm, setSearchTerm] = useState('');
const [filterEstado, setFilterEstado] = useState<string>('Todos');
const [filterNacionalidad, setFilterNacionalidad] = useState<string>('Todas');
const [filterUltimaVisita, setFilterUltimaVisita] = useState<string>('');
```

**Modals Visibility** (4 variables):
```tsx
const [showDetailModal, setShowDetailModal] = useState(false);
const [showRegisterModal, setShowRegisterModal] = useState(false);
const [showEditModal, setShowEditModal] = useState(false);
const [showReservationModal, setShowReservationModal] = useState(false);
```

**Selected Guests** (4 variables):
```tsx
const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);       // For detail modal
const [editingGuest, setEditingGuest] = useState<Guest | null>(null);         // For edit modal
const [reservationGuest, setReservationGuest] = useState<Guest | null>(null); // For reservation modal
```

**Register Form** (9 campos):
```tsx
const [regNombre, setRegNombre] = useState('');
const [regDocumento, setRegDocumento] = useState('');
const [regTelefono, setRegTelefono] = useState('');
const [regEmail, setRegEmail] = useState('');
const [regNacionalidad, setRegNacionalidad] = useState('Bolivia');
const [regAñoNacimiento, setRegAñoNacimiento] = useState<number | ''>('');
const [regSexo, setRegSexo] = useState<Gender>('Masculino');
const [regProfesion, setRegProfesion] = useState('');
const [regCiudadOrigen, setRegCiudadOrigen] = useState('');
const [regError, setRegError] = useState('');
```

**Edit Form** (9 campos, igual que Register):
```tsx
const [editNombre, setEditNombre] = useState('');
const [editDocumento, setEditDocumento] = useState('');
const [editTelefono, setEditTelefono] = useState('');
const [editEmail, setEditEmail] = useState('');
const [editNacionalidad, setEditNacionalidad] = useState('');
const [editAñoNacimiento, setEditAñoNacimiento] = useState<number | ''>('');
const [editSexo, setEditSexo] = useState<Gender>('Masculino');
const [editProfesion, setEditProfesion] = useState('');
const [editCiudadOrigen, setEditCiudadOrigen] = useState('');
const [editError, setEditError] = useState('');
```

**New Reservation Form** (7 campos):
```tsx
const [resCheckin, setResCheckin] = useState('');
const [resCheckout, setResCheckout] = useState('');
const [resTipoHabitacion, setResTipoHabitacion] = useState<RoomType>('Simple');
const [resHuespedes, setResHuespedes] = useState<number | ''>(1);
const [resCanal, setResCanal] = useState('Directo');
const [resHabitacion, setResHabitacion] = useState('');
const [resError, setResError] = useState('');
```

#### 📝 Notas de Implementación

**Responsive Layout**:
- Main container: `overflow-x-hidden overflow-y-auto` + `maxWidth: 100%`
- KPI grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`
- Guest cards grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`
- Filters section: `flex-wrap` permite múltiples líneas en pantallas pequeñas

**Accesibilidad**:
- Todos los inputs tienen labels descriptivos
- Placeholders ayudan a entender el formato esperado
- Mensajes de error claros y específicos
- Botones con iconos tienen text descriptivo

**Validaciones Implementadas**:
1. **Registro**:
   - Campos requeridos no vacíos
   - Documento único (no duplicado)
   - Email formato válido (regex)
   - Teléfono mínimo 8 dígitos
   - Año nacimiento entre 1900 y año actual

2. **Edición**:
   - Mismas validaciones que registro
   - Documento único excluyendo al huésped actual

3. **Nueva Reserva**:
   - Fechas requeridas
   - Check-in >= hoy
   - Check-out > check-in
   - Cantidad huéspedes >= 1
   - Habitación seleccionada

**Mejoras Futuras** (Pendientes):

1. **Integración con Módulo Reservas**:
   - Al crear reserva desde huésped, crear entrada real en módulo Reservas
   - Sincronizar estado de huésped con reservas activas
   - Auto-actualizar `ultimaVisita` al completar check-out
   - Auto-actualizar `totalEstadias` al completar estadía

2. **Gestión de Documentos**:
   - Subir foto de documento (CI/pasaporte)
   - Subir foto del huésped
   - Ver galería de documentos en detail modal

3. **Preferencias del Huésped**:
   - Tipo de habitación preferida
   - Preferencias alimenticias
   - Alergias o necesidades especiales
   - Idioma preferido

4. **Sistema de Puntos/Loyalty**:
   - Acumulación de puntos por estadía
   - Niveles: Nuevo → Regular → Frecuente → VIP
   - Descuentos automáticos por nivel
   - Beneficios especiales

5. **Comunicación**:
   - Enviar email de confirmación de registro
   - Enviar recordatorios de check-in
   - Historial de comunicaciones con el huésped

6. **Estadísticas Avanzadas**:
   - Gasto promedio por estadía
   - Habitaciones más reservadas por el huésped
   - Temporadas preferidas
   - Acompañantes frecuentes

7. **Filtros Adicionales**:
   - Por rango de edad
   - Por profesión
   - Por gasto total acumulado
   - Por temporada de última visita

8. **Exportación**:
   - Exportar lista de huéspedes a CSV/Excel
   - Generar reporte de huéspedes frecuentes
   - Mailing list para marketing

---

### 4. Habitaciones

**Archivo**: `src/app/components/Habitaciones.tsx`

#### 📊 KPIs (4 cards en grid de 4 columnas)

- **Disponibles**: Habitaciones listas para reserva (icon: Home, variant: default)
- **Ocupadas**: Habitaciones con huéspedes (icon: Users, variant: default)
- **En Limpieza**: Habitaciones siendo limpiadas (icon: Sparkles, variant: default)
- **Mantenimiento**: Habitaciones requiriendo reparación (icon: Wrench, variant: default)

#### 🔍 Filtros Avanzados

**Búsqueda Principal** (con icono Search):
- Por número de habitación
- Por nombre de huésped actual
- Placeholder: "Buscar por número o huésped..."
- Flex: `1 1 auto`, minWidth: 200px

**Filtros por Dropdown**:
1. **Estado**: Todos, Disponible, Ocupada, Limpieza, Mantenimiento, Reservada
2. **Tipo de Habitación**: Todos, Simple, Doble, Suite
3. **Piso**: Todos, Piso 1, Piso 2, Piso 3, Piso 4

**Botón "Limpiar filtros"**: Aparece cuando hay filtros activos (estado !== 'Todos' || tipo !== 'Todos' || piso !== 'Todos' || searchTerm !== '')

#### 🏠 Vista Principal: Room Cards Grid

**Grid Responsive**:
```tsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
style={{ gap: '20px' }}
```

**Estructura de Cada Card**:
```tsx
<div className="bg-card border hover:shadow-lg transition-shadow">
  {/* Header con número y badge de estado */}
  <div className="flex items-center justify-between">
    <h3>{room.numero}</h3>
    <Badge variant={getEstadoBadgeVariant(room.estado)}>{room.estado}</Badge>
  </div>
  
  {/* Información de la habitación */}
  <div className="grid grid-cols-2" style={{ gap: '12px' }}>
    <div>Tipo: {room.tipo}</div>
    <div>Piso: {room.piso}</div>
    {room.huesped && <div>Huésped: {room.huesped}</div>}
    <div>Precio: Bs {room.precio}/noche</div>
  </div>
  
  {/* Quick Actions (4 botones) */}
  <div className="flex items-center flex-wrap" style={{ gap: '8px' }}>
    <button onClick={openDetailModal}>Ver <Eye /></button>
    <button onClick={openEditModal}>Editar <Edit /></button>
    {room.estado === 'Disponible' && (
      <button onClick={openAssignModal}>Asignar <Home /></button>
    )}
    <button onClick={openStatusModal}>Estado <RefreshCw /></button>
  </div>
</div>
```

**Quick Actions Explicados**:
1. **Ver** (Eye, siempre visible): Abre modal de detalle con info completa
2. **Editar** (Edit, siempre visible): Abre modal de edición de la habitación
3. **Asignar** (Home, solo si Disponible): Abre modal para asignar reserva
4. **Estado** (RefreshCw, siempre visible): Abre modal para cambiar estado

#### 📝 TypeScript Types

```typescript
type RoomStatus = 'Disponible' | 'Ocupada' | 'Limpieza' | 'Mantenimiento' | 'Reservada';
type RoomType = 'Simple' | 'Doble' | 'Suite';

interface Room {
  numero: string;
  tipo: RoomType;
  piso: number;
  estado: RoomStatus;
  huesped: string | null;
  precio: number;
  caracteristicas: string[];
}
```

#### 🎨 Estados y Badges

**Estados de Habitación** (RoomStatus):
- **Disponible** (success, border-success): Lista para nueva reserva
- **Ocupada** (info, border-info): Huésped en la habitación
- **Limpieza** (warning, border-warning): En proceso de limpieza
- **Mantenimiento** (error, border-destructive): Requiere mantenimiento
- **Reservada** (default, border-muted): Tiene reserva futura

**Función de Mapeo**:
```tsx
const getEstadoBadgeVariant = (estado: RoomStatus) => {
  switch (estado) {
    case 'Disponible': return 'success';
    case 'Ocupada': return 'info';
    case 'Limpieza': return 'warning';
    case 'Mantenimiento': return 'error';
    case 'Reservada': return 'default';
  }
};
```

#### ➕ Modal: Nueva Habitación (800px)

**Estructura Agrupada**:

**Sección 1: Información Básica** (grid 2 columnas):
- **Número de Habitación** * (required, text, placeholder: "101")
- **Piso** * (required, number, min: 1, max: 10, placeholder: "1")
- **Tipo de Habitación** * (required, select: Simple, Doble, Suite)
- **Precio por Noche (Bs)** * (required, number, min: 0, placeholder: "150")

**Sección 2: Estado Inicial** (1 columna):
- **Estado** * (required, select: Disponible, Limpieza, Mantenimiento)
- Info message: "Las habitaciones nuevas no pueden crearse como 'Ocupada' o 'Reservada'"

**Sección 3: Características** (scrollable area, max-height: 250px):
- **16 features en grid 2 columnas** con checkboxes:
  - WiFi, TV, Aire Acondicionado, Calefacción
  - Minibar, Caja Fuerte, Escritorio, Teléfono
  - Balcón, Vista al Mar, Bañera, Ducha
  - Secador de Pelo, Plancha, Cafetera, Refrigerador

**Validaciones**:
```tsx
const validateNewRoom = (): boolean => {
  if (!newNumero.trim()) {
    setNewError('El número de habitación es requerido');
    return false;
  }
  if (habitacionesData.some(r => r.numero === newNumero.trim())) {
    setNewError(`La habitación ${newNumero} ya existe`);
    return false;
  }
  if (!newPiso || newPiso < 1 || newPiso > 10) {
    setNewError('El piso debe estar entre 1 y 10');
    return false;
  }
  if (!newPrecio || newPrecio <= 0) {
    setNewError('El precio debe ser mayor a 0');
    return false;
  }
  return true;
};
```

**Footer**:
- Botón "Cancelar" (secondary, cierra modal y resetea formulario)
- Botón "Crear Habitación" (primary, valida y crea)
- Toast success: "Habitación {numero} creada exitosamente"

#### ✏️ Modal: Editar Habitación (800px)

**Estructura** (igual que Nueva Habitación pero con valores pre-cargados):

**Sección 1: Información Básica** (grid 2 columnas):
- **Número de Habitación** * (pre-cargado)
- **Piso** * (pre-cargado)
- **Tipo de Habitación** * (pre-cargado)
- **Precio por Noche (Bs)** * (pre-cargado)

**Sección 2: Estado** (1 columna):
- **Estado** * (select con TODOS los estados: Disponible, Ocupada, Limpieza, Mantenimiento, Reservada)
- Nota: En Edit modal sí se permite cambiar a cualquier estado

**Sección 3: Características** (scrollable, max-height: 250px):
- Grid 2 columnas con 16 features checkboxes
- Checkboxes pre-marcados según características actuales

**Validaciones**:
```tsx
const validateEditRoom = (): boolean => {
  if (!editNumero.trim()) {
    setEditError('El número de habitación es requerido');
    return false;
  }
  // Verificar duplicados solo si el número cambió
  if (editingRoom && editNumero.trim() !== editingRoom.numero && 
      habitacionesData.some(r => r.numero === editNumero.trim())) {
    setEditError(`La habitación ${editNumero} ya existe`);
    return false;
  }
  if (!editPiso || editPiso < 1 || editPiso > 10) {
    setEditError('El piso debe estar entre 1 y 10');
    return false;
  }
  if (!editPrecio || editPrecio <= 0) {
    setEditError('El precio debe ser mayor a 0');
    return false;
  }
  return true;
};
```

**Footer**:
- Botón "Cancelar" (secondary)
- Botón "Guardar Cambios" (primary, valida y actualiza)
- Toast success: "Habitación {numero} actualizada exitosamente"

#### 👁️ Modal: Detalle de Habitación (700px)

**Estructura con Jerarquía Clara**:

**Header**:
- Habitación {numero} (h3, 18px)
- Badge de estado (esquina superior derecha)

**Sección 1: Información Principal** (grid 2 columnas):
- **Número**: {numero}
- **Piso**: {piso}
- **Tipo**: {tipo}
- **Precio**: Bs {precio}/noche
- **Estado**: Badge con color

**Sección 2: Huésped Actual** (si room.huesped !== null):
- Card con fondo primary/10 y borde primary/20
- Icono User
- Texto: "Huésped Actual: {huesped}"

**Sección 3: Características** (si tiene características):
- Título: "Características" (muted-foreground, 12px)
- Flex wrap con badges para cada característica
- Badge style: bg-muted/50, border-border, 12px

**Footer**:
- Botón "Cerrar" (secondary)

#### 🏠 Modal: Asignar Reserva (700px)

**Mostrado cuando**: Click en botón "Asignar" en room card con estado "Disponible"

**Header**:
- Título: "Asignar Reserva a Habitación {numero}"

**Sección 1: Resumen de Habitación Seleccionada**:
```tsx
<div className="bg-primary/10 border border-primary/20" 
     style={{ padding: '16px', borderRadius: '10px', marginBottom: '24px' }}>
  <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>
    Habitación Seleccionada
  </h4>
  <div className="grid grid-cols-3" style={{ gap: '16px' }}>
    <div>
      <p className="text-muted-foreground" style={{ fontSize: '12px' }}>Número</p>
      <p style={{ fontSize: '16px', fontWeight: 500 }}>{assigningRoom.numero}</p>
    </div>
    <div>
      <p className="text-muted-foreground" style={{ fontSize: '12px' }}>Tipo</p>
      <p style={{ fontSize: '16px', fontWeight: 500 }}>{assigningRoom.tipo}</p>
    </div>
    <div>
      <p className="text-muted-foreground" style={{ fontSize: '12px' }}>Precio</p>
      <p style={{ fontSize: '16px', fontWeight: 500 }}>Bs {assigningRoom.precio}/noche</p>
    </div>
  </div>
</div>
```

**Sección 2: Datos de la Reserva** (grid 2 columnas):
- **Nombre del Titular** * (required, text)
- **Teléfono** * (required, tel)
- **Fecha de Llegada** * (required, date, min: hoy)
- **Cantidad de Noches** * (required, number, min: 1, placeholder: "1")
- **Canal de Reserva** * (required, select: Directo, Booking, Airbnb, Teléfono, Email)

**Validaciones**:
```tsx
const validateAssignReservation = (): boolean => {
  if (!assignHolder.trim()) {
    setAssignError('El nombre del titular es requerido');
    return false;
  }
  if (!assignPhone.trim()) {
    setAssignError('El teléfono es requerido');
    return false;
  }
  if (!assignCheckin) {
    setAssignError('La fecha de llegada es requerida');
    return false;
  }
  const checkinDate = new Date(assignCheckin);
  if (checkinDate < new Date(new Date().setHours(0, 0, 0, 0))) {
    setAssignError('La fecha de llegada no puede ser anterior a hoy');
    return false;
  }
  if (!assignNights || assignNights < 1) {
    setAssignError('La cantidad de noches debe ser al menos 1');
    return false;
  }
  if (!assignChannel) {
    setAssignError('El canal de reserva es requerido');
    return false;
  }
  return true;
};
```

**Footer**:
- Botón "Cancelar" (secondary, cierra y resetea)
- Botón "Asignar Reserva" (success, valida y ejecuta)
- Toast success: "Reserva asignada a habitación {numero}"

**Efecto al Asignar**:
- Estado de habitación cambia a "Ocupada"
- `huesped` se actualiza con el nombre del titular
- Modal se cierra y formulario se resetea

#### 🔄 Modal: Cambiar Estado (600px)

**Mostrado cuando**: Click en botón "Estado" en cualquier room card

**Header**:
- Título: "Cambiar Estado - Habitación {numero}"

**Sección 1: Estado Actual**:
```tsx
<div className="bg-muted/20 border border-border" 
     style={{ padding: '16px', borderRadius: '10px', marginBottom: '20px' }}>
  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
    Estado Actual
  </p>
  <Badge variant={getEstadoBadgeVariant(statusRoom.estado)} 
         style={{ fontSize: '14px', padding: '6px 14px' }}>
    {statusRoom.estado}
  </Badge>
</div>
```

**Sección 2: Selección de Nuevo Estado**:
- Label: "Nuevo Estado"
- 5 botones visuales en grid 1 columna con gap 12px:

```tsx
{(['Disponible', 'Ocupada', 'Limpieza', 'Mantenimiento', 'Reservada'] as RoomStatus[]).map((status) => (
  <button
    key={status}
    onClick={() => setNewStatus(status)}
    className={`border-2 ${
      newStatus === status 
        ? 'border-primary bg-primary/10' 
        : 'border-border bg-card'
    } hover:border-primary/50 transition-all`}
    style={{
      padding: '16px',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      cursor: 'pointer',
      width: '100%'
    }}>
    <span style={{ fontSize: '14px', fontWeight: 500 }}>{status}</span>
    <Badge variant={getEstadoBadgeVariant(status)}>{status}</Badge>
  </button>
))}
```

**Validaciones**:
```tsx
const validateStatusChange = (): boolean => {
  if (!newStatus) {
    setStatusError('Debe seleccionar un nuevo estado');
    return false;
  }
  if (newStatus === statusRoom.estado) {
    setStatusError('El nuevo estado debe ser diferente al actual');
    return false;
  }
  // Regla de negocio: No se puede marcar Disponible una habitación Ocupada sin hacer check-out
  if (statusRoom.estado === 'Ocupada' && newStatus === 'Disponible' && statusRoom.huesped) {
    setStatusError('No puede marcar como Disponible una habitación Ocupada. Realice el check-out primero.');
    return false;
  }
  return true;
};
```

**Footer**:
- Botón "Cancelar" (secondary)
- Botón "Cambiar Estado" (primary, valida y actualiza)
- Toast success: "Estado de habitación {numero} cambiado a {newStatus}"

**Efecto al Cambiar Estado**:
- Si el nuevo estado es "Disponible": `huesped` se resetea a `null`
- Estado se actualiza en el array `habitacionesData`
- Modal se cierra y formulario se resetea

#### 🎯 Estados de Feedback

**Toast Notifications** (usando 'sonner'):
- "Habitación {numero} creada exitosamente" (success, al crear)
- "Habitación {numero} actualizada exitosamente" (success, al editar)
- "Reserva asignada a habitación {numero}" (success, al asignar)
- "Estado de habitación {numero} cambiado a {newStatus}" (success, al cambiar estado)

**Empty State** (cuando filteredRooms.length === 0):
```tsx
<div className="bg-card border border-border text-center" 
     style={{ padding: '48px', borderRadius: '12px' }}>
  <Home className="w-16 h-16 text-muted-foreground mx-auto" 
        style={{ marginBottom: '16px' }} />
  <h3 style={{ fontSize: '18px', fontWeight: 500, marginBottom: '8px' }}>
    {searchTerm || filterEstado !== 'Todos' || filterTipo !== 'Todos' || filterPiso !== 'Todos'
      ? 'No se encontraron habitaciones'
      : 'No hay habitaciones registradas'}
  </h3>
  <p className="text-muted-foreground" style={{ fontSize: '14px', marginBottom: '24px' }}>
    {searchTerm || filterEstado !== 'Todos' || filterTipo !== 'Todos' || filterPiso !== 'Todos'
      ? 'Intenta ajustar los filtros de búsqueda'
      : 'Crea la primera habitación para comenzar'}
  </p>
  {!searchTerm && filterEstado === 'Todos' && filterTipo === 'Todos' && filterPiso === 'Todos' && (
    <button onClick={() => setShowNewModal(true)} 
            className="bg-primary text-primary-foreground hover:bg-primary/90">
      <Plus className="w-4 h-4" />
      Nueva Habitación
    </button>
  )}
</div>
```

**Mensajes de Error** (en modales):
- Color: text-destructive (#dc2626)
- Font-size: 14px
- Margin-top: 8px
- Se muestran debajo del contenido del modal
- Se limpian al resetear el formulario

#### 📋 Lista de Características Disponibles

```typescript
const availableFeatures = [
  'WiFi',
  'TV',
  'Aire Acondicionado',
  'Calefacción',
  'Minibar',
  'Caja Fuerte',
  'Escritorio',
  'Teléfono',
  'Balcón',
  'Vista al Mar',
  'Bañera',
  'Ducha',
  'Secador de Pelo',
  'Plancha',
  'Cafetera',
  'Refrigerador',
];
```

#### 📌 State Management (13 Variables)

```tsx
// Data
const [habitacionesData, setHabitacionesData] = useState<Room[]>([...]);

// Filters
const [searchTerm, setSearchTerm] = useState('');
const [filterEstado, setFilterEstado] = useState<string>('Todos');
const [filterTipo, setFilterTipo] = useState<string>('Todos');
const [filterPiso, setFilterPiso] = useState<string>('Todos');

// Modals visibility
const [showDetailModal, setShowDetailModal] = useState(false);
const [showNewModal, setShowNewModal] = useState(false);
const [showEditModal, setShowEditModal] = useState(false);
const [showAssignModal, setShowAssignModal] = useState(false);
const [showStatusModal, setShowStatusModal] = useState(false);

// Selected rooms for modals
const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
const [editingRoom, setEditingRoom] = useState<Room | null>(null);
const [assigningRoom, setAssignRoom] = useState<Room | null>(null);
const [statusRoom, setStatusRoom] = useState<Room | null>(null);

// New Room form (8 fields)
const [newNumero, setNewNumero] = useState('');
const [newPiso, setNewPiso] = useState<number | ''>('');
const [newTipo, setNewTipo] = useState<RoomType>('Simple');
const [newPrecio, setNewPrecio] = useState<number | ''>('');
const [newEstado, setNewEstado] = useState<RoomStatus>('Disponible');
const [newFeatures, setNewFeatures] = useState<string[]>([]);
const [newError, setNewError] = useState('');

// Edit Room form (8 fields, same as New)
const [editNumero, setEditNumero] = useState('');
const [editPiso, setEditPiso] = useState<number | ''>('');
const [editTipo, setEditTipo] = useState<RoomType>('Simple');
const [editPrecio, setEditPrecio] = useState<number | ''>('');
const [editEstado, setEditEstado] = useState<RoomStatus>('Disponible');
const [editFeatures, setEditFeatures] = useState<string[]>([]);
const [editError, setEditError] = useState('');

// Assign Reservation form (6 fields)
const [assignHolder, setAssignHolder] = useState('');
const [assignPhone, setAssignPhone] = useState('');
const [assignCheckin, setAssignCheckin] = useState('');
const [assignNights, setAssignNights] = useState<number | ''>('');
const [assignChannel, setAssignChannel] = useState('');
const [assignError, setAssignError] = useState('');

// Change Status form (2 fields)
const [newStatus, setNewStatus] = useState<RoomStatus | ''>('');
const [statusError, setStatusError] = useState('');
```

#### 🔄 Filtering Logic

```tsx
const filteredRooms = habitacionesData.filter(room => {
  // Search term (numero o huesped)
  if (searchTerm && !room.numero.toLowerCase().includes(searchTerm.toLowerCase()) && 
      !(room.huesped && room.huesped.toLowerCase().includes(searchTerm.toLowerCase()))) {
    return false;
  }
  
  // Filter by estado
  if (filterEstado !== 'Todos' && room.estado !== filterEstado) {
    return false;
  }
  
  // Filter by tipo
  if (filterTipo !== 'Todos' && room.tipo !== filterTipo) {
    return false;
  }
  
  // Filter by piso
  if (filterPiso !== 'Todos' && room.piso.toString() !== filterPiso) {
    return false;
  }
  
  return true;
});
```

#### 📝 Notas de Implementación

**Responsive Layout**:
- Main container: `overflow-x-hidden overflow-y-auto` + `maxWidth: 100%`
- KPI grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`
- Room cards grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`
- Filters section: `flex-wrap` permite múltiples líneas en pantallas pequeñas

**Accesibilidad**:
- Todos los inputs tienen labels
- Placeholders descriptivos
- Mensajes de error claros y específicos
- Botones con iconos tienen texto descriptivo

**Mejoras Futuras** (Pendientes):
1. **Integración con módulo Reservas**:
   - Al asignar reserva desde Habitaciones, crear entrada en módulo Reservas
   - Sincronizar estado de habitaciones con estado de reservas
   
2. **Historial de Habitación**:
   - Modal adicional para ver historial de huéspedes
   - Fechas de check-in/check-out pasados
   - Promedio de estadía
   
3. **Mantenimiento Programado**:
   - Al cambiar estado a "Mantenimiento", agregar campo de descripción del problema
   - Fecha estimada de finalización
   - Asignación de personal de mantenimiento
   
4. **Limpieza Programada**:
   - Queue de habitaciones pendientes de limpieza
   - Asignación a personal de limpieza
   - Tiempo estimado por tipo de habitación
   
5. **Reportes de Habitaciones**:
   - Tasa de ocupación por habitación
   - Ingresos generados por habitación
   - Tiempo promedio de estadía
   - Habitación más/menos solicitada
   
6. **Galería de Fotos**:
   - Agregar fotos a cada habitación
   - Mostrar en modal de detalle
   - Útil para mostrar a huéspedes al asignar

---

### 5. Facturación

**Archivo**: `src/app/components/Facturacion.tsx`

#### 📊 KPIs (5 cards en grid de 5 columnas)

- **Pagadas**: Facturas completamente pagadas (icon: DollarSign, color: success)
- **Pendientes**: Facturas sin pago registrado (icon: Clock, color: warning)
- **Parciales**: Facturas con pago parcial (icon: CreditCard, color: info)
- **Vencidas**: Facturas con pago atrasado (icon: AlertCircle, color: destructive)
- **Total del Mes**: Suma de todos los pagos recibidos (icon: DollarSign, bg: primary)

#### 🔍 Filtros Avanzados

**Búsqueda Principal** (con icono Search):
- Por ID de factura
- Por ID de reserva
- Por nombre de huésped
- Por número de habitación
- Placeholder: "Buscar por ID, reserva, huésped o habitación..."
- Flex: `1 1 auto`, minWidth: 200px

**Filtros por Dropdown**:
1. **Estado**: Todos, Pagado, Pendiente, Parcial, Vencido
2. **Método de Pago**: Todos, Efectivo, Tarjeta, Transferencia, QR
3. **Rango de Fechas**:
   - Desde: Date picker
   - Hasta: Date picker

**Botón "Limpiar filtros"**: Aparece cuando hay filtros activos

#### 📋 Vista Principal: Invoices Table

**Estructura de 3 Niveles** (para overflow horizontal):
```tsx
<div className="bg-card" style={{ padding: '24px', maxWidth: '100%' }}>
  <div style={{ overflowX: 'auto', width: '100%' }}>
    <table style={{ width: '100%', minWidth: '1100px' }}>
      {/* Contenido */}
    </table>
  </div>
</div>
```

**Columnas de la Tabla** (9 columnas, minWidth: 1100px):
1. **ID Factura**: FACT-XXX (fontWeight: 500)
2. **Fecha**: YYYY-MM-DD
3. **Huésped**: Nombre del cliente
4. **Reserva**: RES-XXX
5. **Habitación**: Número de habitación
6. **Total**: Bs X,XXX (fontWeight: 500)
7. **Método Pago**: Efectivo/Tarjeta/Transferencia/QR
8. **Estado**: Badge con color semántico
9. **Acciones**: Botones de acción (5 botones condicionales)

**Acciones por Fila** (según estado del pago):

**Todas las facturas**:
- **Ver** (Eye): Abre modal de detalle completo
- **Descargar PDF** (Download): Descarga PDF de la factura

**Facturas NO Pagadas** (Pendiente, Parcial, Vencido):
- **Registrar Pago** (DollarSign, color success): Abre modal de pago

**Facturas Pendientes**:
- **Marcar como Parcial** (CreditCard, color info): Cambia estado a Parcial
- **Anular** (Ban, color destructive): Elimina factura (solo si no tiene pagos)

#### 📝 TypeScript Types

```typescript
type PaymentStatus = 'Pagado' | 'Pendiente' | 'Parcial' | 'Vencido';
type PaymentMethod = 'Efectivo' | 'Tarjeta' | 'Transferencia' | 'QR';

interface InvoiceItem {
  descripcion: string;
  cantidad: number;
  precio: number;
  total: number;
}

interface Invoice {
  id: string;
  fecha: string;
  huesped: string;
  reserva: string;
  habitacion: string;
  conceptos: InvoiceItem[];
  subtotal: number;
  total: number;
  metodoPago: PaymentMethod | '-';
  estadoPago: PaymentStatus;
  montoPagado?: number;
  fechaPago?: string;
  notas?: string;
}

interface Reservation {
  id: string;
  titular: string;
  habitacion: string;
  checkin: string;
  checkout: string;
  noches: number;
  precioPorNoche: number;
  tipoHabitacion: string;
}
```

#### 🎨 Estados y Badges

**Estados de Pago** (PaymentStatus):
- **Pagado** (success, border-success): Pago completado
- **Pendiente** (warning, border-warning): Sin pago registrado
- **Parcial** (info, border-info): Pago parcial recibido
- **Vencido** (error, border-destructive): Pago con retraso

**Función de Mapeo**:
```tsx
const getEstadoBadgeVariant = (estado: PaymentStatus) => {
  switch (estado) {
    case 'Pagado': return 'success';
    case 'Pendiente': return 'warning';
    case 'Parcial': return 'info';
    case 'Vencido': return 'error';
  }
};
```

#### ➕ Modal: Emitir Nueva Factura (800px)

**Estructura**:

**Sección 1: Seleccionar Reserva**:
- **Reserva** * (required, select):
  - Lista de reservas disponibles con formato: "{ID} - {Titular} - Hab. {Habitacion}"
  - Al seleccionar, auto-carga ítem de alojamiento

**Sección 2: Resumen de Reserva** (aparece al seleccionar reserva):
```tsx
<div className="bg-primary/10 border border-primary/20">
  <h4>Resumen de Reserva</h4>
  <div className="grid grid-cols-3">
    <div>Titular: {reservation.titular}</div>
    <div>Habitación: {reservation.habitacion} ({reservation.tipoHabitacion})</div>
    <div>Estadía: {reservation.noches} noches</div>
  </div>
</div>
```

**Sección 3: Conceptos de Factura**:

**Formulario de Agregar Ítem** (grid 12 columnas):
- **Descripción** (col-span-5): Input text, placeholder "Descripción"
- **Cantidad** (col-span-2): Input number, min: 1, placeholder "Cant."
- **Precio** (col-span-3): Input number, min: 0, placeholder "Precio"
- **Botón Agregar** (col-span-2): Botón con icono Plus

**Tabla de Ítems Agregados**:
- Columnas: Descripción, Cant., Precio, Total, [Eliminar]
- Botón eliminar por fila (Trash2 icon, color destructive)
- Auto-calcula total = cantidad × precio

**Sección 4: Totales** (aparece cuando hay ítems):
```tsx
<div className="bg-muted/20 border border-border">
  <div>Subtotal: Bs {calculateSubtotal()}</div>
  <div>Total: Bs {calculateSubtotal()} (text-primary, 20px)</div>
</div>
```

**Sección 5: Método de Pago**:
- **Método de Pago** * (required, select: Efectivo, Tarjeta, Transferencia, QR)

**Validaciones**:
```tsx
const validateIssueInvoice = (): boolean => {
  if (!issueReserva) {
    setIssueError('Debe seleccionar una reserva');
    return false;
  }
  if (issueItems.length === 0) {
    setIssueError('Debe agregar al menos un concepto a la factura');
    return false;
  }
  return true;
};
```

**Footer**:
- Botón "Cancelar" (secondary, cierra y resetea)
- Botón "Emitir Factura" (primary, valida y crea)
- Toast success: "Factura {id} emitida exitosamente"

**Comportamiento Especial**:
- Al seleccionar reserva, auto-agrega ítem de alojamiento si items está vacío
- Descripción: "Alojamiento {TipoHabitacion} ({noches} noches)"
- Cantidad: noches
- Precio: precioPorNoche
- Total: noches × precioPorNoche

**Efecto al Emitir**:
- Nueva factura con estado 'Pagado' y método de pago seleccionado
- `montoPagado` = total
- `fechaPago` = fecha actual
- ID auto-generado: "FACT-{número con padding}"

#### 👁️ Modal: Detalle de Factura (800px)

**Header**:
- Icono de FileText en círculo (64x64px, bg-primary)
- ID de factura (h3, 20px)
- Fecha de emisión (muted-foreground, 14px)

**Sección 1: Información de Factura** (grid 2 columnas):
- **Huésped**: {huesped}
- **Reserva**: {reserva}
- **Habitación**: {habitacion}
- **Método de Pago**: {metodoPago}

**Sección 2: Conceptos Facturados** (tabla completa):
- Columnas: Descripción, Cantidad, Precio Unit., Total
- Header con bg-muted/50
- Rows con border-b

**Sección 3: Totales**:
```tsx
<div className="bg-muted/20 border border-border">
  <div>Subtotal: Bs {invoice.subtotal}</div>
  <div>Total: Bs {invoice.total} (18px, fontWeight: 500)</div>
  {invoice.montoPagado !== undefined && (
    <>
      <div className="text-success">Monto Pagado: Bs {invoice.montoPagado}</div>
      {invoice.estadoPago !== 'Pagado' && (
        <div className="text-destructive">
          Saldo Pendiente: Bs {invoice.total - invoice.montoPagado} (16px, fontWeight: 500)
        </div>
      )}
    </>
  )}
</div>
```

**Sección 4: Estado de Pago**:
- Estado actual con Badge
- Fecha de pago (si existe)

**Sección 5: Notas** (si existen):
- Card con bg-muted/20
- Texto de notas

**Footer**:
- Botón "Descargar PDF" (secondary con icono Download)
- Botón "Registrar Pago" (success con icono DollarSign, solo si NO está Pagado)

#### 💰 Modal: Registrar Pago (600px)

**Mostrado cuando**: Click en "Registrar Pago" en table row o detail modal

**Header**:
- Título: "Registrar Pago - {invoice.id}"

**Sección 1: Resumen de Factura**:
```tsx
<div className="bg-primary/10 border border-primary/20">
  <h4>Resumen de Factura</h4>
  <div className="grid grid-cols-2">
    <div>
      <p>Total Factura</p>
      <p style={{ fontSize: '16px', fontWeight: 500 }}>Bs {invoice.total}</p>
    </div>
    <div>
      <p>Pagado Anteriormente</p>
      <p className="text-success">Bs {invoice.montoPagado || 0}</p>
    </div>
    <div style={{ gridColumn: 'span 2' }}>
      <p>Saldo Pendiente</p>
      <p className="text-destructive" style={{ fontSize: '20px', fontWeight: 500 }}>
        Bs {invoice.total - (invoice.montoPagado || 0)}
      </p>
    </div>
  </div>
</div>
```

**Sección 2: Datos del Pago**:
- **Monto a Pagar** * (required, number, min: 0, max: saldo pendiente)
- **Método de Pago** * (required, select: Efectivo, Tarjeta, Transferencia, QR)
- **Fecha de Pago** * (required, date, max: hoy)
- **Notas** (optional, textarea, minHeight: 80px)

**Validaciones**:
```tsx
const validatePayment = (): boolean => {
  if (!payAmount || payAmount <= 0) {
    setPayError('El monto debe ser mayor a 0');
    return false;
  }
  if (!paymentInvoice) return false;

  const amountDue = paymentInvoice.total - (paymentInvoice.montoPagado || 0);
  if (payAmount > amountDue) {
    setPayError(`El monto no puede ser mayor al saldo pendiente (Bs ${amountDue})`);
    return false;
  }
  if (!payDate) {
    setPayError('La fecha de pago es requerida');
    return false;
  }
  const paymentDate = new Date(payDate);
  const today = new Date();
  if (paymentDate > today) {
    setPayError('La fecha de pago no puede ser futura');
    return false;
  }
  return true;
};
```

**Footer**:
- Botón "Cancelar" (secondary)
- Botón "Confirmar Pago" (success con icono DollarSign)
- Toast success: "Pago de Bs {amount} registrado para {invoice.id}"

**Efecto al Confirmar Pago**:
- `montoPagado` se incrementa con el monto ingresado
- Si `montoPagado >= total`: `estadoPago` = 'Pagado'
- Si `montoPagado < total`: `estadoPago` = 'Parcial'
- Se actualiza `metodoPago`, `fechaPago` y `notas`
- Si detail modal está abierto para esa factura, se actualiza automáticamente

#### 🎯 Estados de Feedback

**Toast Notifications** (usando 'sonner'):
- "Concepto agregado" (success, al agregar ítem)
- "Concepto eliminado" (success, al eliminar ítem)
- "Factura {id} emitida exitosamente" (success, al emitir)
- "Pago de Bs {amount} registrado para {id}" (success, al registrar pago)
- "PDF de {id} descargado" (success, al descargar)
- "{id} marcada como Parcial" (success, al marcar parcial)
- "Factura {id} anulada" (success, al anular)
- "Esta factura ya está pagada completamente" (error, si intenta pagar factura pagada)
- "No se puede anular una factura con pagos registrados" (error, si intenta anular con pagos)
- "La descripción es requerida" (error, validación de ítem)
- "La cantidad debe ser mayor a 0" (error, validación de ítem)
- "El precio no puede ser negativo" (error, validación de ítem)

**Empty State** (cuando filteredInvoices.length === 0):
```tsx
<div className="bg-card border border-border text-center">
  <FileText className="w-16 h-16 text-muted-foreground mx-auto" />
  <h3>
    {hasActiveFilters ? 'No se encontraron facturas' : 'No hay facturas registradas'}
  </h3>
  <p className="text-muted-foreground">
    {hasActiveFilters
      ? 'Intenta ajustar los filtros de búsqueda'
      : 'Emite la primera factura para comenzar'}
  </p>
  {!hasActiveFilters && (
    <button onClick={() => setShowIssueModal(true)}>
      <Plus /> Emitir Factura
    </button>
  )}
</div>
```

**Mensajes de Error** (en modales):
- Color: text-destructive (#dc2626)
- Font-size: 14px
- Margin-top: 8px
- Se muestran debajo del contenido del modal

#### 🔄 Filtering Logic

```tsx
const filteredInvoices = facturasData.filter(invoice => {
  // Search term (id, reserva, huesped, habitacion)
  if (searchTerm &&
      !invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !invoice.reserva.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !invoice.huesped.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !invoice.habitacion.toLowerCase().includes(searchTerm.toLowerCase())) {
    return false;
  }

  // Filter by estado
  if (filterEstado !== 'Todos' && invoice.estadoPago !== filterEstado) {
    return false;
  }

  // Filter by payment method
  if (filterMetodoPago !== 'Todos' && invoice.metodoPago !== filterMetodoPago) {
    return false;
  }

  // Filter by date range
  if (filterFechaDesde && invoice.fecha < filterFechaDesde) {
    return false;
  }
  if (filterFechaHasta && invoice.fecha > filterFechaHasta) {
    return false;
  }

  return true;
});
```

#### 📌 State Management (Variables de Estado)

**Data**:
```tsx
const [facturasData, setFacturasData] = useState<Invoice[]>([...]);
const availableReservations: Reservation[] = [...]; // Mock data
```

**Filters** (5 variables):
```tsx
const [searchTerm, setSearchTerm] = useState('');
const [filterEstado, setFilterEstado] = useState<string>('Todos');
const [filterMetodoPago, setFilterMetodoPago] = useState<string>('Todos');
const [filterFechaDesde, setFilterFechaDesde] = useState('');
const [filterFechaHasta, setFilterFechaHasta] = useState('');
```

**Modals Visibility** (3 variables):
```tsx
const [showDetailModal, setShowDetailModal] = useState(false);
const [showIssueModal, setShowIssueModal] = useState(false);
const [showPaymentModal, setShowPaymentModal] = useState(false);
```

**Selected Invoices** (3 variables):
```tsx
const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);  // For detail
const [paymentInvoice, setPaymentInvoice] = useState<Invoice | null>(null);    // For payment
```

**Issue Invoice Form** (4 campos base + 3 para nuevo ítem):
```tsx
const [issueReserva, setIssueReserva] = useState('');
const [issueItems, setIssueItems] = useState<InvoiceItem[]>([]);
const [issueMetodoPago, setIssueMetodoPago] = useState<PaymentMethod>('Efectivo');
const [issueError, setIssueError] = useState('');

// New item form
const [newItemDesc, setNewItemDesc] = useState('');
const [newItemQty, setNewItemQty] = useState<number | ''>(1);
const [newItemPrice, setNewItemPrice] = useState<number | ''>(0);
```

**Register Payment Form** (5 campos):
```tsx
const [payAmount, setPayAmount] = useState<number | ''>('');
const [payMethod, setPayMethod] = useState<PaymentMethod>('Efectivo');
const [payDate, setPayDate] = useState('');
const [payNotes, setPayNotes] = useState('');
const [payError, setPayError] = useState('');
```

#### 📝 Notas de Implementación

**Responsive Layout**:
- Main container: `overflow-x-hidden overflow-y-auto` + `maxWidth: 100%`
- KPI grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5`
- Table: 3-level structure with minWidth: 1100px
- Filters section: `flex-wrap` permite múltiples líneas

**Accesibilidad**:
- Todos los botones de acción tienen `title` attribute para tooltips
- Labels descriptivos en todos los inputs
- Mensajes de error claros y específicos
- Placeholders ayudan a entender formato esperado

**Lógica de Negocio Importante**:
1. **Auto-carga de alojamiento**: Al seleccionar reserva, se agrega automáticamente el concepto de alojamiento si la lista está vacía
2. **Cálculo de totales**: Total de ítem = cantidad × precio, Subtotal = suma de todos los ítems
3. **Pago parcial vs completo**: Si `montoPagado >= total` → 'Pagado', sino → 'Parcial'
4. **Restricciones de anulación**: Solo se pueden anular facturas Pendientes o Vencidas (sin pagos registrados)
5. **Validación de monto**: No puede exceder el saldo pendiente
6. **Fecha de pago**: No puede ser futura

**Mejoras Futuras** (Pendientes):

1. **Integración con Módulo Reservas**:
   - Auto-generar factura al completar check-out
   - Validar que reserva no tenga factura existente
   - Sincronizar estado de pago con estado de reserva

2. **Generación Real de PDF**:
   - Implementar librería de generación de PDF (jsPDF, pdfmake)
   - Template profesional con logo del hotel
   - Incluir código QR para pago digital
   - Envío automático por email

3. **Facturación Electrónica**:
   - Integración con sistema tributario (SIN Bolivia)
   - Generación de código de control
   - NIT del cliente
   - Timbrado fiscal

4. **Conceptos Predefinidos**:
   - Catálogo de servicios comunes:
     - Alojamiento (auto-calculado)
     - Servicio a la habitación
     - Lavandería
     - Bar/Restaurante
     - Uso de piscina
     - Llamadas telefónicas
     - Frigobar
   - Precios sugeridos por servicio

5. **Pagos Múltiples**:
   - Permitir múltiples métodos de pago en una sola factura
   - Ej: 50% efectivo + 50% tarjeta
   - Historial de pagos por factura
   - Recibos individuales por cada pago

6. **Descuentos y Promociones**:
   - Campo de descuento por ítem
   - Descuento global a la factura
   - Códigos promocionales
   - Razones de descuento (temporada baja, huésped frecuente, etc.)

7. **Notas de Crédito**:
   - Generar nota de crédito para factura pagada
   - Justificación de la devolución
   - Vinculación con factura original
   - Afecta estadísticas del mes

8. **Reportes de Facturación**:
   - Ingresos por método de pago
   - Tasa de morosidad (facturas vencidas)
   - Promedio de ticket
   - Conceptos más facturados
   - Comparativa mes a mes

9. **Recordatorios de Pago**:
   - Email automático para facturas pendientes
   - Recordatorio 3 días antes del vencimiento
   - Marcar como vencida automáticamente
   - Envío de factura adjunta

10. **Multi-moneda**:
    - Soporte para USD, EUR además de BOB
    - Tipo de cambio del día
    - Conversión automática
    - Mostrar equivalente en moneda local

---

### 6. Inventario por Áreas

**Áreas de Control**:
- Desayuno
- Piscina
- Habitaciones (insumos)
- Limpieza (productos)

**Información de Producto**:
```typescript
{
  id: string
  producto: string
  area: string
  stock: number
  minimo: number
  unidad: string
  ultimoMov: date
  estado: 'Normal' | 'Bajo'
}
```

**Estados de Stock**:
- **Normal** (success): Stock suficiente
- **Bajo** (error): Stock por debajo del mínimo

**Funcionalidades**:
1. **Registrar Movimiento**:
   - Tipo (Entrada/Salida)
   - Producto
   - Cantidad
   - Observaciones

2. **Ver Movimientos**: Historial con:
   - Fecha
   - Producto, área, tipo
   - Cantidad
   - Responsable

**Alertas**:
- Card destacado con productos de stock bajo
- Chips por producto y área

**Filtros por Área**:
- Botones de toggle (Todos, Desayuno, Piscina, Habitaciones, Limpieza)

---

### 7. Personal

**Dos Vistas Principales**:

#### Vista Personal
Grid de 3 columnas con cards

**Información del Empleado**:
```typescript
{
  id: string
  nombre: string
  cargo: string
  turno: 'Mañana' | 'Tarde' | 'Noche'
  telefono: string
  email: string
  fechaIngreso: date
  estado: 'Activo' | 'Vacaciones'
  horarioEntrada: string
  horarioSalida: string
}
```

**Cargos**: Recepcionista, Limpieza, Mantenimiento, Cocina, Administrador

#### Vista Asistencia
Tabla de control diario

**Datos de Asistencia**:
```typescript
{
  empleadoId: string
  nombre: string
  cargo: string
  turno: string
  horaEntrada: string
  horaSalida: string
  estadoAsistencia: 'Presente' | 'Ausente' | 'Retraso' | 'Permiso' | 'Pendiente'
  observacion: string
}
```

**Estados de Asistencia**:
- **Presente** (success): Asistió normalmente
- **Ausente** (error): No asistió
- **Retraso** (warning): Llegó tarde
- **Permiso** (info): Con permiso justificado
- **Pendiente** (default): Aún no registra entrada

**Estadísticas**:
- Personal: Activos, Total empleados
- Asistencia: Presentes, Ausentes, Permisos, Pendientes

**Toggle**: Personal ↔ Asistencia

---

### 8. Áreas Comunes

**Áreas Gestionadas**:
- Piscina Principal
- Salón de Reuniones A
- Salón de Reuniones B
- Gimnasio

**Información de Área**:
```typescript
{
  id: string
  nombre: string
  capacidad: number
  disponible: boolean
  imagen: emoji
}
```

**Reserva de Área Común**:
```typescript
{
  id: string
  area: string
  fecha: date
  horaInicio: string
  horaFin: string
  responsable: string
  personas: number
  estado: 'Confirmada' | 'En Uso' | 'Pendiente'
}
```

**Funcionalidades**:
- Vista de áreas con iconos
- Calendario/lista de reservas del día
- Todas las reservas
- Formulario de nueva reserva

---

### 9. Reportes y Análisis

**Archivo**: `src/app/components/Reportes.tsx`

#### Resumen

El módulo de Reportes permite generar análisis personalizados por tipo de reporte, con selección de período y exportación a múltiples formatos. Incluye KPIs ejecutivos, gráficos interactivos y resumen ejecutivo.

---

### 🎯 Jerarquía de Botones en Header

**Posición**: Header superior derecho

**Dos botones con jerarquía visual clara**:

1. **Generar Reporte** (primary, bg-primary)
   - Acción principal del módulo
   - FileText icon
   - Genera vista previa del reporte con datos seleccionados
   - Requiere tipo de reporte y período válidos

2. **Exportar** (secondary, bg-secondary)
   - Acción de descarga
   - Download icon
   - Habilitado solo después de generar reporte
   - Abre menú con formatos: PDF, Excel

**Layout**:
```typescript
<div className="flex items-center" style={{ gap: '12px' }}>
  <button className="bg-primary">Generar Reporte</button>
  <button className="bg-secondary" disabled={!reportGenerated}>Exportar</button>
</div>
```

**Menú de Exportación** (dropdown desde botón Exportar):
- **Exportar como PDF** (FileText icon)
- **Exportar como Excel** (FileSpreadsheet icon)
- Posición: absolute, top: 100%, right: 0
- Width: 160px
- z-index: 10
- Solo visible cuando reportGenerated = true

---

### 📊 Selección de Tipo de Reporte

**Card** con padding 24px, antes del período de análisis

#### Tipos de Reporte Disponibles

Grid de 4 columnas (grid-cols-1 md:grid-cols-2 lg:grid-cols-4):

1. **General** (FileText icon)
   - Vista completa de todos los módulos
   - Incluye todos los KPIs y gráficos
   - Seleccionado por defecto

2. **Reservas** (Home icon)
   - Análisis de reservas y ocupación
   - Datos específicos de booking

3. **Huéspedes** (Users icon)
   - Estadísticas de huéspedes
   - Análisis demográfico

4. **Habitaciones** (Building2 icon)
   - Rendimiento por habitación
   - Ocupación y mantenimiento

5. **Facturación** (DollarSign icon)
   - Ingresos y pagos
   - Análisis financiero

6. **Inventario** (Package icon)
   - Control de stock
   - Movimientos y alertas

7. **Personal** (UserCheck icon)
   - Asistencia y desempeño
   - Análisis de recursos humanos

8. **Áreas Comunes** (Building2 icon)
   - Uso de espacios comunes
   - Análisis de reservas de áreas

#### Diseño de Cards de Tipo

**Card no seleccionada**:
- bg-card, border-border
- hover:bg-muted

**Card seleccionada**:
- bg-primary/10, border-primary
- CheckCircle icon (primary) en esquina superior derecha

**Estructura de cada card**:
```typescript
<button className="border" style={{ padding: '16px' }}>
  <div className="flex items-center" style={{ gap: '12px' }}>
    <Icon className="w-5 h-5" />
    <span style={{ fontSize: '14px', fontWeight: 500 }}>Nombre</span>
    {isSelected && <CheckCircle />}
  </div>
  <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
    Descripción
  </p>
</button>
```

**Comportamiento**:
- Al seleccionar tipo: setReportGenerated(false)
- Requiere re-generar reporte para ver nuevos datos

---

### 📅 Período de Análisis

**Card** con padding 24px

#### Campos

1. **Desde** (date input)
   - Label: "Desde:"
   - OnChange: resetea reportGenerated a false

2. **Hasta** (date input)
   - Label: "Hasta:"
   - OnChange: resetea reportGenerated a false

**Layout**: flex-wrap para responsividad, gap 16px

#### Validaciones

```typescript
const validateDates = (): boolean => {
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
```

#### Mensajes de Error

**Card de error** (bg-destructive/10, border destructive/20):
- AlertCircle icon (destructive)
- Mensaje específico:
  - "Debe seleccionar ambas fechas"
  - "La fecha de fin debe ser posterior a la fecha de inicio"

---

### 🎨 Estados del Módulo

#### 1. Estado: Sin Generar (reportGenerated = false)

**Vista previa vacía** (bg-muted/30, border, text-center):
- FileText icon (16w, 16h, muted-foreground)
- Título: "{getReportTitle()}" (dinámico según tipo)
- Descripción: "Seleccione el período y haga clic en 'Generar Reporte' para visualizar los datos"
- Chips de resumen:
  - Tipo seleccionado (bg-info/10, border info/20)
  - Período seleccionado (bg-info/10, border info/20)
- Padding: 64px 32px

**Ejemplo**:
```typescript
<div className="bg-muted/30 text-center" style={{ padding: '64px 32px' }}>
  <FileText className="w-16 h-16 text-muted-foreground" />
  <h3>Reporte de Reservas</h3>
  <p>Seleccione el período y haga clic en "Generar Reporte"...</p>
  <div>
    <span>Tipo: Reservas</span>
    <span>Período: 2025-11-01 al 2026-04-30</span>
  </div>
</div>
```

#### 2. Estado: Error de Validación

**Mostrado cuando**: validateDates() retorna false

**Card de error** debajo del período:
- bg-destructive/10, border destructive/20
- AlertCircle icon + mensaje
- Margin-top: 16px

**Comportamiento**:
- Evita generar reporte
- Usuario debe corregir fechas

#### 3. Estado: Reporte Generado (reportGenerated = true)

**Banner de éxito** (bg-success/10, border success/20):
- CheckCircle icon (success)
- Título: "Reporte generado exitosamente"
- Descripción: "{tipo} • {período} • Use el botón 'Exportar' para descargar"
- Padding: 16px 20px

**Contenido visible**:
- KPIs ejecutivos (4 cards)
- Gráficos interactivos (5 charts)
- Resumen ejecutivo (4 columnas)

**Toast notification**: "Reporte generado exitosamente"

#### 4. Estado: Exportación Exitosa

**Toast notification** (usando sonner):
- "Reporte exportado como PDF" (success)
- "Reporte exportado como Excel" (success)
- Duración: 3 segundos

#### 5. Estado: Error de Exportación

**Toast notification**:
- "Debe generar el reporte antes de exportar" (error)
- Mostrado si usuario intenta exportar sin generar

---

### 📊 KPIs Ejecutivos

**Mostrado cuando**: reportGenerated = true

Grid de 4 columnas (grid-cols-4):

1. **Ocupación Promedio**
   - Valor: 72%
   - Tendencia: +8% (TrendingUp icon, success)

2. **Ingresos Totales**
   - Valor: Bs 213,320
   - Tendencia: +15% (TrendingUp icon, success)

3. **Total Reservas**
   - Valor: 135
   - Tendencia: +12% (TrendingUp icon, success)

4. **Tasa de Cancelación**
   - Valor: 5%
   - Tendencia: -2% (success, sin icon)

**Diseño**:
- Padding: 20px
- Border-radius: 12px
- Font-size value: 28px
- Font-size label: 12px (muted-foreground)
- Font-size trend: 12px

---

### 📈 Gráficos Interactivos

**Mostrado cuando**: reportGenerated = true

Usando Recharts (ResponsiveContainer, height: 280px)

#### 1. Tendencia de Ocupación (LineChart)

**Data**: ocupacionData (6 meses)
- mes, ocupacion, disponibles
- Color línea: #0d4c6f (primary)
- Stroke width: 2px
- Grid: strokeDasharray="3 3"

#### 2. Ingresos y Gastos (BarChart)

**Data**: ingresosData (6 meses)
- mes, ingresos, gastos
- Color ingresos: #10b981 (success)
- Color gastos: #ef4444 (destructive)
- Radius: [8, 8, 0, 0]

#### 3. Asistencia del Personal (BarChart)

**Data**: asistenciaData (6 meses)
- mes, presentes, ausentes
- Color presentes: #10b981 (success)
- Color ausentes: #ef4444 (destructive)

#### 4. Distribución por Canal de Reserva (PieChart)

**Data**: distribucionReservasData
- name, value, color
- Colores: primary (#0d4c6f), accent (#f5a623), success (#10b981), purple (#8b5cf6)
- Label: `${name}: ${value}%`
- Outer radius: 90px

#### 5. Reservas por Tipo de Habitación (BarChart horizontal)

**Data**: tipoHabitacionData
- tipo, reservas
- Layout: vertical
- Color: #f5a623 (accent)
- Radius: [0, 8, 8, 0]

---

### 📋 Resumen Ejecutivo

**Mostrado cuando**: reportGenerated = true

**Card** con padding 24px, título "Resumen Ejecutivo"

Grid de 4 columnas (grid-cols-4), gap 24px:

#### Columna 1: Métricas de Ocupación
- Noches vendidas: 842
- Noches disponibles: 1,080
- RevPAR: Bs 197.52

#### Columna 2: Métricas de Ingresos
- Tarifa promedio: Bs 253
- Margen operativo: 62%
- Ingresos adicionales: Bs 8,420

#### Columna 3: Métricas Operativas
- Duración promedio: 2.4 noches
- Tasa de no-show: 3%
- Check-in promedio: 8.5 diarios

#### Columna 4: Métricas de Personal
- Asistencia promedio: 94.5%
- Empleados activos: 8
- Tasa de ausentismo: 5.5%

**Diseño de cada métrica**:
```typescript
<div className="flex items-center justify-between">
  <span style={{ fontSize: '14px' }}>Label</span>
  <span style={{ fontSize: '14px', fontWeight: 500 }}>Value</span>
</div>
```

---

### 🔄 Flujo de Usuario

#### Flujo Completo: Generar y Exportar Reporte

1. Usuario accede a módulo Reportes
2. **Estado inicial**: Vista previa vacía con mensaje
3. Usuario selecciona **Tipo de Reporte**:
   - Click en card de tipo
   - Card se marca con borde primary y CheckCircle
4. Usuario selecciona **Período**:
   - Desde: 2025-11-01
   - Hasta: 2026-04-30
5. Usuario click en **"Generar Reporte"**:
   - Sistema valida fechas
   - Si error: muestra mensaje debajo del período
   - Si válido:
     - setReportGenerated(true)
     - Toast: "Reporte generado exitosamente"
     - Vista previa vacía se reemplaza con:
       - Banner de éxito
       - KPIs (4 cards)
       - Gráficos (5 charts)
       - Resumen ejecutivo (4 columnas)
6. Usuario puede **modificar tipo o período**:
   - Al cambiar: reportGenerated = false
   - Requiere re-generar
7. Usuario click en **"Exportar"**:
   - Si no generado: toast error
   - Si generado: abre menú dropdown
8. Usuario selecciona **formato**:
   - PDF o Excel
   - Toast: "Reporte exportado como {formato}"
   - Menú se cierra

---

### 📝 TypeScript Types

```typescript
type ReportType = 'general' | 'reservations' | 'guests' | 'rooms' | 'billing' | 'inventory' | 'staff' | 'common-areas';
type ExportFormat = 'pdf' | 'excel';

interface ReportTypeOption {
  id: ReportType;
  name: string;
  icon: LucideIcon;
  description: string;
}
```

---

### 📌 State Management

```typescript
const [selectedReportType, setSelectedReportType] = useState<ReportType>('general');
const [periodoInicio, setPeriodoInicio] = useState('2025-11-01');
const [periodoFin, setPeriodoFin] = useState('2026-04-30');
const [reportGenerated, setReportGenerated] = useState(false);
const [showExportMenu, setShowExportMenu] = useState(false);
const [dateError, setDateError] = useState('');
```

---

### 🎨 Patrones de Diseño Visual

#### Colores de Estado

```css
--reporte-no-generado: var(--muted) /* Vista previa vacía */
--reporte-generado: var(--success) /* Banner de éxito */
--error-validacion: var(--destructive) /* Errores de fecha */
--info-seleccion: var(--info) /* Chips de resumen */
```

#### Cards de Tipo de Reporte

**No seleccionada**:
- bg-card, border-border
- Icon: muted-foreground
- Hover: bg-muted

**Seleccionada**:
- bg-primary/10, border-primary
- Icon: primary
- CheckCircle: primary

#### Export Menu

- Position: absolute dropdown
- Width: 160px
- Shadow: 0 4px 6px rgba(0,0,0,0.1)
- z-index: 10
- Items con hover:bg-muted

---

### ✅ Validaciones Implementadas

1. **Fechas Requeridas**:
   - Ambas fechas deben estar seleccionadas
   - Mensaje: "Debe seleccionar ambas fechas"

2. **Fecha Fin > Fecha Inicio**:
   - La fecha de fin no puede ser anterior a la de inicio
   - Mensaje: "La fecha de fin debe ser posterior a la fecha de inicio"

3. **Reporte Generado para Exportar**:
   - No permite exportar sin generar primero
   - Toast error: "Debe generar el reporte antes de exportar"

---

### 🎯 Estados de Feedback

**Toast Notifications** (usando 'sonner'):

- "Reporte generado exitosamente" (success)
- "Reporte exportado como PDF" (success)
- "Reporte exportado como Excel" (success)
- "Debe generar el reporte antes de exportar" (error)

**Empty State** (no generado):
- FileText icon
- Título dinámico según tipo
- Descripción con instrucciones
- Chips de resumen (tipo y período)

**Success State** (generado):
- Banner verde con CheckCircle
- Información de reporte generado
- Todo el contenido visible

**Error State** (validación):
- Card roja con AlertCircle
- Mensaje específico del error

---

### 🚀 Mejoras Futuras (Pendientes)

1. **Filtros Adicionales por Tipo**:
   - Filtros específicos según tipo de reporte
   - Ej: Reservas → canal, estado; Habitaciones → piso, tipo

2. **Programación de Reportes**:
   - Generar reportes automáticos semanales/mensuales
   - Envío por email a destinatarios configurados
   - Historial de reportes generados

3. **Comparativa de Períodos**:
   - Comparar período actual vs. período anterior
   - Gráficos de tendencias año a año
   - Variación porcentual entre períodos

4. **Exportación Real**:
   - Generación real de PDF con jsPDF o similar
   - Exportación real de Excel con xlsx library
   - Incluir logo, encabezados personalizados

5. **Gráficos Personalizables**:
   - Usuario puede seleccionar qué gráficos ver
   - Reordenar gráficos por drag & drop
   - Guardar configuración de dashboard

6. **Análisis Predictivo**:
   - Proyección de ocupación futura
   - Predicción de ingresos basada en histórico
   - Alertas de tendencias negativas

7. **Benchmarking**:
   - Comparación con promedios del sector
   - KPIs de competencia (si disponible)
   - Objetivos y metas personalizables

8. **Drill-down en Gráficos**:
   - Click en gráfico para ver detalle
   - Filtrado interactivo
   - Exportar datos de gráfico específico

9. **Reportes Personalizados**:
   - Constructor de reportes custom
   - Selección de métricas específicas
   - Templates guardados por usuario

10. **Integración con Business Intelligence**:
    - Conexión con Power BI, Tableau, etc.
    - API para extracción de datos
    - Data warehouse para análisis histórico

---

## 🔄 Flujos de Trabajo Principales

### Flujo: Nueva Reserva con Check-in

1. **Dashboard** → Click "Nueva Reserva" o "Ver Todas"
2. **Módulo Reservas** → Click "Nueva Reserva"
3. **Formulario**: Titular, fechas, tipo habitación, canal
4. **Guardar** → Reserva en estado "Pendiente"
5. **Confirmar** → Estado cambia a "Confirmada"
6. **Día del check-in** → Click botón "Check-in"
7. **Formulario Check-in** por cada huésped:
   - CI/Pasaporte, Nacionalidad, Año nacimiento
   - Sexo, Profesión, Ciudad procedencia
   - Motivo de viaje
   - Hora entrada (automática)
8. **Completar** → Estado cambia a "Check-in"

### Flujo: Asignar Habitación Disponible

1. **Módulo Habitaciones** → Filtrar "Disponible"
2. **Click en habitación** → Ver detalle
3. **Click "Asignar Reserva"**
4. **Formulario de Reserva Rápida**:
   - Habitación y tipo pre-cargados
   - Titular, fecha llegada, noches
   - Teléfono, canal
5. **Crear Reserva** → Nueva reserva asignada a esa habitación

### Flujo: Control de Asistencia del Personal

1. **Módulo Personal** → Toggle a vista "Asistencia"
2. **Ver tabla** del día actual
3. **Registros automáticos**:
   - Hora de entrada (al llegar)
   - Hora de salida (al salir)
   - Estado calculado automáticamente
4. **Observaciones** para retrasos o permisos

---

## 📊 Convenciones de Datos

### Formato de IDs
- Reservas: `RES-001`
- Huéspedes: `H-001`
- Facturas: `FACT-001`
- Empleados: `EMP-001`
- Inventario: `INV-001`
- Áreas Comunes: `AREA-001`, `RAC-001`

### Formato de Fechas
- Display: `21/04/2026` (dd/mm/yyyy)
- Input: `2026-04-21` (yyyy-mm-dd)

### Formato de Moneda
- Bolivianos: `Bs 400` o `Bs 1,500`

### Formato de Hora
- 24 horas: `14:30`, `08:00`

---

## 🎯 Principios de UX

### Claridad Operativa
- Priorizar información accionable
- Estados siempre visibles
- Jerarquía clara de información

### Eficiencia
- Acciones frecuentes fácilmente accesibles
- Flujos cortos y directos
- Filtros y búsquedas rápidas

### Consistencia
- Mismos patrones en todos los módulos
- Mismos colores para mismos estados
- Mismo lenguaje y terminología

### Feedback Visual
- Estados de hover claros
- Confirmaciones para acciones críticas
- Validación inmediata en formularios

---

## 🚀 Stack Tecnológico

### Frontend
- **React 18.3.1** con TypeScript
- **Tailwind CSS v4** (custom theme)
- **Recharts** para gráficos
- **Lucide React** para iconos
- **Radix UI** para componentes base

### Estructura de Archivos
```
src/
├── app/
│   ├── App.tsx                 # Layout principal + routing
│   └── components/
│       ├── Sidebar.tsx         # Navegación lateral
│       ├── Header.tsx          # Header superior
│       ├── Badge.tsx           # Componente Badge
│       ├── KPICard.tsx         # Componente KPI
│       ├── Dashboard.tsx       # Módulo Dashboard
│       ├── Reservas.tsx        # Módulo Reservas
│       ├── Huespedes.tsx       # Módulo Huéspedes
│       ├── Habitaciones.tsx    # Módulo Habitaciones
│       ├── Facturacion.tsx     # Módulo Facturación
│       ├── Inventario.tsx      # Módulo Inventario
│       ├── Personal.tsx        # Módulo Personal
│       ├── AreasComunes.tsx    # Módulo Áreas Comunes
│       └── Reportes.tsx        # Módulo Reportes
├── imports/
│   └── SunStayLogo.png         # Logo del sistema
└── styles/
    ├── theme.css               # Variables de tema
    └── fonts.css               # Importación de fuentes
```

---

## 📱 Responsividad

### Enfoque Desktop-First
El sistema está diseñado principalmente para uso en escritorio (1280px+).

### Breakpoints Secundarios
- **Tablet** (768px - 1279px): Sidebar colapsable, grid adaptativo
- **Mobile** (< 768px): No prioritario para este sistema administrativo

---

## ♿ Accesibilidad

### Contraste
- Todos los textos cumplen WCAG AA (4.5:1 mínimo)
- Estados nunca dependen solo del color

### Interactividad
- Todos los botones tienen estados hover/focus/active
- Títulos descriptivos en iconos (title)
- Labels claros en formularios

### Navegación
- Estructura semántica HTML
- Tab navigation funcional
- Shortcuts para acciones comunes

---

## 🔐 Consideraciones de Seguridad

### Datos Sensibles
- CI/Pasaporte de huéspedes
- Información financiera en facturación
- Datos personales de empleados

### Recomendaciones
- Implementar roles y permisos por usuario
- Logs de acciones críticas
- Respaldos automáticos de datos

---

## 🌐 Landing Page y Sistema de Autenticación

### Arquitectura de Routing

El sistema ahora implementa tres estados principales de navegación:

```typescript
type RouteType = 'landing' | 'login' | 'app';
```

#### Estados de Ruta
1. **landing**: Página de presentación pública del sistema
2. **login**: Vista de autenticación
3. **app**: Aplicación administrativa autenticada

#### Flujo de Navegación
```
Landing Page → Login → App Autenticada
     ↑           ↓         ↓
     ←───────────┴─────────┘
          (Logout)
```

---

### 🎯 Landing Page

La Landing Page es una vista de marketing profesional que presenta SunStay como producto SaaS para uso interno del hotel.

#### Secciones

##### 1. Navegación Superior
- **Logo SunStay** con icono Building2
- **Menú**: Características, Módulos, Beneficios, Contacto
- **Botón CTA**: "Iniciar Sesión"
- **Estilo**: Navbar sticky con fondo card, borde inferior

##### 2. Hero Section
**Contenido**:
- Headline principal: "Gestión Hotelera Centralizada y Profesional"
- Value proposition: Descripción del sistema integral
- Dos CTAs:
  - Primario: "Acceder al Sistema" (navegación a login)
  - Secundario: "Ver Características" (scroll a features)
- Mockup visual del dashboard

**Diseño**:
- Grid de 2 columnas
- Fondo degradado sutil (primary/5 → accent/5)
- Padding: 80px vertical, 32px horizontal

##### 3. Problem Section
**Contenido**: 4 tarjetas que identifican problemas de gestión manual:
1. **Registros Dispersos** (icono FileText, color destructive)
2. **Control Manual** (icono Clock, color warning)
3. **Reportes Tardíos** (icono BarChart3, color destructive)
4. **Falta de Centralización** (icono Building2, color warning)

**Diseño**:
- Grid de 4 columnas
- Iconos en círculos de 64px con fondo color/10
- Cards con hover effect

##### 4. Features Section
**Contenido**: 8 características principales del sistema:
- Gestión de Reservas
- Base de Huéspedes
- Control de Habitaciones
- Facturación Digital
- Inventario Integrado
- Gestión de Personal
- Áreas Comunes
- Reportes Avanzados

**Diseño**:
- Grid de 4 columnas
- Iconos en círculos de 48px
- Fondo muted/30
- Cada feature con icono, título y descripción

##### 5. Modules Section
**Contenido**: 9 módulos especializados con íconos y descripciones:
- Dashboard, Reservas, Huéspedes, Habitaciones, Facturación, Inventario, Personal, Áreas Comunes, Reportes

**Diseño**:
- Grid de 3 columnas
- Cards con hover:border-primary
- Iconos de 32px
- Descripción detallada por módulo

##### 6. Benefits by Role Section
**Contenido**: 4 tarjetas de beneficios segmentadas por rol:
1. **Recepcionistas**: Check-in ágil, visibilidad de habitaciones, gestión rápida
2. **Administradores**: Vista completa, control de facturación, gestión de personal
3. **Encargados de Inventario**: Alertas automáticas, registro centralizado, seguimiento de costos
4. **Gerencia**: Reportes en tiempo real, análisis de desempeño, decisiones basadas en datos

**Diseño**:
- Grid de 2 columnas
- Lista con CheckCircle icons (success)
- Títulos en color primary

##### 7. Security Section
**Contenido**: 3 pilares de seguridad:
- Acceso Basado en Roles (icono Lock)
- Información Protegida (icono Shield)
- Trazabilidad Operativa (icono Clock)

**Diseño**:
- Grid de 3 columnas
- Texto centrado
- Iconos de 64px en círculos color/10

##### 8. Final CTA
**Contenido**:
- Título: "Listo para Centralizar tu Gestión Hotelera"
- Botón: "Iniciar Sesión Ahora" (color accent)

**Diseño**:
- Fondo degradado primary → primary/80
- Texto en primary-foreground
- Centrado, padding 64px

##### 9. Footer
**Contenido**:
- Logo y descripción de SunStay
- Links a módulos
- Información de contacto de Hotel Tropical Sun
- Copyright 2026

**Diseño**:
- Grid de 3 columnas
- Fondo card con border-top
- Links con hover:text-primary

#### Componente
```typescript
// src/app/components/LandingPage.tsx
interface LandingPageProps {
  onNavigateToLogin: () => void;
}
```

---

### 🔐 Sistema de Login

Vista de autenticación centrada con formulario profesional.

#### Elementos del Formulario

##### Header
- Logo SunStay clickeable (regresa a landing)
- Título: "Iniciar Sesión"
- Subtítulo: "Accede al sistema de gestión hotelera"

##### Campos de Entrada
1. **Usuario o Email**
   - Input type="text"
   - Placeholder: "Ingresa tu usuario"
   - Borde border, fondo input-background
   - Padding: 12px 16px

2. **Contraseña**
   - Input type="password"
   - Placeholder: "Ingresa tu contraseña"
   - Mismo estilo que campo de usuario

##### Botón de Login
- Texto: "Iniciar Sesión" (normal) / "Verificando..." (loading)
- Icono Loader2 animado durante carga
- Estado disabled durante autenticación
- Color primary

##### Link Secundario
- "¿Olvidaste tu contraseña?"
- Color primary con hover:underline

#### Estados del Sistema

##### 1. Estado Normal
- Formulario vacío y habilitado
- Sin mensajes de error
- Botón activo

##### 2. Estado Loading
```typescript
const [isLoading, setIsLoading] = useState(false);
```
- Campos deshabilitados
- Botón muestra spinner
- Texto: "Verificando..."

##### 3. Estado Error
```typescript
const [error, setError] = useState('');
```
- Mensaje de error en card roja con AlertCircle icon
- Ejemplos:
  - "Usuario o contraseña incorrectos"
  - "Por favor ingrese usuario y contraseña"

##### 4. Estado Session Expired
```typescript
const [sessionExpired, setSessionExpired] = useState(false);
```
- Banner warning/10 con border warning/20
- Mensaje: "Tu sesión ha expirado por inactividad. Por favor inicia sesión nuevamente."
- AlertCircle icon en warning

#### Credenciales Demo

Panel de demostración con credenciales de prueba:

```typescript
const users: Record<string, { password: string; role: string; name: string }> = {
  admin: { password: 'admin', role: 'Administrador', name: 'María González' },
  recepcion: { password: 'recepcion', role: 'Recepcionista', name: 'Carlos Mendoza' },
  inventario: { password: 'inventario', role: 'Encargado de Inventario', name: 'Ana López' },
  gerencia: { password: 'gerencia', role: 'Gerencia', name: 'Roberto Sánchez' },
};
```

**Roles y Accesos**:
- **Administrador**: Acceso completo (incluye módulo Usuarios)
- **Recepcionista**: Dashboard, Reservas, Huéspedes, Habitaciones, Áreas Comunes
- **Encargado de Inventario**: Dashboard, Inventario, Reportes
- **Gerencia**: Dashboard, Reportes, Facturación, Personal

**Diseño**:
- Grid de 2 columnas
- Cards con fondo muted/50
- Font size: 12px usuario, 11px rol

#### Flujo de Autenticación

```typescript
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  setError('');
  setIsLoading(true);
  
  // Simulación de autenticación (1 segundo)
  setTimeout(() => {
    if (user && user.password === password) {
      onLogin(user.name, user.role);
    } else {
      setError('Usuario o contraseña incorrectos');
      setIsLoading(false);
    }
  }, 1000);
};
```

#### Componente
```typescript
// src/app/components/Login.tsx
interface LoginProps {
  onLogin: (username: string, role: string) => void;
  onBackToLanding: () => void;
}
```

#### Diseño Visual
- Contenedor centrado con max-width: 28rem (448px)
- Fondo degradado: from-primary/5 to-accent/5
- Card principal con shadow sutil
- Border-radius: 12px
- Padding interno: 32px

---

### 👤 Menú de Perfil de Usuario

Dropdown menu ubicado en el header de la aplicación autenticada.

#### Trigger Button

**Contenido**:
- Avatar circular con iniciales del usuario
- Nombre completo
- Rol del usuario
- Icono ChevronDown

**Diseño**:
```typescript
// Avatar: 36px círculo, bg-primary, initials en primary-foreground
// Nombre: 14px, font-weight 500
// Rol: 12px, muted-foreground
// Padding: 8px 12px
// Hover: bg-muted/50
```

#### Dropdown Menu

##### Header del Menu
- Avatar más grande (40px)
- Nombre y rol del usuario
- Border-bottom
- Padding: 16px

##### Opciones del Menu
1. **Mi Perfil** (User icon)
   - Navega a vista de perfil completo
2. **Configuración** (Settings icon)
   - Ajustes de cuenta
3. **Cambiar Contraseña** (Lock icon)
   - Seguridad de cuenta
4. **Notificaciones** (Bell icon)
   - Preferencias de alertas
5. **Ayuda** (HelpCircle icon)
   - Documentación y soporte

##### Footer del Menu
- **Cerrar Sesión** (LogOut icon)
- Color destructive
- Hover: bg-destructive/10
- Ejecuta logout y regresa a landing

#### Estados

##### Click Outside Detection
```typescript
const menuRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  const handleClickOutside = (event: MouseEvent) => {
    if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
      setIsOpen(false);
    }
  };
  // ...
}, [isOpen]);
```

#### Función de Iniciales
```typescript
const getInitials = (name: string) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};
```

#### Componente
```typescript
// src/app/components/UserProfileMenu.tsx
interface UserProfileMenuProps {
  userName: string;
  userRole: string;
  onNavigateToProfile: () => void;
  onLogout: () => void;
}
```

#### Integración en Header
```typescript
// Header ahora recibe props adicionales
interface HeaderProps {
  title: string;
  userName: string;
  userRole: string;
  onNavigateToProfile: () => void;
  onLogout: () => void;
}
```

---

### 📄 Vista de Perfil de Usuario

Módulo completo de información del usuario autenticado.

#### Layout

Grid de 3 columnas:
- **Columna 1** (col-span-1): Card de perfil y acciones rápidas
- **Columna 2-3** (col-span-2): Información detallada

#### Sección 1: Card de Perfil (Columna Izquierda)

**Contenido**:
- Avatar grande (96px) con iniciales
- Nombre completo (18px, font-weight 500)
- Puesto (14px, muted-foreground)
- Badge de estado "Activo" (success/10, Activity icon)

**Diseño**:
- Centrado (text-center)
- Padding: 32px
- Avatar: fontSize 32px

#### Sección 2: Acciones Rápidas (Columna Izquierda)

**Botones**:
1. Cambiar Contraseña (primary)
2. Editar Perfil (muted)
3. Preferencias (muted)

**Diseño**:
- Stack vertical con gap 8px
- Padding: 10px 16px
- Border-radius: 8px

#### Sección 3: Información Personal (Columna Derecha)

**Campos**:
1. **Nombre Completo** (User icon)
2. **Email** (Mail icon)
3. **Teléfono** (Phone icon)
4. **Puesto** (Briefcase icon)
5. **Rol del Sistema** (Shield icon)
6. **Estado** (Activity icon) - Badge verde "Activo"

**Diseño**:
- Grid de 2 columnas
- Gap: 24px
- Icono + label (12px, muted-foreground) + valor (14px)

#### Sección 4: Información Laboral (Columna Derecha)

**Campos**:
1. **ID de Empleado**: EMP-XXX (generado)
2. **Departamento**: Según rol
3. **Fecha de Inicio**: Formato largo
4. **Último Acceso**: Con Clock icon

**Departamentos por Rol**:
```typescript
- Administrador → Administración
- Recepcionista → Recepción
- Encargado de Inventario → Logística
- Gerente → Gerencia
```

#### Sección 5: Actividad Reciente (Columna Derecha)

**Contenido**: Log de últimas 3 acciones
- Acceso al módulo de Reportes (primary/10)
- Modificación de reserva (success/10)
- Check-in procesado (accent/10)

**Diseño**:
- Cards con fondo muted
- Icono Activity en círculo de 32px
- Texto de acción + timestamp

#### Datos Mock del Usuario

```typescript
const userData = {
  fullName: userName,
  email: userName.toLowerCase().replace(' ', '.') + '@hoteltropicalsun.com',
  phone: '+591 3 462 1234',
  position: userRole,
  systemRole: userRole,
  status: 'Activo',
  lastAccess: '3 de Mayo, 2026 - 14:35',
  employeeId: 'EMP-' + Math.floor(Math.random() * 900 + 100),
  department: // Calculado según rol
  startDate: '15 de Enero, 2024',
};
```

#### Componente
```typescript
// src/app/components/UserProfile.tsx
interface UserProfileProps {
  userName: string;
  userRole: string;
}
```

#### Navegación al Perfil

Desde el UserProfileMenu, al hacer click en "Mi Perfil":
```typescript
setActiveModule('perfil');
```

El módulo "perfil" se agrega al routing principal:
```typescript
const moduleTitles: Record<string, string> = {
  // ... otros módulos
  perfil: 'Mi Perfil',
};
```

---

### 🔄 Gestión de Estado de Autenticación

#### Estado Global en App.tsx

```typescript
const [currentRoute, setCurrentRoute] = useState<RouteType>('landing');
const [isAuthenticated, setIsAuthenticated] = useState(false);
const [userName, setUserName] = useState('');
const [userRole, setUserRole] = useState('');
const [activeModule, setActiveModule] = useState('dashboard');
```

#### Funciones de Navegación

##### Login Handler
```typescript
const handleLogin = (name: string, role: string) => {
  setUserName(name);
  setUserRole(role);
  setIsAuthenticated(true);
  setCurrentRoute('app');
  setActiveModule('dashboard');
};
```

##### Logout Handler
```typescript
const handleLogout = () => {
  setIsAuthenticated(false);
  setUserName('');
  setUserRole('');
  setCurrentRoute('landing');
  setActiveModule('dashboard');
};
```

##### Navigation Handlers
```typescript
const handleNavigateToLogin = () => setCurrentRoute('login');
const handleBackToLanding = () => setCurrentRoute('landing');
const handleNavigateToProfile = () => setActiveModule('perfil');
```

#### Renderizado Condicional

```typescript
if (currentRoute === 'landing') {
  return <LandingPage onNavigateToLogin={handleNavigateToLogin} />;
}

if (currentRoute === 'login') {
  return <Login onLogin={handleLogin} onBackToLanding={handleBackToLanding} />;
}

if (currentRoute === 'app' && isAuthenticated) {
  return (
    <div className="size-full flex bg-background">
      <Sidebar activeModule={activeModule} onModuleChange={setActiveModule} />
      <div className="flex-1 flex flex-col">
        <Header
          title={moduleTitles[activeModule]}
          userName={userName}
          userRole={userRole}
          onNavigateToProfile={handleNavigateToProfile}
          onLogout={handleLogout}
        />
        {renderModule()}
      </div>
    </div>
  );
}

return <LandingPage onNavigateToLogin={handleNavigateToLogin} />;
```

---

### 🎨 Patrones de Diseño Visual

#### Landing Page
- **Estética**: Profesional, moderna, SaaS
- **Colores**: Primary (#0d4c6f) y Accent (#f5a623) como protagonistas
- **Espaciado**: Generoso, 80px entre secciones
- **Sombras**: Sutiles, solo en cards importantes
- **Gradientes**: Muy sutiles (color/5)
- **Iconos**: Lucide React, 24-32px en features, 64px en hero

#### Login
- **Estética**: Limpia, centrada, profesional
- **Fondo**: Degradado sutil full-screen
- **Card**: Elevación media con shadow
- **Estados**: Visual feedback claro (loading, error, success)
- **Accesibilidad**: Labels explícitos, placeholders descriptivos

#### User Profile
- **Estética**: Informativa, organizada, clara
- **Layout**: Asimétrico (1/3 - 2/3)
- **Iconos**: Consistentes, 16px para labels
- **Badges**: Estados con colores semánticos
- **Cards**: Separación clara entre secciones

---

### 📱 Responsividad Consideraciones

Aunque el sistema es desktop-first (1280px+), las nuevas vistas consideran:

#### Landing Page
- Max-width: 1280px (7xl) centrado
- Grid responsive (puede colapsar a 1 columna en móviles)
- Hero mantiene 2 columnas hasta tablet

#### Login
- Max-width: 448px (md) siempre centrado
- Funciona bien en cualquier viewport
- Padding: 32px para evitar bordes

#### User Profile
- Grid mantiene proporción en desktop
- Puede requerir scroll vertical en laptops pequeños

---

## 📋 Módulo de Control de Personal - Actualización Completa

### Resumen de Funcionalidades Implementadas

El módulo de Control de Personal ha sido actualizado con un sistema completo de gestión de asistencia y estado del personal, manteniendo la identidad visual existente de SunStay.

---

### 🔄 Sistema de Estado del Personal

#### Estados Disponibles

1. **Activo** (success/green)
   - Badge verde
   - Personal disponible para trabajar
   - Puede registrar check-in/check-out

2. **Vacaciones** (warning/orange)
   - Badge naranja/amarillo
   - Personal ausente por vacaciones
   - No puede registrar asistencia
   - Estado asistencia: "No Disponible"

3. **Permiso Médico** (destructive/red)
   - Badge rojo suave
   - Personal ausente por motivos médicos
   - No puede registrar asistencia
   - Estado asistencia: "No Disponible"

#### Función de Badge de Estado
```typescript
const getEstadoBadgeVariant = (estado: StaffStatus): 'success' | 'warning' | 'error' => {
  switch (estado) {
    case 'Activo': return 'success';
    case 'Vacaciones': return 'warning';
    case 'Permiso Médico': return 'error';
  }
};
```

---

### ✅ Sistema de Asistencia Diaria

#### Estados de Asistencia

1. **Pendiente** (warning badge)
   - Empleado no ha registrado entrada
   - Texto: "Hoy: Pendiente de registro"
   - Check In habilitado, Check Out deshabilitado

2. **Registrado** (success badge)
   - Empleado registró entrada
   - Texto: "Hoy: Entrada 08:05"
   - Check In deshabilitado, Check Out habilitado

3. **Salida Registrada** (success badge)
   - Empleado completó jornada
   - Texto: "Hoy: Salida 17:45"
   - Ambos botones deshabilitados

4. **No Disponible** (default badge)
   - Empleado en vacaciones o permiso médico
   - Texto: "Hoy: No disponible"
   - Ambos botones deshabilitados

#### Estructura de Datos de Asistencia
```typescript
interface PersonalRecord {
  // ... otros campos
  asistenciaHoy?: {
    horaEntrada?: string;
    horaSalida?: string;
    estado: AttendanceStatus;
  };
}

type AttendanceStatus = 'Pendiente' | 'Registrado' | 'Salida Registrada' | 'No Disponible';
```

---

### 📊 KPI Cards Actualizados

La vista de Personal ahora muestra 6 KPI cards en lugar de 2:

1. **Total Empleados** (default)
2. **Personal Activo** (success/green)
3. **Registrados Hoy** (info/blue)
4. **Salidas Hoy** (success/green)
5. **Vacaciones** (warning/orange)
6. **Permiso Médico** (destructive/red)

**Grid**: 6 columnas
**Padding**: 16px
**Font size**: 
- Label: 11px
- Value: 24px

```typescript
const estadisticas = {
  total: personalData.length,
  activos: personalData.filter((p) => p.estado === 'Activo').length,
  checkedInToday: personalData.filter((p) => p.asistenciaHoy?.estado === 'Registrado').length,
  checkedOutToday: personalData.filter((p) => p.asistenciaHoy?.estado === 'Salida Registrada').length,
  onVacation: personalData.filter((p) => p.estado === 'Vacaciones').length,
  medicalLeave: personalData.filter((p) => p.estado === 'Permiso Médico').length,
};
```

---

### 🎯 Tarjetas de Personal Actualizadas

#### Estructura de la Card

1. **Header**
   - Nombre del empleado (16px, font-weight 500)
   - Código empleado (12px, muted-foreground)
   - Badge de estado del personal

2. **Cargo** (bg-muted/30, padding 12px)

3. **Información de Contacto**
   - Teléfono (Phone icon)
   - Email (Mail icon)
   - Font size: 13px, muted-foreground

4. **Turno** (border-top)

5. **Indicador de Asistencia** (NUEVO)
   - Card bg-info/10 con border info/20
   - Clock icon
   - Texto dinámico según estado de asistencia
   - Font size: 13px

6. **Botones de Acción de Asistencia** (NUEVO)
   - Grid de 2 columnas
   - **Check In**: success color cuando habilitado
   - **Check Out**: warning color cuando habilitado
   - Estados disabled con opacity-50 y cursor-not-allowed

7. **Botón Ver Detalle**
   - Primary button
   - Eye icon

#### Lógica de Habilitación de Botones

```typescript
const canCheckIn = (employee: PersonalRecord) => {
  return employee.estado === 'Activo' && employee.asistenciaHoy?.estado === 'Pendiente';
};

const canCheckOut = (employee: PersonalRecord) => {
  return employee.estado === 'Activo' && employee.asistenciaHoy?.estado === 'Registrado';
};
```

---

### 🔍 Filtros Mejorados

#### Filtros Disponibles

1. **Búsqueda por nombre o ID**
   - Input con Search icon
   - Placeholder: "Buscar por nombre o ID..."

2. **Cargo** (select)
   - Todos, Recepcionista, Limpieza, Mantenimiento, Cocina, Administrador

3. **Turno** (select)
   - Todos los turnos, Mañana, Tarde, Noche

4. **Estado del Personal** (select) - NUEVO
   - Todos los estados, Activo, Vacaciones, Permiso Médico

5. **Asistencia** (select) - NUEVO
   - Toda asistencia, Pendiente, Entrada registrada, Salida registrada, No disponible

#### Layout de Filtros

- Card con padding: 24px
- Búsqueda en fila superior (full width)
- Filtros en fila inferior con Filter icon
- Gap: 8px entre selects
- Padding de selects: 10px 16px

---

### ✔️ Modal de Check In/Check Out

#### Diseño

**Trigger**: Click en botón Check In o Check Out en card de personal

**Width**: 500px  
**Border-radius**: 16px  
**Padding**: 32px

#### Contenido

1. **Header**
   - Icon circular (48px):
     - Check In: success/10 background, LogIn icon
     - Check Out: warning/10 background, LogOut icon
   - Título: "Registrar Entrada" o "Registrar Salida"
   - Botón X para cerrar

2. **Información del Empleado** (bg-muted/30)
   - Nombre completo
   - Código
   - Fecha actual
   - Hora actual (actualizada dinámicamente)

3. **Mensaje de Confirmación** (bg-info/10, border info/20)
   - AlertCircle icon
   - Texto descriptivo de la acción
   - Texto secundario explicativo

4. **Acciones**
   - Cancelar (secondary)
   - Confirmar (success para check-in, warning para check-out) con CheckCircle icon

#### Hora Dinámica

```typescript
{new Date().toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' })}
```

---

### 🔄 Modal de Cambio de Estado

#### Diseño

**Trigger**: Click en "Cambiar" junto al estado en el modal de detalle

**Width**: 500px  
**Border-radius**: 16px  
**Padding**: 32px

#### Contenido

1. **Header**
   - Título: "Cambiar Estado del Personal"
   - Botón X para cerrar

2. **Información del Empleado** (bg-muted/30)
   - Nombre y código

3. **Opciones de Estado** (buttons)
   - **Activo**: success/10 background, CheckCircle icon
   - **Vacaciones**: warning/10 background, Calendar icon
   - **Permiso Médico**: destructive/10 background, AlertCircle icon

Cada opción es un botón full-width con:
- Padding: 14px 16px
- Gap: 12px entre icon y texto
- Border con color/30
- Hover: intensifica background

4. **Acción**
   - Cancelar (secondary)

---

### 👁️ Modal de Detalle del Personal Actualizado

#### Nuevos Elementos

**Width actualizado**: 800px (antes 700px)

1. **Sección de Estado con Edición**
   - Badge de estado actual
   - Botón "Cambiar" (12px, text-primary, hover:underline)
   - Abre modal de cambio de estado

2. **Sección de Asistencia de Hoy** (NUEVO)
   - Card bg-muted/30
   - Título: "Asistencia de Hoy" (14px, font-weight 500)
   - Última entrada: hora o "-"
   - Última salida: hora o "-"
   - Estado: badge con color según estado de asistencia

**Layout**:
```typescript
<div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px', marginBottom: '24px' }}>
  <h4>Asistencia de Hoy</h4>
  <div>Última entrada: {horaEntrada || '-'}</div>
  <div>Última salida: {horaSalida || '-'}</div>
  <div>Estado: <Badge>{estado}</Badge></div>
</div>
```

---

### 🎨 Patrones de Diseño Visual

#### Colores de Estado del Personal

```css
--estado-activo: var(--success) /* #10b981 */
--estado-vacaciones: var(--warning) /* #f59e0b */
--estado-permiso: var(--destructive) /* #dc2626 */
```

#### Colores de Asistencia

```css
--asistencia-registrado: var(--success)
--asistencia-pendiente: var(--warning)
--asistencia-no-disponible: var(--muted)
```

#### Botones de Check In/Out

- **Check In habilitado**: bg-success, text-success-foreground
- **Check Out habilitado**: bg-warning, text-warning-foreground
- **Deshabilitado**: bg-muted, text-muted-foreground, opacity-50

#### Indicador de Asistencia en Card

```typescript
<div className="bg-info/10 border border-info/20">
  <Clock className="w-4 h-4 text-info" />
  <span>{attendanceText}</span>
</div>
```

---

### 📱 Flujo de Usuario

#### Flujo de Check-In

1. Usuario ve card de empleado con estado "Pendiente"
2. Botón "Check In" está habilitado (verde)
3. Click en "Check In"
4. Modal de confirmación se abre mostrando:
   - Datos del empleado
   - Hora actual
   - Mensaje de confirmación
5. Click en "Confirmar"
6. Modal se cierra
7. Card actualiza:
   - Indicador: "Hoy: Entrada 08:05"
   - Check In deshabilitado
   - Check Out habilitado

#### Flujo de Check-Out

1. Usuario ve card de empleado con check-in registrado
2. Botón "Check Out" está habilitado (naranja)
3. Click en "Check Out"
4. Modal de confirmación se abre
5. Click en "Confirmar"
6. Modal se cierra
7. Card actualiza:
   - Indicador: "Hoy: Salida 17:45"
   - Ambos botones deshabilitados

#### Flujo de Cambio de Estado

1. Usuario abre detalle del empleado
2. Click en "Cambiar" junto al estado
3. Modal de opciones se abre
4. Usuario selecciona nuevo estado (Activo, Vacaciones, Permiso Médico)
5. Modal se cierra
6. Detalle se actualiza con nuevo estado
7. Si cambió a Vacaciones o Permiso Médico:
   - Asistencia cambia a "No Disponible"
   - Botones de check-in/out se deshabilitan

---

### 🔧 Consideraciones Técnicas

#### TypeScript Types

```typescript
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
```

#### Estado del Componente

```typescript
const [filterEstado, setFilterEstado] = useState<string>('Todos');
const [filterAsistencia, setFilterAsistencia] = useState<string>('Todos');
const [checkInOutModal, setCheckInOutModal] = useState<{
  show: boolean;
  employee: PersonalRecord | null;
  type: 'checkin' | 'checkout' | null;
}>({ show: false, employee: null, type: null });
const [editStatusModal, setEditStatusModal] = useState<{
  show: boolean;
  employee: PersonalRecord | null;
}>({ show: false, employee: null });
```

---

### ✨ Mejoras de UX Implementadas

1. **Feedback Visual Claro**
   - Botones cambian de color según disponibilidad
   - Estados disabled tienen opacity reducida
   - Badges con colores semánticos

2. **Información Contextual**
   - Cada card muestra asistencia del día
   - Hora actual en modal de confirmación
   - Estado claramente visible

3. **Prevención de Errores**
   - Botones deshabilitados cuando no aplican
   - Empleados en vacaciones/permiso no pueden registrar asistencia
   - Validaciones de estado antes de permitir acciones

4. **Confirmaciones**
   - Todos los cambios críticos requieren confirmación
   - Modales con información clara de la acción

5. **Filtrado Avanzado**
   - Múltiples filtros combinables
   - Búsqueda por nombre o código
   - Filtros de estado y asistencia

---

### 📋 Pendientes y Futuras Mejoras

#### Funcionalidades Sugeridas

- [ ] Historial completo de asistencia por empleado
- [ ] Exportación de registros de asistencia
- [ ] Alertas de retrasos automáticas
- [ ] Cálculo de horas trabajadas
- [ ] Integración con sistema de nómina
- [ ] Reportes de asistencia mensual
- [ ] Notificaciones de cambios de estado
- [ ] Firma digital en check-in/out
- [ ] Geolocalización en registro de asistencia
- [ ] Calendario de vacaciones

#### Mejoras Técnicas

- [ ] Persistencia de datos en backend
- [ ] WebSocket para actualizaciones en tiempo real
- [ ] Validación de horarios de turno
- [ ] Logs de auditoría de cambios
- [ ] API para registro desde app móvil

---

## 📦 Módulo de Control de Inventario - Mejoras de UX

### Resumen de Mejoras Implementadas

El módulo de Control de Inventario ha sido completamente rediseñado para mejorar jerarquía, usabilidad y trazabilidad operativa, manteniendo la identidad visual de SunStay.

---

### 📊 KPI Cards en la Parte Superior

#### Métricas Implementadas

Grid de 5 columnas con las siguientes tarjetas:

1. **Total Productos** (default)
   - Cuenta total de productos en inventario
   
2. **Stock Bajo** (warning/orange)
   - Productos con stock por debajo del mínimo
   - Color de alerta para visibilidad

3. **Agotados** (destructive/red)
   - Productos con stock en 0
   - Máxima prioridad visual

4. **Áreas** (default)
   - Número de áreas operativas
   
5. **Movimientos Hoy** (info/blue)
   - Entradas y salidas del día actual

**Diseño**:
- Padding: 20px
- Font size label: 12px
- Font size value: 28px
- Border-radius: 12px

---

### 🚨 Alerta de Stock Bajo Mejorada

#### Estructura

**Trigger**: Muestra cuando hay productos con estado "Bajo" o "Agotado"

**Contenido**:
1. **Header con contador**
   - AlertCircle icon (destructive)
   - Texto: "{N} producto(s) requieren atención"

2. **Chips de productos clickeables**
   - Cada producto se muestra como chip interactivo
   - **Stock Bajo**: bg-warning/10, border warning/30, texto warning
   - **Agotado**: bg-destructive/10, border destructive/30, texto destructive
   - Formato: "{Producto} ({Stock} {Unidad})" o "{Producto} (AGOTADO)"
   - Hover: intensifica background
   - Click: abre drawer de detalles del producto

3. **Botón de acción rápida**
   - "Ver stock bajo"
   - Aplica filtro de estado "Bajo"
   - Color destructive, alineado a la derecha

**Layout**:
```typescript
<div className="bg-destructive/10 border border-destructive/20">
  <div className="flex items-start justify-between">
    <div>Icon + Contador + Chips</div>
    <button>Ver stock bajo</button>
  </div>
</div>
```

---

### 🎯 Jerarquía de Acciones Clarificada

#### Botones Principales

**Posición**: Header superior derecho

**Tres botones con jerarquía visual clara**:

1. **Ver Movimientos** (secondary, bg-secondary)
   - Acción de consulta
   - History icon
   - Abre modal de historial

2. **Nuevo Producto** (secondary, bg-secondary)
   - Acción administrativa esporádica
   - Plus icon
   - Abre modal para crear producto

3. **Registrar Movimiento** (primary, bg-primary)
   - Acción operativa principal
   - Plus icon
   - Acción más frecuente del módulo

**Layout**:
```typescript
<div className="flex items-center" style={{ gap: '12px' }}>
  <button className="bg-secondary">Ver Movimientos</button>
  <button className="bg-secondary">Nuevo Producto</button>
  <button className="bg-primary">Registrar Movimiento</button>
</div>
```

**Reasoning de Jerarquía**:
- "Registrar Movimiento" es la acción más frecuente (operación diaria)
- "Nuevo Producto" es configuración inicial (acción esporádica)
- "Ver Movimientos" es consulta (acción de revisión)
- Primary button destaca visualmente para guiar al usuario a la acción principal
- Gap de 12px mantiene separación clara

---

### 📦 Modal: Nuevo Producto (600px)

**Trigger**: Click en botón "Nuevo Producto" en header

#### Header
- Package icon en círculo (48px, bg-primary/10)
- Título: "Nuevo Producto"
- Botón X para cerrar

#### Formulario

**Sección 1: Información Básica**

1. **Nombre del Producto** * (required, text)
   - Placeholder: "Ej: Toallas blancas"
   - Validación: requerido, no puede estar vacío

2. **Área** * (required, select)
   - Placeholder: "Seleccionar área..."
   - Opciones:
     - Desayuno
     - Piscina
     - Habitaciones
     - Limpieza

3. **Categoría** (optional, text)
   - Placeholder: "Ej: Textiles, Químicos"
   - No requerido, para organización adicional

**Sección 2: Medidas y Stock**

4. **Unidad de Medida** * (required, text)
   - Placeholder: "Ej: unidades, litros, kg, paquetes"
   - Validación: requerido

5. **Stock Actual** * (required, number)
   - Placeholder: "0"
   - Min: 0
   - Validación: debe ser >= 0

6. **Stock Mínimo** * (required, number)
   - Placeholder: "0"
   - Min: 0
   - Validación: debe ser >= 0

**Sección 3: Notas**

7. **Notas** (optional, textarea)
   - Placeholder: "Notas adicionales sobre el producto..."
   - Min-height: 80px
   - No requerido

#### Validaciones

```typescript
const validateNewProduct = (): boolean => {
  if (!newProductNombre.trim()) {
    setNewProductError('El nombre del producto es requerido');
    return false;
  }
  if (!newProductArea) {
    setNewProductError('Debe seleccionar un área');
    return false;
  }
  if (!newProductUnidad.trim()) {
    setNewProductError('La unidad de medida es requerida');
    return false;
  }
  if (newProductStock === '' || (newProductStock as number) < 0) {
    setNewProductError('El stock actual debe ser mayor o igual a 0');
    return false;
  }
  if (newProductMinimo === '' || (newProductMinimo as number) < 0) {
    setNewProductError('El stock mínimo debe ser mayor o igual a 0');
    return false;
  }

  // Check for duplicate product name in same area
  const duplicateProduct = inventarioData.find(
    item => item.producto.toLowerCase().trim() === newProductNombre.toLowerCase().trim() &&
            item.area === newProductArea
  );
  if (duplicateProduct) {
    setNewProductError(`Ya existe un producto "${newProductNombre}" en el área ${newProductArea}`);
    return false;
  }

  return true;
};
```

#### Cálculo Automático de Estado

El sistema calcula automáticamente el estado del producto al crearlo:

```typescript
const getProductStatus = (stock: number, minimo: number): StockStatus => {
  if (stock === 0) return 'Agotado';
  if (stock < minimo) return 'Bajo';
  return 'Normal';
};
```

#### Footer

- Botón "Cancelar" (secondary): Cierra modal y resetea form
- Botón "Crear Producto" (primary, Plus icon): Valida y crea producto

**Efecto al Crear**:
- Nuevo producto agregado a inventarioData
- ID auto-generado: "INV-{número con padding}"
- Estado calculado automáticamente según stock vs. mínimo
- Fecha de último movimiento: fecha actual
- Toast success (3 segundos)
- KPIs se actualizan automáticamente
- Si producto está en stock bajo/agotado, aparece en alerta
- Cierra modal y limpia campos
- Producto aparece inmediatamente en tabla filtrada

#### Estados de Error

**Card de error** (bg-destructive/10, border destructive/20):
- XCircle icon (destructive)
- Mensaje de error específico:
  - "El nombre del producto es requerido"
  - "Debe seleccionar un área"
  - "La unidad de medida es requerida"
  - "El stock actual debe ser mayor o igual a 0"
  - "El stock mínimo debe ser mayor o igual a 0"
  - "Ya existe un producto "{nombre}" en el área {área}"

#### Estado del Componente

```typescript
const [showNewProductModal, setShowNewProductModal] = useState(false);

// Form fields
const [newProductNombre, setNewProductNombre] = useState('');
const [newProductArea, setNewProductArea] = useState('');
const [newProductCategoria, setNewProductCategoria] = useState('');
const [newProductUnidad, setNewProductUnidad] = useState('');
const [newProductStock, setNewProductStock] = useState<number | ''>('');
const [newProductMinimo, setNewProductMinimo] = useState<number | ''>('');
const [newProductNotas, setNewProductNotas] = useState('');
const [newProductError, setNewProductError] = useState('');
```

#### Actualización de KPIs

Al crear un nuevo producto:

1. **Total Productos**: Se incrementa automáticamente
2. **Stock Bajo**: Si stock < mínimo, incrementa contador
3. **Agotados**: Si stock = 0, incrementa contador
4. **Alerta de Stock Bajo**: Producto aparece en chips clickeables si aplica

---

### 🔍 Filtros Mejorados

#### Estructura de Filtros

**Card** con padding 24px, dividida en dos niveles:

##### Nivel 1: Pestañas de Área
- Botones tipo tabs
- Estados: Todos, Desayuno, Piscina, Habitaciones, Limpieza
- Activo: bg-primary, text-primary-foreground
- Inactivo: bg-secondary, text-secondary-foreground
- Hover: bg-secondary/80
- Layout: flex-wrap para responsividad

##### Nivel 2: Búsqueda y Estado
- **Búsqueda**: input con Search icon, placeholder "Buscar producto..."
- **Filtro de Estado**: select con Filter icon
  - Opciones: Todos los estados, Normal, Stock Bajo, Agotado
  - Min-width: 160px

**Layout**:
```typescript
<div className="bg-card border border-border">
  <div>Area tabs</div>
  <div className="flex">
    <input search />
    <Filter icon + select />
  </div>
</div>
```

---

### 📋 Tabla de Productos Mejorada

#### Columnas

1. **Producto** (font-weight 500)
2. **Área**
3. **Stock Actual** (coloreado según estado)
   - Normal: color default
   - Bajo: text-warning, font-medium
   - Agotado: text-destructive, font-medium
4. **Stock Mínimo** (muted-foreground)
5. **Unidad** (muted-foreground)
6. **Último Mov.** (fecha)
7. **Estado** (Badge con texto)
8. **Acciones** (4 botones de acción rápida)

#### Badges de Estado

**Siempre incluyen texto**, no solo color:

```typescript
const getEstadoText = (estado: StockStatus): string => {
  switch (estado) {
    case 'Normal': return 'Normal';
    case 'Bajo': return 'Stock Bajo';
    case 'Agotado': return 'Agotado';
  }
};

const getEstadoBadgeVariant = (estado: StockStatus): 'success' | 'warning' | 'error' => {
  switch (estado) {
    case 'Normal': return 'success';
    case 'Bajo': return 'warning';
    case 'Agotado': return 'error';
  }
};
```

#### Acciones por Fila

4 botones de acción rápida (icon-only con tooltips):

1. **Ver Detalles** (Eye icon)
   - Hover: bg-muted
   - Abre drawer lateral con información completa

2. **Entrada** (PackagePlus icon, success color)
   - Hover: bg-success/10
   - Pre-selecciona producto en modal de movimiento con tipo "Entrada"

3. **Salida** (PackageMinus icon, destructive color)
   - Hover: bg-destructive/10
   - Deshabilitado si stock = 0
   - Pre-selecciona producto en modal de movimiento con tipo "Salida"

4. **Historial** (History icon)
   - Hover: bg-muted
   - Abre modal de historial filtrado por ese producto

**Diseño de botones**:
- Padding: 1.5 (6px)
- Border-radius: rounded
- Icon size: 16px (w-4 h-4)
- Gap entre botones: 6px

---

### ✏️ Modal de Registro de Movimiento Rediseñado

#### Width: 600px

#### Campos del Formulario

1. **Tipo de Movimiento** (select)
   - Opciones: Entrada, Salida
   - Cambia la lógica de validación

2. **Producto** (select)
   - Placeholder: "Seleccionar producto..."
   - Formato opción: "{Producto} ({Área}) - {Stock} {Unidad}"
   - Al seleccionar, muestra información contextual

3. **Información Contextual del Producto** (card info/10)
   - Solo visible después de seleccionar producto
   - Grid 2x2 mostrando:
     - Stock actual
     - Stock mínimo
     - Área
     - Estado (badge)
   - bg-info/10, border info/20

4. **Cantidad** (number input)
   - Placeholder: "0"
   - Min: 1
   - Limpia error al cambiar

5. **Notas** (textarea, opcional)
   - Placeholder: "Detalles del movimiento..."
   - Min-height: 80px

#### Validaciones

```typescript
const validateMovement = (): boolean => {
  if (!selectedProductForMovement) {
    setMovementError('Debe seleccionar un producto');
    return false;
  }

  const quantity = parseInt(movementQuantity);
  if (isNaN(quantity) || quantity <= 0) {
    setMovementError('La cantidad debe ser mayor a 0');
    return false;
  }

  if (movementType === 'Salida' && quantity > product.stock) {
    setMovementError(`Stock insuficiente. Disponible: ${product.stock} ${product.unidad}`);
    return false;
  }

  return true;
};
```

#### Estados de Error

**Card de error** (bg-destructive/10, border destructive/20):
- XCircle icon
- Mensaje de error específico:
  - "Debe seleccionar un producto"
  - "La cantidad debe ser mayor a 0"
  - "Stock insuficiente. Disponible: {N} {unidad}"

#### Acciones

- **Cancelar** (secondary): Cierra modal y limpia campos
- **Registrar** (primary): Valida y registra movimiento

---

### 📜 Modal de Historial de Movimientos Mejorado

#### Width: 900px (ampliado de 800px)

#### Filtros en el Modal

**Ubicación**: Debajo del título, antes de la tabla

Tres selectores en fila:

1. **Filtro de Tiempo**
   - Todo el tiempo
   - Hoy
   - Esta semana

2. **Filtro de Área**
   - Todas las áreas
   - Desayuno, Piscina, Habitaciones, Limpieza

3. **Filtro de Tipo**
   - Todos los tipos
   - Entrada
   - Salida

**Diseño**:
- Padding: 8px 12px
- Border-radius: 8px
- Gap: 12px
- Flex-wrap para responsividad

#### Lógica de Filtrado

```typescript
const filteredMovements = movimientosData.filter((mov) => {
  const matchesTime = /* lógica de fecha */;
  const matchesArea = historyAreaFilter === 'Todos' || mov.area === historyAreaFilter;
  const matchesType = historyTypeFilter === 'Todos' || mov.tipo === historyTypeFilter;
  return matchesTime && matchesArea && matchesType;
});
```

#### Columnas de la Tabla

1. **Fecha y Hora** (completa)
2. **Producto** (font-weight 500)
3. **Área**
4. **Tipo** (con icon y color)
   - Entrada: TrendingUp icon, text-success
   - Salida: TrendingDown icon, text-destructive
5. **Cantidad** (font-weight 500)
6. **Responsable**

#### Estado Vacío

Si no hay movimientos con los filtros:
- History icon (12w, 12h, muted-foreground)
- Texto: "No se encontraron movimientos con los filtros seleccionados"
- Padding: 48px 32px

---

### 👁️ Drawer de Vista Rápida del Producto

#### Diseño

**Posición**: Lateral derecho, ocupa altura completa
**Width**: 500px
**Overlay**: bg-black/50, click cierra drawer
**Animación**: Desde la derecha (fixed inset-0, justify-end)

#### Contenido

##### 1. Header
- Título: "Detalles del Producto"
- Botón X para cerrar

##### 2. Card de Información Principal (bg-muted/30)
- Nombre del producto (18px, font-weight 500)
- Área
- Estado (badge)

##### 3. Métricas en Grid 2x1
- **Stock Actual**: Número grande (24px), coloreado según estado
- **Stock Mínimo**: Número grande (24px)
- Unidad debajo de cada métrica (12px, muted)

##### 4. Últimos Movimientos (border-top)
- Título: "Últimos Movimientos"
- Lista de últimos 5 movimientos del producto
- Cada movimiento muestra:
  - Icon (TrendingUp o TrendingDown) + Tipo (coloreado)
  - Cantidad
  - Fecha y hora
  - Responsable
- Estado vacío: "No hay movimientos registrados"

##### 5. Acciones Rápidas (footer)
Dos botones en grid 2 columnas:
- **Entrada** (success): PackagePlus icon
- **Salida** (destructive): PackageMinus icon, disabled si stock = 0

**Flujo**:
- Click en botón cierra drawer y abre modal de movimiento pre-configurado

---

### 🎨 Estados de UX Implementados

#### 1. Estado Vacío (No Productos)

**Condición**: `inventarioData.length === 0`

**Diseño**:
- Package icon (16w, 16h, muted-foreground)
- Título: "No hay productos registrados" (18px, font-weight 500)
- Descripción: "Comienza registrando el primer producto en tu inventario"
- Padding: 64px 32px

#### 2. Estado Sin Resultados

**Condición**: `filteredInventario.length === 0 && (searchTerm || statusFilter !== 'Todos')`

**Diseño**:
- Package icon
- Título: "No se encontraron productos"
- Descripción: "Intenta ajustar los filtros de búsqueda"
- Botón: "Limpiar filtros" (limpia búsqueda, área, estado)

#### 3. Estado Sin Movimientos (en historial)

**Diseño**:
- History icon (12w, 12h)
- Texto: "No se encontraron movimientos con los filtros seleccionados"
- Centrado, padding 48px

#### 4. Estado de Éxito (después de registrar)

**Toast** en esquina superior derecha:
- bg-success, text-success-foreground
- CheckCircle icon
- Texto: "Movimiento registrado correctamente"
- Duración: 3 segundos
- z-index: 100

**Diseño**:
```typescript
<div className="fixed top-4 right-4 bg-success">
  <CheckCircle />
  <span>Movimiento registrado correctamente</span>
</div>
```

#### 5. Estado de Error (validación)

**Card dentro del modal**:
- bg-destructive/10, border destructive/20
- XCircle icon (destructive)
- Mensaje específico del error
- Padding: 12px 16px
- Border-radius: 10px

---

### 🎯 Flujos de Usuario

#### Flujo 1: Registro Rápido desde Tabla

1. Usuario ve producto en tabla
2. Click en icon PackagePlus (Entrada) o PackageMinus (Salida)
3. Modal se abre con:
   - Tipo pre-seleccionado (Entrada o Salida)
   - Producto pre-seleccionado
   - Info contextual visible
4. Usuario ingresa cantidad y notas
5. Click en "Registrar"
6. Validación automática
7. Si error: muestra mensaje específico
8. Si éxito: cierra modal, muestra toast de éxito

#### Flujo 2: Ver Detalles y Actuar

1. Usuario click en Eye icon o chip de alerta
2. Drawer se abre desde la derecha
3. Usuario ve información completa y últimos movimientos
4. Usuario click en "Entrada" o "Salida"
5. Drawer se cierra
6. Modal de movimiento se abre pre-configurado
7. Continúa flujo de registro

#### Flujo 3: Consultar Historial Filtrado

1. Usuario click en "Ver Movimientos" o History icon de un producto
2. Modal de historial se abre
3. Si vino desde producto: filtro de área pre-aplicado
4. Usuario ajusta filtros (tiempo, área, tipo)
5. Tabla se actualiza en tiempo real
6. Usuario revisa movimientos
7. Cierra modal

#### Flujo 4: Atender Alerta de Stock Bajo

1. Usuario ve alerta roja en la parte superior
2. Lee contador: "{N} productos requieren atención"
3. Ve chips de productos críticos
4. Opción A: Click en chip → abre drawer del producto
5. Opción B: Click en "Ver stock bajo" → filtra tabla
6. Usuario identifica productos críticos
7. Click en PackagePlus para registrar entrada
8. Completa movimiento

---

### 🔧 Tipos TypeScript

```typescript
type StockStatus = 'Normal' | 'Bajo' | 'Agotado';
type MovementType = 'Entrada' | 'Salida';

interface InventoryItem {
  id: string;
  producto: string;
  area: string;
  stock: number;
  minimo: number;
  unidad: string;
  ultimoMov: string;
  estado: StockStatus;
}

interface Movement {
  id: string;
  fecha: string; // formato: "2026-05-03 14:30"
  producto: string;
  tipo: MovementType;
  cantidad: number;
  responsable: string;
  area: string;
  notas?: string;
}
```

---

### 🎨 Patrones de Diseño Visual

#### Colores de Estado

```css
--estado-normal: var(--success) /* #10b981 */
--estado-bajo: var(--warning) /* #f5a623 */
--estado-agotado: var(--destructive) /* #dc2626 */
```

#### Colores de Tipo de Movimiento

```css
--movimiento-entrada: var(--success)
--movimiento-salida: var(--destructive)
```

#### Botones de Acción Rápida

- **View Details**: hover bg-muted, icon muted-foreground
- **Entrada**: hover bg-success/10, icon success
- **Salida**: hover bg-destructive/10, icon destructive, disabled si stock = 0
- **Historial**: hover bg-muted, icon muted-foreground

#### Espaciado Consistente

- Card padding: 24px
- Modal padding: 32px
- Drawer padding: 32px
- Gap entre elementos: 12px - 16px
- Gap entre secciones: 24px

---

### ✅ Mejoras de Usabilidad Logradas

1. **Visibilidad del Estado**
   - KPIs en la parte superior dan overview instantáneo
   - Alerta de stock bajo imposible de ignorar
   - Estados coloreados en tabla para escaneo rápido

2. **Acceso Rápido a Acciones**
   - 4 acciones por fila en tabla
   - Drawer con acciones desde cualquier punto
   - Pre-configuración de modales desde contexto

3. **Filtrado Poderoso**
   - Múltiples niveles de filtrado
   - Filtros persistentes en modales
   - Limpiar filtros con un click

4. **Validación Robusta**
   - Prevención de errores en tiempo real
   - Mensajes específicos de error
   - Validación de stock insuficiente

5. **Trazabilidad Completa**
   - Historial con filtros avanzados
   - Últimos movimientos en drawer
   - Información contextual en modal de registro

6. **Feedback Claro**
   - Toast de éxito
   - Mensajes de error específicos
   - Estados vacíos descriptivos
   - Botones disabled cuando no aplican

---

### 📋 Pendientes y Futuras Mejoras

#### Funcionalidades Sugeridas

- [ ] Exportación de inventario a Excel/PDF
- [ ] Impresión de etiquetas con código de barras
- [ ] Escaneo de código de barras para registros rápidos
- [ ] Alertas automáticas por email cuando stock bajo
- [ ] Predicción de necesidades basada en consumo histórico
- [ ] Integración con proveedores para pedidos automáticos
- [ ] Gráficos de tendencias de consumo
- [ ] Análisis de costos por área
- [ ] Auditoría de inventario físico vs. sistema
- [ ] Categorías y subcategorías de productos
- [ ] Productos compuestos (recetas)
- [ ] Conversión de unidades de medida
- [ ] Múltiples ubicaciones por producto
- [ ] Lote y fecha de vencimiento
- [ ] Costos unitarios y valoración de inventario

#### Mejoras Técnicas

- [ ] Persistencia de datos en backend
- [ ] Validación de permisos por rol de usuario
- [ ] Logs de auditoría de todos los movimientos
- [ ] Importación masiva de productos (CSV)
- [ ] API para integración con sistema de compras
- [ ] Backup automático de datos
- [ ] Historial de cambios de precios

---

## 🏊 Módulo de Áreas Comunes - Documentación Completa

**Archivo**: `src/app/components/AreasComunes.tsx`

### Resumen

El módulo de Áreas Comunes permite gestionar espacios compartidos del hotel (piscina, salones, gimnasio, terraza, salón de eventos), sus reservas, disponibilidad, y estado operativo. Incluye sistema de reservas con validación de conflictos, gestión de capacidad, y cambios de estado de áreas.

---

### 📊 Áreas Definidas

El sistema maneja 6 áreas comunes:

1. **Piscina Principal** 🏊
   - Capacidad: 30 personas
   - Descripción: "Piscina principal del hotel con área de descanso"

2. **Salón de Reuniones A** 🏢
   - Capacidad: 15 personas
   - Descripción: "Salón equipado para reuniones corporativas"

3. **Salón de Reuniones B** 🏢
   - Capacidad: 10 personas
   - Descripción: "Salón pequeño para reuniones ejecutivas"

4. **Gimnasio** 💪
   - Capacidad: 12 personas
   - Descripción: "Gimnasio con equipamiento completo"

5. **Terraza Jardín** 🌳
   - Capacidad: 25 personas
   - Descripción: "Terraza al aire libre con vista al jardín"

6. **Salón de Eventos** 🎉
   - Capacidad: 50 personas
   - Descripción: "Salón amplio para eventos y celebraciones"

```typescript
interface CommonArea {
  id: string;
  nombre: string;
  capacidad: number;
  estado: AreaStatus;
  imagen: string; // Emoji
  descripcion: string;
}
```

---

### 🎴 Tarjetas de Áreas (Area Cards)

**Layout**: Grid de 3 columnas (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)  
**Gap**: 16px  
**Padding**: 24px por card

#### Estructura de Cada Card

1. **Header**:
   - Emoji del área (48px)
   - Nombre del área (18px, font-weight 500)
   - Badge de estado (con texto, no solo color)

2. **Capacidad**:
   - Users icon + "{capacidad} personas"
   - Color: muted-foreground
   - Font-size: 14px

3. **Próxima Reserva** (si existe):
   - Card bg-info/10, border info/20
   - Clock icon (14px, info)
   - Texto: "Próxima: {fecha} a las {hora}"
   - Font-size: 13px

4. **Botón de Acción**:
   - "Reservar" (primary, full-width)
   - Calendar icon
   - Disabled si estado = 'Mantenimiento'
   - Hover: bg-primary/90

**Función de Next Reservation**:
```typescript
const getNextReservation = (areaId: string): AreaReservation | undefined => {
  const now = new Date();
  return reservasData
    .filter(
      (r) =>
        r.areaId === areaId &&
        r.estado !== 'Cancelada' &&
        new Date(r.fecha + 'T' + r.horaInicio) > now
    )
    .sort((a, b) => {
      const dateA = new Date(a.fecha + 'T' + a.horaInicio);
      const dateB = new Date(b.fecha + 'T' + b.horaInicio);
      return dateA.getTime() - dateB.getTime();
    })[0];
};
```

---

### 🎨 Estados de Áreas y Badges

#### Estados de Área (AreaStatus)

**Siempre incluyen texto**, no solo color:

1. **Disponible** (success badge)
   - Área lista para reservar y usar
   - Botón "Reservar" habilitado

2. **Ocupada** (warning badge)
   - Área en uso actualmente
   - Puede tener reservas futuras

3. **Mantenimiento** (error badge)
   - Área no disponible temporalmente
   - Botón "Reservar" deshabilitado
   - No se permiten nuevas reservas

4. **Reservada** (info badge)
   - Área con reserva confirmada próxima
   - Puede seguir recibiendo reservas para otros horarios

**Función de Badge**:
```typescript
const getAreaEstadoBadgeVariant = (estado: AreaStatus): 'success' | 'warning' | 'error' | 'info' => {
  switch (estado) {
    case 'Disponible': return 'success';
    case 'Ocupada': return 'warning';
    case 'Mantenimiento': return 'error';
    case 'Reservada': return 'info';
  }
};
```

#### Estados de Reserva (ReservationStatus)

1. **Confirmada** (info badge)
   - Reserva creada y confirmada
   - Aún no ha iniciado
   - Acciones: Editar, Cancelar

2. **En Uso** (success badge)
   - Reserva activa, área siendo utilizada
   - Acciones: Marcar como Finalizada

3. **Finalizada** (default badge)
   - Reserva completada
   - Solo visualización, sin acciones

4. **Cancelada** (error badge)
   - Reserva anulada
   - Solo visualización, sin acciones

**Función de Badge**:
```typescript
const getReservationEstadoBadgeVariant = (estado: ReservationStatus): 'info' | 'success' | 'default' | 'error' => {
  switch (estado) {
    case 'Confirmada': return 'info';
    case 'En Uso': return 'success';
    case 'Finalizada': return 'default';
    case 'Cancelada': return 'error';
  }
};
```

---

### 🔍 Filtros Avanzados

**Card** con padding 24px, flex-wrap para responsividad

#### Filtros Disponibles

1. **Fecha** (date input)
   - Label: "Fecha"
   - Value por defecto: hoy
   - Min: hoy (no permite fechas pasadas)

2. **Área** (select)
   - Todas las áreas
   - Piscina Principal
   - Salón de Reuniones A
   - Salón de Reuniones B
   - Gimnasio
   - Terraza Jardín
   - Salón de Eventos

3. **Estado** (select)
   - Todos los estados
   - Confirmada
   - En Uso
   - Finalizada
   - Cancelada

4. **Hora desde** (time input)
   - Label: "Hora desde"
   - Formato: HH:MM

5. **Hora hasta** (time input)
   - Label: "Hora hasta"
   - Formato: HH:MM

6. **Búsqueda de Responsable** (text input)
   - Search icon
   - Placeholder: "Buscar responsable..."

7. **Botón Limpiar Filtros**
   - Visible solo cuando hay filtros activos
   - Color: secondary
   - X icon
   - Resetea todos los filtros

**Layout**:
```typescript
<div className="bg-card border border-border" style={{ padding: '24px' }}>
  <div className="flex flex-wrap" style={{ gap: '12px' }}>
    {/* 6 filtros + botón limpiar */}
  </div>
</div>
```

---

### 📋 Vista de Reservas del Día (Today's Reservations)

**Título**: "Reservas de Hoy"  
**Estructura**: 3 niveles para overflow horizontal

#### Columnas de la Tabla (minWidth: 900px)

1. **ID**: RAC-XXX (font-weight 500, 13px)
2. **Área**: Nombre del área
3. **Horario**: "{horaInicio} - {horaFin}" (14px)
4. **Responsable**: Nombre del responsable
5. **Personas**: Número de personas
6. **Estado**: Badge con texto y color
7. **Acciones**: Botones condicionales (4 posibles acciones)

#### Acciones por Fila (según estado)

**Todas las reservas**:
- **Ver** (Eye icon): Abre modal de detalle completo

**Reservas Confirmadas**:
- **Editar** (Edit icon): Abre modal de edición
- **Marcar En Uso** (Play icon, success): Cambia estado a 'En Uso'
- **Cancelar** (X icon, destructive): Cambia estado a 'Cancelada'

**Reservas En Uso**:
- **Marcar Finalizada** (CheckCircle icon, success): Cambia estado a 'Finalizada'

**Reservas Finalizadas o Canceladas**:
- Solo botón Ver

**Diseño de botones**:
- Padding: 8px
- Border-radius: rounded
- Icon size: 16px
- Hover: bg-muted

#### Filtrado para "Hoy"

```typescript
const today = new Date().toISOString().split('T')[0];
const todayReservations = filteredReservations.filter((r) => r.fecha === today);
```

#### Estado Vacío

Si no hay reservas hoy:
```typescript
<div className="bg-card border border-border text-center">
  <Calendar className="w-16 h-16 text-muted-foreground mx-auto" />
  <h3>No hay reservas para hoy</h3>
  <p className="text-muted-foreground">
    Las reservas de hoy aparecerán aquí
  </p>
</div>
```

---

### 📜 Vista de Todas las Reservas (All Reservations)

**Título**: "Todas las Reservas"  
**Estructura**: Igual que la tabla de hoy, pero muestra todas las fechas

#### Diferencias con Today's Table

- Incluye todas las fechas (no solo hoy)
- Primera columna muestra fecha completa
- Permite ver historial completo
- Mismas acciones y estructura de columnas

#### Estado Vacío

Si no hay reservas en absoluto:
```typescript
<div className="bg-card border border-border text-center">
  <Calendar className="w-16 h-16 text-muted-foreground mx-auto" />
  <h3>No hay reservas registradas</h3>
  <p className="text-muted-foreground">
    Crea la primera reserva de área común para comenzar
  </p>
  <button onClick={() => setShowNewReservationModal(true)}>
    <Plus /> Nueva Reserva
  </button>
</div>
```

---

### 🎯 Jerarquía de Botones en Header

**Posición**: Header superior derecho

**Dos botones con jerarquía visual clara**:

1. **Nueva Área Común** (secondary, bg-secondary)
   - Acción administrativa menos frecuente
   - Icon: Plus
   - Abre modal para crear área común

2. **Nueva Reserva** (primary, bg-primary)
   - Acción operativa principal
   - Icon: Plus
   - Abre modal para reservar área existente

**Layout**:
```typescript
<div className="flex items-center" style={{ gap: '12px' }}>
  <button className="bg-secondary">Nueva Área Común</button>
  <button className="bg-primary">Nueva Reserva</button>
</div>
```

**Reasoning de Jerarquía**:
- "Nueva Reserva" es la acción más frecuente (operación diaria)
- "Nueva Área Común" es configuración inicial (acción esporádica)
- Primary button destaca visualmente para guiar al usuario a la acción principal

---

### 🏢 Modal: Nueva Área Común (600px)

**Trigger**: Click en botón "Nueva Área Común" en header

#### Header
- Plus icon en círculo (48px, bg-primary/10)
- Título: "Nueva Área Común"
- Botón X para cerrar

#### Formulario

**Sección 1: Información Básica**

1. **Nombre del Área** * (required, text)
   - Placeholder: "Ej: Sala de Conferencias"
   - Validación: requerido, no puede estar vacío

2. **Tipo** * (required, select)
   - Placeholder: "Seleccionar tipo..."
   - Opciones con emoji mapping:
     - Piscina → 🏊
     - Salón → 🏢
     - Gimnasio → 💪
     - Terraza → 🌳
     - Eventos → 🎉
     - Spa → 💆
     - Restaurante → 🍽️
     - Bar → 🍸
     - Biblioteca → 📚
     - Juegos → 🎮

3. **Capacidad (personas)** * (required, number)
   - Placeholder: "0"
   - Min: 1
   - Validación: debe ser mayor a 0

**Sección 2: Estado y Descripción**

4. **Estado Inicial** (select, default: 'Disponible')
   - Disponible
   - Ocupada
   - Reservada
   - Mantenimiento

5. **Descripción / Notas** (optional, textarea)
   - Placeholder: "Descripción del área o notas adicionales..."
   - Min-height: 80px
   - No requerido

#### Validaciones

```typescript
const validateNewArea = (): boolean => {
  if (!newAreaNombre.trim()) {
    setNewAreaError('El nombre del área es requerido');
    return false;
  }
  if (!newAreaTipo.trim()) {
    setNewAreaError('El tipo de área es requerido');
    return false;
  }
  if (!newAreaCapacidad || newAreaCapacidad <= 0) {
    setNewAreaError('La capacidad debe ser mayor a 0');
    return false;
  }

  // Check for duplicate area name
  const duplicateArea = areasData.find(
    a => a.nombre.toLowerCase().trim() === newAreaNombre.toLowerCase().trim()
  );
  if (duplicateArea) {
    setNewAreaError(`Ya existe un área con el nombre "${newAreaNombre}"`);
    return false;
  }

  return true;
};
```

#### Footer

- Botón "Cancelar" (secondary): Cierra modal y resetea form
- Botón "Crear Área" (primary, Plus icon): Valida y crea área

**Efecto al Crear**:
- Nueva área agregada a areasData
- ID auto-generado: "AREA-{número con padding}"
- Emoji asignado según tipo seleccionado
- Toast success: "Área "{nombre}" creada exitosamente"
- Cierra modal y limpia campos
- Área aparece inmediatamente en grid de tarjetas

#### Estados de Error

**Card de error** (bg-destructive/10, border destructive/20):
- X icon (destructive)
- Mensaje de error específico:
  - "El nombre del área es requerido"
  - "El tipo de área es requerido"
  - "La capacidad debe ser mayor a 0"
  - "Ya existe un área con el nombre "{nombre}""

#### Estado del Componente

```typescript
const [showNewAreaModal, setShowNewAreaModal] = useState(false);

// Form fields
const [newAreaNombre, setNewAreaNombre] = useState('');
const [newAreaTipo, setNewAreaTipo] = useState('');
const [newAreaCapacidad, setNewAreaCapacidad] = useState<number | ''>('');
const [newAreaEstado, setNewAreaEstado] = useState<AreaStatus>('Disponible');
const [newAreaDescripcion, setNewAreaDescripcion] = useState('');
const [newAreaError, setNewAreaError] = useState('');
```

#### Emoji Mapping

El sistema asigna automáticamente el emoji según el tipo:

```typescript
const emojiMap: Record<string, string> = {
  'Piscina': '🏊',
  'Salón': '🏢',
  'Gimnasio': '💪',
  'Terraza': '🌳',
  'Eventos': '🎉',
  'Spa': '💆',
  'Restaurante': '🍽️',
  'Bar': '🍸',
  'Biblioteca': '📚',
  'Juegos': '🎮',
};
```

Si el tipo no está en el mapa, usa '🏢' por defecto.

---

### ➕ Modal: Nueva Reserva de Área Común (700px)

#### Header
- Calendar icon en círculo (64px, bg-primary)
- Título: "Nueva Reserva de Área Común"
- Botón X para cerrar

#### Formulario

**Sección 1: Selección de Área**

1. **Área** * (required, select)
   - Placeholder: "Seleccionar área..."
   - Lista de áreas con formato: "{nombre} (Capacidad: {capacidad})"
   - Áreas en mantenimiento aparecen disabled
   - Al seleccionar, muestra card de información

**Card de Información del Área** (aparece al seleccionar área):
```typescript
<div className="bg-info/10 border border-info/20">
  <div className="grid grid-cols-2">
    <div>Capacidad: {area.capacidad} personas</div>
    <div>Estado: <Badge>{area.estado}</Badge></div>
  </div>
</div>
```

**Sección 2: Fecha y Hora**

2. **Fecha** * (required, date)
   - Min: hoy (no permite fechas pasadas)

3. **Hora de Inicio** * (required, time)
   - Formato: HH:MM

4. **Hora de Fin** * (required, time)
   - Formato: HH:MM
   - Debe ser posterior a hora de inicio

**Sección 3: Información de Reserva**

5. **Responsable** * (required, text)
   - Placeholder: "Nombre del responsable"

6. **Número de Personas** * (required, number)
   - Min: 1
   - Placeholder: "0"

**Alerta de Capacidad** (si personas > capacidad del área):
```typescript
<div className="bg-destructive/10 border border-destructive/20">
  <AlertCircle className="w-4 h-4 text-destructive" />
  <span className="text-destructive">
    El número de personas ({personas}) excede la capacidad del área ({capacidad}).
    Se recomienda reducir el número o elegir un área más grande.
  </span>
</div>
```

7. **Notas** (optional, textarea)
   - Placeholder: "Notas adicionales sobre la reserva..."
   - Min-height: 80px

#### Validaciones

```typescript
const validateNewReservation = (): boolean => {
  if (!newResArea) {
    setNewResError('Debe seleccionar un área');
    return false;
  }
  
  const area = areasData.find((a) => a.id === newResArea);
  if (!area) return false;
  
  if (area.estado === 'Mantenimiento') {
    setNewResError('El área seleccionada está en mantenimiento');
    return false;
  }
  
  if (!newResFecha) {
    setNewResError('La fecha es requerida');
    return false;
  }
  
  const selectedDate = new Date(newResFecha);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (selectedDate < today) {
    setNewResError('No se pueden crear reservas en fechas pasadas');
    return false;
  }
  
  if (!newResHoraInicio || !newResHoraFin) {
    setNewResError('Debe especificar hora de inicio y fin');
    return false;
  }
  
  if (newResHoraFin <= newResHoraInicio) {
    setNewResError('La hora de fin debe ser posterior a la hora de inicio');
    return false;
  }
  
  if (!newResResponsable.trim()) {
    setNewResError('El nombre del responsable es requerido');
    return false;
  }
  
  const personas = parseInt(newResPersonas);
  if (isNaN(personas) || personas < 1) {
    setNewResError('Debe especificar al menos 1 persona');
    return false;
  }
  
  // Check time conflict
  const conflict = checkTimeConflict(
    newResArea,
    newResFecha,
    newResHoraInicio,
    newResHoraFin
  );
  
  if (conflict) {
    setNewResError(
      `Ya existe una reserva en ese horario: ${conflict.horaInicio} - ${conflict.horaFin} (${conflict.responsable})`
    );
    return false;
  }
  
  return true;
};
```

#### Función de Detección de Conflictos

```typescript
const checkTimeConflict = (
  areaId: string,
  fecha: string,
  horaInicio: string,
  horaFin: string,
  excludeId?: string
): AreaReservation | undefined => {
  return reservasData.find((r) => {
    if (r.id === excludeId) return false;
    if (r.areaId !== areaId) return false;
    if (r.fecha !== fecha) return false;
    if (r.estado === 'Cancelada' || r.estado === 'Finalizada') return false;
    
    // Check if time ranges overlap
    if (horaInicio < r.horaFin && horaFin > r.horaInicio) {
      return true;
    }
    
    return false;
  });
};
```

#### Footer

- Botón "Cancelar" (secondary): Cierra y resetea
- Botón "Crear Reserva" (primary): Valida y crea

**Efecto al Crear**:
- Nueva reserva con estado 'Confirmada'
- ID auto-generado: "RAC-{número con padding}"
- Toast success: "Reserva creada exitosamente"
- Cierra modal y limpia campos

---

### ✏️ Modal: Editar Reserva (700px)

#### Diferencias con Nueva Reserva

1. **Área**: Campo de solo lectura (disabled)
   - Muestra área actual, no se puede cambiar
   - Reasoning: Cambiar área equivale a crear nueva reserva

2. **Campos Pre-cargados**:
   - Todos los campos se llenan con datos de la reserva
   - Fecha, horas, responsable, personas, notas

3. **Validación de Conflictos**:
   - Usa `excludeId` para no detectar conflicto consigo misma
   - Permite cambiar horario siempre que no choque con otras reservas

```typescript
const validateEditReservation = (): boolean => {
  // Similar a validateNewReservation pero:
  // - No valida área (es read-only)
  // - checkTimeConflict recibe editResId como excludeId
  
  const conflict = checkTimeConflict(
    selectedReservation.areaId,
    editResFecha,
    editResHoraInicio,
    editResHoraFin,
    selectedReservation.id // Exclude current reservation
  );
  
  if (conflict) {
    setEditResError(/* mensaje de conflicto */);
    return false;
  }
  
  return true;
};
```

#### Footer

- Botón "Cancelar" (secondary)
- Botón "Guardar Cambios" (primary)

**Efecto al Guardar**:
- Actualiza reserva en la lista
- Toast success: "Reserva actualizada"
- Cierra modal

---

### 👁️ Modal: Detalle de Reserva (700px)

#### Header
- Calendar icon en círculo (64px, bg-info)
- ID de la reserva (h3, 20px)
- Estado de la reserva (Badge)

#### Sección 1: Información del Área

**Card bg-muted/30, padding 16px, border-radius 10px**

- **Área**: {nombre} (font-weight 500)
- **Capacidad**: {capacidad} personas
- **Estado del Área**: Badge

#### Sección 2: Detalles de la Reserva

**Grid de 2 columnas**

- **Fecha**: {fecha}
- **Horario**: {horaInicio} - {horaFin}
- **Responsable**: {responsable}
- **Personas**: {personas}
- **Estado**: Badge

#### Sección 3: Notas (si existen)

**Card bg-muted/20, padding 16px**

- Título: "Notas"
- Contenido: {notas}

#### Footer

**Acciones condicionales según estado**:

- **Estado Confirmada**:
  - Editar (primary, Edit icon)
  - Cancelar Reserva (destructive, X icon)
  - Marcar En Uso (success, Play icon)

- **Estado En Uso**:
  - Marcar Finalizada (success, CheckCircle icon)

- **Estado Finalizada o Cancelada**:
  - Solo botón Cerrar

---

### 🏢 Modal: Detalle de Área (700px)

**Trigger**: Click en nombre del área en tarjeta o desde cualquier punto

#### Header
- Emoji del área (80px)
- Nombre del área (h3, 20px)
- Descripción (muted-foreground, 14px)

#### Sección 1: Información General

**Grid de 2 columnas**

- **Capacidad**: {capacidad} personas (Users icon)
- **Estado Actual**: Badge grande

#### Sección 2: Cambiar Estado del Área

**Título**: "Cambiar Estado"

**4 Botones en Grid 2x2**:

1. **Disponible** (success/10 background, CheckCircle icon)
2. **Ocupada** (warning/10 background, AlertCircle icon)
3. **Mantenimiento** (destructive/10 background, WrenchIcon icon)
4. **Reservada** (info/10 background, Calendar icon)

**Diseño de cada botón**:
- Padding: 12px 16px
- Border con color/30
- Hover: intensifica background
- Flex con icon y texto
- Gap: 8px

**Acción**:
- Click actualiza estado del área inmediatamente
- Toast success: "Estado del área actualizado a {estado}"

#### Sección 3: Próximas Reservas

**Título**: "Próximas Reservas" (border-top, padding-top 24px)

**Lista de próximas 5 reservas**:

Cada item muestra:
- **Card bg-muted/30** con padding 12px
- **Fecha y horario** (14px, font-weight 500)
- **Responsable**: {responsable}
- **Personas**: {personas}
- **Estado**: Badge pequeño

**Ordenamiento**: Por fecha y hora ascendente

**Estado vacío**:
```typescript
<div className="text-center" style={{ padding: '24px' }}>
  <Calendar className="w-12 h-12 text-muted-foreground mx-auto" />
  <p className="text-muted-foreground">
    No hay próximas reservas para esta área
  </p>
</div>
```

#### Footer

- Botón "Nueva Reserva" (primary, Plus icon):
  - Cierra modal de área
  - Abre modal de nueva reserva
  - Pre-selecciona el área actual

---

### 🎯 Flujos de Usuario

#### Flujo 1: Reserva Rápida desde Tarjeta de Área

1. Usuario ve tarjeta de área con estado "Disponible"
2. Click en botón "Reservar"
3. Modal de nueva reserva se abre con:
   - Área pre-seleccionada
   - Info del área visible
   - Fecha por defecto: hoy
4. Usuario completa:
   - Horario
   - Responsable
   - Número de personas
   - Notas (opcional)
5. Sistema valida automáticamente:
   - Área no en mantenimiento ✓
   - Fecha no en pasado ✓
   - Hora fin > hora inicio ✓
   - Sin conflictos de horario ✓
6. Usuario click "Crear Reserva"
7. Modal cierra, toast de éxito
8. Reserva aparece en tabla de "Hoy" (si es hoy) y "Todas las Reservas"

#### Flujo 2: Gestión de Reserva del Día

1. Usuario revisa tabla "Reservas de Hoy"
2. Ve reserva con estado "Confirmada"
3. Hora actual coincide con hora de inicio
4. Click en "Marcar En Uso" (Play icon)
5. Estado cambia a "En Uso"
6. Badge se actualiza a verde
7. Acciones disponibles cambian:
   - Ahora solo muestra "Marcar Finalizada"
8. Al finalizar el servicio:
   - Click en "Marcar Finalizada"
   - Estado cambia a "Finalizada"
   - Badge se actualiza a gris
   - No más acciones disponibles

#### Flujo 3: Resolver Conflicto de Horario

1. Usuario intenta crear reserva de Piscina
2. Selecciona:
   - Fecha: 2026-05-03
   - Hora: 10:00 - 12:00
3. Sistema detecta reserva existente:
   - Piscina ya reservada 09:30 - 11:00
   - Hay solapamiento de horarios
4. Modal muestra error en card roja:
   - "Ya existe una reserva en ese horario: 09:30 - 11:00 (Juan Pérez)"
5. Usuario tiene dos opciones:
   - Opción A: Cambiar horario (12:00 - 14:00)
   - Opción B: Elegir otra área disponible
6. Usuario ajusta horario a 12:00 - 14:00
7. Sistema valida: ✓ Sin conflictos
8. Reserva se crea exitosamente

#### Flujo 4: Cambio de Estado de Área

1. Usuario necesita poner Gimnasio en mantenimiento
2. Dos caminos:
   - **Camino A**: Click en tarjeta del Gimnasio
   - **Camino B**: Ver detalle de reserva del Gimnasio, click en nombre del área
3. Modal de detalle de área se abre
4. Usuario ve sección "Cambiar Estado"
5. Click en botón "Mantenimiento" (rojo)
6. Modal se cierra
7. Toast: "Estado del área actualizado a Mantenimiento"
8. Tarjeta del Gimnasio ahora muestra:
   - Badge rojo: "Mantenimiento"
   - Botón "Reservar" deshabilitado
9. Intentos de nueva reserva validan estado:
   - Si área en mantenimiento → error

#### Flujo 5: Consulta de Disponibilidad Futura

1. Usuario quiere ver disponibilidad de áreas para evento
2. Navega a "Todas las Reservas"
3. Aplica filtros:
   - Fecha: 2026-05-10
   - Área: Salón de Eventos
4. Tabla muestra reservas existentes ese día
5. Usuario identifica horarios libres:
   - 08:00 - 14:00: Libre
   - 14:00 - 18:00: Reservado
   - 18:00 - 22:00: Libre
6. Usuario decide reservar 09:00 - 13:00
7. Click "Nueva Reserva"
8. Selecciona Salón de Eventos, completa datos
9. Validación: ✓ Sin conflictos
10. Reserva creada para fecha futura

---

### 📝 TypeScript Types

```typescript
type AreaStatus = 'Disponible' | 'Ocupada' | 'Mantenimiento' | 'Reservada';
type ReservationStatus = 'Confirmada' | 'En Uso' | 'Finalizada' | 'Cancelada';

interface CommonArea {
  id: string;
  nombre: string;
  capacidad: number;
  estado: AreaStatus;
  imagen: string; // Emoji
  descripcion: string;
}

interface AreaReservation {
  id: string;
  areaId: string;
  areaNombre: string;
  fecha: string; // YYYY-MM-DD
  horaInicio: string; // HH:MM
  horaFin: string; // HH:MM
  responsable: string;
  personas: number;
  estado: ReservationStatus;
  notas?: string;
}
```

---

### 📌 State Management (Variables de Estado)

**Data**:
```typescript
const [areasData, setAreasData] = useState<CommonArea[]>([...]);
const [reservasData, setReservasData] = useState<AreaReservation[]>([...]);
```

**Filters** (6 variables):
```typescript
const [filterFecha, setFilterFecha] = useState<string>(today);
const [filterArea, setFilterArea] = useState<string>('Todas');
const [filterEstado, setFilterEstado] = useState<string>('Todos');
const [filterHoraDesde, setFilterHoraDesde] = useState('');
const [filterHoraHasta, setFilterHoraHasta] = useState('');
const [filterResponsable, setFilterResponsable] = useState('');
```

**Modals Visibility** (4 variables):
```typescript
const [showNewReservationModal, setShowNewReservationModal] = useState(false);
const [showEditReservationModal, setShowEditReservationModal] = useState(false);
const [showReservationDetailModal, setShowReservationDetailModal] = useState(false);
const [showAreaDetailModal, setShowAreaDetailModal] = useState(false);
```

**Selected Items** (4 variables):
```typescript
const [selectedReservation, setSelectedReservation] = useState<AreaReservation | null>(null);
const [selectedArea, setSelectedArea] = useState<CommonArea | null>(null);
const [selectedAreaForNewRes, setSelectedAreaForNewRes] = useState<string>(''); // Pre-selection
```

**New Reservation Form** (7 campos):
```typescript
const [newResArea, setNewResArea] = useState('');
const [newResFecha, setNewResFecha] = useState(today);
const [newResHoraInicio, setNewResHoraInicio] = useState('');
const [newResHoraFin, setNewResHoraFin] = useState('');
const [newResResponsable, setNewResResponsable] = useState('');
const [newResPersonas, setNewResPersonas] = useState<string>('');
const [newResNotas, setNewResNotas] = useState('');
const [newResError, setNewResError] = useState('');
```

**Edit Reservation Form** (6 campos + error):
```typescript
const [editResFecha, setEditResFecha] = useState('');
const [editResHoraInicio, setEditResHoraInicio] = useState('');
const [editResHoraFin, setEditResHoraFin] = useState('');
const [editResResponsable, setEditResResponsable] = useState('');
const [editResPersonas, setEditResPersonas] = useState<string>('');
const [editResNotas, setEditResNotas] = useState('');
const [editResError, setEditResError] = useState('');
```

---

### 🔄 Filtering Logic

```typescript
const filteredReservations = reservasData.filter((reserva) => {
  // Filter by area
  if (filterArea !== 'Todas' && reserva.areaNombre !== filterArea) {
    return false;
  }

  // Filter by status
  if (filterEstado !== 'Todos' && reserva.estado !== filterEstado) {
    return false;
  }

  // Filter by date (optional, if not showing only today)
  if (filterFecha && reserva.fecha !== filterFecha) {
    return false;
  }

  // Filter by time range
  if (filterHoraDesde && reserva.horaInicio < filterHoraDesde) {
    return false;
  }
  if (filterHoraHasta && reserva.horaFin > filterHoraHasta) {
    return false;
  }

  // Filter by responsible
  if (
    filterResponsable &&
    !reserva.responsable.toLowerCase().includes(filterResponsable.toLowerCase())
  ) {
    return false;
  }

  return true;
});
```

---

### 🎨 Patrones de Diseño Visual

#### Responsive Layout

- Main container: `overflow-x-hidden overflow-y-auto`, maxWidth: '100%'
- Area cards grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Filters: `flex-wrap` permite múltiples líneas
- Tables: 3-level structure con minWidth: 900px

#### Colores de Estado de Área

```css
--area-disponible: var(--success) /* #10b981 */
--area-ocupada: var(--warning) /* #f59e0b */
--area-mantenimiento: var(--destructive) /* #dc2626 */
--area-reservada: var(--info) /* #3b82f6 */
```

#### Colores de Estado de Reserva

```css
--reserva-confirmada: var(--info)
--reserva-en-uso: var(--success)
--reserva-finalizada: var(--muted)
--reserva-cancelada: var(--destructive)
```

#### Cards de Alerta

**Capacidad excedida**:
- bg-destructive/10, border destructive/20
- AlertCircle icon, text-destructive
- Font-size: 13px

**Información de área**:
- bg-info/10, border info/20
- Grid 2 columnas
- Font-size: 13px

#### Espaciado Consistente

- Card padding: 24px
- Modal padding: 32px
- Gap entre cards: 16px
- Gap entre secciones: 24px
- Gap entre inputs: 12px

---

### ✅ Validaciones Implementadas

1. **Área en Mantenimiento**:
   - No permite nuevas reservas
   - Botón "Reservar" deshabilitado en card
   - Validación en modal muestra error

2. **Fechas Pasadas**:
   - Input date con `min={today}`
   - Validación: `selectedDate < today` → error

3. **Horario Inválido**:
   - Hora fin debe ser > hora inicio
   - Validación: `horaFin <= horaInicio` → error

4. **Conflictos de Tiempo**:
   - checkTimeConflict() detecta solapamientos
   - Muestra hora y responsable de reserva conflictiva
   - No permite crear/editar si hay conflicto

5. **Capacidad Excedida**:
   - Alerta visual si personas > capacidad
   - No bloquea creación (es warning, no error)
   - Recomienda reducir personas o cambiar área

6. **Campos Requeridos**:
   - Área, fecha, horario, responsable, personas
   - Validación muestra mensaje específico por campo

---

### 🎯 Estados de Feedback

**Toast Notifications** (usando 'sonner'):

- "Reserva creada exitosamente" (success)
- "Reserva actualizada" (success)
- "Reserva cancelada" (success)
- "Reserva marcada como En Uso" (success)
- "Reserva marcada como Finalizada" (success)
- "Estado del área actualizado a {estado}" (success)

**Empty States**:

- **No reservas hoy**: Calendar icon, "No hay reservas para hoy"
- **No reservas en absoluto**: Calendar icon, "No hay reservas registradas", botón "Nueva Reserva"
- **No próximas reservas**: Calendar icon pequeño, "No hay próximas reservas para esta área"

**Mensajes de Error** (en modales):

- Color: text-destructive
- Background: bg-destructive/10, border destructive/20
- Icon: XCircle
- Font-size: 14px
- Ejemplos:
  - "Debe seleccionar un área"
  - "El área seleccionada está en mantenimiento"
  - "No se pueden crear reservas en fechas pasadas"
  - "La hora de fin debe ser posterior a la hora de inicio"
  - "Debe especificar al menos 1 persona"
  - "Ya existe una reserva en ese horario: {hora} ({responsable})"

---

### 📝 Notas de Implementación

**Responsive Layout**:
- Area cards: 1 columna en móvil, 2 en tablet, 3 en desktop
- Filtros: flex-wrap permite reorganización vertical
- Tables: scroll horizontal en pantallas pequeñas (minWidth: 900px)

**Accesibilidad**:
- Todos los botones tienen labels descriptivos
- Inputs con placeholders claros
- Badges con texto, no solo color
- Mensajes de error específicos

**Lógica de Negocio Importante**:

1. **Auto-actualización de estado de área**:
   - No implementado (manual)
   - Mejora futura: actualizar automáticamente según reservas activas

2. **Detección de conflictos**:
   - Solo considera reservas Confirmadas y En Uso
   - Ignora Finalizadas y Canceladas
   - Permite editar sin detectar conflicto consigo misma (excludeId)

3. **Pre-selección inteligente**:
   - Click "Reservar" en card → pre-selecciona área
   - Click "Nueva Reserva" en área detail → pre-selecciona área
   - Fecha por defecto: siempre hoy

4. **Próximas reservas**:
   - Solo muestra futuras (fecha/hora > ahora)
   - Excluye Canceladas y Finalizadas
   - Ordena por fecha/hora ascendente
   - Limita a 5 reservas más cercanas

---

### 🚀 Mejoras Futuras (Pendientes)

1. **Integración con Módulo Huéspedes**:
   - Vincular responsable con huésped registrado
   - Auto-completar datos de contacto
   - Verificar huésped tiene check-in activo

2. **Calendario Visual**:
   - Vista de calendario mensual
   - Bloques de tiempo por área
   - Drag & drop para crear/mover reservas
   - Vista de ocupación por día

3. **Recordatorios Automáticos**:
   - Email/SMS 24h antes de la reserva
   - Notificación 1h antes
   - Recordatorio de finalizar reserva

4. **Check-in/Check-out de Áreas**:
   - Código QR para marcar inicio/fin de uso
   - Registro de hora real vs. hora reservada
   - Análisis de puntualidad

5. **Tarifas por Área**:
   - Costo por hora según área
   - Cargos a cuenta del huésped
   - Integración con facturación
   - Descuentos por duración

6. **Recurrencia de Reservas**:
   - Reservas repetitivas (diarias, semanales)
   - Plantillas de reserva
   - Bloques de reserva (ej: clases de yoga)

7. **Gestión de Equipamiento**:
   - Inventario de equipo por área
   - Asignación de recursos (proyector, sillas extra)
   - Control de disponibilidad de equipo

8. **Estadísticas de Uso**:
   - Áreas más reservadas
   - Horarios pico
   - Tasa de ocupación por área
   - Duración promedio de uso
   - Cancelaciones frecuentes

9. **Mantenimiento Programado**:
   - Calendario de mantenimiento preventivo
   - Auto-bloqueo de área en fechas programadas
   - Historial de mantenimientos
   - Tiempo estimado de finalización

10. **Políticas de Reserva**:
    - Tiempo máximo de reserva por área
    - Anticipación mínima/máxima
    - Límite de reservas simultáneas por usuario
    - Penalización por no-show

11. **Aprobación de Reservas**:
    - Reservas que requieren aprobación gerencial
    - Sistema de solicitud y aprobación
    - Notificaciones a aprobadores
    - Historial de aprobaciones

12. **Integración con Control de Acceso**:
    - Generación de códigos de acceso temporal
    - Control de entrada/salida
    - Registro de accesos no autorizados
    - Alertas de seguridad

---

### 10. Gestión de Usuarios y Roles

**Archivo**: `src/app/components/Usuarios.tsx`

**Propósito**: Módulo de administración de usuarios del sistema y gestión de permisos basados en roles (RBAC - Role-Based Access Control).

**⚠️ ACCESO RESTRINGIDO**: Solo usuarios con rol **Administrador** pueden acceder a este módulo.

#### 🔐 Sistema de Control de Acceso Basado en Roles (RBAC)

**Roles del Sistema**:

1. **Administrador**:
   - Acceso completo a todos los módulos
   - Gestión de usuarios y roles
   - Permisos: Dashboard, Reservas, Huéspedes, Habitaciones, Facturación, Inventario, Personal, Áreas Comunes, Reportes, **Usuarios**

2. **Recepcionista**:
   - Operaciones de recepción y atención al cliente
   - Permisos: Dashboard, Reservas, Huéspedes, Habitaciones, Áreas Comunes

3. **Encargado de Inventario**:
   - Gestión de stock y reportes de inventario
   - Permisos: Dashboard, Inventario, Reportes

4. **Gerencia**:
   - Supervisión operativa y análisis financiero
   - Permisos: Dashboard, Reportes, Facturación, Personal

**Implementación de RBAC**:
```tsx
const rolePermissions: Record<UserRole, string[]> = {
  'Administrador': ['Dashboard', 'Reservas', 'Huéspedes', 'Habitaciones', 'Facturación', 'Inventario', 'Personal', 'Áreas Comunes', 'Reportes', 'Usuarios'],
  'Recepcionista': ['Dashboard', 'Reservas', 'Huéspedes', 'Habitaciones', 'Áreas Comunes'],
  'Encargado de Inventario': ['Dashboard', 'Inventario', 'Reportes'],
  'Gerencia': ['Dashboard', 'Reportes', 'Facturación', 'Personal'],
};
```

**Sidebar Dinámico**:
- El sidebar se filtra automáticamente según el rol del usuario
- Solo se muestran los módulos permitidos por el rol
- Implementado en `Sidebar.tsx` con filtrado de `menuItems`:
```tsx
const allowedModules = rolePermissions[userRole as UserRole];
const filteredMenuItems = menuItems.filter(item => allowedModules.includes(item.module));
```

#### 📊 KPIs (4 cards en grid de 4 columnas)

- **Total Usuarios**: Cantidad total de usuarios en el sistema (variant: primary)
- **Usuarios Activos**: Usuarios con estado activo (variant: default, icon: CheckCircle)
- **Usuarios Inactivos**: Usuarios con estado inactivo (variant: default, icon: X)
- **Usuarios Bloqueados**: Usuarios con estado bloqueado (variant: default, icon: Shield)

#### 🔍 Filtros Avanzados (grid de 3 columnas)

**1. Búsqueda por Texto**:
- Busca en: nombre completo, email, ID de usuario
- Placeholder: "Nombre, email o ID..."
- Icon: Search
- Búsqueda en tiempo real (onChange)

**2. Filtrar por Rol**:
- Dropdown con opciones:
  - Todos los Roles
  - Administrador
  - Recepcionista
  - Encargado de Inventario
  - Gerencia

**3. Filtrar por Estado**:
- Dropdown con opciones:
  - Todos los Estados
  - Activo
  - Inactivo
  - Bloqueado

**Botón "Limpiar filtros"**:
- Aparece solo cuando hay filtros activos
- Resetea: searchTerm, filterRole, filterStatus
- Icon: X
- Texto: "Limpiar filtros"

#### 📋 Tabla de Usuarios (7 columnas)

| Columna | Tipo | Descripción |
|---------|------|-------------|
| ID | String | ID del usuario (USR-XXX) |
| Nombre | String | Nombre completo |
| Email | String | Email corporativo |
| Rol | Badge | Badge con color (Administrador: error, otros: default) |
| Estado | Badge | Badge con color semántico (Activo: success, Inactivo: warning, Bloqueado: error) |
| Último Acceso | String | Fecha y hora del último acceso (o "-" si nunca) |
| Acciones | Buttons | 4 botones de acción |

**Estados del Usuario**:
- **Activo**: Usuario puede acceder al sistema (Badge verde)
- **Inactivo**: Usuario temporalmente deshabilitado (Badge amarillo)
- **Bloqueado**: Usuario bloqueado por seguridad (Badge rojo)

#### 🎬 Acciones por Fila (4 iconos)

**1. Ver Detalles** (Eye):
- Icon: Eye
- Hover: text-primary
- Abre: Modal de detalle del usuario
- Muestra: Información completa, módulos permitidos, historial

**2. Editar Usuario** (Edit):
- Icon: Edit
- Hover: text-accent
- Abre: Modal de edición
- Permite modificar: nombre, email, teléfono, rol, estado

**3. Deshabilitar/Activar** (X):
- Icon: X
- Hover: text-destructive (si Activo) / text-success (si Inactivo)
- Acción: Toggle entre Activo ↔ Inactivo
- Toast: "Usuario {nombre} deshabilitado/activado exitosamente"
- No requiere confirmación (acción reversible)

**4. Resetear Contraseña** (Key):
- Icon: Key
- Hover: text-warning
- Acción: Envía contraseña temporal al email del usuario
- Toast: "Contraseña temporal enviada a {email}"

#### ➕ Nuevo Usuario - Modal

**Ancho**: 600px  
**Título**: "Nuevo Usuario"  
**Subtítulo**: "Crea un nuevo usuario del sistema"

**Campos del Formulario** (grid 2 columnas):

1. **Nombre Completo** * (span 2 columnas):
   - Type: text
   - Placeholder: "Juan Pérez García"
   - Validación: required, no vacío

2. **Email** *:
   - Type: email
   - Placeholder: "usuario@sunstay.com"
   - Validación: required, formato email válido, único en el sistema

3. **Teléfono** *:
   - Type: tel
   - Placeholder: "+591 70123456"
   - Validación: required, no vacío

4. **Rol** *:
   - Type: select
   - Opciones:
     - Recepcionista (default)
     - Encargado de Inventario
     - Gerencia
     - Administrador
   - Validación: required

5. **Estado** *:
   - Type: select
   - Opciones:
     - Activo (default)
     - Inactivo
   - Nota: Los usuarios nuevos no pueden crearse como "Bloqueado"

6. **Contraseña Temporal** * (span 2 columnas):
   - Type: password
   - Placeholder: "Mínimo 6 caracteres"
   - Validación: required, mínimo 6 caracteres
   - Nota: "El usuario deberá cambiar esta contraseña en su primer acceso"

**Validaciones**:
```tsx
const validateNewUser = (): boolean => {
  if (!newNombre.trim()) {
    setNewError('El nombre completo es requerido');
    return false;
  }
  if (!newEmail.trim() || !emailRegex.test(newEmail)) {
    setNewError('El email no es válido');
    return false;
  }
  const duplicateEmail = users.find(u => u.email.toLowerCase() === newEmail.toLowerCase());
  if (duplicateEmail) {
    setNewError('Ya existe un usuario con este email');
    return false;
  }
  if (!newTelefono.trim()) {
    setNewError('El teléfono es requerido');
    return false;
  }
  if (!newPassword.trim() || newPassword.length < 6) {
    setNewError('La contraseña temporal debe tener al menos 6 caracteres');
    return false;
  }
  return true;
};
```

**Footer**:
- Botón "Cancelar" (secondary): Cierra modal y resetea formulario
- Botón "Crear Usuario" (success + CheckCircle icon): Valida y crea usuario
- Toast success: "Usuario {nombre} creado exitosamente"

#### ✏️ Editar Usuario - Modal

**Ancho**: 600px  
**Título**: "Editar Usuario"  
**Subtítulo**: "{id} - {nombre}"

**Campos del Formulario** (grid 2 columnas):

1. **Nombre Completo** * (span 2 columnas)
2. **Email** *
3. **Teléfono** *
4. **Rol** * (select: Recepcionista, Encargado de Inventario, Gerencia, Administrador)
5. **Estado** * (select: Activo, Inactivo, **Bloqueado**)

**Nota**: Al editar, el estado "Bloqueado" sí está disponible (a diferencia de crear)

**Validaciones**:
- Igual que Nuevo Usuario
- Email único: excluye el usuario actual de la validación de duplicados
```tsx
const duplicateEmail = users.find(u => 
  u.id !== selectedUser?.id && 
  u.email.toLowerCase() === editEmail.toLowerCase()
);
```

**Footer**:
- Botón "Cancelar" (secondary): Cierra modal sin guardar
- Botón "Guardar Cambios" (primary + CheckCircle icon): Valida y actualiza usuario
- Toast success: "Usuario {nombre} actualizado exitosamente"

#### 👁️ Ver Detalles - Modal

**Ancho**: 600px  
**Título**: "Detalles del Usuario"  
**Subtítulo**: {id}  
**Badge**: Estado del usuario (success/warning/error)

**Secciones**:

1. **Información del Usuario** (card destacado con bg-muted/30):
   - Nombre completo (16px, font-500)
   - Email (13px, con label "Email:")
   - Teléfono (13px, con label "Teléfono:")

2. **Rol y Fecha** (grid 2 columnas):
   - **Rol**: Badge con color (Administrador: error, otros: default)
   - **Fecha de Creación**: Fecha en formato dd/mm/yyyy

3. **Último Acceso** (card con bg-muted/30):
   - Label: "Último Acceso"
   - Valor: Fecha y hora (o "-" si nunca accedió)
   - Layout: flex justify-between

4. **Módulos Permitidos**:
   - Título: "Módulos Permitidos" (14px, font-500)
   - Lista de badges (variant: default) con checkmark icon
   - Se obtiene de `rolePermissions[selectedUser.rol]`
   - Flex wrap con gap 8px

**Ejemplo de módulos permitidos por rol**:
```tsx
{rolePermissions[selectedUser.rol].map((module) => (
  <Badge key={module} variant="default">
    {module}
  </Badge>
))}
```

**Footer**:
- Botón "Cerrar" (primary): Cierra modal

#### 🛡️ Ver Permisos por Rol - Modal

**Ancho**: 800px  
**Título**: "Permisos por Rol" (con icon Shield)  
**Subtítulo**: "Acceso a módulos según el rol del usuario"

**Contenido**:
- 4 cards (uno por rol) en columna vertical con gap 20px
- Cada card:
  - **Header**: Nombre del rol (16px, font-500) + Badge con cantidad de módulos
  - **Body**: Lista de badges (variant: success) con CheckCircle icon
  - Background: bg-muted/30 con border
  - Padding: 20px
  - Border-radius: 12px

**Ejemplo de estructura**:
```tsx
<div className="bg-muted/30 border border-border">
  <div className="flex items-center justify-between">
    <h4>Administrador</h4>
    <Badge variant={role === 'Administrador' ? 'error' : 'default'}>
      {modules.length} módulos
    </Badge>
  </div>
  <div className="flex flex-wrap">
    {modules.map((module) => (
      <Badge variant="success">
        <CheckCircle className="w-3 h-3" />
        {module}
      </Badge>
    ))}
  </div>
</div>
```

**Footer**:
- Botón "Cerrar" (primary): Cierra modal

#### 🎯 Estados del Módulo

**1. Estado de Acceso Denegado** (NO Administrador):
```tsx
if (currentUserRole !== 'Administrador') {
  return (
    <div className="flex items-center justify-center">
      <div className="bg-card border text-center" style={{ padding: '48px' }}>
        <Shield className="w-16 h-16 text-destructive mx-auto" />
        <h2>Acceso Denegado</h2>
        <p>Solo los usuarios con rol de Administrador pueden acceder...</p>
        <button onClick={() => onNavigate('dashboard')}>
          Volver al Dashboard
        </button>
      </div>
    </div>
  );
}
```

**2. Estado Normal**: Muestra tabla con usuarios filtrados

**3. Estado Empty** (sin usuarios):
- Icon: Users (w-16 h-16, text-muted-foreground)
- Título: "No hay usuarios registrados" (si no hay filtros) o "No se encontraron usuarios" (si hay filtros)
- Descripción: "Crea el primer usuario para comenzar" o "Intenta ajustar los filtros de búsqueda"
- Padding: 48px 24px
- Sin botón de acción (el botón "Nuevo Usuario" está en el header)

**4. Estados de Error** (en modales):
- Card rojo: bg-destructive/10, border destructive
- Icon: AlertCircle (w-4 h-4)
- Mensajes específicos de validación
- Padding: 12px
- Border-radius: 8px
- Margin-top: 16px

#### 🔧 Handlers y Funciones Principales

```tsx
// Validaciones
const validateNewUser = (): boolean => { /* ... */ };
const validateEditUser = (): boolean => { /* ... */ };

// CRUD Operations
const handleCreateUser = () => {
  if (!validateNewUser()) return;
  const newUser: User = { /* ... */ };
  setUsers([...users, newUser]);
  toast.success(`Usuario ${newUser.nombreCompleto} creado exitosamente`);
  resetNewUserForm();
  setShowNewUserModal(false);
};

const handleEditUser = () => {
  if (!validateEditUser() || !selectedUser) return;
  setUsers(users.map(u => u.id === selectedUser.id ? { ...updated } : u));
  toast.success(`Usuario ${editNombre} actualizado exitosamente`);
  setShowEditModal(false);
};

const handleDisableUser = (user: User) => {
  const newStatus: UserStatus = user.estado === 'Activo' ? 'Inactivo' : 'Activo';
  setUsers(users.map(u => u.id === user.id ? { ...u, estado: newStatus } : u));
  toast.success(`Usuario ${user.nombreCompleto} ${newStatus === 'Inactivo' ? 'deshabilitado' : 'activado'}`);
};

const handleResetPassword = (user: User) => {
  // Simula envío de email con contraseña temporal
  toast.success(`Contraseña temporal enviada a ${user.email}`);
};

// Filtrado
const filteredUsers = users.filter(user => {
  const matchesSearch = /* nombre, email o ID */;
  const matchesRole = filterRole === 'Todos' || user.rol === filterRole;
  const matchesStatus = filterStatus === 'Todos' || user.estado === filterStatus;
  return matchesSearch && matchesRole && matchesStatus;
});

// Limpiar filtros
const clearFilters = () => {
  setSearchTerm('');
  setFilterRole('Todos');
  setFilterStatus('Todos');
};
```

#### 🎨 Jerarquía Visual

**Botones del Header**:
- **Ver Permisos** (secondary, Shield icon): Abre modal de permisos
- **Nuevo Usuario** (primary, Plus icon): Abre modal de creación

**Badges de Rol**:
- **Administrador**: variant error (rojo) - indica máximo privilegio
- **Otros roles**: variant default (gris)

**Badges de Estado**:
- **Activo**: variant success (verde)
- **Inactivo**: variant warning (amarillo)
- **Bloqueado**: variant error (rojo)

**Colores según contexto**:
- Hover en Eye: text-primary (azul)
- Hover en Edit: text-accent (naranja)
- Hover en Disable (Activo): text-destructive (rojo)
- Hover en Activate (Inactivo): text-success (verde)
- Hover en Reset Password: text-warning (amarillo)

#### 🔒 Seguridad y Buenas Prácticas

**1. Validación de Acceso**:
- Verificación de rol en el componente (early return si no es Administrador)
- Sidebar dinámico: solo muestra módulos permitidos
- Props `currentUserRole` pasado desde App.tsx

**2. Validación de Emails**:
- Regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Verificación de unicidad (sin duplicados)
- Case-insensitive comparison

**3. Contraseñas Temporales**:
- Mínimo 6 caracteres
- Usuario debe cambiar en primer acceso (nota en UI)
- Reset de contraseña envía email (simulado con toast)

**4. Estados de Usuario**:
- **Activo**: Operación normal
- **Inactivo**: Usuario puede ser reactivado por admin
- **Bloqueado**: Estado de seguridad, requiere investigación antes de reactivar

**5. Auditabilidad**:
- Registro de último acceso
- Registro de fecha de creación
- Toast notifications para todas las acciones CRUD

#### 🚀 Mejoras Futuras (Usuarios)

1. **Historial de Actividad**:
   - Log completo de acciones por usuario
   - Timestamps de login/logout
   - Cambios de rol/estado con quién y cuándo
   - Exportación de auditoría

2. **Autenticación Avanzada**:
   - Two-Factor Authentication (2FA)
   - Integración con Google/Microsoft SSO
   - Políticas de contraseña complejas
   - Expiración de contraseñas

3. **Gestión de Sesiones**:
   - Forzar cierre de sesión remoto
   - Límite de sesiones concurrentes
   - Detección de sesiones inusuales
   - Notificaciones de login desde nueva ubicación

4. **Permisos Granulares**:
   - Permisos por acción (view, create, edit, delete)
   - Permisos personalizados por usuario
   - Grupos de permisos personalizables
   - Herencia de permisos

5. **Dashboard de Usuarios**:
   - Gráfico de usuarios activos por hora/día
   - Distribución de usuarios por rol
   - Usuarios más activos
   - Alertas de inactividad prolongada

6. **Gestión de Equipos**:
   - Creación de equipos/departamentos
   - Asignación de usuarios a equipos
   - Permisos por equipo
   - Líderes de equipo con permisos especiales

7. **Notificaciones**:
   - Email de bienvenida automático
   - Notificación de cambio de rol
   - Alertas de bloqueo de cuenta
   - Recordatorios de cambio de contraseña

8. **Importación/Exportación**:
   - Importación masiva de usuarios desde CSV/Excel
   - Exportación de lista de usuarios
   - Plantilla de importación
   - Validación en batch

9. **Gestión de Invitaciones**:
   - Sistema de invitaciones por email
   - Link de registro único
   - Expiración de invitaciones
   - Roles pre-asignados

10. **Políticas de Seguridad**:
    - Bloqueo automático tras N intentos fallidos
    - Expiración de sesiones por inactividad
    - IP whitelisting
    - Horarios de acceso permitidos

11. **Integración con Active Directory/LDAP**:
    - Sincronización automática de usuarios
    - Single Sign-On (SSO)
    - Gestión centralizada
    - Importación de estructura organizacional

12. **Modo de Solo Lectura**:
    - Rol adicional: "Auditor" o "Visor"
    - Acceso a todos los módulos en modo lectura
    - Sin permisos de creación/edición/eliminación
    - Útil para auditorías y capacitación

---

## 📈 Futuras Mejoras Sugeridas (General)

### Funcionalidades
- [ ] Exportación de reportes a PDF/Excel
- [ ] Notificaciones push para alertas
- [ ] Calendario visual de reservas
- [ ] Integración con pasarelas de pago
- [ ] App móvil para personal de limpieza

### UX
- [ ] Modo oscuro
- [ ] Personalización de dashboard por rol
- [ ] Búsqueda global avanzada
- [ ] Atajos de teclado

### Técnicas
- [ ] Backend API real
- [ ] Base de datos PostgreSQL
- [x] Sistema de autenticación basado en roles (RBAC)
- [ ] Autenticación con JWT tokens
- [ ] Cache de datos con Redis
- [ ] Two-Factor Authentication (2FA)
- [ ] Single Sign-On (SSO)

---

## 👥 Créditos

**Sistema**: SunStay - Hotel Management System  
**Cliente**: Hotel Tropical Sun, Trinidad, Beni, Bolivia  
**Diseño**: Sistema profesional de gestión hotelera  
**Versión**: 1.1.0  
**Última actualización**: Mayo 2026 (Gestión de Usuarios y RBAC implementado)

---

## 📞 Soporte

Para soporte técnico o consultas sobre el sistema:
- **Email**: soporte@sunstay.com
- **Teléfono**: +591 XXX-XXXX

---

*Este documento describe el diseño e implementación completa del sistema SunStay. Manténgalo actualizado con cualquier cambio en la arquitectura, componentes o flujos de trabajo.*
