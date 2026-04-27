import { LayoutDashboard, Calendar, Users, Bed, FileText, Package, UserCog, Home, BarChart3 } from 'lucide-react';
import logo from '../../imports/SunStayLogo.png';

interface SidebarProps {
  activeModule: string;
  onModuleChange: (module: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'reservas', label: 'Reservas', icon: Calendar },
  { id: 'huespedes', label: 'Huéspedes', icon: Users },
  { id: 'habitaciones', label: 'Habitaciones', icon: Bed },
  { id: 'facturacion', label: 'Facturación', icon: FileText },
  { id: 'inventario', label: 'Inventario', icon: Package },
  { id: 'personal', label: 'Personal', icon: UserCog },
  { id: 'areas-comunes', label: 'Áreas comunes', icon: Home },
  { id: 'reportes', label: 'Reportes', icon: BarChart3 },
];

export default function Sidebar({ activeModule, onModuleChange }: SidebarProps) {
  return (
    <aside className="w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col" style={{ gap: '24px', padding: '24px 16px' }}>
      <div className="flex items-center justify-center" style={{ paddingBottom: '8px' }}>
        <img src={logo} alt="SunStay" className="h-12" />
      </div>

      <nav className="flex flex-col flex-1" style={{ gap: '8px' }}>
        {menuItems.map((item) => {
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
