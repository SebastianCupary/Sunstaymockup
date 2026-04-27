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
};

export default function App() {
  const [activeModule, setActiveModule] = useState('dashboard');

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard />;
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
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="size-full flex bg-background">
      <Sidebar activeModule={activeModule} onModuleChange={setActiveModule} />
      <div className="flex-1 flex flex-col">
        <Header title={moduleTitles[activeModule]} />
        {renderModule()}
      </div>
    </div>
  );
}