import { useState } from 'react';
import { Users, Plus, Eye, Edit, X, CheckCircle, Key, Shield, Search, Filter } from 'lucide-react';
import KPICard from './KPICard';
import Badge from './Badge';
import { toast } from 'sonner';

interface UsuariosProps {
  onNavigate: (module: string) => void;
  currentUserRole: UserRole;
}

type UserRole = 'Administrador' | 'Recepcionista' | 'Encargado de Inventario' | 'Gerencia';
type UserStatus = 'Activo' | 'Inactivo' | 'Bloqueado';

interface User {
  id: string;
  nombreCompleto: string;
  email: string;
  telefono: string;
  rol: UserRole;
  estado: UserStatus;
  ultimoAcceso: string;
  fechaCreacion: string;
}

const usersData: User[] = [
  { id: 'USR-001', nombreCompleto: 'Carlos Méndez', email: 'carlos.mendez@sunstay.com', telefono: '+591 70123456', rol: 'Administrador', estado: 'Activo', ultimoAcceso: '03/05/2026 09:30', fechaCreacion: '01/01/2026' },
  { id: 'USR-002', nombreCompleto: 'Ana García', email: 'ana.garcia@sunstay.com', telefono: '+591 71234567', rol: 'Recepcionista', estado: 'Activo', ultimoAcceso: '03/05/2026 08:15', fechaCreacion: '15/01/2026' },
  { id: 'USR-003', nombreCompleto: 'Pedro López', email: 'pedro.lopez@sunstay.com', telefono: '+591 72345678', rol: 'Encargado de Inventario', estado: 'Activo', ultimoAcceso: '02/05/2026 14:20', fechaCreacion: '01/02/2026' },
  { id: 'USR-004', nombreCompleto: 'María Rodríguez', email: 'maria.rodriguez@sunstay.com', telefono: '+591 73456789', rol: 'Gerencia', estado: 'Activo', ultimoAcceso: '03/05/2026 07:45', fechaCreacion: '10/01/2026' },
  { id: 'USR-005', nombreCompleto: 'Juan Pérez', email: 'juan.perez@sunstay.com', telefono: '+591 74567890', rol: 'Recepcionista', estado: 'Inactivo', ultimoAcceso: '25/04/2026 16:30', fechaCreacion: '20/02/2026' },
  { id: 'USR-006', nombreCompleto: 'Sofía Martínez', email: 'sofia.martinez@sunstay.com', telefono: '+591 75678901', rol: 'Recepcionista', estado: 'Bloqueado', ultimoAcceso: '20/04/2026 10:00', fechaCreacion: '05/03/2026' },
];

const rolePermissions: Record<UserRole, string[]> = {
  'Administrador': ['Dashboard', 'Reservas', 'Huéspedes', 'Habitaciones', 'Facturación', 'Inventario', 'Personal', 'Áreas Comunes', 'Reportes', 'Usuarios'],
  'Recepcionista': ['Dashboard', 'Reservas', 'Huéspedes', 'Habitaciones', 'Áreas Comunes'],
  'Encargado de Inventario': ['Dashboard', 'Inventario', 'Reportes'],
  'Gerencia': ['Dashboard', 'Reportes', 'Facturación', 'Personal'],
};

