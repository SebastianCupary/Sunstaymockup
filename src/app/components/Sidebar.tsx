import { LayoutDashboard, Calendar, Users, Bed, FileText, Package, UserCog, Home, BarChart3, Shield } from 'lucide-react';
import logo from '../../imports/SunStayLogo.png';

interface SidebarProps {
  activeModule: string;
  onModuleChange: (module: string) => void;
  userRole: string;
}

type UserRole = 'Administrador' | 'Recepcionista' | 'Encargado de Inventario' | 'Gerencia';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, module: 'Dashboard' },
  { id: 'reservas', label: 'Reservas', icon: Calendar, module: 'Reservas' },
  { id: 'huespedes', label: 'Huéspedes', icon: Users, module: 'Huéspedes' },
  { id: 'habitaciones', label: 'Habitaciones', icon: Bed, module: 'Habitaciones' },
  { id: 'facturacion', label: 'Facturación', icon: FileText, module: 'Facturación' },
  { id: 'inventario', label: 'Inventario', icon: Package, module: 'Inventario' },
  { id: 'personal', label: 'Personal', icon: UserCog, module: 'Personal' },
  { id: 'areas-comunes', label: 'Áreas comunes', icon: Home, module: 'Áreas Comunes' },
  { id: 'reportes', label: 'Reportes', icon: BarChart3, module: 'Reportes' },
  { id: 'usuarios', label: 'Usuarios', icon: Shield, module: 'Usuarios' },
];

const rolePermissions: Record<UserRole, string[]> = {
  'Administrador': ['Dashboard', 'Reservas', 'Huéspedes', 'Habitaciones', 'Facturación', 'Inventario', 'Personal', 'Áreas Comunes', 'Reportes', 'Usuarios'],
  'Recepcionista': ['Dashboard', 'Reservas', 'Huéspedes', 'Habitaciones', 'Áreas Comunes'],
  'Encargado de Inventario': ['Dashboard', 'Inventario', 'Reportes'],
  'Gerencia': ['Dashboard', 'Reportes', 'Facturación', 'Personal'],
};

export default function Sidebar({ activeModule, onModuleChange, userRole }: SidebarProps) {
  const allowedModules = rolePermissions[userRole as UserRole] || rolePermissions['Recepcionista'];
  const filteredMenuItems = menuItems.filter(item => allowedModules.includes(item.module));
  return (
    <aside className="w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col" style={{ gap: '24px', padding: '24px 16px' }}>
      <div className="flex items-center justify-center" style={{ paddingBottom: '8px' }}>
        <img src={logo} alt="SunStay" className="h-12" />
      </div>

      <nav className="flex flex-col flex-1" style={{ gap: '8px' }}>
        {filteredMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onModuleChange(item.id)}
              className={`flex items-center transition-colors ${
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent'
              }`}
              style={{
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '10px',
                fontSize: '14px',
                fontWeight: isActive ? 500 : 400,
              }}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
