Diseña el mockup completo del sistema web de gestión hotelera “SunStay”, una plataforma administrativa de uso interno para el Hotel Tropical Sun, ubicado en Trinidad, Beni, Bolivia. El sistema no es una web pública ni una plataforma para que los huéspedes reserven directamente. Es un sistema interno para recepcionista, administrador, encargado de inventario y gerencia.

Mantén exactamente el estilo visual ya definido:
- layout profesional con sidebar lateral de navegación, header superior y área central de contenido
- color primario azul oscuro #0d4c6f
- color de acento naranja #f5a623
- tipografía base de 14px
- sistema de espaciado de 8px
- estética moderna, profesional, clara, administrativa, ordenada y confiable
- uso de componentes reutilizables como Sidebar, Header, Badge, KPICard
- lenguaje visual coherente en todo el sistema
- diseño desktop-first
- enfoque operativo y gerencial, no turístico ni comercial

El objetivo del mockup es representar un sistema administrativo real para centralizar y controlar:
- reservas de habitaciones
- huéspedes
- habitaciones
- check-in y check-out
- facturación
- inventario por áreas
- control de personal
- control de asistencia y acceso del personal
- áreas comunes
- reportes e indicadores

El diseño debe sentirse como un software empresarial hotelero real, escalable y listo para operación interna.

Actores internos del sistema:
- Recepcionista
- Administrador
- Encargado de inventario
- Gerencia

Los huéspedes no interactúan directamente con la interfaz.

La navegación principal del sistema debe mantenerse así:
- Dashboard
- Reservas
- Huéspedes
- Habitaciones
- Facturación
- Inventario
- Personal
- Áreas Comunes
- Reportes

Desarrolla los siguientes módulos con base en los requerimientos actualizados:

1. DASHBOARD PRINCIPAL
Diseña un dashboard ejecutivo y operativo que permita visualizar rápidamente el estado del hotel.
Debe incluir:
- KPI cards de reservas activas
- check-ins del día
- check-outs del día
- habitaciones disponibles
- habitaciones ocupadas
- pagos pendientes
- alertas de inventario bajo
- reservas de áreas comunes del día
- resumen de asistencia del personal
- métricas mensuales de ocupación e ingresos
- gráficos de ocupación e ingresos
- estado general de habitaciones
- tabla de reservas recientes
- bloque de alertas operativas

La jerarquía debe priorizar información accionable y de seguimiento diario.

2. MÓDULO DE RESERVAS
Diseña una vista completa de gestión de reservas con estos requerimientos:
- una reserva puede ser realizada por un titular o responsable
- una misma reserva puede incluir uno o varios huéspedes
- la cantidad de huéspedes depende del tipo y capacidad de la habitación reservada
- la reserva puede tener una o varias habitaciones asociadas

La interfaz debe incluir:
- tabla de reservas
- filtros por fecha, estado, canal, habitación y tipo de habitación
- buscador por nombre de titular, huésped o código de reserva
- botón de nueva reserva
- acciones por fila: ver, editar, confirmar, cancelar, asignar habitación
- badges de estado de reserva
- vista de detalle de reserva

La pantalla de detalle de reserva debe mostrar claramente:
- datos del titular de la reserva
- lista de huéspedes asociados
- habitaciones asignadas
- fechas de ingreso y salida
- estado de la reserva
- monto estimado
- historial de cambios de estado
- observaciones

Diseña también:
- formulario de nueva reserva
- formulario de modificación de reserva
- formulario para agregar varios huéspedes a una reserva
- selección de tipo de habitación y capacidad
- componente visual para relacionar titular, huéspedes y habitaciones
- panel lateral o modal para resumen rápido de reserva

3. MÓDULO DE HUÉSPEDES
Diseña una sección para gestión de huéspedes con:
- tabla principal de huéspedes
- búsqueda por nombre o documento
- filtros por estado de estadía, nacionalidad o historial
- vista de detalle de huésped
- información personal
- historial de reservas
- historial de estadías
- relación con reservas de áreas comunes si aplica
- formulario de registro de huésped
- formulario de edición

La ficha del huésped debe sentirse clara, ordenada y administrativa.

4. MÓDULO DE HABITACIONES
Diseña la gestión de habitaciones con:
- tabla o tablero de habitaciones
- filtros por piso, tipo de habitación y estado
- estados claramente visibles:
  - disponible
  - ocupada
  - reservada
  - limpieza
  - mantenimiento
- vista de detalle de habitación
- historial de cambios de estado
- relación con reservas activas
- disponibilidad rápida para asignación

La interfaz debe ayudar a escanear visualmente el estado de ocupación y disponibilidad.

