import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Reservas from './components/Reservas';
import Huespedes from './components/Huespedes';
import Habitaciones from './components/Habitaciones';
import Facturacion from './components/Facturacion';
import Inventario from './components/Inventario';
import Personal from './components/Personal';
import AreasComunes from './components/AreasComunes';
import Reportes from './components/Reportes';
import Usuarios from './components/Usuarios';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import UserProfile from './components/UserProfile';

const moduleTitles: Record<string, string> = {
  dashboard: 'Dashboard',
  reservas: 'Gestión de Reservas',
  huespedes: 'Gestión de Huéspedes',
  habitaciones: 'Gestión de Habitaciones',
  facturacion: 'Facturación',
  inventario: 'Control de Inventario',
  personal: 'Control de Personal',
  'areas-comunes': 'Áreas Comunes',
  reportes: 'Reportes',
  usuarios: 'Gestión de Usuarios',
  perfil: 'Mi Perfil',
};

type RouteType = 'landing' | 'login' | 'app';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RouteType>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('');
  const [activeModule, setActiveModule] = useState('dashboard');

  const handleLogin = (name: string, role: string) => {
    setUserName(name);
    setUserRole(role);
    setIsAuthenticated(true);
    setCurrentRoute('app');
    setActiveModule('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserName('');
    setUserRole('');
    setCurrentRoute('landing');
    setActiveModule('dashboard');
  };

  const handleNavigateToLogin = () => {
    setCurrentRoute('login');
  };

  const handleBackToLanding = () => {
    setCurrentRoute('landing');
  };

  const handleNavigateToProfile = () => {
    setActiveModule('perfil');
  };

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveModule} />;
      case 'reservas':
        return <Reservas />;
      case 'huespedes':
        return <Huespedes />;
      case 'habitaciones':
        return <Habitaciones />;
      case 'facturacion':
        return <Facturacion />;
      case 'inventario':
        return <Inventario />;
      case 'personal':
        return <Personal />;
      case 'areas-comunes':
        return <AreasComunes />;
      case 'reportes':
        return <Reportes />;
      case 'usuarios':
        return <Usuarios onNavigate={setActiveModule} currentUserRole={userRole as 'Administrador' | 'Recepcionista' | 'Encargado de Inventario' | 'Gerencia'} />;
      case 'perfil':
        return <UserProfile userName={userName} userRole={userRole} />;
      default:
        return <Dashboard onNavigate={setActiveModule} />;
    }
  };

  if (currentRoute === 'landing') {
    return <LandingPage onNavigateToLogin={handleNavigateToLogin} />;
  }

  if (currentRoute === 'login') {
    return <Login onLogin={handleLogin} onBackToLanding={handleBackToLanding} />;
  }

  if (currentRoute === 'app' && isAuthenticated) {
    return (
      <div className="size-full flex bg-background">
        <Sidebar activeModule={activeModule} onModuleChange={setActiveModule} userRole={userRole} />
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
}