import { useState } from 'react';
import { Search, Plus, AlertCircle, TrendingDown, TrendingUp, X, Eye, PackagePlus, PackageMinus, History, Filter, CheckCircle, XCircle, Package } from 'lucide-react';
import Badge from './Badge';

type StockStatus = 'Normal' | 'Bajo' | 'Agotado';
type MovementType = 'Entrada' | 'Salida';

interface InventoryItem {
  id: string;
  producto: string;
  area: string;
  stock: number;
  minimo: number;
  unidad: string;
  ultimoMov: string;
  estado: StockStatus;
}

interface Movement {
  id: string;
  fecha: string;
  producto: string;
  tipo: MovementType;
  cantidad: number;
  responsable: string;
  area: string;
  notas?: string;
}

export default function Inventario() {
  const [inventarioData, setInventarioData] = useState<InventoryItem[]>([
    { id: 'INV-001', producto: 'Pan', area: 'Desayuno', stock: 45, minimo: 20, unidad: 'unidades', ultimoMov: '2026-05-03', estado: 'Normal' },
    { id: 'INV-002', producto: 'Leche', area: 'Desayuno', stock: 8, minimo: 15, unidad: 'litros', ultimoMov: '2026-05-02', estado: 'Bajo' },
    { id: 'INV-003', producto: 'Café', area: 'Desayuno', stock: 25, minimo: 10, unidad: 'paquetes', ultimoMov: '2026-05-03', estado: 'Normal' },
    { id: 'INV-004', producto: 'Huevos', area: 'Desayuno', stock: 60, minimo: 30, unidad: 'unidades', ultimoMov: '2026-05-03', estado: 'Normal' },
    { id: 'INV-005', producto: 'Cloro', area: 'Piscina', stock: 0, minimo: 5, unidad: 'galones', ultimoMov: '2026-05-01', estado: 'Agotado' },
    { id: 'INV-006', producto: 'pH+', area: 'Piscina', stock: 8, minimo: 4, unidad: 'kg', ultimoMov: '2026-05-02', estado: 'Normal' },
    { id: 'INV-007', producto: 'Toallas', area: 'Habitaciones', stock: 120, minimo: 80, unidad: 'unidades', ultimoMov: '2026-05-03', estado: 'Normal' },
    { id: 'INV-008', producto: 'Sábanas', area: 'Habitaciones', stock: 95, minimo: 70, unidad: 'juegos', ultimoMov: '2026-05-03', estado: 'Normal' },
    { id: 'INV-009', producto: 'Shampoo', area: 'Habitaciones', stock: 3, minimo: 25, unidad: 'botellas', ultimoMov: '2026-04-30', estado: 'Bajo' },
    { id: 'INV-010', producto: 'Jabón líquido', area: 'Limpieza', stock: 6, minimo: 12, unidad: 'galones', ultimoMov: '2026-05-01', estado: 'Bajo' },
    { id: 'INV-011', producto: 'Desinfectante', area: 'Limpieza', stock: 18, minimo: 10, unidad: 'litros', ultimoMov: '2026-05-03', estado: 'Normal' },
    { id: 'INV-012', producto: 'Escobas', area: 'Limpieza', stock: 8, minimo: 6, unidad: 'unidades', ultimoMov: '2026-04-28', estado: 'Normal' },
  ]);

  const [movimientosData] = useState<Movement[]>([
    { id: 'MOV-001', fecha: '2026-05-03 14:30', producto: 'Pan', tipo: 'Entrada', cantidad: 50, responsable: 'Admin', area: 'Desayuno', notas: 'Pedido semanal' },
    { id: 'MOV-002', fecha: '2026-05-03 10:15', producto: 'Café', tipo: 'Salida', cantidad: 5, responsable: 'Cocina', area: 'Desayuno' },
    { id: 'MOV-003', fecha: '2026-05-03 08:20', producto: 'Toallas', tipo: 'Salida', cantidad: 12, responsable: 'Limpieza', area: 'Habitaciones' },
    { id: 'MOV-004', fecha: '2026-05-02 16:45', producto: 'Leche', tipo: 'Salida', cantidad: 8, responsable: 'Cocina', area: 'Desayuno' },
    { id: 'MOV-005', fecha: '2026-05-02 11:00', producto: 'pH+', tipo: 'Entrada', cantidad: 5, responsable: 'Mantenimiento', area: 'Piscina' },
    { id: 'MOV-006', fecha: '2026-05-01 09:30', producto: 'Cloro', tipo: 'Salida', cantidad: 3, responsable: 'Mantenimiento', area: 'Piscina', notas: 'Última unidad disponible' },
  ]);

  const [selectedArea, setSelectedArea] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('Todos');
  const [showMovModal, setShowMovModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showProductDrawer, setShowProductDrawer] = useState(false);
  const [showNewProductModal, setShowNewProductModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<InventoryItem | null>(null);
  const [movementType, setMovementType] = useState<MovementType>('Entrada');
  const [selectedProductForMovement, setSelectedProductForMovement] = useState<string>('');
  const [movementQuantity, setMovementQuantity] = useState<string>('');
  const [movementNotes, setMovementNotes] = useState<string>('');
  const [movementError, setMovementError] = useState<string>('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [historyFilter, setHistoryFilter] = useState<string>('Todos');
  const [historyAreaFilter, setHistoryAreaFilter] = useState<string>('Todos');
  const [historyTypeFilter, setHistoryTypeFilter] = useState<string>('Todos');

  // New Product form state
  const [newProductNombre, setNewProductNombre] = useState('');
  const [newProductArea, setNewProductArea] = useState('');
  const [newProductCategoria, setNewProductCategoria] = useState('');
  const [newProductUnidad, setNewProductUnidad] = useState('');
  const [newProductStock, setNewProductStock] = useState<number | ''>('');
  const [newProductMinimo, setNewProductMinimo] = useState<number | ''>('');
  const [newProductNotas, setNewProductNotas] = useState('');
  const [newProductError, setNewProductError] = useState('');

  const areas = ['Todos', 'Desayuno', 'Piscina', 'Habitaciones', 'Limpieza'];

  const filteredInventario = inventarioData.filter((item) => {
    const matchesArea = selectedArea === 'Todos' || item.area === selectedArea;
    const matchesSearch = item.producto.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'Todos' || item.estado === statusFilter;
    return matchesArea && matchesSearch && matchesStatus;
  });

  const filteredMovements = movimientosData.filter((mov) => {
    const now = new Date();
    const movDate = new Date(mov.fecha);

    let matchesTime = true;
    if (historyFilter === 'Hoy') {
      matchesTime = movDate.toDateString() === now.toDateString();
    } else if (historyFilter === 'Esta Semana') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      matchesTime = movDate >= weekAgo;
    }

    const matchesArea = historyAreaFilter === 'Todos' || mov.area === historyAreaFilter;
    const matchesType = historyTypeFilter === 'Todos' || mov.tipo === historyTypeFilter;

    return matchesTime && matchesArea && matchesType;
  });

  const lowStockItems = inventarioData.filter((item) => item.estado === 'Bajo');
  const outOfStockItems = inventarioData.filter((item) => item.estado === 'Agotado');
  const movementsToday = movimientosData.filter((mov) => mov.fecha.startsWith('2026-05-03')).length;

  const getEstadoBadgeVariant = (estado: StockStatus): 'success' | 'warning' | 'error' => {
    switch (estado) {
      case 'Normal':
        return 'success';
      case 'Bajo':
        return 'warning';
      case 'Agotado':
        return 'error';
    }
  };

  const getEstadoText = (estado: StockStatus): string => {
    switch (estado) {
      case 'Normal':
        return 'Normal';
      case 'Bajo':
        return 'Stock Bajo';
      case 'Agotado':
        return 'Agotado';
    }
  };

  const handleProductSelect = (productId: string) => {
    setSelectedProductForMovement(productId);
    setMovementError('');
  };

  const getCurrentProduct = (): InventoryItem | null => {
    return inventarioData.find(item => item.id === selectedProductForMovement) || null;
  };

  const validateMovement = (): boolean => {
    setMovementError('');

    if (!selectedProductForMovement) {
      setMovementError('Debe seleccionar un producto');
      return false;
    }

    const quantity = parseInt(movementQuantity);
    if (isNaN(quantity) || quantity <= 0) {
      setMovementError('La cantidad debe ser mayor a 0');
      return false;
    }

    const product = getCurrentProduct();
    if (!product) return false;

    if (movementType === 'Salida' && quantity > product.stock) {
      setMovementError(`Stock insuficiente. Disponible: ${product.stock} ${product.unidad}`);
      return false;
    }

    return true;
  };

  const handleRegisterMovement = () => {
    if (!validateMovement()) return;

    // Simulate successful registration
    setShowAddModal(false);
    setShowSuccess(true);
    setSelectedProductForMovement('');
    setMovementQuantity('');
    setMovementNotes('');
    setMovementError('');

    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleQuickEntry = (item: InventoryItem) => {
    setSelectedProductForMovement(item.id);
    setMovementType('Entrada');
    setShowAddModal(true);
  };

  const handleQuickExit = (item: InventoryItem) => {
    setSelectedProductForMovement(item.id);
    setMovementType('Salida');
    setShowAddModal(true);
  };

  const handleViewDetails = (item: InventoryItem) => {
    setSelectedProduct(item);
    setShowProductDrawer(true);
  };

  const handleViewHistory = (item: InventoryItem) => {
    setSelectedProduct(item);
    setHistoryAreaFilter(item.area);
    setShowMovModal(true);
  };

  const resetNewProductForm = () => {
    setNewProductNombre('');
    setNewProductArea('');
    setNewProductCategoria('');
    setNewProductUnidad('');
    setNewProductStock('');
    setNewProductMinimo('');
    setNewProductNotas('');
    setNewProductError('');
  };

  const validateNewProduct = (): boolean => {
    if (!newProductNombre.trim()) {
      setNewProductError('El nombre del producto es requerido');
      return false;
    }
    if (!newProductArea) {
      setNewProductError('Debe seleccionar un área');
      return false;
    }
    if (!newProductUnidad.trim()) {
      setNewProductError('La unidad de medida es requerida');
      return false;
    }
    if (newProductStock === '' || (newProductStock as number) < 0) {
      setNewProductError('El stock actual debe ser mayor o igual a 0');
      return false;
    }
    if (newProductMinimo === '' || (newProductMinimo as number) < 0) {
      setNewProductError('El stock mínimo debe ser mayor o igual a 0');
      return false;
    }

    // Check for duplicate product name in same area
    const duplicateProduct = inventarioData.find(
      item => item.producto.toLowerCase().trim() === newProductNombre.toLowerCase().trim() &&
              item.area === newProductArea
    );
    if (duplicateProduct) {
      setNewProductError(`Ya existe un producto "${newProductNombre}" en el área ${newProductArea}`);
      return false;
    }

    return true;
  };

  const getProductStatus = (stock: number, minimo: number): StockStatus => {
    if (stock === 0) return 'Agotado';
    if (stock < minimo) return 'Bajo';
    return 'Normal';
  };

  const handleCreateProduct = () => {
    if (!validateNewProduct()) return;

    const today = new Date().toISOString().split('T')[0];
    const estado = getProductStatus(newProductStock as number, newProductMinimo as number);

    const newProduct: InventoryItem = {
      id: `INV-${String(inventarioData.length + 1).padStart(3, '0')}`,
      producto: newProductNombre.trim(),
      area: newProductArea,
      stock: newProductStock as number,
      minimo: newProductMinimo as number,
      unidad: newProductUnidad.trim(),
      ultimoMov: today,
      estado: estado,
    };

    setInventarioData([...inventarioData, newProduct]);

    // Show success message
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);

    resetNewProductForm();
    setShowNewProductModal(false);
  };

  const productMovements = selectedProduct
    ? movimientosData.filter(mov => mov.producto === selectedProduct.producto).slice(0, 5)
    : [];

  return (
    <div className="flex-1 overflow-x-hidden overflow-y-auto bg-background" style={{ padding: '32px', maxWidth: '100%' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Control de Inventario</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Gestión de stock por áreas operativas
          </p>
        </div>
        <div className="flex items-center" style={{ gap: '12px' }}>
          <button onClick={() => setShowMovModal(true)} className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center" style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
            <History className="w-4 h-4" />
            Ver Movimientos
          </button>
          <button onClick={() => setShowNewProductModal(true)} className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center" style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
            <Plus className="w-4 h-4" />
            Nuevo Producto
          </button>
          <button onClick={() => setShowAddModal(true)} className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center" style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
            <Plus className="w-4 h-4" />
            Registrar Movimiento
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" style={{ gap: '16px', marginBottom: '24px' }}>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            Total Productos
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }}>{inventarioData.length}</p>
        </div>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            Stock Bajo
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-warning">
            {lowStockItems.length}
          </p>
        </div>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            Agotados
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-destructive">
            {outOfStockItems.length}
          </p>
        </div>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            Áreas
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }}>{areas.length - 1}</p>
        </div>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            Movimientos Hoy
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-info">
            {movementsToday}
          </p>
        </div>
      </div>

      {/* Low Stock Alert */}
      {(lowStockItems.length > 0 || outOfStockItems.length > 0) && (
        <div className="bg-destructive/10 border border-destructive/20" style={{ padding: '20px', borderRadius: '12px', marginBottom: '24px' }}>
          <div className="flex items-start justify-between" style={{ gap: '16px' }}>
            <div className="flex items-start flex-1" style={{ gap: '12px' }}>
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" style={{ marginTop: '2px' }} />
              <div className="flex-1">
                <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }} className="text-destructive">
                  {lowStockItems.length + outOfStockItems.length} producto{lowStockItems.length + outOfStockItems.length !== 1 ? 's' : ''} requieren atención
                </h3>
                <div className="flex flex-wrap" style={{ gap: '8px', marginBottom: '12px' }}>
                  {lowStockItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleViewDetails(item)}
                      className="bg-warning/10 text-warning border border-warning/30 hover:bg-warning/20 transition-colors"
                      style={{ padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 500 }}
                    >
                      {item.producto} ({item.stock} {item.unidad})
                    </button>
                  ))}
                  {outOfStockItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleViewDetails(item)}
                      className="bg-destructive/10 text-destructive border border-destructive/30 hover:bg-destructive/20 transition-colors"
                      style={{ padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 500 }}
                    >
                      {item.producto} (AGOTADO)
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button
              onClick={() => setStatusFilter('Bajo')}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors"
              style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '13px', whiteSpace: 'nowrap' }}
            >
              Ver stock bajo
            </button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <div style={{ marginBottom: '16px' }}>
          <div className="flex items-center flex-wrap" style={{ gap: '8px' }}>
            {areas.map((area) => (
              <button
                key={area}
                onClick={() => setSelectedArea(area)}
                className={`transition-colors ${
                  selectedArea === area
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
                style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}
              >
                {area}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center" style={{ gap: '12px' }}>
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar producto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-input-background border border-border text-foreground placeholder:text-muted-foreground"
              style={{
                paddingLeft: '40px',
                paddingRight: '16px',
                paddingTop: '10px',
                paddingBottom: '10px',
                borderRadius: '10px',
                fontSize: '14px',
              }}
            />
          </div>

          <div className="flex items-center" style={{ gap: '8px' }}>
            <Filter className="w-4 h-4 text-muted-foreground" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-input-background border border-border text-foreground"
              style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px', minWidth: '160px' }}
            >
              <option value="Todos">Todos los estados</option>
              <option value="Normal">Normal</option>
              <option value="Bajo">Stock Bajo</option>
              <option value="Agotado">Agotado</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      {filteredInventario.length === 0 ? (
        <div className="bg-card border border-border flex flex-col items-center justify-center" style={{ padding: '64px 32px', borderRadius: '12px' }}>
          <Package className="w-16 h-16 text-muted-foreground" style={{ marginBottom: '16px' }} />
          <h3 style={{ fontSize: '18px', fontWeight: 500, marginBottom: '8px' }}>
            {searchTerm || statusFilter !== 'Todos' ? 'No se encontraron productos' : 'No hay productos registrados'}
          </h3>
          <p className="text-muted-foreground" style={{ fontSize: '14px', marginBottom: '24px', textAlign: 'center', maxWidth: '400px' }}>
            {searchTerm || statusFilter !== 'Todos'
              ? 'Intenta ajustar los filtros de búsqueda'
              : 'Comienza registrando el primer producto en tu inventario'}
          </p>
          {searchTerm || statusFilter !== 'Todos' ? (
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('Todos');
                setSelectedArea('Todos');
              }}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
              style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
            >
              Limpiar filtros
            </button>
          ) : null}
        </div>
      ) : (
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
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredInventario.map((item) => (
                  <tr key={item.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500 }}>{item.producto}</td>
                    <td style={{ padding: '16px', fontSize: '14px' }}>{item.area}</td>
                    <td style={{ padding: '16px', fontSize: '14px' }}>
                      <span className={item.estado === 'Bajo' ? 'text-warning font-medium' : item.estado === 'Agotado' ? 'text-destructive font-medium' : ''}>
                        {item.stock}
                      </span>
                    </td>
                    <td style={{ padding: '16px', fontSize: '14px' }} className="text-muted-foreground">
                      {item.minimo}
                    </td>
                    <td style={{ padding: '16px', fontSize: '14px' }} className="text-muted-foreground">
                      {item.unidad}
                    </td>
                    <td style={{ padding: '16px', fontSize: '14px' }}>{item.ultimoMov}</td>
                    <td style={{ padding: '16px' }}>
                      <Badge variant={getEstadoBadgeVariant(item.estado)}>{getEstadoText(item.estado)}</Badge>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <div className="flex items-center" style={{ gap: '6px' }}>
                        <button
                          onClick={() => handleViewDetails(item)}
                          className="p-1.5 hover:bg-muted rounded transition-colors"
                          title="Ver detalles"
                        >
                          <Eye className="w-4 h-4 text-muted-foreground" />
                        </button>
                        <button
                          onClick={() => handleQuickEntry(item)}
                          className="p-1.5 hover:bg-success/10 rounded transition-colors"
                          title="Entrada"
                        >
                          <PackagePlus className="w-4 h-4 text-success" />
                        </button>
                        <button
                          onClick={() => handleQuickExit(item)}
                          className="p-1.5 hover:bg-destructive/10 rounded transition-colors"
                          title="Salida"
                          disabled={item.stock === 0}
                        >
                          <PackageMinus className={`w-4 h-4 ${item.stock === 0 ? 'text-muted-foreground opacity-50' : 'text-destructive'}`} />
                        </button>
                        <button
                          onClick={() => handleViewHistory(item)}
                          className="p-1.5 hover:bg-muted rounded transition-colors"
                          title="Historial"
                        >
                          <History className="w-4 h-4 text-muted-foreground" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-4 right-4 bg-success text-success-foreground border border-success shadow-lg flex items-center" style={{ gap: '12px', padding: '16px 20px', borderRadius: '10px', zIndex: 100 }}>
          <CheckCircle className="w-5 h-5" />
          <span style={{ fontSize: '14px', fontWeight: 500 }}>Movimiento registrado correctamente</span>
        </div>
      )}

      {/* Movement History Modal */}
      {showMovModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '900px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Historial de Movimientos</h3>
              <button onClick={() => { setShowMovModal(false); setHistoryFilter('Todos'); setHistoryAreaFilter('Todos'); setHistoryTypeFilter('Todos'); }} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center flex-wrap" style={{ gap: '12px', marginBottom: '24px' }}>
              <select
                value={historyFilter}
                onChange={(e) => setHistoryFilter(e.target.value)}
                className="bg-input-background border border-border text-foreground"
                style={{ padding: '8px 12px', borderRadius: '8px', fontSize: '14px' }}
              >
                <option value="Todos">Todo el tiempo</option>
                <option value="Hoy">Hoy</option>
                <option value="Esta Semana">Esta semana</option>
              </select>

              <select
                value={historyAreaFilter}
                onChange={(e) => setHistoryAreaFilter(e.target.value)}
                className="bg-input-background border border-border text-foreground"
                style={{ padding: '8px 12px', borderRadius: '8px', fontSize: '14px' }}
              >
                <option value="Todos">Todas las áreas</option>
                {areas.filter(a => a !== 'Todos').map(area => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>

              <select
                value={historyTypeFilter}
                onChange={(e) => setHistoryTypeFilter(e.target.value)}
                className="bg-input-background border border-border text-foreground"
                style={{ padding: '8px 12px', borderRadius: '8px', fontSize: '14px' }}
              >
                <option value="Todos">Todos los tipos</option>
                <option value="Entrada">Entrada</option>
                <option value="Salida">Salida</option>
              </select>
            </div>

            {filteredMovements.length === 0 ? (
              <div className="flex flex-col items-center justify-center" style={{ padding: '48px 32px' }}>
                <History className="w-12 h-12 text-muted-foreground" style={{ marginBottom: '12px' }} />
                <p className="text-muted-foreground" style={{ fontSize: '14px' }}>No se encontraron movimientos con los filtros seleccionados</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                        Fecha y Hora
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
                    {filteredMovements.map((mov) => (
                      <tr key={mov.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                        <td style={{ padding: '12px 16px', fontSize: '14px' }}>{mov.fecha}</td>
                        <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: 500 }}>{mov.producto}</td>
                        <td style={{ padding: '12px 16px', fontSize: '14px' }}>{mov.area}</td>
                        <td style={{ padding: '12px 16px', fontSize: '14px' }}>
                          <div className="flex items-center" style={{ gap: '6px' }}>
                            {mov.tipo === 'Entrada' ? (
                              <TrendingUp className="w-4 h-4 text-success" />
                            ) : (
                              <TrendingDown className="w-4 h-4 text-destructive" />
                            )}
                            <span className={mov.tipo === 'Entrada' ? 'text-success' : 'text-destructive'}>
                              {mov.tipo}
                            </span>
                          </div>
                        </td>
                        <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: 500 }}>{mov.cantidad}</td>
                        <td style={{ padding: '12px 16px', fontSize: '14px' }}>{mov.responsable}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Register Movement Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Registrar Movimiento</h3>
              <button onClick={() => { setShowAddModal(false); setSelectedProductForMovement(''); setMovementQuantity(''); setMovementNotes(''); setMovementError(''); }} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Tipo de Movimiento</label>
                <select
                  value={movementType}
                  onChange={(e) => { setMovementType(e.target.value as MovementType); setMovementError(''); }}
                  className="w-full bg-input-background border border-border"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                >
                  <option value="Entrada">Entrada</option>
                  <option value="Salida">Salida</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Producto</label>
                <select
                  value={selectedProductForMovement}
                  onChange={(e) => handleProductSelect(e.target.value)}
                  className="w-full bg-input-background border border-border"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                >
                  <option value="">Seleccionar producto...</option>
                  {inventarioData.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.producto} ({item.area}) - {item.stock} {item.unidad}
                    </option>
                  ))}
                </select>
              </div>

              {getCurrentProduct() && (
                <div className="bg-info/10 border border-info/20" style={{ padding: '16px', borderRadius: '10px' }}>
                  <div className="grid grid-cols-2" style={{ gap: '12px' }}>
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Stock actual</p>
                      <p style={{ fontSize: '16px', fontWeight: 500 }}>{getCurrentProduct()!.stock} {getCurrentProduct()!.unidad}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Stock mínimo</p>
                      <p style={{ fontSize: '16px', fontWeight: 500 }}>{getCurrentProduct()!.minimo} {getCurrentProduct()!.unidad}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Área</p>
                      <p style={{ fontSize: '14px' }}>{getCurrentProduct()!.area}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Estado</p>
                      <Badge variant={getEstadoBadgeVariant(getCurrentProduct()!.estado)}>
                        {getEstadoText(getCurrentProduct()!.estado)}
                      </Badge>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Cantidad</label>
                <input
                  type="number"
                  placeholder="0"
                  value={movementQuantity}
                  onChange={(e) => { setMovementQuantity(e.target.value); setMovementError(''); }}
                  className="w-full bg-input-background border border-border"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  min="1"
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Notas (Opcional)</label>
                <textarea
                  placeholder="Detalles del movimiento..."
                  value={movementNotes}
                  onChange={(e) => setMovementNotes(e.target.value)}
                  className="w-full bg-input-background border border-border"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px', minHeight: '80px' }}
                />
              </div>

              {movementError && (
                <div className="bg-destructive/10 border border-destructive/20 flex items-center" style={{ gap: '12px', padding: '12px 16px', borderRadius: '10px' }}>
                  <XCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                  <span className="text-destructive" style={{ fontSize: '14px' }}>{movementError}</span>
                </div>
              )}

              <div className="flex items-center justify-end" style={{ gap: '12px', marginTop: '8px' }}>
                <button onClick={() => { setShowAddModal(false); setSelectedProductForMovement(''); setMovementQuantity(''); setMovementNotes(''); setMovementError(''); }} className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                  Cancelar
                </button>
                <button onClick={handleRegisterMovement} className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                  Registrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Product Drawer */}
      {showProductDrawer && selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-end" style={{ zIndex: 50 }} onClick={() => setShowProductDrawer(false)}>
          <div
            className="bg-card border-l border-border h-full overflow-auto"
            style={{ width: '500px', padding: '32px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Detalles del Producto</h3>
              <button onClick={() => setShowProductDrawer(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-muted/30" style={{ padding: '20px', borderRadius: '12px', marginBottom: '24px' }}>
              <h4 style={{ fontSize: '18px', fontWeight: 500, marginBottom: '12px' }}>{selectedProduct.producto}</h4>
              <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                <span className="text-muted-foreground" style={{ fontSize: '14px' }}>Área:</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>{selectedProduct.area}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground" style={{ fontSize: '14px' }}>Estado:</span>
                <Badge variant={getEstadoBadgeVariant(selectedProduct.estado)}>
                  {getEstadoText(selectedProduct.estado)}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-2" style={{ gap: '16px', marginBottom: '24px' }}>
              <div className="bg-card border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>Stock Actual</p>
                <p style={{ fontSize: '24px', fontWeight: 500 }} className={selectedProduct.estado === 'Bajo' ? 'text-warning' : selectedProduct.estado === 'Agotado' ? 'text-destructive' : ''}>
                  {selectedProduct.stock}
                </p>
                <p className="text-muted-foreground" style={{ fontSize: '12px' }}>{selectedProduct.unidad}</p>
              </div>
              <div className="bg-card border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>Stock Mínimo</p>
                <p style={{ fontSize: '24px', fontWeight: 500 }}>{selectedProduct.minimo}</p>
                <p className="text-muted-foreground" style={{ fontSize: '12px' }}>{selectedProduct.unidad}</p>
              </div>
            </div>

            <div className="border-t border-border" style={{ paddingTop: '24px', marginBottom: '24px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Últimos Movimientos</h4>
              {productMovements.length === 0 ? (
                <p className="text-muted-foreground" style={{ fontSize: '14px' }}>No hay movimientos registrados</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {productMovements.map((mov) => (
                    <div key={mov.id} className="bg-muted/30" style={{ padding: '12px', borderRadius: '8px' }}>
                      <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                        <div className="flex items-center" style={{ gap: '8px' }}>
                          {mov.tipo === 'Entrada' ? (
                            <TrendingUp className="w-4 h-4 text-success" />
                          ) : (
                            <TrendingDown className="w-4 h-4 text-destructive" />
                          )}
                          <span style={{ fontSize: '14px', fontWeight: 500 }} className={mov.tipo === 'Entrada' ? 'text-success' : 'text-destructive'}>
                            {mov.tipo}
                          </span>
                        </div>
                        <span style={{ fontSize: '14px', fontWeight: 500 }}>{mov.cantidad} {selectedProduct.unidad}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground" style={{ fontSize: '12px' }}>{mov.fecha}</span>
                        <span className="text-muted-foreground" style={{ fontSize: '12px' }}>{mov.responsable}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center" style={{ gap: '12px' }}>
              <button
                onClick={() => { setShowProductDrawer(false); handleQuickEntry(selectedProduct); }}
                className="flex-1 bg-success text-success-foreground hover:bg-success/90 transition-colors flex items-center justify-center"
                style={{ gap: '8px', padding: '12px 16px', borderRadius: '10px', fontSize: '14px' }}
              >
                <PackagePlus className="w-4 h-4" />
                Entrada
              </button>
              <button
                onClick={() => { setShowProductDrawer(false); handleQuickExit(selectedProduct); }}
                disabled={selectedProduct.stock === 0}
                className={`flex-1 ${selectedProduct.stock === 0 ? 'bg-muted text-muted-foreground cursor-not-allowed opacity-50' : 'bg-destructive text-destructive-foreground hover:bg-destructive/90'} transition-colors flex items-center justify-center`}
                style={{ gap: '8px', padding: '12px 16px', borderRadius: '10px', fontSize: '14px' }}
              >
                <PackageMinus className="w-4 h-4" />
                Salida
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Product Modal */}
      {showNewProductModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxWidth: '90vw', borderRadius: '16px', maxHeight: '90vh', overflow: 'auto' }}>
            <div className="flex items-center justify-between border-b border-border" style={{ padding: '24px 32px' }}>
              <div className="flex items-center" style={{ gap: '16px' }}>
                <div className="bg-primary/10 flex items-center justify-center" style={{ width: '48px', height: '48px', borderRadius: '50%' }}>
                  <Package className="w-6 h-6 text-primary" />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Nuevo Producto</h3>
              </div>
              <button
                onClick={() => {
                  setShowNewProductModal(false);
                  resetNewProductForm();
                }}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Product Name */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Nombre del Producto *
                </label>
                <input
                  type="text"
                  placeholder="Ej: Toallas blancas"
                  value={newProductNombre}
                  onChange={(e) => {
                    setNewProductNombre(e.target.value);
                    setNewProductError('');
                  }}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                />
              </div>

              {/* Area and Category */}
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Área *
                  </label>
                  <select
                    value={newProductArea}
                    onChange={(e) => {
                      setNewProductArea(e.target.value);
                      setNewProductError('');
                    }}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  >
                    <option value="">Seleccionar área...</option>
                    <option value="Desayuno">Desayuno</option>
                    <option value="Piscina">Piscina</option>
                    <option value="Habitaciones">Habitaciones</option>
                    <option value="Limpieza">Limpieza</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Categoría
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Textiles, Químicos"
                    value={newProductCategoria}
                    onChange={(e) => setNewProductCategoria(e.target.value)}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
              </div>

              {/* Unit */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Unidad de Medida *
                </label>
                <input
                  type="text"
                  placeholder="Ej: unidades, litros, kg, paquetes"
                  value={newProductUnidad}
                  onChange={(e) => {
                    setNewProductUnidad(e.target.value);
                    setNewProductError('');
                  }}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                />
              </div>

              {/* Stock and Minimum */}
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Stock Actual *
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    min="0"
                    value={newProductStock}
                    onChange={(e) => {
                      setNewProductStock(e.target.value ? parseInt(e.target.value) : '');
                      setNewProductError('');
                    }}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                    Stock Mínimo *
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    min="0"
                    value={newProductMinimo}
                    onChange={(e) => {
                      setNewProductMinimo(e.target.value ? parseInt(e.target.value) : '');
                      setNewProductError('');
                    }}
                    className="w-full bg-input-background border border-border text-foreground"
                    style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Notas
                </label>
                <textarea
                  placeholder="Notas adicionales sobre el producto..."
                  value={newProductNotas}
                  onChange={(e) => setNewProductNotas(e.target.value)}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px', minHeight: '80px', resize: 'vertical' }}
                />
              </div>

              {/* Error Message */}
              {newProductError && (
                <div className="bg-destructive/10 border border-destructive/20 flex items-center" style={{ padding: '12px 16px', borderRadius: '10px', gap: '12px' }}>
                  <XCircle className="w-4 h-4 text-destructive" style={{ flexShrink: 0 }} />
                  <p className="text-destructive" style={{ fontSize: '14px' }}>{newProductError}</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end border-t border-border" style={{ padding: '24px 32px', gap: '12px' }}>
              <button
                onClick={() => {
                  setShowNewProductModal(false);
                  resetNewProductForm();
                }}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
              >
                Cancelar
              </button>
              <button
                onClick={handleCreateProduct}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
                style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
              >
                <Plus className="w-4 h-4" />
                Crear Producto
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