5. MÓDULO DE FACTURACIÓN
Diseña una sección formal de facturación y pagos que incluya:
- listado de facturas
- filtros por fecha, estado de pago y método de pago
- detalle de factura
- conceptos facturados
- subtotal y total
- estado de pago
- método de pago
- botón para emitir factura
- botón para registrar pago
- opción de visualizar facturas relacionadas a una reserva

Los estados de pago deben diferenciarse claramente:
- pendiente
- parcial
- pagado
- vencido

La interfaz debe verse ordenada, seria y confiable.

6. MÓDULO DE INVENTARIO POR ÁREAS
Este módulo es muy importante y debe tener mayor profundidad visual.
Diseña la gestión de inventario para estas áreas:
- desayuno
- piscina
- insumos de habitaciones
- productos de limpieza

La interfaz debe incluir:
- listado de productos
- filtros por área y categoría
- stock actual
- stock mínimo
- alertas de stock bajo
- movimientos de inventario
- entradas y salidas
- formulario para registrar producto
- formulario para registrar movimiento
- detalle de producto
- identificación del personal que realizó el movimiento

Debe sentirse como una herramienta de control operativo real.

7. MÓDULO DE PERSONAL
Diseña una sección de control de personal con enfoque operativo, no de RRHH complejo.
Debe incluir:
- tabla de personal
- filtros por cargo, turno y estado
- datos del trabajador
- cargo
- turno
- estado
- información de contacto
- formulario de registro de personal
- formulario de edición
- vista de detalle del trabajador

Además, incorpora los nuevos requerimientos del negocio:
- control de entrada diaria
- control de salida diaria
- asistencia diaria
- historial de asistencia
- movimientos de acceso registrados

Diseña dentro de este módulo:
- vista de asistencia del día
- tabla de entradas y salidas
- badges de estado:
  - presente
  - ausente
  - retraso
  - permiso
- historial de asistencia por trabajador
- visualización de horario según turno
- panel o tarjeta de resumen diario de asistencia

8. MÓDULO DE ÁREAS COMUNES
Diseña la gestión de áreas comunes del hotel, considerando especialmente:
- piscina
- salón para reuniones

La interfaz debe incluir:
- listado de áreas comunes
- disponibilidad
- capacidad
- estado
- calendario o agenda de reservas
- filtros por fecha y estado
- formulario de reserva de área común
- detalle de reserva de área común
- horario de inicio y fin
- relación con huésped asociado

Debe permitir visualizar fácilmente la ocupación y uso de cada espacio.

9. MÓDULO DE REPORTES
Diseña una vista de reportes con enfoque ejecutivo y analítico.
Este módulo debe incorporar explícitamente los nuevos requerimientos del negocio.

Debe permitir visualizar reportes de:
- personal
- asistencia del personal
- huéspedes
- reservas de habitaciones
- reservas de áreas comunes
- facturación
- inventario por áreas
- movimientos de inventario
- ocupación del hotel
- rendimiento mensual

La interfaz debe incluir:
- filtros por rango de fechas
- filtros por tipo de reporte
- KPI cards
- gráficos
- tablas resumidas
- tendencias mensuales
- resumen ejecutivo
- historial de reportes generados
- tarjetas para exportar o visualizar reportes

El diseño debe verse profesional y apto para gerencia.

10. COMPONENTES TRANSVERSALES
Diseña componentes reutilizables y consistentes para:
- tablas administrativas
- filtros
- barra de búsqueda
- formularios
- badges de estado
- botones primarios, secundarios y terciarios
- modales
- drawers
- KPICards
- cards resumen
- empty states
- estados de carga
- mensajes de validación
- confirmación de acciones críticas

Estados que deben manejarse visualmente:
- estados de reserva
- estados de habitación
- estados de pago
- estados de inventario
- estados de asistencia del personal
- estados de áreas comunes

Lineamientos visuales obligatorios:
- mantener color primario #0d4c6f
- mantener color de acento #f5a623
- fondos claros y neutros
- contraste adecuado
- bordes suaves
- sombras sutiles
- tipografía sans serif moderna
- base de 14px
- diseño ordenado y consistente
- uso de cards, tablas y formularios con jerarquía clara
- priorizar productividad, control, seguimiento y claridad operativa

Resultado esperado:
Genera una propuesta visual completa del sistema SunStay con todos sus módulos, integrando los nuevos requerimientos del negocio y manteniendo coherencia total con el estilo visual previamente definido. El resultado debe parecer un software administrativo hotelero profesional, moderno y funcional, orientado a reservas, huéspedes, habitaciones, facturación, inventario, personal, asistencia, áreas comunes y reportes.