import { Search, Bell } from 'lucide-react';
import UserProfileMenu from './UserProfileMenu';

interface HeaderProps {
  title: string;
  userName: string;
  userRole: string;
  onNavigateToProfile: () => void;
  onLogout: () => void;
}

export default function Header({ title, userName, userRole, onNavigateToProfile, onLogout }: HeaderProps) {
  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between" style={{ padding: '0 32px' }}>
      <div>
        <h1 style={{ fontSize: '24px', fontWeight: 500, lineHeight: '1.5', margin: 0 }}>{title}</h1>
      </div>

      <div className="flex items-center" style={{ gap: '24px' }}>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar..."
            className="bg-input-background border border-border text-foreground placeholder:text-muted-foreground"
            style={{
              paddingLeft: '40px',
              paddingRight: '16px',
              paddingTop: '8px',
              paddingBottom: '8px',
              borderRadius: '10px',
              width: '280px',
              fontSize: '14px',
            }}
          />
        </div>

        <button className="relative p-2 hover:bg-secondary rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
        </button>

        <UserProfileMenu
          userName={userName}
          userRole={userRole}
          onNavigateToProfile={onNavigateToProfile}
          onLogout={onLogout}
        />
      </div>
    </header>
  );
}