export default function Usuarios({ onNavigate, currentUserRole }: UsuariosProps) {
  const [users, setUsers] = useState<User[]>(usersData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<UserRole | 'Todos'>('Todos');
  const [filterStatus, setFilterStatus] = useState<UserStatus | 'Todos'>('Todos');
  const [showNewUserModal, setShowNewUserModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showPermissionsModal, setShowPermissionsModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // New User form state
  const [newNombre, setNewNombre] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newTelefono, setNewTelefono] = useState('');
  const [newRol, setNewRol] = useState<UserRole>('Recepcionista');
  const [newEstado, setNewEstado] = useState<UserStatus>('Activo');
  const [newPassword, setNewPassword] = useState('');
  const [newError, setNewError] = useState('');

  // Edit form state
  const [editNombre, setEditNombre] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editTelefono, setEditTelefono] = useState('');
  const [editRol, setEditRol] = useState<UserRole>('Recepcionista');
  const [editEstado, setEditEstado] = useState<UserStatus>('Activo');
  const [editError, setEditError] = useState('');

  // Check if current user is admin
  if (currentUserRole !== 'Administrador') {
    return (
      <div className="flex-1 flex items-center justify-center bg-background" style={{ padding: '32px' }}>
        <div className="bg-card border border-border text-center" style={{ padding: '48px', borderRadius: '12px', maxWidth: '500px' }}>
          <Shield className="w-16 h-16 text-destructive mx-auto" style={{ marginBottom: '16px' }} />
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Acceso Denegado</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px', marginBottom: '24px' }}>
            Solo los usuarios con rol de Administrador pueden acceder a la gestión de usuarios y roles.
          </p>
          <button
            onClick={() => onNavigate('dashboard')}
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '14px' }}
          >
            Volver al Dashboard
          </button>
        </div>
      </div>
    );
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.nombreCompleto.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'Todos' || user.rol === filterRole;
    const matchesStatus = filterStatus === 'Todos' || user.estado === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.estado === 'Activo').length;
  const inactiveUsers = users.filter(u => u.estado === 'Inactivo').length;
  const blockedUsers = users.filter(u => u.estado === 'Bloqueado').length;

  const hasActiveFilters = searchTerm !== '' || filterRole !== 'Todos' || filterStatus !== 'Todos';

  const validateNewUser = (): boolean => {
    if (!newNombre.trim()) {
      setNewError('El nombre completo es requerido');
      return false;
    }
    if (!newEmail.trim()) {
      setNewError('El email es requerido');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newEmail)) {
      setNewError('El email no es válido');
      return false;
    }
    const duplicateEmail = users.find(u => u.email.toLowerCase() === newEmail.toLowerCase().trim());
    if (duplicateEmail) {
      setNewError('Ya existe un usuario con este email');
      return false;
    }
    if (!newTelefono.trim()) {
      setNewError('El teléfono es requerido');
      return false;
    }
    if (!newPassword.trim() || newPassword.length < 6) {
      setNewError('La contraseña temporal debe tener al menos 6 caracteres');
      return false;
    }
    return true;
  };

  const handleCreateUser = () => {
    if (!validateNewUser()) return;

    const newUser: User = {
      id: `USR-${String(users.length + 1).padStart(3, '0')}`,
      nombreCompleto: newNombre.trim(),
      email: newEmail.trim(),
      telefono: newTelefono.trim(),
      rol: newRol,
      estado: newEstado,
      ultimoAcceso: '-',
      fechaCreacion: new Date().toLocaleDateString('es-BO'),
    };

    setUsers([...users, newUser]);
    toast.success(`Usuario ${newUser.nombreCompleto} creado exitosamente`);
    resetNewUserForm();
    setShowNewUserModal(false);
  };

  const resetNewUserForm = () => {
    setNewNombre('');
    setNewEmail('');
    setNewTelefono('');
    setNewRol('Recepcionista');
    setNewEstado('Activo');
    setNewPassword('');
    setNewError('');
  };

  const openEditModal = (user: User) => {
    setSelectedUser(user);
    setEditNombre(user.nombreCompleto);
    setEditEmail(user.email);
    setEditTelefono(user.telefono);
    setEditRol(user.rol);
    setEditEstado(user.estado);
    setEditError('');
    setShowEditModal(true);
  };

  const validateEditUser = (): boolean => {
    if (!editNombre.trim()) {
      setEditError('El nombre completo es requerido');
      return false;
    }
    if (!editEmail.trim()) {
      setEditError('El email es requerido');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(editEmail)) {
      setEditError('El email no es válido');
      return false;
    }
    const duplicateEmail = users.find(u => u.id !== selectedUser?.id && u.email.toLowerCase() === editEmail.toLowerCase().trim());
    if (duplicateEmail) {
      setEditError('Ya existe otro usuario con este email');
      return false;
    }
    if (!editTelefono.trim()) {
      setEditError('El teléfono es requerido');
      return false;
    }
    return true;
  };

  const handleEditUser = () => {
    if (!validateEditUser() || !selectedUser) return;

    setUsers(users.map(u => u.id === selectedUser.id ? {
      ...u,
      nombreCompleto: editNombre.trim(),
      email: editEmail.trim(),
      telefono: editTelefono.trim(),
      rol: editRol,
      estado: editEstado,
    } : u));

    toast.success(`Usuario ${editNombre} actualizado exitosamente`);
    setShowEditModal(false);
    setSelectedUser(null);
  };

  const handleDisableUser = (user: User) => {
    const newStatus: UserStatus = user.estado === 'Activo' ? 'Inactivo' : 'Activo';
    setUsers(users.map(u => u.id === user.id ? { ...u, estado: newStatus } : u));
    toast.success(`Usuario ${user.nombreCompleto} ${newStatus === 'Inactivo' ? 'deshabilitado' : 'activado'} exitosamente`);
  };

  const handleResetPassword = (user: User) => {
    toast.success(`Contraseña temporal enviada a ${user.email}`);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilterRole('Todos');
    setFilterStatus('Todos');
  };

  const openDetailModal = (user: User) => {
    setSelectedUser(user);
    setShowDetailModal(true);
  };

  return (
    <div className="flex-1 overflow-auto bg-background" style={{ padding: '32px' }}>
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap" style={{ marginBottom: '24px', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>Gestión de Usuarios y Roles</h2>
          <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
            Administra usuarios, roles y permisos del sistema
          </p>
        </div>
        <div className="flex items-center" style={{ gap: '8px' }}>
          <button
            onClick={() => setShowPermissionsModal(true)}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center"
            style={{ gap: '6px', padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
          >
            <Shield className="w-4 h-4" />
            Ver Permisos
          </button>
          <button
            onClick={() => setShowNewUserModal(true)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
            style={{ gap: '6px', padding: '10px 16px', borderRadius: '10px', fontSize: '14px' }}
          >
            <Plus className="w-4 h-4" />
            Nuevo Usuario
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4" style={{ gap: '20px', marginBottom: '32px' }}>
        <KPICard title="Total Usuarios" value={String(totalUsers)} icon={Users} variant="primary" />
        <KPICard title="Usuarios Activos" value={String(activeUsers)} icon={CheckCircle} variant="default" />
        <KPICard title="Usuarios Inactivos" value={String(inactiveUsers)} icon={X} variant="default" />
        <KPICard title="Usuarios Bloqueados" value={String(blockedUsers)} icon={Shield} variant="default" />
      </div>

      {/* Filters */}
      <div className="bg-card border border-border" style={{ padding: '20px', borderRadius: '12px', marginBottom: '24px' }}>
        <div className="grid grid-cols-3" style={{ gap: '16px', marginBottom: hasActiveFilters ? '16px' : '0' }}>
          {/* Search */}
          <div>
            <label className="text-muted-foreground" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>
              Buscar
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Nombre, email o ID..."
                className="w-full bg-background border border-input text-foreground"
                style={{ padding: '8px 8px 8px 36px', borderRadius: '8px', fontSize: '14px' }}
              />
            </div>
          </div>

          {/* Filter by Role */}
          <div>
            <label className="text-muted-foreground" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>
              Filtrar por Rol
            </label>
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value as UserRole | 'Todos')}
              className="w-full bg-background border border-input text-foreground"
              style={{ padding: '8px', borderRadius: '8px', fontSize: '14px' }}
            >
              <option value="Todos">Todos los Roles</option>
              <option value="Administrador">Administrador</option>
              <option value="Recepcionista">Recepcionista</option>
              <option value="Encargado de Inventario">Encargado de Inventario</option>
              <option value="Gerencia">Gerencia</option>
            </select>
          </div>

          {/* Filter by Status */}
          <div>
            <label className="text-muted-foreground" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>
              Filtrar por Estado
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as UserStatus | 'Todos')}
              className="w-full bg-background border border-input text-foreground"
              style={{ padding: '8px', borderRadius: '8px', fontSize: '14px' }}
            >
              <option value="Todos">Todos los Estados</option>
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
              <option value="Bloqueado">Bloqueado</option>
            </select>
          </div>
        </div>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-primary hover:text-primary/80 transition-colors flex items-center"
            style={{ gap: '4px', fontSize: '13px' }}
          >
            <X className="w-3 h-3" />
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Users Table */}
      <div className="bg-card border border-border" style={{ padding: '24px', borderRadius: '12px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '20px' }}>
          Usuarios del Sistema ({filteredUsers.length})
        </h3>

        {filteredUsers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>ID</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>Nombre</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>Email</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>Rol</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>Estado</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>Último Acceso</th>
                  <th className="text-left text-muted-foreground" style={{ padding: '12px 16px', fontSize: '12px', fontWeight: 500 }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500 }}>{user.id}</td>
                    <td style={{ padding: '16px', fontSize: '14px' }}>{user.nombreCompleto}</td>
                    <td style={{ padding: '16px', fontSize: '14px' }} className="text-muted-foreground">{user.email}</td>
                    <td style={{ padding: '16px' }}>
                      <Badge variant={user.rol === 'Administrador' ? 'error' : 'default'}>
                        {user.rol}
                      </Badge>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <Badge variant={user.estado === 'Activo' ? 'success' : user.estado === 'Bloqueado' ? 'error' : 'warning'}>
                        {user.estado}
                      </Badge>
                    </td>
                    <td style={{ padding: '16px', fontSize: '13px' }} className="text-muted-foreground">{user.ultimoAcceso}</td>
                    <td style={{ padding: '16px' }}>
                      <div className="flex items-center" style={{ gap: '8px' }}>
                        <button
                          onClick={() => openDetailModal(user)}
                          className="text-muted-foreground hover:text-primary transition-colors"
                          title="Ver detalles"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openEditModal(user)}
                          className="text-muted-foreground hover:text-accent transition-colors"
                          title="Editar usuario"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDisableUser(user)}
                          className={`${user.estado === 'Activo' ? 'text-muted-foreground hover:text-destructive' : 'text-muted-foreground hover:text-success'} transition-colors`}
                          title={user.estado === 'Activo' ? 'Deshabilitar' : 'Activar'}
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleResetPassword(user)}
                          className="text-muted-foreground hover:text-warning transition-colors"
                          title="Resetear contraseña"
                        >
                          <Key className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center" style={{ padding: '48px 24px' }}>
            <Users className="w-16 h-16 text-muted-foreground mx-auto" style={{ marginBottom: '16px' }} />
            <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>
              {hasActiveFilters ? 'No se encontraron usuarios' : 'No hay usuarios registrados'}
            </h3>
            <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
              {hasActiveFilters ? 'Intenta ajustar los filtros de búsqueda' : 'Crea el primer usuario para comenzar'}
            </p>
          </div>
        )}
      </div>

      {/* New User Modal */}
      {showNewUserModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50, padding: '20px' }}>
          <div className="bg-card border border-border w-full" style={{ maxWidth: '600px', borderRadius: '16px', maxHeight: '90vh', overflow: 'auto' }}>
            <div className="border-b border-border" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 500 }}>Nuevo Usuario</h3>
              <p className="text-muted-foreground" style={{ fontSize: '13px', marginTop: '4px' }}>
                Crea un nuevo usuario del sistema
              </p>
            </div>

            <div style={{ padding: '24px' }}>
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                {/* Full Name */}
                <div style={{ gridColumn: 'span 2' }}>
                  <label className="text-muted-foreground" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    value={newNombre}
                    onChange={(e) => setNewNombre(e.target.value)}
                    placeholder="Juan Pérez García"
                    className="w-full bg-background border border-input text-foreground"
                    style={{ padding: '10px 12px', borderRadius: '8px', fontSize: '14px' }}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="text-muted-foreground" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="usuario@sunstay.com"
                    className="w-full bg-background border border-input text-foreground"
                    style={{ padding: '10px 12px', borderRadius: '8px', fontSize: '14px' }}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="text-muted-foreground" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    value={newTelefono}
                    onChange={(e) => setNewTelefono(e.target.value)}
                    placeholder="+591 70123456"
                    className="w-full bg-background border border-input text-foreground"
                    style={{ padding: '10px 12px', borderRadius: '8px', fontSize: '14px' }}
                  />
                </div>

                {/* Role */}
                <div>
                  <label className="text-muted-foreground" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>
                    Rol *
                  </label>
                  <select
                    value={newRol}
                    onChange={(e) => setNewRol(e.target.value as UserRole)}
                    className="w-full bg-background border border-input text-foreground"
                    style={{ padding: '10px 12px', borderRadius: '8px', fontSize: '14px' }}
                  >
                    <option value="Recepcionista">Recepcionista</option>
                    <option value="Encargado de Inventario">Encargado de Inventario</option>
                    <option value="Gerencia">Gerencia</option>
                    <option value="Administrador">Administrador</option>
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="text-muted-foreground" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>
                    Estado *
                  </label>
                  <select
                    value={newEstado}
                    onChange={(e) => setNewEstado(e.target.value as UserStatus)}
                    className="w-full bg-background border border-input text-foreground"
                    style={{ padding: '10px 12px', borderRadius: '8px', fontSize: '14px' }}
                  >
                    <option value="Activo">Activo</option>
                    <option value="Inactivo">Inactivo</option>
                  </select>
                </div>

                {/* Temporary Password */}
                <div style={{ gridColumn: 'span 2' }}>
                  <label className="text-muted-foreground" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>
                    Contraseña Temporal *
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full bg-background border border-input text-foreground"
                    style={{ padding: '10px 12px', borderRadius: '8px', fontSize: '14px' }}
                  />
                  <p className="text-muted-foreground" style={{ fontSize: '11px', marginTop: '4px' }}>
                    El usuario deberá cambiar esta contraseña en su primer acceso
                  </p>
                </div>
              </div>

              {newError && (
                <div className="bg-destructive/10 border border-destructive text-destructive" style={{ padding: '12px', borderRadius: '8px', marginTop: '16px' }}>
                  <p style={{ fontSize: '13px' }}>{newError}</p>
                </div>
              )}
            </div>

            <div className="border-t border-border flex items-center justify-end" style={{ padding: '16px 24px', gap: '8px' }}>
              <button
                onClick={() => {
                  setShowNewUserModal(false);
                  resetNewUserForm();
                }}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}
              >
                Cancelar
              </button>
              <button
                onClick={handleCreateUser}
                className="bg-success text-white hover:bg-success/90 transition-colors flex items-center"
                style={{ gap: '6px', padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}
              >
                <CheckCircle className="w-4 h-4" />
                Crear Usuario
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50, padding: '20px' }}>
          <div className="bg-card border border-border w-full" style={{ maxWidth: '600px', borderRadius: '16px', maxHeight: '90vh', overflow: 'auto' }}>
            <div className="border-b border-border" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 500 }}>Editar Usuario</h3>
              <p className="text-muted-foreground" style={{ fontSize: '13px', marginTop: '4px' }}>
                {selectedUser.id} - {selectedUser.nombreCompleto}
              </p>
            </div>

            <div style={{ padding: '24px' }}>
              <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                {/* Full Name */}
                <div style={{ gridColumn: 'span 2' }}>
                  <label className="text-muted-foreground" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    value={editNombre}
                    onChange={(e) => setEditNombre(e.target.value)}
                    className="w-full bg-background border border-input text-foreground"
                    style={{ padding: '10px 12px', borderRadius: '8px', fontSize: '14px' }}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="text-muted-foreground" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full bg-background border border-input text-foreground"
                    style={{ padding: '10px 12px', borderRadius: '8px', fontSize: '14px' }}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="text-muted-foreground" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    value={editTelefono}
                    onChange={(e) => setEditTelefono(e.target.value)}
                    className="w-full bg-background border border-input text-foreground"
                    style={{ padding: '10px 12px', borderRadius: '8px', fontSize: '14px' }}
                  />
                </div>

                {/* Role */}
                <div>
                  <label className="text-muted-foreground" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>
                    Rol *
                  </label>
                  <select
                    value={editRol}
                    onChange={(e) => setEditRol(e.target.value as UserRole)}
                    className="w-full bg-background border border-input text-foreground"
                    style={{ padding: '10px 12px', borderRadius: '8px', fontSize: '14px' }}
                  >
                    <option value="Recepcionista">Recepcionista</option>
                    <option value="Encargado de Inventario">Encargado de Inventario</option>
                    <option value="Gerencia">Gerencia</option>
                    <option value="Administrador">Administrador</option>
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="text-muted-foreground" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>
                    Estado *
                  </label>
                  <select
                    value={editEstado}
                    onChange={(e) => setEditEstado(e.target.value as UserStatus)}
                    className="w-full bg-background border border-input text-foreground"
                    style={{ padding: '10px 12px', borderRadius: '8px', fontSize: '14px' }}
                  >
                    <option value="Activo">Activo</option>
                    <option value="Inactivo">Inactivo</option>
                    <option value="Bloqueado">Bloqueado</option>
                  </select>
                </div>
              </div>

              {editError && (
                <div className="bg-destructive/10 border border-destructive text-destructive" style={{ padding: '12px', borderRadius: '8px', marginTop: '16px' }}>
                  <p style={{ fontSize: '13px' }}>{editError}</p>
                </div>
              )}
            </div>

            <div className="border-t border-border flex items-center justify-end" style={{ padding: '16px 24px', gap: '8px' }}>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedUser(null);
                }}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}
              >
                Cancelar
              </button>
              <button
                onClick={handleEditUser}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center"
                style={{ gap: '6px', padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}
              >
                <CheckCircle className="w-4 h-4" />
                Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50, padding: '20px' }}>
          <div className="bg-card border border-border w-full" style={{ maxWidth: '600px', borderRadius: '16px' }}>
            <div className="border-b border-border" style={{ padding: '24px' }}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: 500 }}>Detalles del Usuario</h3>
                  <p className="text-muted-foreground" style={{ fontSize: '13px', marginTop: '4px' }}>
                    {selectedUser.id}
                  </p>
                </div>
                <Badge variant={selectedUser.estado === 'Activo' ? 'success' : selectedUser.estado === 'Bloqueado' ? 'error' : 'warning'}>
                  {selectedUser.estado}
                </Badge>
              </div>
            </div>

            <div style={{ padding: '24px' }}>
              {/* User Info */}
              <div className="bg-muted/30 border border-border" style={{ padding: '16px', borderRadius: '8px', marginBottom: '20px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '12px' }}>{selectedUser.nombreCompleto}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div className="flex items-center" style={{ gap: '8px' }}>
                    <span className="text-muted-foreground" style={{ fontSize: '13px', minWidth: '80px' }}>Email:</span>
                    <span style={{ fontSize: '13px' }}>{selectedUser.email}</span>
                  </div>
                  <div className="flex items-center" style={{ gap: '8px' }}>
                    <span className="text-muted-foreground" style={{ fontSize: '13px', minWidth: '80px' }}>Teléfono:</span>
                    <span style={{ fontSize: '13px' }}>{selectedUser.telefono}</span>
                  </div>
                </div>
              </div>

              {/* Role and Permissions */}
              <div className="grid grid-cols-2" style={{ gap: '16px', marginBottom: '20px' }}>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '6px' }}>Rol</p>
                  <Badge variant={selectedUser.rol === 'Administrador' ? 'error' : 'default'}>
                    {selectedUser.rol}
                  </Badge>
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: '12px', marginBottom: '6px' }}>Fecha de Creación</p>
                  <p style={{ fontSize: '14px' }}>{selectedUser.fechaCreacion}</p>
                </div>
              </div>

              {/* Access Info */}
              <div className="bg-muted/30" style={{ padding: '12px 16px', borderRadius: '8px' }}>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground" style={{ fontSize: '13px' }}>Último Acceso</span>
                  <span style={{ fontSize: '13px', fontWeight: 500 }}>{selectedUser.ultimoAcceso}</span>
                </div>
              </div>

              {/* Permissions */}
              <div style={{ marginTop: '20px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }}>Módulos Permitidos</h4>
                <div className="flex flex-wrap" style={{ gap: '8px' }}>
                  {rolePermissions[selectedUser.rol].map((module) => (
                    <Badge key={module} variant="default">
                      {module}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-border flex items-center justify-end" style={{ padding: '16px 24px' }}>
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  setSelectedUser(null);
                }}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Permissions Modal */}
      {showPermissionsModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 50, padding: '20px' }}>
          <div className="bg-card border border-border w-full" style={{ maxWidth: '800px', borderRadius: '16px', maxHeight: '90vh', overflow: 'auto' }}>
            <div className="border-b border-border" style={{ padding: '24px' }}>
              <div className="flex items-center" style={{ gap: '8px' }}>
                <Shield className="w-5 h-5 text-primary" />
                <h3 style={{ fontSize: '18px', fontWeight: 500 }}>Permisos por Rol</h3>
              </div>
              <p className="text-muted-foreground" style={{ fontSize: '13px', marginTop: '4px' }}>
                Acceso a módulos según el rol del usuario
              </p>
            </div>

            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {(Object.entries(rolePermissions) as [UserRole, string[]][]).map(([role, modules]) => (
                  <div key={role} className="bg-muted/30 border border-border" style={{ padding: '20px', borderRadius: '12px' }}>
                    <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
                      <h4 style={{ fontSize: '16px', fontWeight: 500 }}>{role}</h4>
                      <Badge variant={role === 'Administrador' ? 'error' : 'default'}>
                        {modules.length} módulos
                      </Badge>
                    </div>
                    <div className="flex flex-wrap" style={{ gap: '8px' }}>
                      {modules.map((module) => (
                        <Badge key={module} variant="success">
                          <CheckCircle className="w-3 h-3" style={{ marginRight: '4px' }} />
                          {module}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border flex items-center justify-end" style={{ padding: '16px 24px' }}>
              <button
                onClick={() => setShowPermissionsModal(false)}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
