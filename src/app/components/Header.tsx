import { Search, Bell, User } from 'lucide-react';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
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

        <button className="flex items-center hover:bg-secondary transition-colors" style={{ gap: '8px', padding: '8px 12px', borderRadius: '10px' }}>
          <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
            <User className="w-4 h-4" />
          </div>
          <span style={{ fontSize: '14px', fontWeight: 500 }}>Admin</span>
        </button>
      </div>
    </header>
  );
}
