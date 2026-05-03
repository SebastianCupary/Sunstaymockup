import { User, Mail, Phone, Briefcase, Shield, Activity, Clock } from 'lucide-react';

interface UserProfileProps {
  userName: string;
  userRole: string;
}

export default function UserProfile({ userName, userRole }: UserProfileProps) {
  // Mock user data
  const userData = {
    fullName: userName,
    email: userName.toLowerCase().replace(' ', '.') + '@hoteltropicalsun.com',
    phone: '+591 3 462 1234',
    position: userRole,
    systemRole: userRole,
    status: 'Activo',
    lastAccess: '3 de Mayo, 2026 - 14:35',
    employeeId: 'EMP-' + Math.floor(Math.random() * 900 + 100),
    department: userRole === 'Administrador' ? 'Administración' : userRole === 'Recepcionista' ? 'Recepción' : userRole === 'Encargado de Inventario' ? 'Logística' : 'Gerencia',
    startDate: '15 de Enero, 2024',
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="flex-1 overflow-x-hidden overflow-y-auto bg-background" style={{ padding: '32px', maxWidth: '100%' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Mi Perfil</h2>
        <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
          Información personal y configuración de cuenta
        </p>
      </div>

      <div className="grid grid-cols-3" style={{ gap: '24px' }}>
        <div className="col-span-1">
          <div className="bg-card border border-border" style={{ padding: '32px', borderRadius: '12px', textAlign: 'center' }}>
            <div className="bg-primary text-primary-foreground flex items-center justify-center mx-auto" style={{ width: '96px', height: '96px', borderRadius: '50%', fontSize: '32px', fontWeight: 500, marginBottom: '16px' }}>
              {getInitials(userData.fullName)}
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: 500, marginBottom: '4px' }}>
              {userData.fullName}
            </h3>
            <p className="text-muted-foreground" style={{ fontSize: '14px', marginBottom: '16px' }}>
              {userData.position}
            </p>
            <div className="inline-flex items-center bg-success/10 text-success" style={{ gap: '6px', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 500 }}>
              <Activity style={{ width: '14px', height: '14px' }} />
              {userData.status}
            </div>
          </div>

          <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginTop: '24px' }}>
            <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Acciones Rápidas</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-left" style={{ padding: '10px 16px', borderRadius: '8px', fontSize: '14px' }}>
                Cambiar Contraseña
              </button>
              <button className="bg-muted text-foreground hover:bg-muted/80 transition-colors text-left" style={{ padding: '10px 16px', borderRadius: '8px', fontSize: '14px' }}>
                Editar Perfil
              </button>
              <button className="bg-muted text-foreground hover:bg-muted/80 transition-colors text-left" style={{ padding: '10px 16px', borderRadius: '8px', fontSize: '14px' }}>
                Preferencias
              </button>
            </div>
          </div>
        </div>

        <div className="col-span-2">
          <div className="bg-card border border-border" style={{ padding: '32px', borderRadius: '12px', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 500, marginBottom: '24px' }}>
              Información Personal
            </h3>
            <div className="grid grid-cols-2" style={{ gap: '24px' }}>
              <div>
                <div className="flex items-center" style={{ gap: '8px', marginBottom: '8px' }}>
                  <User className="text-muted-foreground" style={{ width: '16px', height: '16px' }} />
                  <label className="text-muted-foreground" style={{ fontSize: '12px', fontWeight: 500 }}>
                    Nombre Completo
                  </label>
                </div>
                <p style={{ fontSize: '14px' }}>{userData.fullName}</p>
              </div>

              <div>
                <div className="flex items-center" style={{ gap: '8px', marginBottom: '8px' }}>
                  <Mail className="text-muted-foreground" style={{ width: '16px', height: '16px' }} />
                  <label className="text-muted-foreground" style={{ fontSize: '12px', fontWeight: 500 }}>
                    Email
                  </label>
                </div>
                <p style={{ fontSize: '14px' }}>{userData.email}</p>
              </div>

              <div>
                <div className="flex items-center" style={{ gap: '8px', marginBottom: '8px' }}>
                  <Phone className="text-muted-foreground" style={{ width: '16px', height: '16px' }} />
                  <label className="text-muted-foreground" style={{ fontSize: '12px', fontWeight: 500 }}>
                    Teléfono
                  </label>
                </div>
                <p style={{ fontSize: '14px' }}>{userData.phone}</p>
              </div>

              <div>
                <div className="flex items-center" style={{ gap: '8px', marginBottom: '8px' }}>
                  <Briefcase className="text-muted-foreground" style={{ width: '16px', height: '16px' }} />
                  <label className="text-muted-foreground" style={{ fontSize: '12px', fontWeight: 500 }}>
                    Puesto
                  </label>
                </div>
                <p style={{ fontSize: '14px' }}>{userData.position}</p>
              </div>

              <div>
                <div className="flex items-center" style={{ gap: '8px', marginBottom: '8px' }}>
                  <Shield className="text-muted-foreground" style={{ width: '16px', height: '16px' }} />
                  <label className="text-muted-foreground" style={{ fontSize: '12px', fontWeight: 500 }}>
                    Rol del Sistema
                  </label>
                </div>
                <p style={{ fontSize: '14px' }}>{userData.systemRole}</p>
              </div>

              <div>
                <div className="flex items-center" style={{ gap: '8px', marginBottom: '8px' }}>
                  <Activity className="text-muted-foreground" style={{ width: '16px', height: '16px' }} />
                  <label className="text-muted-foreground" style={{ fontSize: '12px', fontWeight: 500 }}>
                    Estado
                  </label>
                </div>
                <div className="inline-flex items-center bg-success/10 text-success" style={{ gap: '6px', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 500 }}>
                  {userData.status}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border" style={{ padding: '32px', borderRadius: '12px', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 500, marginBottom: '24px' }}>
              Información Laboral
            </h3>
            <div className="grid grid-cols-2" style={{ gap: '24px' }}>
              <div>
                <label className="text-muted-foreground" style={{ fontSize: '12px', fontWeight: 500, display: 'block', marginBottom: '8px' }}>
                  ID de Empleado
                </label>
                <p style={{ fontSize: '14px' }}>{userData.employeeId}</p>
              </div>

              <div>
                <label className="text-muted-foreground" style={{ fontSize: '12px', fontWeight: 500, display: 'block', marginBottom: '8px' }}>
                  Departamento
                </label>
                <p style={{ fontSize: '14px' }}>{userData.department}</p>
              </div>

              <div>
                <label className="text-muted-foreground" style={{ fontSize: '12px', fontWeight: 500, display: 'block', marginBottom: '8px' }}>
                  Fecha de Inicio
                </label>
                <p style={{ fontSize: '14px' }}>{userData.startDate}</p>
              </div>

              <div>
                <div className="flex items-center" style={{ gap: '8px', marginBottom: '8px' }}>
                  <Clock className="text-muted-foreground" style={{ width: '16px', height: '16px' }} />
                  <label className="text-muted-foreground" style={{ fontSize: '12px', fontWeight: 500 }}>
                    Último Acceso
                  </label>
                </div>
                <p style={{ fontSize: '14px' }}>{userData.lastAccess}</p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border" style={{ padding: '32px', borderRadius: '12px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 500, marginBottom: '16px' }}>
              Actividad Reciente
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="flex items-start" style={{ gap: '12px', padding: '12px', borderRadius: '8px', backgroundColor: 'var(--muted)' }}>
                <div className="bg-primary/10 text-primary rounded-full flex items-center justify-center" style={{ width: '32px', height: '32px', flexShrink: 0 }}>
                  <Activity style={{ width: '16px', height: '16px' }} />
                </div>
                <div className="flex-1">
                  <p style={{ fontSize: '14px', marginBottom: '4px' }}>Acceso al módulo de Reportes</p>
                  <p className="text-muted-foreground" style={{ fontSize: '12px' }}>Hoy a las 14:35</p>
                </div>
              </div>
              <div className="flex items-start" style={{ gap: '12px', padding: '12px', borderRadius: '8px', backgroundColor: 'var(--muted)' }}>
                <div className="bg-success/10 text-success rounded-full flex items-center justify-center" style={{ width: '32px', height: '32px', flexShrink: 0 }}>
                  <Activity style={{ width: '16px', height: '16px' }} />
                </div>
                <div className="flex-1">
                  <p style={{ fontSize: '14px', marginBottom: '4px' }}>Modificación de reserva RES-145</p>
                  <p className="text-muted-foreground" style={{ fontSize: '12px' }}>Hoy a las 11:22</p>
                </div>
              </div>
              <div className="flex items-start" style={{ gap: '12px', padding: '12px', borderRadius: '8px', backgroundColor: 'var(--muted)' }}>
                <div className="bg-accent/10 text-accent rounded-full flex items-center justify-center" style={{ width: '32px', height: '32px', flexShrink: 0 }}>
                  <Activity style={{ width: '16px', height: '16px' }} />
                </div>
                <div className="flex-1">
                  <p style={{ fontSize: '14px', marginBottom: '4px' }}>Check-in procesado para 2 huéspedes</p>
                  <p className="text-muted-foreground" style={{ fontSize: '12px' }}>Ayer a las 16:45</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
