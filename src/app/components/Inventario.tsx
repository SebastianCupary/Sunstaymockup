import { useState } from 'react';
import { Search, Plus, AlertCircle, TrendingDown, TrendingUp, X } from 'lucide-react';
import Badge from './Badge';

const inventarioData = [
  { id: 'INV-001', producto: 'Pan', area: 'Desayuno', stock: 45, minimo: 20, unidad: 'unidades', ultimoMov: '2026-04-21', estado: 'Normal' },
  { id: 'INV-002', producto: 'Leche', area: 'Desayuno', stock: 8, minimo: 15, unidad: 'litros', ultimoMov: '2026-04-20', estado: 'Bajo' },
  { id: 'INV-003', producto: 'Café', area: 'Desayuno', stock: 25, minimo: 10, unidad: 'paquetes', ultimoMov: '2026-04-21', estado: 'Normal' },
  { id: 'INV-004', producto: 'Huevos', area: 'Desayuno', stock: 60, minimo: 30, unidad: 'unidades', ultimoMov: '2026-04-21', estado: 'Normal' },
  { id: 'INV-005', producto: 'Cloro', area: 'Piscina', stock: 3, minimo: 5, unidad: 'galones', ultimoMov: '2026-04-19', estado: 'Bajo' },
  { id: 'INV-006', producto: 'pH+', area: 'Piscina', stock: 8, minimo: 4, unidad: 'kg', ultimoMov: '2026-04-20', estado: 'Normal' },
  { id: 'INV-007', producto: 'Toallas', area: 'Habitaciones', stock: 120, minimo: 80, unidad: 'unidades', ultimoMov: '2026-04-21', estado: 'Normal' },
  { id: 'INV-008', producto: 'Sábanas', area: 'Habitaciones', stock: 95, minimo: 70, unidad: 'juegos', ultimoMov: '2026-04-21', estado: 'Normal' },
  { id: 'INV-009', producto: 'Shampoo', area: 'Habitaciones', stock: 15, minimo: 25, unidad: 'botellas', ultimoMov: '2026-04-18', estado: 'Bajo' },
  { id: 'INV-010', producto: 'Jabón líquido', area: 'Limpieza', stock: 6, minimo: 12, unidad: 'galones', ultimoMov: '2026-04-17', estado: 'Bajo' },
  { id: 'INV-011', producto: 'Desinfectante', area: 'Limpieza', stock: 18, minimo: 10, unidad: 'litros', ultimoMov: '2026-04-21', estado: 'Normal' },
  { id: 'INV-012', producto: 'Escobas', area: 'Limpieza', stock: 8, minimo: 6, unidad: 'unidades', ultimoMov: '2026-04-15', estado: 'Normal' },
];

const movimientosData = [
  { fecha: '2026-04-21', producto: 'Pan', tipo: 'Entrada', cantidad: 50, responsable: 'Admin', area: 'Desayuno' },
  { fecha: '2026-04-21', producto: 'Café', tipo: 'Salida', cantidad: 5, responsable: 'Cocina', area: 'Desayuno' },
  { fecha: '2026-04-21', producto: 'Toallas', tipo: 'Salida', cantidad: 12, responsable: 'Limpieza', area: 'Habitaciones' },
  { fecha: '2026-04-20', producto: 'Leche', tipo: 'Salida', cantidad: 8, responsable: 'Cocina', area: 'Desayuno' },
  { fecha: '2026-04-20', producto: 'pH+', tipo: 'Entrada', cantidad: 5, responsable: 'Mantenimiento', area: 'Piscina' },
];

