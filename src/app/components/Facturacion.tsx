import { useState } from 'react';
import { Search, Filter, Plus, Eye, X, Download, FileText, DollarSign, AlertCircle, Clock, Ban, CreditCard, Trash2 } from 'lucide-react';
import Badge from './Badge';
import { toast } from 'sonner';

type PaymentStatus = 'Pagado' | 'Pendiente' | 'Parcial' | 'Vencido';
type PaymentMethod = 'Efectivo' | 'Tarjeta' | 'Transferencia' | 'QR';

interface InvoiceItem {
  descripcion: string;
  cantidad: number;
  precio: number;
  total: number;
}

interface Invoice {
  id: string;
  fecha: string;
  huesped: string;
  reserva: string;
  habitacion: string;
  conceptos: InvoiceItem[];
  subtotal: number;
  total: number;
  metodoPago: PaymentMethod | '-';
  estadoPago: PaymentStatus;
  montoPagado?: number;
  fechaPago?: string;
  notas?: string;
}

interface Reservation {
  id: string;
  titular: string;
  habitacion: string;
  checkin: string;
  checkout: string;
  noches: number;
  precioPorNoche: number;
  tipoHabitacion: string;
}

export default function Facturacion() {
  // Initial invoices data
  const [facturasData, setFacturasData] = useState<Invoice[]>([
    {
      id: 'FACT-001',
      fecha: '2026-05-01',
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
      montoPagado: 800,
      fechaPago: '2026-05-01',
    },
    {
      id: 'FACT-002',
      fecha: '2026-05-01',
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
      montoPagado: 2000,
      fechaPago: '2026-05-01',
    },
    {
      id: 'FACT-003',
      fecha: '2026-04-25',
      huesped: 'Carlos Rodríguez',
      reserva: 'RES-003',
      habitacion: '308',
      conceptos: [
        { descripcion: 'Alojamiento (2 noches)', cantidad: 2, precio: 800, total: 1600 },
      ],
      subtotal: 1600,
      total: 1600,
      metodoPago: '-',
      estadoPago: 'Vencido',
    },
    {
      id: 'FACT-004',
      fecha: '2026-05-02',
      huesped: 'Ana Martínez',
      reserva: 'RES-004',
      habitacion: '112',
      conceptos: [
        { descripcion: 'Alojamiento (1 noche)', cantidad: 1, precio: 400, total: 400 },
      ],
      subtotal: 400,
      total: 400,
      metodoPago: '-',
      estadoPago: 'Pendiente',
    },
    {
      id: 'FACT-005',
      fecha: '2026-05-03',
      huesped: 'Pedro Sánchez',
      reserva: 'RES-005',
      habitacion: '203',
      conceptos: [
        { descripcion: 'Alojamiento (3 noches)', cantidad: 3, precio: 500, total: 1500 },
        { descripcion: 'Servicio a la habitación', cantidad: 2, precio: 50, total: 100 },
      ],
      subtotal: 1600,
      total: 1600,
      metodoPago: 'Transferencia',
      estadoPago: 'Parcial',
      montoPagado: 800,
      fechaPago: '2026-05-03',
      notas: 'Pago inicial del 50%',
    },
  ]);

  // Mock reservations data
  const availableReservations: Reservation[] = [
    { id: 'RES-006', titular: 'Laura González', habitacion: '304', checkin: '2026-05-01', checkout: '2026-05-03', noches: 2, precioPorNoche: 800, tipoHabitacion: 'Suite' },
    { id: 'RES-007', titular: 'Roberto Díaz', habitacion: '105', checkin: '2026-05-02', checkout: '2026-05-04', noches: 2, precioPorNoche: 400, tipoHabitacion: 'Simple' },
    { id: 'RES-008', titular: 'Carmen Silva', habitacion: '206', checkin: '2026-05-03', checkout: '2026-05-06', noches: 3, precioPorNoche: 600, tipoHabitacion: 'Doble' },
  ];

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState<string>('Todos');
  const [filterMetodoPago, setFilterMetodoPago] = useState<string>('Todos');
  const [filterFechaDesde, setFilterFechaDesde] = useState('');
  const [filterFechaHasta, setFilterFechaHasta] = useState('');

  // Modals visibility
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Selected invoices for modals
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [paymentInvoice, setPaymentInvoice] = useState<Invoice | null>(null);

  // Issue Invoice form state
  const [issueReserva, setIssueReserva] = useState('');
  const [issueItems, setIssueItems] = useState<InvoiceItem[]>([]);
  const [issueMetodoPago, setIssueMetodoPago] = useState<PaymentMethod>('Efectivo');
  const [issueError, setIssueError] = useState('');

  // New item form (for adding items to invoice)
  const [newItemDesc, setNewItemDesc] = useState('');
  const [newItemQty, setNewItemQty] = useState<number | ''>(1);
  const [newItemPrice, setNewItemPrice] = useState<number | ''>(0);

  // Register Payment form state
  const [payAmount, setPayAmount] = useState<number | ''>('');
  const [payMethod, setPayMethod] = useState<PaymentMethod>('Efectivo');
  const [payDate, setPayDate] = useState('');
  const [payNotes, setPayNotes] = useState('');
  const [payError, setPayError] = useState('');

  // Calculate KPIs
  const paidInvoices = facturasData.filter(f => f.estadoPago === 'Pagado').length;
  const pendingInvoices = facturasData.filter(f => f.estadoPago === 'Pendiente').length;
  const partialInvoices = facturasData.filter(f => f.estadoPago === 'Parcial').length;
  const overdueInvoices = facturasData.filter(f => f.estadoPago === 'Vencido').length;
  const monthlyTotal = facturasData.reduce((acc, f) => acc + (f.montoPagado || 0), 0);

  // Filtering logic
  const filteredInvoices = facturasData.filter(invoice => {
    // Search term (id, reserva, huesped, habitacion)
    if (searchTerm &&
        !invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !invoice.reserva.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !invoice.huesped.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !invoice.habitacion.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }

    // Filter by estado
    if (filterEstado !== 'Todos' && invoice.estadoPago !== filterEstado) {
      return false;
    }

    // Filter by payment method
    if (filterMetodoPago !== 'Todos' && invoice.metodoPago !== filterMetodoPago) {
      return false;
    }

    // Filter by date range
    if (filterFechaDesde && invoice.fecha < filterFechaDesde) {
      return false;
    }
    if (filterFechaHasta && invoice.fecha > filterFechaHasta) {
      return false;
    }

    return true;
  });

  // Helper function for badge variant
  const getEstadoBadgeVariant = (estado: PaymentStatus) => {
    switch (estado) {
      case 'Pagado': return 'success';
      case 'Pendiente': return 'warning';
      case 'Parcial': return 'info';
      case 'Vencido': return 'error';
    }
  };

  // Get selected reservation details
  const getSelectedReservation = () => {
    return availableReservations.find(r => r.id === issueReserva);
  };

  // Calculate invoice totals
  const calculateSubtotal = () => {
    return issueItems.reduce((acc, item) => acc + item.total, 0);
  };

  // Validation functions
  const validateIssueInvoice = (): boolean => {
    if (!issueReserva) {
      setIssueError('Debe seleccionar una reserva');
      return false;
    }
    if (issueItems.length === 0) {
      setIssueError('Debe agregar al menos un concepto a la factura');
      return false;
    }
    return true;
  };

  const validatePayment = (): boolean => {
    if (!payAmount || payAmount <= 0) {
      setPayError('El monto debe ser mayor a 0');
      return false;
    }
    if (!paymentInvoice) return false;

    const amountDue = paymentInvoice.total - (paymentInvoice.montoPagado || 0);
    if (payAmount > amountDue) {
      setPayError(`El monto no puede ser mayor al saldo pendiente (Bs ${amountDue})`);
      return false;
    }
    if (!payDate) {
      setPayError('La fecha de pago es requerida');
      return false;
    }
    const paymentDate = new Date(payDate);
    const today = new Date();
    if (paymentDate > today) {
      setPayError('La fecha de pago no puede ser futura');
      return false;
    }
    return true;
  };

  // Modal handlers
  const openDetailModal = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setShowDetailModal(true);
  };

  const openPaymentModal = (invoice: Invoice) => {
    if (invoice.estadoPago === 'Pagado') {
      toast.error('Esta factura ya está pagada completamente');
      return;
    }
    setPaymentInvoice(invoice);
    const amountDue = invoice.total - (invoice.montoPagado || 0);
    setPayAmount(amountDue);
    setPayMethod('Efectivo');
    setPayDate(new Date().toISOString().split('T')[0]);
    setPayNotes('');
    setPayError('');
    setShowPaymentModal(true);
  };

  // Form handlers
  const handleAddItem = () => {
    if (!newItemDesc.trim()) {
      toast.error('La descripción es requerida');
      return;
    }
    if (!newItemQty || newItemQty <= 0) {
      toast.error('La cantidad debe ser mayor a 0');
      return;
    }
    if (!newItemPrice || newItemPrice < 0) {
      toast.error('El precio no puede ser negativo');
      return;
    }

    const newItem: InvoiceItem = {
      descripcion: newItemDesc.trim(),
      cantidad: newItemQty,
      precio: newItemPrice,
      total: newItemQty * newItemPrice,
    };

    setIssueItems([...issueItems, newItem]);
    setNewItemDesc('');
    setNewItemQty(1);
    setNewItemPrice(0);
    toast.success('Concepto agregado');
  };

  const handleRemoveItem = (index: number) => {
    const updatedItems = issueItems.filter((_, i) => i !== index);
    setIssueItems(updatedItems);
    toast.success('Concepto eliminado');
  };

  const handleIssueInvoice = () => {
    if (!validateIssueInvoice()) return;

    const reservation = getSelectedReservation();
    if (!reservation) return;

    const newInvoice: Invoice = {
      id: `FACT-${String(facturasData.length + 1).padStart(3, '0')}`,
      fecha: new Date().toISOString().split('T')[0],
      huesped: reservation.titular,
      reserva: reservation.id,
      habitacion: reservation.habitacion,
      conceptos: [...issueItems],
      subtotal: calculateSubtotal(),
      total: calculateSubtotal(),
      metodoPago: issueMetodoPago,
      estadoPago: 'Pagado',
      montoPagado: calculateSubtotal(),
      fechaPago: new Date().toISOString().split('T')[0],
    };

    setFacturasData([...facturasData, newInvoice]);
    toast.success(`Factura ${newInvoice.id} emitida exitosamente`);
    resetIssueForm();
    setShowIssueModal(false);
  };

  const handleRegisterPayment = () => {
    if (!validatePayment() || !paymentInvoice) return;

    const updatedInvoices = facturasData.map(inv => {
      if (inv.id === paymentInvoice.id) {
        const newPaidAmount = (inv.montoPagado || 0) + (payAmount as number);
        const newStatus: PaymentStatus = newPaidAmount >= inv.total ? 'Pagado' : 'Parcial';

        return {
          ...inv,
          montoPagado: newPaidAmount,
          metodoPago: payMethod,
          estadoPago: newStatus,
          fechaPago: payDate,
          notas: payNotes.trim() || inv.notas,
        };
      }
      return inv;
    });

    setFacturasData(updatedInvoices);
    toast.success(`Pago de Bs ${payAmount} registrado para ${paymentInvoice.id}`);
    setShowPaymentModal(false);
    resetPaymentForm();

    // Update detail modal if open
    if (selectedInvoice && selectedInvoice.id === paymentInvoice.id) {
      setSelectedInvoice(updatedInvoices.find(inv => inv.id === paymentInvoice.id) || null);
    }
  };

  const handleMarkAsPartial = (invoice: Invoice) => {
    if (invoice.estadoPago === 'Pagado') {
      toast.error('Esta factura ya está pagada completamente');
      return;
    }
    if (invoice.estadoPago === 'Parcial') {
      toast.error('Esta factura ya está marcada como Parcial');
      return;
    }

    const updatedInvoices = facturasData.map(inv =>
      inv.id === invoice.id ? { ...inv, estadoPago: 'Parcial' as PaymentStatus } : inv
    );

    setFacturasData(updatedInvoices);
    toast.success(`${invoice.id} marcada como Parcial`);
  };

  const handleDownloadPDF = (invoice: Invoice) => {
    toast.success(`PDF de ${invoice.id} descargado`);
  };

  const handleCancelInvoice = (invoice: Invoice) => {
    if (invoice.estadoPago === 'Pagado' || invoice.estadoPago === 'Parcial') {
      toast.error('No se puede anular una factura con pagos registrados');
      return;
    }

    const updatedInvoices = facturasData.filter(inv => inv.id !== invoice.id);
    setFacturasData(updatedInvoices);
    toast.success(`Factura ${invoice.id} anulada`);
  };

  // Reset form functions
  const resetIssueForm = () => {
    setIssueReserva('');
    setIssueItems([]);
    setIssueMetodoPago('Efectivo');
    setNewItemDesc('');
    setNewItemQty(1);
    setNewItemPrice(0);
    setIssueError('');
  };

  const resetPaymentForm = () => {
    setPaymentInvoice(null);
    setPayAmount('');
    setPayMethod('Efectivo');
    setPayDate('');
    setPayNotes('');
    setPayError('');
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilterEstado('Todos');
    setFilterMetodoPago('Todos');
    setFilterFechaDesde('');
    setFilterFechaHasta('');
  };

  const hasActiveFilters = searchTerm !== '' || filterEstado !== 'Todos' || filterMetodoPago !== 'Todos' || filterFechaDesde !== '' || filterFechaHasta !== '';

  // Auto-add accommodation item when reservation is selected
  const handleReservationChange = (reservaId: string) => {
    setIssueReserva(reservaId);
    const reservation = availableReservations.find(r => r.id === reservaId);
    if (reservation && issueItems.length === 0) {
      const accommodationItem: InvoiceItem = {
        descripcion: `Alojamiento ${reservation.tipoHabitacion} (${reservation.noches} noches)`,
        cantidad: reservation.noches,
        precio: reservation.precioPorNoche,
        total: reservation.noches * reservation.precioPorNoche,
      };
      setIssueItems([accommodationItem]);
    }
  };

  return (
    <div className="flex-1 overflow-x-hidden overflow-y-auto bg-background" style={{ padding: '32px', maxWidth: '100%' }}>
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap" style={{ marginBottom: '24px', gap: '16px' }}>
        <div style={{ minWidth: 0, flex: '1 1 auto' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Facturación</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Gestión de facturas y pagos
          </p>
        </div>
        <button
          onClick={() => setShowIssueModal(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
          style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px', flexShrink: 0 }}
        >
          <Plus className="w-4 h-4" />
          Emitir Factura
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" style={{ gap: '20px', marginBottom: '24px' }}>
        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
            <div className="bg-success/10 text-success" style={{ width: '48px', height: '48px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Pagadas</p>
          <p style={{ fontSize: '28px', fontWeight: 500 }}>{paidInvoices}</p>
        </div>

        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
            <div className="bg-warning/10 text-warning" style={{ width: '48px', height: '48px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Clock className="w-6 h-6" />
            </div>
          </div>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Pendientes</p>
          <p style={{ fontSize: '28px', fontWeight: 500 }}>{pendingInvoices}</p>
        </div>

        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
            <div className="bg-info/10 text-info" style={{ width: '48px', height: '48px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CreditCard className="w-6 h-6" />
            </div>
          </div>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Parciales</p>
          <p style={{ fontSize: '28px', fontWeight: 500 }}>{partialInvoices}</p>
        </div>

        <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
            <div className="bg-destructive/10 text-destructive" style={{ width: '48px', height: '48px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AlertCircle className="w-6 h-6" />
            </div>
          </div>
          <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Vencidas</p>
          <p style={{ fontSize: '28px', fontWeight: 500 }}>{overdueInvoices}</p>
        </div>

        <div className="bg-primary border border-primary" style={{ padding: '20px', borderRadius: '12px' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
            <div className="bg-white/20 text-primary-foreground" style={{ width: '48px', height: '48px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
          <p className="text-primary-foreground/80" style={{ fontSize: '12px', marginBottom: '4px' }}>Total del Mes</p>
          <p className="text-primary-foreground" style={{ fontSize: '28px', fontWeight: 500 }}>Bs {monthlyTotal.toLocaleString()}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <div className="flex items-center flex-wrap" style={{ gap: '12px' }}>
          <Filter className="w-5 h-5 text-muted-foreground" style={{ flexShrink: 0 }} />

          <div className="relative" style={{ flex: '1 1 auto', minWidth: '200px' }}>
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar por ID, reserva, huésped o habitación..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-input-background border border-border text-foreground placeholder:text-muted-foreground"
              style={{
                paddingLeft: '40px',
                paddingRight: '16px',
                paddingTop: '8px',
                paddingBottom: '8px',
                borderRadius: '10px',
                fontSize: '14px',
              }}
            />
          </div>

          <select
            value={filterEstado}
            onChange={(e) => setFilterEstado(e.target.value)}
            className="bg-input-background border border-border text-foreground"
            style={{ padding: '8px 12px', borderRadius: '10px', fontSize: '14px', minWidth: '140px' }}
          >
            <option value="Todos">Todos los estados</option>
            <option value="Pagado">Pagado</option>
            <option value="Pendiente">Pendiente</option>
            <option value="Parcial">Parcial</option>
            <option value="Vencido">Vencido</option>
          </select>

          <select
            value={filterMetodoPago}
            onChange={(e) => setFilterMetodoPago(e.target.value)}
            className="bg-input-background border border-border text-foreground"
            style={{ padding: '8px 12px', borderRadius: '10px', fontSize: '14px', minWidth: '140px' }}
          >
            <option value="Todos">Todos los métodos</option>
            <option value="Efectivo">Efectivo</option>
            <option value="Tarjeta">Tarjeta</option>
            <option value="Transferencia">Transferencia</option>
            <option value="QR">QR</option>
          </select>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label className="text-muted-foreground" style={{ fontSize: '14px', whiteSpace: 'nowrap' }}>
              Desde:
            </label>
            <input
              type="date"
              value={filterFechaDesde}
              onChange={(e) => setFilterFechaDesde(e.target.value)}
              className="bg-input-background border border-border text-foreground"
              style={{ padding: '8px 12px', borderRadius: '10px', fontSize: '14px', minWidth: '140px' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label className="text-muted-foreground" style={{ fontSize: '14px', whiteSpace: 'nowrap' }}>
              Hasta:
            </label>
            <input
              type="date"
              value={filterFechaHasta}
              onChange={(e) => setFilterFechaHasta(e.target.value)}
              className="bg-input-background border border-border text-foreground"
              style={{ padding: '8px 12px', borderRadius: '10px', fontSize: '14px', minWidth: '140px' }}
            />
          </div>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
              style={{ padding: '8px 16px', borderRadius: '10px', fontSize: '14px', whiteSpace: 'nowrap' }}
            >
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {/* Invoices Table */}
      {filteredInvoices.length === 0 ? (
        <div className="bg-card border border-border text-center" style={{ padding: '48px', borderRadius: '12px' }}>
          <FileText className="w-16 h-16 text-muted-foreground mx-auto" style={{ marginBottom: '16px' }} />
          <h3 style={{ fontSize: '18px', fontWeight: 500, marginBottom: '8px' }}>
            {hasActiveFilters ? 'No se encontraron facturas' : 'No hay facturas registradas'}
          </h3>
          <p className="text-muted-foreground" style={{ fontSize: '14px', marginBottom: '24px' }}>
            {hasActiveFilters
              ? 'Intenta ajustar los filtros de búsqueda'
              : 'Emite la primera factura para comenzar'}
          </p>
          {!hasActiveFilters && (
            <button
              onClick={() => setShowIssueModal(true)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center mx-auto"
              style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
            >
              <Plus className="w-4 h-4" />
              Emitir Factura
            </button>
          )}
        </div>
      ) : (
        <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px', maxWidth: '100%' }}>
          <div style={{ overflowX: 'auto', width: '100%' }}>
            <table style={{ width: '100%', minWidth: '1100px' }}>
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                    ID Factura
                  </th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                    Fecha
                  </th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                    Huésped
                  </th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                    Reserva
                  </th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                    Habitación
                  </th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                    Total
                  </th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                    Método Pago
                  </th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                    Estado
                  </th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredInvoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500, whiteSpace: 'nowrap' }}>{invoice.id}</td>
                    <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{invoice.fecha}</td>
                    <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{invoice.huesped}</td>
                    <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{invoice.reserva}</td>
                    <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{invoice.habitacion}</td>
                    <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500, whiteSpace: 'nowrap' }}>Bs {invoice.total.toLocaleString()}</td>
                    <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>{invoice.metodoPago}</td>
                    <td style={{ padding: '16px', whiteSpace: 'nowrap' }}>
                      <Badge variant={getEstadoBadgeVariant(invoice.estadoPago)}>{invoice.estadoPago}</Badge>
                    </td>
                    <td style={{ padding: '16px', whiteSpace: 'nowrap' }}>
                      <div className="flex items-center" style={{ gap: '8px' }}>
                        <button
                          onClick={() => openDetailModal(invoice)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                          title="Ver detalle"
                        >
                          <Eye className="w-4 h-4 text-foreground" />
                        </button>
                        <button
                          onClick={() => handleDownloadPDF(invoice)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                          title="Descargar PDF"
                        >
                          <Download className="w-4 h-4 text-foreground" />
                        </button>
                        {invoice.estadoPago !== 'Pagado' && (
                          <button
                            onClick={() => openPaymentModal(invoice)}
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                            title="Registrar pago"
                          >
                            <DollarSign className="w-4 h-4 text-success" />
                          </button>
                        )}
                        {invoice.estadoPago === 'Pendiente' && (
                          <button
                            onClick={() => handleMarkAsPartial(invoice)}
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                            title="Marcar como Parcial"
                          >
                            <CreditCard className="w-4 h-4 text-info" />
                          </button>
                        )}
                        {(invoice.estadoPago === 'Pendiente' || invoice.estadoPago === 'Vencido') && (
                          <button
                            onClick={() => handleCancelInvoice(invoice)}
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                            title="Anular factura"
                          >
                            <Ban className="w-4 h-4 text-destructive" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Issue Invoice Modal */}
      {showIssueModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '800px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Emitir Nueva Factura</h3>
              <button
                onClick={() => { setShowIssueModal(false); resetIssueForm(); }}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Select Reservation */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Seleccionar Reserva *
                </label>
                <select
                  value={issueReserva}
                  onChange={(e) => handleReservationChange(e.target.value)}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                >
                  <option value="">Seleccionar reserva...</option>
                  {availableReservations.map(res => (
                    <option key={res.id} value={res.id}>
                      {res.id} - {res.titular} - Hab. {res.habitacion}
                    </option>
                  ))}
                </select>
              </div>

              {/* Reservation Summary */}
              {issueReserva && getSelectedReservation() && (
                <div className="bg-primary/10 border border-primary/20" style={{ padding: '16px', borderRadius: '10px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Resumen de Reserva</h4>
                  <div className="grid grid-cols-3" style={{ gap: '16px' }}>
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Titular</p>
                      <p style={{ fontSize: '14px', fontWeight: 500 }}>{getSelectedReservation()!.titular}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Habitación</p>
                      <p style={{ fontSize: '14px', fontWeight: 500 }}>{getSelectedReservation()!.habitacion} ({getSelectedReservation()!.tipoHabitacion})</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Estadía</p>
                      <p style={{ fontSize: '14px', fontWeight: 500 }}>{getSelectedReservation()!.noches} noches</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Invoice Items */}
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Conceptos de Factura</h4>

                {/* Add Item Form */}
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px', marginBottom: '12px' }}>
                  <div className="grid grid-cols-12" style={{ gap: '12px', marginBottom: '12px' }}>
                    <div style={{ gridColumn: 'span 5' }}>
                      <input
                        type="text"
                        placeholder="Descripción"
                        value={newItemDesc}
                        onChange={(e) => setNewItemDesc(e.target.value)}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '8px 12px', borderRadius: '8px', fontSize: '14px' }}
                      />
                    </div>
                    <div style={{ gridColumn: 'span 2' }}>
                      <input
                        type="number"
                        placeholder="Cant."
                        min="1"
                        value={newItemQty}
                        onChange={(e) => setNewItemQty(e.target.value ? parseInt(e.target.value) : '')}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '8px 12px', borderRadius: '8px', fontSize: '14px' }}
                      />
                    </div>
                    <div style={{ gridColumn: 'span 3' }}>
                      <input
                        type="number"
                        placeholder="Precio"
                        min="0"
                        value={newItemPrice}
                        onChange={(e) => setNewItemPrice(e.target.value ? parseFloat(e.target.value) : '')}
                        className="w-full bg-input-background border border-border text-foreground"
                        style={{ padding: '8px 12px', borderRadius: '8px', fontSize: '14px' }}
                      />
                    </div>
                    <div style={{ gridColumn: 'span 2' }}>
                      <button
                        onClick={handleAddItem}
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                        style={{ padding: '8px 12px', borderRadius: '8px', fontSize: '14px' }}
                      >
                        <Plus className="w-4 h-4 mx-auto" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Items List */}
                {issueItems.length > 0 && (
                  <div className="border border-border" style={{ borderRadius: '10px', overflow: 'hidden' }}>
                    <table className="w-full">
                      <thead className="bg-muted/50">
                        <tr className="border-b border-border">
                          <th className="text-left text-muted-foreground" style={{ padding: '10px 12px', fontSize: '12px', fontWeight: 500 }}>Descripción</th>
                          <th className="text-left text-muted-foreground" style={{ padding: '10px 12px', fontSize: '12px', fontWeight: 500 }}>Cant.</th>
                          <th className="text-left text-muted-foreground" style={{ padding: '10px 12px', fontSize: '12px', fontWeight: 500 }}>Precio</th>
                          <th className="text-right text-muted-foreground" style={{ padding: '10px 12px', fontSize: '12px', fontWeight: 500 }}>Total</th>
                          <th style={{ padding: '10px 12px', width: '40px' }}></th>
                        </tr>
                      </thead>
                      <tbody>
                        {issueItems.map((item, index) => (
                          <tr key={index} className="border-b border-border last:border-0">
                            <td style={{ padding: '10px 12px', fontSize: '14px' }}>{item.descripcion}</td>
                            <td style={{ padding: '10px 12px', fontSize: '14px' }}>{item.cantidad}</td>
                            <td style={{ padding: '10px 12px', fontSize: '14px' }}>Bs {item.precio}</td>
                            <td className="text-right" style={{ padding: '10px 12px', fontSize: '14px', fontWeight: 500 }}>Bs {item.total}</td>
                            <td style={{ padding: '10px 12px' }}>
                              <button
                                onClick={() => handleRemoveItem(index)}
                                className="p-1 hover:bg-muted rounded transition-colors"
                                title="Eliminar"
                              >
                                <Trash2 className="w-4 h-4 text-destructive" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Totals */}
              {issueItems.length > 0 && (
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                    <p style={{ fontSize: '14px' }}>Subtotal</p>
                    <p style={{ fontSize: '14px' }}>Bs {calculateSubtotal().toLocaleString()}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p style={{ fontSize: '16px', fontWeight: 500 }}>Total</p>
                    <p className="text-primary" style={{ fontSize: '20px', fontWeight: 500 }}>Bs {calculateSubtotal().toLocaleString()}</p>
                  </div>
                </div>
              )}

              {/* Payment Method */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Método de Pago *
                </label>
                <select
                  value={issueMetodoPago}
                  onChange={(e) => setIssueMetodoPago(e.target.value as PaymentMethod)}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                >
                  <option value="Efectivo">Efectivo</option>
                  <option value="Tarjeta">Tarjeta</option>
                  <option value="Transferencia">Transferencia</option>
                  <option value="QR">QR</option>
                </select>
              </div>

              {issueError && (
                <div className="text-destructive" style={{ fontSize: '14px', marginTop: '8px' }}>
                  {issueError}
                </div>
              )}

              <div className="flex items-center justify-end" style={{ gap: '12px', marginTop: '8px' }}>
                <button
                  onClick={() => { setShowIssueModal(false); resetIssueForm(); }}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Cancelar
                </button>
                <button
                  onClick={handleIssueInvoice}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Emitir Factura
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedInvoice && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '800px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <div className="flex items-center" style={{ gap: '16px' }}>
                <div className="bg-primary text-primary-foreground flex items-center justify-center" style={{ width: '64px', height: '64px', borderRadius: '12px' }}>
                  <FileText className="w-8 h-8" />
                </div>
                <div>
                  <h3 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '4px' }}>{selectedInvoice.id}</h3>
                  <p className="text-muted-foreground" style={{ fontSize: '14px' }}>Fecha: {selectedInvoice.fecha}</p>
                </div>
              </div>
              <button
                onClick={() => { setShowDetailModal(false); setSelectedInvoice(null); }}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Invoice Info */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Información de Factura</h4>
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Huésped</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedInvoice.huesped}</p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Reserva</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedInvoice.reserva}</p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Habitación</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedInvoice.habitacion}</p>
                </div>
                <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px' }}>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Método de Pago</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedInvoice.metodoPago}</p>
                </div>
              </div>
            </div>

            {/* Concepts Table */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Conceptos Facturados</h4>
              <div className="border border-border" style={{ borderRadius: '10px', overflow: 'hidden' }}>
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b border-border">
                      <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>Descripción</th>
                      <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>Cantidad</th>
                      <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>Precio Unit.</th>
                      <th className="text-right text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedInvoice.conceptos.map((concepto, index) => (
                      <tr key={index} className="border-b border-border last:border-0">
                        <td style={{ padding: '12px 16px', fontSize: '14px' }}>{concepto.descripcion}</td>
                        <td style={{ padding: '12px 16px', fontSize: '14px' }}>{concepto.cantidad}</td>
                        <td style={{ padding: '12px 16px', fontSize: '14px' }}>Bs {concepto.precio}</td>
                        <td className="text-right" style={{ padding: '12px 16px', fontSize: '14px', fontWeight: 500 }}>Bs {concepto.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Totals */}
            <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px', marginBottom: '24px' }}>
              <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                <p style={{ fontSize: '14px' }}>Subtotal</p>
                <p style={{ fontSize: '14px' }}>Bs {selectedInvoice.subtotal.toLocaleString()}</p>
              </div>
              <div className="flex items-center justify-between" style={{ marginBottom: selectedInvoice.montoPagado ? '8px' : '0' }}>
                <p style={{ fontSize: '16px', fontWeight: 500 }}>Total</p>
                <p style={{ fontSize: '18px', fontWeight: 500 }}>Bs {selectedInvoice.total.toLocaleString()}</p>
              </div>
              {selectedInvoice.montoPagado !== undefined && (
                <>
                  <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                    <p className="text-success" style={{ fontSize: '14px' }}>Monto Pagado</p>
                    <p className="text-success" style={{ fontSize: '14px', fontWeight: 500 }}>Bs {selectedInvoice.montoPagado.toLocaleString()}</p>
                  </div>
                  {selectedInvoice.estadoPago !== 'Pagado' && (
                    <div className="flex items-center justify-between">
                      <p className="text-destructive" style={{ fontSize: '14px' }}>Saldo Pendiente</p>
                      <p className="text-destructive" style={{ fontSize: '16px', fontWeight: 500 }}>
                        Bs {(selectedInvoice.total - selectedInvoice.montoPagado).toLocaleString()}
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Payment Status */}
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <div>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Estado de Pago</p>
                <Badge variant={getEstadoBadgeVariant(selectedInvoice.estadoPago)} style={{ fontSize: '14px' }}>
                  {selectedInvoice.estadoPago}
                </Badge>
              </div>
              {selectedInvoice.fechaPago && (
                <div className="text-right">
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Fecha de Pago</p>
                  <p style={{ fontSize: '14px', fontWeight: 500 }}>{selectedInvoice.fechaPago}</p>
                </div>
              )}
            </div>

            {/* Notes */}
            {selectedInvoice.notas && (
              <div className="bg-muted/20 border border-border" style={{ padding: '16px', borderRadius: '10px', marginBottom: '24px' }}>
                <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '8px' }}>Notas</p>
                <p style={{ fontSize: '14px' }}>{selectedInvoice.notas}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center" style={{ gap: '12px' }}>
              <button
                onClick={() => handleDownloadPDF(selectedInvoice)}
                className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center justify-center"
                style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
              >
                <Download className="w-4 h-4" />
                Descargar PDF
              </button>
              {selectedInvoice.estadoPago !== 'Pagado' && (
                <button
                  onClick={() => {
                    setShowDetailModal(false);
                    openPaymentModal(selectedInvoice);
                  }}
                  className="flex-1 bg-success text-white hover:bg-success/90 transition-colors flex items-center justify-center"
                  style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  <DollarSign className="w-4 h-4" />
                  Registrar Pago
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Register Payment Modal */}
      {showPaymentModal && paymentInvoice && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50 }}>
          <div className="bg-card border border-border" style={{ width: '600px', maxHeight: '90vh', overflow: 'auto', borderRadius: '16px', padding: '32px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0 }}>Registrar Pago - {paymentInvoice.id}</h3>
              <button
                onClick={() => { setShowPaymentModal(false); resetPaymentForm(); }}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Invoice Summary */}
              <div className="bg-primary/10 border border-primary/20" style={{ padding: '16px', borderRadius: '10px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Resumen de Factura</h4>
                <div className="grid grid-cols-2" style={{ gap: '12px' }}>
                  <div>
                    <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Total Factura</p>
                    <p style={{ fontSize: '16px', fontWeight: 500 }}>Bs {paymentInvoice.total.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Pagado Anteriormente</p>
                    <p className="text-success" style={{ fontSize: '16px', fontWeight: 500 }}>
                      Bs {(paymentInvoice.montoPagado || 0).toLocaleString()}
                    </p>
                  </div>
                  <div style={{ gridColumn: 'span 2' }}>
                    <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '4px' }}>Saldo Pendiente</p>
                    <p className="text-destructive" style={{ fontSize: '20px', fontWeight: 500 }}>
                      Bs {(paymentInvoice.total - (paymentInvoice.montoPagado || 0)).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Payment Amount */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Monto a Pagar *
                </label>
                <input
                  type="number"
                  placeholder="0.00"
                  min="0"
                  max={paymentInvoice.total - (paymentInvoice.montoPagado || 0)}
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value ? parseFloat(e.target.value) : '')}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                />
              </div>

              {/* Payment Method */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Método de Pago *
                </label>
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value as PaymentMethod)}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                >
                  <option value="Efectivo">Efectivo</option>
                  <option value="Tarjeta">Tarjeta</option>
                  <option value="Transferencia">Transferencia</option>
                  <option value="QR">QR</option>
                </select>
              </div>

              {/* Payment Date */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Fecha de Pago *
                </label>
                <input
                  type="date"
                  value={payDate}
                  onChange={(e) => setPayDate(e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
                />
              </div>

              {/* Notes */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>
                  Notas (Opcional)
                </label>
                <textarea
                  placeholder="Notas adicionales sobre el pago..."
                  value={payNotes}
                  onChange={(e) => setPayNotes(e.target.value)}
                  className="w-full bg-input-background border border-border text-foreground"
                  style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '14px', minHeight: '80px', resize: 'vertical' }}
                />
              </div>

              {payError && (
                <div className="text-destructive" style={{ fontSize: '14px', marginTop: '8px' }}>
                  {payError}
                </div>
              )}

              <div className="flex items-center justify-end" style={{ gap: '12px', marginTop: '8px' }}>
                <button
                  onClick={() => { setShowPaymentModal(false); resetPaymentForm(); }}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  Cancelar
                </button>
                <button
                  onClick={handleRegisterPayment}
                  className="bg-success text-white hover:bg-success/90 transition-colors flex items-center"
                  style={{ gap: '8px', padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
                >
                  <DollarSign className="w-4 h-4" />
                  Confirmar Pago
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
