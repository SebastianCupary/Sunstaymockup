import { useState } from 'react';
import { Building2, AlertCircle, Loader2 } from 'lucide-react';

interface LoginProps {
  onLogin: (username: string, role: string) => void;
  onBackToLanding: () => void;
}

export default function Login({ onLogin, onBackToLanding }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [sessionExpired, setSessionExpired] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate authentication
    setTimeout(() => {
      if (username && password) {
        // Demo credentials
        const users: Record<string, { password: string; role: string; name: string }> = {
          admin: { password: 'admin', role: 'Administrador', name: 'María González' },
          recepcion: { password: 'recepcion', role: 'Recepcionista', name: 'Carlos Mendoza' },
          inventario: { password: 'inventario', role: 'Encargado de Inventario', name: 'Ana López' },
          gerencia: { password: 'gerencia', role: 'Gerencia', name: 'Roberto Sánchez' },
        };

        const user = users[username.toLowerCase()];
        if (user && user.password === password) {
          onLogin(user.name, user.role);
        } else {
          setError('Usuario o contraseña incorrectos');
          setIsLoading(false);
        }
      } else {
        setError('Por favor ingrese usuario y contraseña');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center" style={{ padding: '32px' }}>
      <div className="w-full max-w-md">
        <div className="text-center" style={{ marginBottom: '32px' }}>
          <button onClick={onBackToLanding} className="inline-flex items-center hover:opacity-80 transition-opacity" style={{ gap: '12px', marginBottom: '24px' }}>
            <Building2 className="text-primary" style={{ width: '40px', height: '40px' }} />
            <span style={{ fontSize: '24px', fontWeight: 500 }}>SunStay</span>
          </button>
          <h1 style={{ fontSize: '28px', fontWeight: 500, marginBottom: '8px' }}>
            Iniciar Sesión
          </h1>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Accede al sistema de gestión hotelera
          </p>
        </div>

        {sessionExpired && (
          <div className="bg-warning/10 border border-warning/20 flex items-start" style={{ gap: '12px', padding: '16px', borderRadius: '10px', marginBottom: '24px' }}>
            <AlertCircle className="text-warning flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} />
            <div>
              <p style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>Sesión Expirada</p>
              <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
                Tu sesión ha expirado por inactividad. Por favor inicia sesión nuevamente.
              </p>
            </div>
          </div>
        )}

        <div className="bg-card border border-border" style={{ padding: '32px', borderRadius: '12px', boxShadow: '0 10px 40px rgba(13, 76, 111, 0.1)' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label htmlFor="username" style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
                Usuario o Email
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-input-background border border-border w-full"
                style={{ padding: '12px 16px', borderRadius: '10px', fontSize: '14px' }}
                placeholder="Ingresa tu usuario"
                disabled={isLoading}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label htmlFor="password" style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-input-background border border-border w-full"
                style={{ padding: '12px 16px', borderRadius: '10px', fontSize: '14px' }}
                placeholder="Ingresa tu contraseña"
                disabled={isLoading}
              />
            </div>

            {error && (
              <div className="bg-destructive/10 border border-destructive/20 flex items-center" style={{ gap: '8px', padding: '12px 16px', borderRadius: '10px', marginBottom: '20px' }}>
                <AlertCircle className="text-destructive" style={{ width: '16px', height: '16px' }} />
                <span className="text-destructive" style={{ fontSize: '14px' }}>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors w-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ gap: '8px', padding: '12px 24px', borderRadius: '10px', fontSize: '14px' }}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Verificando...
                </>
              ) : (
                'Iniciar Sesión'
              )}
            </button>

            <div className="text-center" style={{ marginTop: '20px' }}>
              <button type="button" className="text-primary hover:underline" style={{ fontSize: '14px' }}>
                ¿Olvidaste tu contraseña?
              </button>
            </div>
          </form>

          <div className="border-t border-border" style={{ marginTop: '24px', paddingTop: '24px' }}>
            <p className="text-muted-foreground text-center" style={{ fontSize: '12px', marginBottom: '12px' }}>
              Credenciales de demostración:
            </p>
            <div className="grid grid-cols-2" style={{ gap: '8px' }}>
              <div className="bg-muted/50" style={{ padding: '8px', borderRadius: '6px' }}>
                <p style={{ fontSize: '12px', fontWeight: 500 }}>admin / admin</p>
                <p className="text-muted-foreground" style={{ fontSize: '11px' }}>Administrador</p>
              </div>
              <div className="bg-muted/50" style={{ padding: '8px', borderRadius: '6px' }}>
                <p style={{ fontSize: '12px', fontWeight: 500 }}>recepcion / recepcion</p>
                <p className="text-muted-foreground" style={{ fontSize: '11px' }}>Recepcionista</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center" style={{ marginTop: '24px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
            Sistema interno de Hotel Tropical Sun
          </p>
        </div>
      </div>
    </div>
  );
}
