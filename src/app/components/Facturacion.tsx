import { useState } from 'react';
import { Search, Filter, Plus, Eye, X, Download, FileText } from 'lucide-react';
import Badge from './Badge';

const facturasData = [
  {
    id: 'FACT-001',
    fecha: '2026-04-21',
    huesped: 'Juan Pérez',
    reserva: 'RES-001',
    habitacion: '101',
    conceptos: [
      { descripcion: 'Alojamiento (2 noches)', cantidad: 2, precio: 400, total: 800 },
    ],
    subtotal: 800,
    total: 800,
    metodoPago: 'Efectivo',
    estadoPago: 'Pagado',
  },
  {
    id: 'FACT-002',
    fecha: '2026-04-21',
    huesped: 'María García',
    reserva: 'RES-002',
    habitacion: '205',
    conceptos: [
      { descripcion: 'Alojamiento (4 noches)', cantidad: 4, precio: 500, total: 2000 },
    ],
    subtotal: 2000,
    total: 2000,
    metodoPago: 'Tarjeta',
    estadoPago: 'Pagado',
  },
  {
    id: 'FACT-003',
    fecha: '2026-04-22',
    huesped: 'Carlos Rodríguez',
    reserva: 'RES-003',
    habitacion: '308',
    conceptos: [
      { descripcion: 'Alojamiento (2 noches)', cantidad: 2, precio: 800, total: 1600 },
    ],
    subtotal: 1600,
    total: 1600,
    metodoPago: '-',
    estadoPago: 'Pendiente',
  },
  {
    id: 'FACT-004',
    fecha: '2026-04-21',
    huesped: 'Ana Martínez',
    reserva: 'RES-004',
    habitacion: '112',
    conceptos: [
      { descripcion: 'Alojamiento (1 noche)', cantidad: 1, precio: 400, total: 400 },
    ],
    subtotal: 400,
    total: 400,
    metodoPago: 'Efectivo',
    estadoPago: 'Pagado',
  },
  {
    id: 'FACT-005',
    fecha: '2026-04-20',
    huesped: 'Pedro Sánchez',
    reserva: 'RES-005',
    habitacion: '-',
    conceptos: [
      { descripcion: 'Alojamiento (3 noches)', cantidad: 3, precio: 500, total: 1500 },
    ],
    subtotal: 1500,
    total: 1500,
    metodoPago: 'Transferencia',
    estadoPago: 'Parcial',
  },
];