export default function Inventario() {
  const [selectedArea, setSelectedArea] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [showMovModal, setShowMovModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredInventario = inventarioData.filter((item) => {
    const matchesArea = selectedArea === 'Todos' || item.area === selectedArea;
    const matchesSearch = item.producto.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesArea && matchesSearch;
  });

  const alertasBajoStock = inventarioData.filter((item) => item.estado === 'Bajo');

  const getEstadoBadgeVariant = (estado: string) => {
    return estado === 'Normal' ? 'success' : 'error';
  };

  return (
    <div className="flex-1 overflow-auto bg-background" style={{ padding: '32px' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Control de Inventario</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Gestión de stock por áreas operativas
          </p>
        </div>
        <div className="flex items-center" style={{ gap: '12px' }}>
          <button onClick={() => setShowMovModal(true)} className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center" style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
            Ver Movimientos
          </button>
          <button onClick={() => setShowAddModal(true)} className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center" style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
            <Plus className="w-4 h-4" />
            Registrar Movimiento
          </button>
        </div>
      </div>

      {alertasBajoStock.length > 0 && (
        <div className="bg-destructive/10 border border-destructive/20" style={{ padding: '20px', borderRadius: '12px', marginBottom: '24px' }}>
          <div className="flex items-start" style={{ gap: '12px' }}>
            <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" style={{ marginTop: '2px' }} />
            <div className="flex-1">
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }} className="text-destructive">
                {alertasBajoStock.length} productos con stock bajo
              </h3>
              <div className="flex flex-wrap" style={{ gap: '8px' }}>
                {alertasBajoStock.map((item) => (
                  <span key={item.id} className="bg-destructive/10 text-destructive border border-destructive/20" style={{ padding: '4px 12px', borderRadius: '6px', fontSize: '12px' }}>
                    {item.producto} ({item.area})
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <div className="flex items-center" style={{ gap: '16px' }}>
          <div className="flex items-center flex-1" style={{ gap: '12px' }}>
            <button
              onClick={() => setSelectedArea('Todos')}
              className={`transition-colors ${selectedArea === 'Todos' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}
              style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}
            >
              Todos
            </button>
            <button
              onClick={() => setSelectedArea('Desayuno')}
              className={`transition-colors ${selectedArea === 'Desayuno' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}
              style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}
            >
              Desayuno
            </button>
            <button
              onClick={() => setSelectedArea('Piscina')}
              className={`transition-colors ${selectedArea === 'Piscina' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}
              style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}
            >
              Piscina
            </button>
            <button
              onClick={() => setSelectedArea('Habitaciones')}
              className={`transition-colors ${selectedArea === 'Habitaciones' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}
              style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}
            >
              Habitaciones
            </button>
            <button
              onClick={() => setSelectedArea('Limpieza')}
              className={`transition-colors ${selectedArea === 'Limpieza' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}
              style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}
            >
              Limpieza
            </button>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar producto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-input-background border border-border text-foreground placeholder:text-muted-foreground"
              style={{
                paddingLeft: '40px',
                paddingRight: '16px',
                paddingTop: '10px',
                paddingBottom: '10px',
                borderRadius: '10px',
                fontSize: '14px',
                width: '240px',
              }}
            />
          </div>
        </div>
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Producto
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Área
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Stock Actual
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Stock Mínimo
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Unidad
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Último Mov.
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Estado
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredInventario.map((item) => (
                <tr key={item.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500 }}>{item.producto}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{item.area}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>
                    <span className={item.estado === 'Bajo' ? 'text-destructive font-medium' : ''}>{item.stock}</span>
                  </td>
                  <td style={{ padding: '16px', fontSize: '14px' }} className="text-muted-foreground">
                    {item.minimo}
                  </td>
                  <td style={{ padding: '16px', fontSize: '14px' }} className="text-muted-foreground">
                    {item.unidad}
                  </td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{item.ultimoMov}</td>
                  <td style={{ padding: '16px' }}>
                    <Badge variant={getEstadoBadgeVariant(item.estado)}>{item.estado}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showMovModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '800px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Historial de Movimientos</h3>
              <button onClick={() => setShowMovModal(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                      Fecha
                    </th>
                    <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                      Producto
                    </th>
                    <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                      Área
                    </th>
                    <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                      Tipo
                    </th>
                    <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                      Cantidad
                    </th>
                    <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                      Responsable
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {movimientosData.map((mov, index) => (
                    <tr key={index} className="border-b border-border">
                      <td style={{ padding: '12px 16px', fontSize: '14px' }}>{mov.fecha}</td>
                      <td style={{ padding: '12px 16px', fontSize: '14px' }}>{mov.producto}</td>
                      <td style={{ padding: '12px 16px', fontSize: '14px' }}>{mov.area}</td>
                      <td style={{ padding: '12px 16px', fontSize: '14px' }}>
                        <div className="flex items-center" style={{ gap: '6px' }}>
                          {mov.tipo === 'Entrada' ? <TrendingUp className="w-4 h-4 text-success" /> : <TrendingDown className="w-4 h-4 text-destructive" />}
                          <span className={mov.tipo === 'Entrada' ? 'text-success' : 'text-destructive'}>{mov.tipo}</span>
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: 500 }}>{mov.cantidad}</td>
                      <td style={{ padding: '12px 16px', fontSize: '14px' }}>{mov.responsable}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Registrar Movimiento</h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Tipo de Movimiento</label>
                <select className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  <option>Entrada</option>
                  <option>Salida</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Producto</label>
                <select className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  {inventarioData.map((item) => (
                    <option key={item.id}>
                      {item.producto} ({item.area})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Cantidad</label>
                <input type="number" placeholder="0" className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Observaciones</label>
                <textarea placeholder="Detalles del movimiento (opcional)" className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px', minHeight: '80px' }} />
              </div>

              <div className="flex items-center justify-end" style={{ gap: '12px', marginTop: '8px' }}>
                <button onClick={() => setShowAddModal(false)} className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                  Cancelar
                </button>
                <button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                  Registrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
