import { useState, useRef, useEffect } from 'react';
import { User, Settings, Lock, Bell, HelpCircle, LogOut, ChevronDown } from 'lucide-react';

interface UserProfileMenuProps {
  userName: string;
  userRole: string;
  onNavigateToProfile: () => void;
  onLogout: () => void;
}

export default function UserProfileMenu({ userName, userRole, onNavigateToProfile, onLogout }: UserProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div ref={menuRef} style={{ position: 'relative' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center hover:bg-muted/50 transition-colors"
        style={{ gap: '12px', padding: '8px 12px', borderRadius: '10px' }}
      >
        <div className="bg-primary text-primary-foreground flex items-center justify-center" style={{ width: '36px', height: '36px', borderRadius: '50%', fontSize: '14px', fontWeight: 500 }}>
          {getInitials(userName)}
        </div>
        <div className="text-left">
          <p style={{ fontSize: '14px', fontWeight: 500, lineHeight: '1.2' }}>{userName}</p>
          <p className="text-muted-foreground" style={{ fontSize: '12px', lineHeight: '1.2' }}>{userRole}</p>
        </div>
        <ChevronDown className="text-muted-foreground" style={{ width: '16px', height: '16px' }} />
      </button>

      {isOpen && (
        <div
          className="bg-card border border-border absolute right-0 shadow-lg"
          style={{ minWidth: '240px', borderRadius: '10px', marginTop: '8px', zIndex: 1000 }}
        >
          <div className="border-b border-border" style={{ padding: '16px' }}>
            <div className="flex items-center" style={{ gap: '12px', marginBottom: '8px' }}>
              <div className="bg-primary text-primary-foreground flex items-center justify-center" style={{ width: '40px', height: '40px', borderRadius: '50%', fontSize: '16px', fontWeight: 500 }}>
                {getInitials(userName)}
              </div>
              <div>
                <p style={{ fontSize: '14px', fontWeight: 500 }}>{userName}</p>
                <p className="text-muted-foreground" style={{ fontSize: '12px' }}>{userRole}</p>
              </div>
            </div>
          </div>

          <div style={{ padding: '8px' }}>
            <button
              onClick={() => {
                onNavigateToProfile();
                setIsOpen(false);
              }}
              className="w-full flex items-center hover:bg-muted transition-colors text-left"
              style={{ gap: '12px', padding: '10px 12px', borderRadius: '8px' }}
            >
              <User className="text-muted-foreground" style={{ width: '16px', height: '16px' }} />
              <span style={{ fontSize: '14px' }}>Mi Perfil</span>
            </button>

            <button
              className="w-full flex items-center hover:bg-muted transition-colors text-left"
              style={{ gap: '12px', padding: '10px 12px', borderRadius: '8px' }}
            >
              <Settings className="text-muted-foreground" style={{ width: '16px', height: '16px' }} />
              <span style={{ fontSize: '14px' }}>Configuración</span>
            </button>

            <button
              className="w-full flex items-center hover:bg-muted transition-colors text-left"
              style={{ gap: '12px', padding: '10px 12px', borderRadius: '8px' }}
            >
              <Lock className="text-muted-foreground" style={{ width: '16px', height: '16px' }} />
              <span style={{ fontSize: '14px' }}>Cambiar Contraseña</span>
            </button>

            <button
              className="w-full flex items-center hover:bg-muted transition-colors text-left"
              style={{ gap: '12px', padding: '10px 12px', borderRadius: '8px' }}
            >
              <Bell className="text-muted-foreground" style={{ width: '16px', height: '16px' }} />
              <span style={{ fontSize: '14px' }}>Notificaciones</span>
            </button>

            <button
              className="w-full flex items-center hover:bg-muted transition-colors text-left"
              style={{ gap: '12px', padding: '10px 12px', borderRadius: '8px' }}
            >
              <HelpCircle className="text-muted-foreground" style={{ width: '16px', height: '16px' }} />
              <span style={{ fontSize: '14px' }}>Ayuda</span>
            </button>
          </div>

          <div className="border-t border-border" style={{ padding: '8px' }}>
            <button
              onClick={() => {
                onLogout();
                setIsOpen(false);
              }}
              className="w-full flex items-center hover:bg-destructive/10 text-destructive transition-colors text-left"
              style={{ gap: '12px', padding: '10px 12px', borderRadius: '8px' }}
            >
              <LogOut style={{ width: '16px', height: '16px' }} />
              <span style={{ fontSize: '14px' }}>Cerrar Sesión</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