export default function Facturacion() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('Todos');
  const [showModal, setShowModal] = useState(false);
  const [selectedFactura, setSelectedFactura] = useState<typeof facturasData[0] | null>(null);

  const filteredFacturas = facturasData.filter((factura) => {
    const matchesSearch =
      factura.huesped.toLowerCase().includes(searchTerm.toLowerCase()) ||
      factura.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      factura.reserva.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterEstado === 'Todos' || factura.estadoPago === filterEstado;
    return matchesSearch && matchesFilter;
  });

  const getEstadoBadgeVariant = (estado: string) => {
    switch (estado) {
      case 'Pagado':
        return 'success';
      case 'Pendiente':
        return 'warning';
      case 'Parcial':
        return 'info';
      case 'Vencido':
        return 'error';
      default:
        return 'default';
    }
  };

  const estadisticas = {
    pagadas: facturasData.filter((f) => f.estadoPago === 'Pagado').length,
    pendientes: facturasData.filter((f) => f.estadoPago === 'Pendiente').length,
    totalMes: facturasData.reduce((acc, f) => acc + f.total, 0),
  };

  return (
    <div className="flex-1 overflow-auto bg-background" style={{ padding: '32px' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Facturación</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Gestión de facturas y pagos
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
          style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
        >
          <Plus className="w-4 h-4" />
          Emitir Factura
        </button>
      </div>

      <div className="grid grid-cols-3" style={{ gap: '16px', marginBottom: '24px' }}>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            Facturas Pagadas
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-success">
            {estadisticas.pagadas}
          </p>
        </div>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            Pendientes
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }} className="text-warning">
            {estadisticas.pendientes}
          </p>
        </div>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>
            Total del Mes
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500 }}>Bs {estadisticas.totalMes.toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <div className="flex items-center" style={{ gap: '16px' }}>
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar por huésped, ID de factura o reserva..."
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
              value={filterEstado}
              onChange={(e) => setFilterEstado(e.target.value)}
              className="bg-input-background border border-border text-foreground"
              style={{
                padding: '10px 16px',
                borderRadius: '10px',
                fontSize: '14px',
                minWidth: '160px',
              }}
            >
              <option>Todos</option>
              <option>Pagado</option>
              <option>Pendiente</option>
              <option>Parcial</option>
              <option>Vencido</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  ID Factura
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Fecha
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Huésped
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Reserva
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Habitación
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Total
                </th>
                <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                  Método Pago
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
              {filteredFacturas.map((factura) => (
                <tr key={factura.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500 }}>{factura.id}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{factura.fecha}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{factura.huesped}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{factura.reserva}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{factura.habitacion}</td>
                  <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500 }}>Bs {factura.total.toLocaleString()}</td>
                  <td style={{ padding: '16px', fontSize: '14px' }}>{factura.metodoPago}</td>
                  <td style={{ padding: '16px' }}>
                    <Badge variant={getEstadoBadgeVariant(factura.estadoPago)}>{factura.estadoPago}</Badge>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <div className="flex items-center" style={{ gap: '8px' }}>
                      <button onClick={() => setSelectedFactura(factura)} className="p-2 hover:bg-muted rounded-lg transition-colors" title="Ver detalle">
                        <Eye className="w-4 h-4 text-foreground" />
                      </button>
                      <button className="p-2 hover:bg-muted rounded-lg transition-colors" title="Descargar">
                        <Download className="w-4 h-4 text-foreground" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Emitir Factura</h3>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Reserva</label>
                <select className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  <option>Seleccionar reserva...</option>
                  <option>RES-001 - Juan Pérez</option>
                  <option>RES-002 - María García</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Método de Pago</label>
                <select className="w-full bg-input-background border border-border" style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}>
                  <option>Efectivo</option>
                  <option>Tarjeta</option>
                  <option>Transferencia</option>
                  <option>QR</option>
                </select>
              </div>

              <div className="flex items-center justify-end" style={{ gap: '12px', marginTop: '8px' }}>
                <button onClick={() => setShowModal(false)} className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                  Cancelar
                </button>
                <button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                  Emitir
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedFactura && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '700px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '32px' }}>
              <div className="flex items-center" style={{ gap: '16px' }}>
                <div className="bg-primary text-primary-foreground flex items-center justify-center" style={{ width: '56px', height: '56px', borderRadius: '12px' }}>
                  <FileText className="w-7 h-7" />
                </div>
                <div>
                  <h3 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '4px' }}>{selectedFactura.id}</h3>
                  <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
                    Fecha: {selectedFactura.fecha}
                  </p>
                </div>
              </div>
              <button onClick={() => setSelectedFactura(null)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2" style={{ gap: '16px', marginBottom: '24px' }}>
              <div>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                  Huésped
                </p>
                <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedFactura.huesped}</p>
              </div>
              <div>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                  Reserva
                </p>
                <p style={{ fontSize: '14px' }}>{selectedFactura.reserva}</p>
              </div>
              <div>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                  Habitación
                </p>
                <p style={{ fontSize: '14px' }}>{selectedFactura.habitacion}</p>
              </div>
              <div>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>
                  Método de Pago
                </p>
                <p style={{ fontSize: '14px' }}>{selectedFactura.metodoPago}</p>
              </div>
            </div>

            <div className="border border-border" style={{ borderRadius: '10px', overflow: 'hidden', marginBottom: '24px' }}>
              <div className="bg-muted/50" style={{ padding: '12px 16px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: 500, margin: 0 }}>Conceptos Facturados</h4>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                      Descripción
                    </th>
                    <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                      Cantidad
                    </th>
                    <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                      Precio Unit.
                    </th>
                    <th className="text-right text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {selectedFactura.conceptos.map((concepto, index) => (
                    <tr key={index} className="border-b border-border last:border-0">
                      <td style={{ padding: '12px 16px', fontSize: '14px' }}>{concepto.descripcion}</td>
                      <td style={{ padding: '12px 16px', fontSize: '14px' }}>{concepto.cantidad}</td>
                      <td style={{ padding: '12px 16px', fontSize: '14px' }}>Bs {concepto.precio}</td>
                      <td className="text-right" style={{ padding: '12px 16px', fontSize: '14px', fontWeight: 500 }}>
                        Bs {concepto.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-muted/30" style={{ padding: '16px', borderRadius: '10px', marginBottom: '24px' }}>
              <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                <p style={{ fontSize: '14px' }}>Subtotal</p>
                <p style={{ fontSize: '14px' }}>Bs {selectedFactura.subtotal.toLocaleString()}</p>
              </div>
              <div className="flex items-center justify-between">
                <p style={{ fontSize: '16px', fontWeight: 500 }}>Total</p>
                <p style={{ fontSize: '18px', fontWeight: 500 }}>Bs {selectedFactura.total.toLocaleString()}</p>
              </div>
            </div>

            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <p style={{ fontSize: '14px' }}>Estado de Pago</p>
              <Badge variant={getEstadoBadgeVariant(selectedFactura.estadoPago)}>{selectedFactura.estadoPago}</Badge>
            </div>

            <div className="flex items-center" style={{ gap: '12px' }}>
              <button className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center justify-center" style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                <Download className="w-4 h-4" />
                Descargar PDF
              </button>
              {selectedFactura.estadoPago === 'Pendiente' && (
                <button className="flex-1 bg-success text-success-foreground hover:bg-success/90 transition-colors" style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}>
                  Registrar Pago
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
