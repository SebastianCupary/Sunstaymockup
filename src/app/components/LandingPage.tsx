import { Building2, Users, Bed, FileText, Package, UserCheck, Home as HomeIcon, BarChart3, Lock, CheckCircle, ArrowRight, Shield, Clock, TrendingUp } from 'lucide-react';

interface LandingPageProps {
  onNavigateToLogin: () => void;
}

export default function LandingPage({ onNavigateToLogin }: LandingPageProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto" style={{ padding: '16px 32px' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center" style={{ gap: '12px' }}>
              <Building2 className="text-primary" style={{ width: '32px', height: '32px' }} />
              <span style={{ fontSize: '20px', fontWeight: 500 }}>SunStay</span>
            </div>
            <div className="flex items-center" style={{ gap: '32px' }}>
              <button onClick={() => scrollToSection('features')} className="text-foreground hover:text-primary transition-colors" style={{ fontSize: '14px' }}>
                Características
              </button>
              <button onClick={() => scrollToSection('modules')} className="text-foreground hover:text-primary transition-colors" style={{ fontSize: '14px' }}>
                Módulos
              </button>
              <button onClick={() => scrollToSection('benefits')} className="text-foreground hover:text-primary transition-colors" style={{ fontSize: '14px' }}>
                Beneficios
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-foreground hover:text-primary transition-colors" style={{ fontSize: '14px' }}>
                Contacto
              </button>
              <button onClick={onNavigateToLogin} className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" style={{ padding: '10px 24px', borderRadius: '10px', fontSize: '14px' }}>
                Iniciar Sesión
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5" style={{ padding: '80px 32px' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 items-center" style={{ gap: '64px' }}>
            <div>
              <h1 style={{ fontSize: '48px', fontWeight: 500, lineHeight: '1.2', marginBottom: '24px' }}>
                Gestión Hotelera <span className="text-primary">Centralizada</span> y <span className="text-accent">Profesional</span>
              </h1>
              <p className="text-muted-foreground" style={{ fontSize: '18px', lineHeight: '1.6', marginBottom: '32px' }}>
                SunStay es el sistema integral de administración hotelera diseñado para Hotel Tropical Sun. Controla reservas, huéspedes, habitaciones, facturación, inventario y personal desde una sola plataforma.
              </p>
              <div className="flex items-center" style={{ gap: '16px' }}>
                <button onClick={onNavigateToLogin} className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center" style={{ gap: '8px', padding: '14px 28px', borderRadius: '10px', fontSize: '16px' }}>
                  Acceder al Sistema
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button onClick={() => scrollToSection('features')} className="bg-card border border-border hover:bg-muted transition-colors" style={{ padding: '14px 28px', borderRadius: '10px', fontSize: '16px' }}>
                  Ver Características
                </button>
              </div>
            </div>
            <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '16px', boxShadow: '0 20px 60px rgba(13, 76, 111, 0.15)' }}>
              <div className="bg-primary/10" style={{ padding: '32px', borderRadius: '12px', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="text-center">
                  <BarChart3 className="text-primary mx-auto" style={{ width: '80px', height: '80px', marginBottom: '16px' }} />
                  <p className="text-muted-foreground" style={{ fontSize: '14px' }}>Vista previa del Dashboard</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section style={{ padding: '80px 32px' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center" style={{ marginBottom: '56px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: 500, marginBottom: '16px' }}>
              ¿Problemas con la Gestión Manual?
            </h2>
            <p className="text-muted-foreground" style={{ fontSize: '16px', maxWidth: '600px', margin: '0 auto' }}>
              Los hoteles que gestionan sus operaciones de forma manual enfrentan desafíos diarios
            </p>
          </div>
          <div className="grid grid-cols-4" style={{ gap: '24px' }}>
            <div className="bg-card border border-border text-center" style={{ padding: '32px 24px', borderRadius: '12px' }}>
              <div className="bg-destructive/10 rounded-full inline-flex items-center justify-center" style={{ width: '64px', height: '64px', marginBottom: '16px' }}>
                <FileText className="text-destructive" style={{ width: '32px', height: '32px' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Registros Dispersos</h3>
              <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                Información en cuadernos, hojas sueltas y archivos sin conexión
              </p>
            </div>
            <div className="bg-card border border-border text-center" style={{ padding: '32px 24px', borderRadius: '12px' }}>
              <div className="bg-warning/10 rounded-full inline-flex items-center justify-center" style={{ width: '64px', height: '64px', marginBottom: '16px' }}>
                <Clock className="text-warning" style={{ width: '32px', height: '32px' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Control Manual</h3>
              <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                Procesos lentos que consumen tiempo valioso del personal
              </p>
            </div>
            <div className="bg-card border border-border text-center" style={{ padding: '32px 24px', borderRadius: '12px' }}>
              <div className="bg-destructive/10 rounded-full inline-flex items-center justify-center" style={{ width: '64px', height: '64px', marginBottom: '16px' }}>
                <BarChart3 className="text-destructive" style={{ width: '32px', height: '32px' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Reportes Tardíos</h3>
              <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                Análisis y métricas que toman días en generarse manualmente
              </p>
            </div>
            <div className="bg-card border border-border text-center" style={{ padding: '32px 24px', borderRadius: '12px' }}>
              <div className="bg-warning/10 rounded-full inline-flex items-center justify-center" style={{ width: '64px', height: '64px', marginBottom: '16px' }}>
                <Building2 className="text-warning" style={{ width: '32px', height: '32px' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Falta de Centralización</h3>
              <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                Cada área trabaja de forma independiente sin visibilidad general
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-muted/30" style={{ padding: '80px 32px' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center" style={{ marginBottom: '56px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: 500, marginBottom: '16px' }}>
              Todo lo que Necesitas en un Solo Sistema
            </h2>
            <p className="text-muted-foreground" style={{ fontSize: '16px', maxWidth: '600px', margin: '0 auto' }}>
              SunStay centraliza todas las operaciones hoteleras en una plataforma intuitiva y profesional
            </p>
          </div>
          <div className="grid grid-cols-4" style={{ gap: '24px' }}>
            <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
              <div className="bg-primary/10 rounded-full inline-flex items-center justify-center" style={{ width: '48px', height: '48px', marginBottom: '16px' }}>
                <FileText className="text-primary" style={{ width: '24px', height: '24px' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Gestión de Reservas</h3>
              <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                Control completo de reservas, check-in/out y múltiples huéspedes
              </p>
            </div>
            <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
              <div className="bg-accent/10 rounded-full inline-flex items-center justify-center" style={{ width: '48px', height: '48px', marginBottom: '16px' }}>
                <Users className="text-accent" style={{ width: '24px', height: '24px' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Base de Huéspedes</h3>
              <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                Registro detallado de clientes con historial completo
              </p>
            </div>
            <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
              <div className="bg-success/10 rounded-full inline-flex items-center justify-center" style={{ width: '48px', height: '48px', marginBottom: '16px' }}>
                <Bed className="text-success" style={{ width: '24px', height: '24px' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Control de Habitaciones</h3>
              <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                Estado, limpieza, mantenimiento y asignación en tiempo real
              </p>
            </div>
            <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
              <div className="bg-info/10 rounded-full inline-flex items-center justify-center" style={{ width: '48px', height: '48px', marginBottom: '16px' }}>
                <FileText className="text-info" style={{ width: '24px', height: '24px' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Facturación Digital</h3>
              <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                Generación automática de facturas con seguimiento de pagos
              </p>
            </div>
            <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
              <div className="bg-warning/10 rounded-full inline-flex items-center justify-center" style={{ width: '48px', height: '48px', marginBottom: '16px' }}>
                <Package className="text-warning" style={{ width: '24px', height: '24px' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Inventario Integrado</h3>
              <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                Stock, alertas, proveedores y movimientos centralizados
              </p>
            </div>
            <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
              <div className="bg-primary/10 rounded-full inline-flex items-center justify-center" style={{ width: '48px', height: '48px', marginBottom: '16px' }}>
                <UserCheck className="text-primary" style={{ width: '24px', height: '24px' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Gestión de Personal</h3>
              <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                Asistencia, turnos, roles y desempeño del equipo
              </p>
            </div>
            <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
              <div className="bg-accent/10 rounded-full inline-flex items-center justify-center" style={{ width: '48px', height: '48px', marginBottom: '16px' }}>
                <HomeIcon className="text-accent" style={{ width: '24px', height: '24px' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Áreas Comunes</h3>
              <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                Control de espacios compartidos y servicios adicionales
              </p>
            </div>
            <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
              <div className="bg-success/10 rounded-full inline-flex items-center justify-center" style={{ width: '48px', height: '48px', marginBottom: '16px' }}>
                <BarChart3 className="text-success" style={{ width: '24px', height: '24px' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Reportes Avanzados</h3>
              <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                KPIs, gráficos y análisis operativo en tiempo real
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" style={{ padding: '80px 32px' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center" style={{ marginBottom: '56px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: 500, marginBottom: '16px' }}>
              9 Módulos Especializados
            </h2>
            <p className="text-muted-foreground" style={{ fontSize: '16px', maxWidth: '600px', margin: '0 auto' }}>
              Cada módulo está diseñado específicamente para resolver las necesidades operativas de tu hotel
            </p>
          </div>
          <div className="grid grid-cols-3" style={{ gap: '24px' }}>
            {[
              { icon: BarChart3, name: 'Dashboard', desc: 'Vista general con KPIs y alertas en tiempo real' },
              { icon: FileText, name: 'Reservas', desc: 'Gestión completa del ciclo de vida de reservas' },
              { icon: Users, name: 'Huéspedes', desc: 'Base de datos centralizada de clientes' },
              { icon: Bed, name: 'Habitaciones', desc: 'Control de estado, limpieza y asignaciones' },
              { icon: FileText, name: 'Facturación', desc: 'Emisión y seguimiento de facturas digitales' },
              { icon: Package, name: 'Inventario', desc: 'Gestión de stock y proveedores' },
              { icon: UserCheck, name: 'Personal', desc: 'Asistencia, turnos y gestión de empleados' },
              { icon: HomeIcon, name: 'Áreas Comunes', desc: 'Administración de espacios compartidos' },
              { icon: TrendingUp, name: 'Reportes', desc: 'Análisis operativo y financiero detallado' },
            ].map((module, index) => (
              <div key={index} className="bg-card border border-border hover:border-primary transition-all" style={{ padding: '24px', borderRadius: '12px' }}>
                <module.icon className="text-primary" style={{ width: '32px', height: '32px', marginBottom: '16px' }} />
                <h3 style={{ fontSize: '18px', fontWeight: 500, marginBottom: '8px' }}>{module.name}</h3>
                <p className="text-muted-foreground" style={{ fontSize: '14px' }}>{module.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="bg-muted/30" style={{ padding: '80px 32px' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center" style={{ marginBottom: '56px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: 500, marginBottom: '16px' }}>
              Beneficios por Rol
            </h2>
            <p className="text-muted-foreground" style={{ fontSize: '16px', maxWidth: '600px', margin: '0 auto' }}>
              SunStay está diseñado para optimizar el trabajo de cada miembro del equipo
            </p>
          </div>
          <div className="grid grid-cols-2" style={{ gap: '24px' }}>
            <div className="bg-card border border-border" style={{ padding: '32px', borderRadius: '12px' }}>
              <h3 className="text-primary" style={{ fontSize: '20px', fontWeight: 500, marginBottom: '16px' }}>
                Para Recepcionistas
              </h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li className="flex items-start" style={{ gap: '12px' }}>
                  <CheckCircle className="text-success flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} />
                  <span style={{ fontSize: '14px' }}>Check-in y check-out ágil con registro digital de huéspedes</span>
                </li>
                <li className="flex items-start" style={{ gap: '12px' }}>
                  <CheckCircle className="text-success flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} />
                  <span style={{ fontSize: '14px' }}>Visibilidad instantánea de habitaciones disponibles y ocupadas</span>
                </li>
                <li className="flex items-start" style={{ gap: '12px' }}>
                  <CheckCircle className="text-success flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} />
                  <span style={{ fontSize: '14px' }}>Gestión rápida de reservas telefónicas y presenciales</span>
                </li>
              </ul>
            </div>
            <div className="bg-card border border-border" style={{ padding: '32px', borderRadius: '12px' }}>
              <h3 className="text-primary" style={{ fontSize: '20px', fontWeight: 500, marginBottom: '16px' }}>
                Para Administradores
              </h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li className="flex items-start" style={{ gap: '12px' }}>
                  <CheckCircle className="text-success flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} />
                  <span style={{ fontSize: '14px' }}>Vista completa de operaciones desde un solo dashboard</span>
                </li>
                <li className="flex items-start" style={{ gap: '12px' }}>
                  <CheckCircle className="text-success flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} />
                  <span style={{ fontSize: '14px' }}>Control de facturación y seguimiento de pagos centralizados</span>
                </li>
                <li className="flex items-start" style={{ gap: '12px' }}>
                  <CheckCircle className="text-success flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} />
                  <span style={{ fontSize: '14px' }}>Gestión completa de personal con asistencia y turnos</span>
                </li>
              </ul>
            </div>
            <div className="bg-card border border-border" style={{ padding: '32px', borderRadius: '12px' }}>
              <h3 className="text-primary" style={{ fontSize: '20px', fontWeight: 500, marginBottom: '16px' }}>
                Para Encargados de Inventario
              </h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li className="flex items-start" style={{ gap: '12px' }}>
                  <CheckCircle className="text-success flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} />
                  <span style={{ fontSize: '14px' }}>Alertas automáticas de stock bajo y reabastecimiento</span>
                </li>
                <li className="flex items-start" style={{ gap: '12px' }}>
                  <CheckCircle className="text-success flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} />
                  <span style={{ fontSize: '14px' }}>Registro de entradas, salidas y proveedores en un solo lugar</span>
                </li>
                <li className="flex items-start" style={{ gap: '12px' }}>
                  <CheckCircle className="text-success flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} />
                  <span style={{ fontSize: '14px' }}>Seguimiento de costos y valoración de inventario</span>
                </li>
              </ul>
            </div>
            <div className="bg-card border border-border" style={{ padding: '32px', borderRadius: '12px' }}>
              <h3 className="text-primary" style={{ fontSize: '20px', fontWeight: 500, marginBottom: '16px' }}>
                Para la Gerencia
              </h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li className="flex items-start" style={{ gap: '12px' }}>
                  <CheckCircle className="text-success flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} />
                  <span style={{ fontSize: '14px' }}>Reportes de ocupación, ingresos y tendencias en tiempo real</span>
                </li>
                <li className="flex items-start" style={{ gap: '12px' }}>
                  <CheckCircle className="text-success flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} />
                  <span style={{ fontSize: '14px' }}>Análisis de desempeño por canal, habitación y temporada</span>
                </li>
                <li className="flex items-start" style={{ gap: '12px' }}>
                  <CheckCircle className="text-success flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} />
                  <span style={{ fontSize: '14px' }}>Toma de decisiones basada en datos operativos reales</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section style={{ padding: '80px 32px' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center" style={{ marginBottom: '56px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: 500, marginBottom: '16px' }}>
              Seguridad y Control de Acceso
            </h2>
            <p className="text-muted-foreground" style={{ fontSize: '16px', maxWidth: '600px', margin: '0 auto' }}>
              Tu información operativa protegida con controles de acceso profesionales
            </p>
          </div>
          <div className="grid grid-cols-3" style={{ gap: '24px' }}>
            <div className="bg-card border border-border text-center" style={{ padding: '32px', borderRadius: '12px' }}>
              <div className="bg-primary/10 rounded-full inline-flex items-center justify-center" style={{ width: '64px', height: '64px', marginBottom: '16px' }}>
                <Lock className="text-primary" style={{ width: '32px', height: '32px' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Acceso Basado en Roles</h3>
              <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                Cada usuario solo ve y accede a las funciones relevantes a su puesto
              </p>
            </div>
            <div className="bg-card border border-border text-center" style={{ padding: '32px', borderRadius: '12px' }}>
              <div className="bg-success/10 rounded-full inline-flex items-center justify-center" style={{ width: '64px', height: '64px', marginBottom: '16px' }}>
                <Shield className="text-success" style={{ width: '32px', height: '32px' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Información Protegida</h3>
              <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                Datos de huéspedes, facturación e inventario bajo estrictos controles
              </p>
            </div>
            <div className="bg-card border border-border text-center" style={{ padding: '32px', borderRadius: '12px' }}>
              <div className="bg-accent/10 rounded-full inline-flex items-center justify-center" style={{ width: '64px', height: '64px', marginBottom: '16px' }}>
                <Clock className="text-accent" style={{ width: '32px', height: '32px' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>Trazabilidad Operativa</h3>
              <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                Registro completo de acciones y cambios para auditorías y control
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-primary to-primary/80" style={{ padding: '64px 32px' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-primary-foreground" style={{ fontSize: '36px', fontWeight: 500, marginBottom: '16px' }}>
            Listo para Centralizar tu Gestión Hotelera
          </h2>
          <p className="text-primary-foreground/90" style={{ fontSize: '16px', marginBottom: '32px' }}>
            Accede a SunStay y transforma la operación de Hotel Tropical Sun
          </p>
          <button onClick={onNavigateToLogin} className="bg-accent text-accent-foreground hover:bg-accent/90 transition-colors flex items-center mx-auto" style={{ gap: '8px', padding: '14px 32px', borderRadius: '10px', fontSize: '16px' }}>
            Iniciar Sesión Ahora
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-card border-t border-border" style={{ padding: '48px 32px' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-3" style={{ gap: '48px', marginBottom: '32px' }}>
            <div>
              <div className="flex items-center" style={{ gap: '12px', marginBottom: '16px' }}>
                <Building2 className="text-primary" style={{ width: '32px', height: '32px' }} />
                <span style={{ fontSize: '20px', fontWeight: 500 }}>SunStay</span>
              </div>
              <p className="text-muted-foreground" style={{ fontSize: '14px', lineHeight: '1.6' }}>
                Sistema integral de gestión hotelera para Hotel Tropical Sun, Trinidad, Beni, Bolivia.
              </p>
            </div>
            <div>
              <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Módulos</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors" style={{ fontSize: '14px' }}>Dashboard</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors" style={{ fontSize: '14px' }}>Reservas</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors" style={{ fontSize: '14px' }}>Habitaciones</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors" style={{ fontSize: '14px' }}>Reportes</a></li>
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Contacto</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li className="text-muted-foreground" style={{ fontSize: '14px' }}>Hotel Tropical Sun</li>
                <li className="text-muted-foreground" style={{ fontSize: '14px' }}>Trinidad, Beni, Bolivia</li>
                <li className="text-muted-foreground" style={{ fontSize: '14px' }}>info@hoteltropicalsun.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border text-center" style={{ paddingTop: '24px' }}>
            <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
              © 2026 SunStay - Hotel Tropical Sun. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
