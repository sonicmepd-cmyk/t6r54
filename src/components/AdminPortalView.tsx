import React, { useState, useMemo } from 'react';
import { ChurchRequest, FormType, RequestStatus, SanctuaryPhoto } from '../types';
import { ChurchLogo } from './ChurchLogo';

interface AdminPortalViewProps {
  requests: ChurchRequest[];
  onUpdateRequestStatus: (id: string, newStatus: RequestStatus) => void;
  onAddRequest: (request: ChurchRequest) => void;
  onDeleteRequest: (id: string) => void;
  onLogout?: () => void;
  photos?: SanctuaryPhoto[];
  onAddPhoto?: (photo: SanctuaryPhoto) => void;
  onDeletePhoto?: (id: string) => void;
}

export const AdminPortalView: React.FC<AdminPortalViewProps> = ({
  requests,
  onUpdateRequestStatus,
  onAddRequest,
  onDeleteRequest,
  onLogout,
  photos = [],
  onAddPhoto,
  onDeletePhoto,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFormType, setSelectedFormType] = useState<string>('Todos');
  const [selectedStatus, setSelectedStatus] = useState<string>('Todos');
  const [dateRange, setDateRange] = useState<string>('Últimos 30 Días');
  const [activeTab, setActiveTab] = useState<'Forms' | 'Dashboard' | 'Ministry Team' | 'Financials' | 'Gallery'>('Forms');
  
  // Modal states
  const [viewingRequest, setViewingRequest] = useState<ChurchRequest | null>(null);
  const [showNewEntryModal, setShowNewEntryModal] = useState(false);

  // Photo modal state
  const [showAddPhotoModal, setShowAddPhotoModal] = useState(false);
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoSubtitle, setPhotoSubtitle] = useState('');
  const [photoCategory, setPhotoCategory] = useState('Celebración');
  const [photoImageUrl, setPhotoImageUrl] = useState('');
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState('');

  const handlePhotoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPhotoPreviewUrl(result);
        setPhotoImageUrl(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSavePhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoTitle || !photoImageUrl) return;

    if (onAddPhoto) {
      onAddPhoto({
        id: `photo-${Date.now()}`,
        title: photoTitle,
        subtitle: photoSubtitle || 'Fotografía de la congregación TRF',
        imageUrl: photoPreviewUrl || photoImageUrl,
        category: photoCategory,
        date: 'Reciente',
      });
    }

    setShowAddPhotoModal(false);
    setPhotoTitle('');
    setPhotoSubtitle('');
    setPhotoImageUrl('');
    setPhotoPreviewUrl('');
  };

  // New entry state
  const [newMemberName, setNewMemberName] = useState('');
  const [newFormType, setNewFormType] = useState<FormType>('Membresía');
  const [newPhone, setNewPhone] = useState('');
  const [newMessage, setNewMessage] = useState('');

  // Filter requests
  const filteredRequests = useMemo(() => {
    return requests.filter((req) => {
      const matchesSearch =
        req.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.formType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.messageOrPrayer.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesFormType =
        selectedFormType === 'Todos' || req.formType === selectedFormType;

      const matchesStatus =
        selectedStatus === 'Todos' || req.status === selectedStatus;

      return matchesSearch && matchesFormType && matchesStatus;
    });
  }, [requests, searchTerm, selectedFormType, selectedStatus]);

  // Compute stat metrics dynamically from real requests
  const totalCount = requests.length;
  const newRequestsCount = requests.filter((r) => r.status === 'Nuevo').length;
  const inProgressCount = requests.filter((r) => r.status === 'En Proceso').length;
  const attendedCount = requests.filter((r) => r.status === 'Atendido').length;
  const responseRate = totalCount > 0 ? Math.round((attendedCount / totalCount) * 100) : 100;

  // CSV Export handler in Spanish
  const handleExportCSV = () => {
    if (filteredRequests.length === 0) {
      alert('No hay solicitudes registradas para exportar.');
      return;
    }
    const headers = ['ID Registro', 'Nombre del Miembro', 'Tipo de Formulario', 'Teléfono', 'Email', 'Estado', 'Fecha de Recepción', 'Mensaje/Oración'];
    const rows = filteredRequests.map(r => [
      r.id,
      `"${r.memberName}"`,
      `"${r.formType}"`,
      `"${r.phone || ''}"`,
      `"${r.email || ''}"`,
      r.status,
      `"${r.dateReceived}"`,
      `"${(r.messageOrPrayer || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Reporte_TRF_Solicitudes_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Print/PDF Export
  const handleExportPDF = () => {
    window.print();
  };

  const handleCreateNewEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName) return;

    const newId = `#TRF-${Math.floor(8825 + Math.random() * 100)}`;
    const now = new Date();

    const newReq: ChurchRequest = {
      id: newId,
      memberName: newMemberName,
      phone: newPhone || '+595 981 000 000',
      formType: newFormType,
      dateReceived: `${now.getDate()} Oct, ${now.getFullYear()} | ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`,
      rawDate: now,
      status: 'Nuevo',
      messageOrPrayer: newMessage || 'Registro manual creado por el equipo pastoral.',
      isUrgent: false
    };

    onAddRequest(newReq);
    setShowNewEntryModal(false);
    setNewMemberName('');
    setNewPhone('');
    setNewMessage('');
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[800px] bg-slate-50/70 rounded-2xl overflow-hidden border border-slate-200 shadow-xl pb-20 lg:pb-0">
      
      {/* Sidebar Navigation in Spanish */}
      <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 p-5 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          
          {/* Admin Header */}
          <div className="flex items-center gap-3">
            <ChurchLogo size="md" />
            <div>
              <h3 className="font-extrabold text-[#0d2c4d] text-base leading-tight">Portal Admin</h3>
              <p className="text-xs text-slate-500 font-medium">Iglesia T.R.F. • Pdte. Franco</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab('Dashboard')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'Dashboard'
                  ? 'bg-[#0d2c4d] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span className="material-symbols-outlined text-xl">grid_view</span>
              <span>Panel General</span>
            </button>

            <button
              onClick={() => setActiveTab('Forms')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'Forms'
                  ? 'bg-[#0d2c4d] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span className="material-symbols-outlined text-xl">description</span>
              <span className="flex-1 text-left">Solicitudes</span>
              <span className="bg-amber-400 text-[#0d2c4d] text-xs font-bold px-2 py-0.5 rounded-full">
                {requests.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('Ministry Team')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'Ministry Team'
                  ? 'bg-[#0d2c4d] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span className="material-symbols-outlined text-xl">group</span>
              <span>Equipo Ministerial</span>
            </button>

            <button
              onClick={() => setActiveTab('Financials')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'Financials'
                  ? 'bg-[#0d2c4d] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span className="material-symbols-outlined text-xl">payments</span>
              <span>Finanzas y Ofrendas</span>
            </button>

            <button
              onClick={() => setActiveTab('Gallery')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'Gallery'
                  ? 'bg-[#0d2c4d] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span className="material-symbols-outlined text-xl">photo_library</span>
              <span className="flex-1 text-left">Galería del Templo</span>
              {photos && photos.length > 0 && (
                <span className="bg-amber-400 text-[#0d2c4d] text-xs font-bold px-2 py-0.5 rounded-full">
                  {photos.length}
                </span>
              )}
            </button>
          </nav>
        </div>

        {/* User Profile & Logout at Bottom of Sidebar */}
        <div className="pt-6 border-t border-slate-200 mt-6 space-y-3">
          <div className="flex items-center justify-between p-3 bg-slate-100/80 rounded-xl">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-[#0d2c4d] text-amber-300 flex items-center justify-center font-bold text-xs shrink-0">
                TRF
              </div>
              <div className="overflow-hidden">
                <p className="font-bold text-[#0d2c4d] text-xs truncate">Administración</p>
                <p className="text-[10px] text-slate-500 truncate">Pastoral / Secretaría</p>
              </div>
            </div>

            {onLogout && (
              <button
                onClick={onLogout}
                className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                title="Cerrar Sesión"
              >
                <span className="material-symbols-outlined text-lg">logout</span>
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Admin Content Area */}
      <main className="flex-1 p-5 sm:p-8 space-y-6 overflow-y-auto">
        
        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0d2c4d]">Gestión de Solicitudes y Formularios</h2>
            <p className="text-xs text-slate-500">Panel administrativo en tiempo real de la Iglesia T.R.F.</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
                search
              </span>
              <input
                type="text"
                placeholder="Buscar por nombre, ID o contenido..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-[#0d2c4d]"
              />
            </div>

            {onLogout && (
              <button
                onClick={onLogout}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-bold hover:bg-red-100 transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">logout</span>
                <span className="hidden sm:inline">Cerrar Sesión</span>
              </button>
            )}
          </div>
        </div>

        {/* 4 Stat Cards in Spanish */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Total Solicitudes */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-500">Total Solicitudes</p>
              <p className="text-2xl font-extrabold text-[#0d2c4d] mt-1">{totalCount}</p>
              <span className="inline-block text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full mt-2">
                En Registro
              </span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0d2c4d] flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">description</span>
            </div>
          </div>

          {/* Card 2: Nuevas Peticiones */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-500">Nuevas Peticiones</p>
              <p className="text-2xl font-extrabold text-[#0d2c4d] mt-1">{newRequestsCount}</p>
              <span className="inline-block text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full mt-2">
                Pendientes
              </span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">new_releases</span>
            </div>
          </div>

          {/* Card 3: En Proceso */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-500">En Seguimiento</p>
              <p className="text-2xl font-extrabold text-[#0d2c4d] mt-1">{inProgressCount}</p>
              <span className="inline-block text-[11px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full mt-2">
                Pastoral
              </span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">sync</span>
            </div>
          </div>

          {/* Card 4: Solicitudes Atendidas */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-500">Atendidas</p>
              <p className="text-2xl font-extrabold text-[#0d2c4d] mt-1">{attendedCount}</p>
              <span className="inline-block text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full mt-2">
                {responseRate}% Tasa
              </span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">check_circle</span>
            </div>
          </div>

        </div>

        {/* Action Controls & Filters Bar in Spanish */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
          
          <div className="flex flex-wrap items-center gap-2">
            {/* Rango de Fechas */}
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <option value="Últimos 30 Días">Últimos 30 Días</option>
              <option value="Últimos 7 Días">Últimos 7 Días</option>
              <option value="Este Mes">Este Mes</option>
            </select>

            {/* Tipo de Formulario Filter */}
            <select
              value={selectedFormType}
              onChange={(e) => setSelectedFormType(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <option value="Todos">Tipo de Formulario (Todos)</option>
              <option value="Petición de Oración">Petición de Oración</option>
              <option value="Inscripción a Eventos">Inscripción a Eventos</option>
              <option value="Contacto">Contacto / Consejería</option>
              <option value="Solicitud de Bautismo">Solicitud de Bautismo</option>
              <option value="Membresía">Membresía</option>
              <option value="Voluntariado">Voluntariado</option>
              <option value="Escuela Ministerial">Escuela Ministerial</option>
            </select>

            {/* Estado Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <option value="Todos">Estado (Todos)</option>
              <option value="Nuevo">Nuevo</option>
              <option value="En Proceso">En Proceso</option>
              <option value="Atendido">Atendido</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-50 text-[#0d2c4d] border border-blue-200 rounded-xl text-xs font-bold hover:bg-blue-100 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">download</span>
              <span>Exportar Excel</span>
            </button>

            <button
              onClick={() => setShowNewEntryModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#0d2c4d] text-white rounded-xl text-xs font-bold hover:bg-[#183d66] transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">add</span>
              <span>Nuevo Registro Manual</span>
            </button>
          </div>

        </div>

        {/* Requests Table in Spanish */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-4">Código ID</th>
                  <th className="py-3.5 px-4">Nombre del Miembro</th>
                  <th className="py-3.5 px-4">Tipo de Formulario</th>
                  <th className="py-3.5 px-4">Fecha de Recepción</th>
                  <th className="py-3.5 px-4">Estado</th>
                  <th className="py-3.5 px-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
                {filteredRequests.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 px-4">
                      <div className="max-w-md mx-auto text-center space-y-3">
                        <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                          <span className="material-symbols-outlined text-2xl">inbox</span>
                        </div>
                        <h4 className="text-base font-bold text-[#0d2c4d]">No hay solicitudes registradas aún</h4>
                        <p className="text-xs text-slate-500">
                          Las peticiones de oración, inscripciones a eventos y formularios enviados por los miembros de la congregación aparecerán aquí en tiempo real.
                        </p>
                        <button
                          onClick={() => setShowNewEntryModal(true)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0d2c4d] text-white rounded-xl text-xs font-bold hover:bg-[#183d66] transition-all cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-sm">add</span>
                          <span>Crear Primer Registro Manual</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredRequests.map((req) => {
                    const initials = req.memberName
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')
                      .toUpperCase();

                    return (
                      <tr key={req.id} className="hover:bg-slate-50/80 transition-colors">
                        
                        {/* ID */}
                        <td className="py-4 px-4 font-bold text-[#0d2c4d] font-mono">
                          {req.id}
                        </td>

                        {/* Miembro */}
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-blue-100 text-[#0d2c4d] flex items-center justify-center font-bold text-[10px] shrink-0">
                              {initials}
                            </div>
                            <span className="font-semibold text-slate-900">{req.memberName}</span>
                          </div>
                        </td>

                        {/* Tipo */}
                        <td className="py-4 px-4 text-slate-600">
                          {req.formType}
                          {req.eventName && (
                            <span className="block text-[10px] text-slate-400 font-normal">
                              {req.eventName} ({req.attendeesCount} pers.)
                            </span>
                          )}
                        </td>

                        {/* Fecha */}
                        <td className="py-4 px-4 text-slate-500 font-mono text-[11px]">
                          {req.dateReceived}
                        </td>

                        {/* Estado Tag */}
                        <td className="py-4 px-4">
                          {req.status === 'Nuevo' && (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800">
                              Nuevo
                            </span>
                          )}
                          {req.status === 'En Proceso' && (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                              En Proceso
                            </span>
                          )}
                          {req.status === 'Atendido' && (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                              Atendido
                            </span>
                          )}
                        </td>

                        {/* Acciones */}
                        <td className="py-4 px-4 text-right">
                          <button
                            onClick={() => setViewingRequest(req)}
                            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                            title="Ver Detalle"
                          >
                            <span className="material-symbols-outlined text-lg">more_vert</span>
                          </button>
                        </td>

                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="p-4 bg-slate-50/50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>Mostrando {filteredRequests.length} de {totalCount} resultados</p>
          </div>
        </div>

        {/* Bottom Export Actions in Spanish */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          
          {/* Exportar a Excel */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">table_chart</span>
              </div>
              <div>
                <h4 className="font-bold text-[#0d2c4d]">Exportar a Excel (CSV)</h4>
                <p className="text-xs text-slate-500">Genera un reporte completo con los registros actuales.</p>
              </div>
            </div>
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-emerald-700 hover:bg-emerald-50 transition-all cursor-pointer shrink-0"
            >
              Descargar
            </button>
          </div>

          {/* Exportar a PDF / Imprimir */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">picture_as_pdf</span>
              </div>
              <div>
                <h4 className="font-bold text-[#0d2c4d]">Imprimir / Exportar PDF</h4>
                <p className="text-xs text-slate-500">Imprime el informe oficial formateado para la pastoral.</p>
              </div>
            </div>
            <button
              onClick={handleExportPDF}
              className="px-4 py-2 border border-red-200 rounded-xl text-xs font-bold text-red-700 hover:bg-red-50 transition-all cursor-pointer shrink-0"
            >
              Imprimir
            </button>
          </div>

        </div>

        {/* Gallery Tab View */}
        {activeTab === 'Gallery' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div>
                <h3 className="text-xl font-bold text-[#0d2c4d]">Gestión de Galería del Templo</h3>
                <p className="text-xs text-slate-500">Agrega, administra o elimina fotografías de las celebraciones y actividades ministeriales</p>
              </div>

              <button
                onClick={() => setShowAddPhotoModal(true)}
                className="bg-[#0d2c4d] hover:bg-[#183d66] text-amber-400 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow flex items-center gap-2 cursor-pointer w-fit"
              >
                <span className="material-symbols-outlined text-lg">add_a_photo</span>
                <span>Subir / Agregar Foto</span>
              </button>
            </div>

            {photos && photos.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {photos.map((photo) => (
                  <div key={photo.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm flex flex-col justify-between">
                    <div className="relative h-48 bg-slate-100">
                      <img src={photo.imageUrl} alt={photo.title} className="w-full h-full object-cover" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-amber-500 text-[#0d2c4d] font-extrabold text-[11px] shadow">
                        {photo.category}
                      </span>
                    </div>
                    
                    <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-[#0d2c4d] text-sm line-clamp-1">{photo.title}</h4>
                        <p className="text-xs text-slate-500 line-clamp-2 mt-1">{photo.subtitle}</p>
                        <p className="text-[10px] text-blue-600 font-semibold mt-2">{photo.date || 'Celebración TRF'}</p>
                      </div>

                      {onDeletePhoto && (
                        <div className="pt-3 border-t border-slate-100 flex justify-end">
                          <button
                            onClick={() => {
                              if (confirm(`¿Deseas eliminar la foto "${photo.title}" de la galería?`)) {
                                onDeletePhoto(photo.id);
                              }
                            }}
                            className="text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-base">delete</span>
                            <span>Eliminar</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 space-y-3">
                <span className="material-symbols-outlined text-4xl text-slate-300">photo_library</span>
                <p className="text-slate-500 font-medium text-sm">No hay fotografías en la galería.</p>
              </div>
            )}
          </div>
        )}

      </main>

      {/* View/Edit Request Modal in Spanish */}
      {viewingRequest && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start border-b border-slate-200 pb-3">
              <div>
                <span className="text-xs font-bold text-amber-600 font-mono">{viewingRequest.id}</span>
                <h3 className="text-xl font-bold text-[#0d2c4d]">{viewingRequest.memberName}</h3>
              </div>
              <button
                onClick={() => setViewingRequest(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                <p><strong>Tipo de Formulario:</strong> {viewingRequest.formType}</p>
                <p><strong>Fecha:</strong> {viewingRequest.dateReceived}</p>
                <p><strong>Teléfono:</strong> {viewingRequest.phone || 'N/A'}</p>
                <p><strong>Email:</strong> {viewingRequest.email || 'N/A'}</p>
                <p><strong>Ciudad:</strong> {viewingRequest.city || 'N/A'}</p>
                <p><strong>Estado Actual:</strong> <span className="font-bold text-[#0d2c4d]">{viewingRequest.status}</span></p>
              </div>

              <div>
                <p className="font-bold text-[#0d2c4d] mb-1">Detalle / Mensaje:</p>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 italic text-slate-800">
                  "{viewingRequest.messageOrPrayer}"
                </div>
              </div>

              {/* Status Selector */}
              <div>
                <p className="font-bold text-[#0d2c4d] mb-1">Cambiar Estado:</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      onUpdateRequestStatus(viewingRequest.id, 'Nuevo');
                      setViewingRequest({ ...viewingRequest, status: 'Nuevo' });
                    }}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      viewingRequest.status === 'Nuevo'
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-slate-600 border-slate-300'
                    }`}
                  >
                    Nuevo
                  </button>

                  <button
                    onClick={() => {
                      onUpdateRequestStatus(viewingRequest.id, 'En Proceso');
                      setViewingRequest({ ...viewingRequest, status: 'En Proceso' });
                    }}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      viewingRequest.status === 'En Proceso'
                        ? 'bg-amber-500 text-white border-amber-500'
                        : 'bg-white text-slate-600 border-slate-300'
                    }`}
                  >
                    En Proceso
                  </button>

                  <button
                    onClick={() => {
                      onUpdateRequestStatus(viewingRequest.id, 'Atendido');
                      setViewingRequest({ ...viewingRequest, status: 'Atendido' });
                    }}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      viewingRequest.status === 'Atendido'
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white text-slate-600 border-slate-300'
                    }`}
                  >
                    Atendido
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
              <button
                onClick={() => {
                  onDeleteRequest(viewingRequest.id);
                  setViewingRequest(null);
                }}
                className="text-red-600 hover:text-red-800 text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">delete</span>
                Eliminar Registro
              </button>

              <button
                onClick={() => setViewingRequest(null)}
                className="bg-[#0d2c4d] text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Entry Modal in Spanish */}
      {showNewEntryModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleCreateNewEntry} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <h3 className="text-lg font-bold text-[#0d2c4d]">Crear Registro Manual</h3>
              <button
                type="button"
                onClick={() => setShowNewEntryModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#0d2c4d] mb-1">Nombre del Miembro</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Carlos Benítez"
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0d2c4d] mb-1">Tipo de Formulario</label>
                <select
                  value={newFormType}
                  onChange={(e) => setNewFormType(e.target.value as FormType)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs cursor-pointer"
                >
                  <option value="Membresía">Membresía</option>
                  <option value="Solicitud de Bautismo">Solicitud de Bautismo</option>
                  <option value="Voluntariado">Voluntariado</option>
                  <option value="Escuela Ministerial">Escuela Ministerial</option>
                  <option value="Petición de Oración">Petición de Oración</option>
                  <option value="Inscripción a Eventos">Inscripción a Eventos</option>
                  <option value="Contacto">Contacto</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0d2c4d] mb-1">Teléfono / WhatsApp</label>
                <input
                  type="text"
                  placeholder="+595 981 123 456"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0d2c4d] mb-1">Observaciones / Nota</label>
                <textarea
                  rows={3}
                  placeholder="Detalle o nota interna..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-xl text-xs"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowNewEntryModal(false)}
                className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#0d2c4d] text-white rounded-xl text-xs font-bold hover:bg-[#183d66] cursor-pointer"
              >
                Guardar Registro
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Upload/Add Photo Modal for Admin */}
      {showAddPhotoModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleSavePhoto} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2 text-[#0d2c4d]">
                <span className="material-symbols-outlined text-amber-500 text-2xl">add_a_photo</span>
                <h3 className="text-lg font-bold">Agregar Foto a la Galería</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddPhotoModal(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#0d2c4d] mb-1">Seleccionar o Subir Imagen desde el Dispositivo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoFileChange}
                  className="w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#0d2c4d] file:text-amber-400 hover:file:bg-[#183d66] cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0d2c4d] mb-1">O Pegar Enlace de Imagen (URL Web)</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={photoImageUrl}
                  onChange={(e) => {
                    setPhotoImageUrl(e.target.value);
                    setPhotoPreviewUrl(e.target.value);
                  }}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs"
                />
              </div>

              {photoPreviewUrl && (
                <div className="relative h-36 rounded-xl overflow-hidden border border-slate-300 bg-slate-100">
                  <img src={photoPreviewUrl} alt="Vista previa" className="w-full h-full object-cover" />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#0d2c4d] mb-1">Título de la Fotografía</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Culto de Jóvenes, Altar TRF, Conferencia..."
                  value={photoTitle}
                  onChange={(e) => setPhotoTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0d2c4d] mb-1">Descripción / Subtítulo</label>
                <input
                  type="text"
                  placeholder="Ej. Momento de adoración y alabanza en el santuario"
                  value={photoSubtitle}
                  onChange={(e) => setPhotoSubtitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0d2c4d] mb-1">Categoría</label>
                <select
                  value={photoCategory}
                  onChange={(e) => setPhotoCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs cursor-pointer"
                >
                  <option value="Celebración">Celebración</option>
                  <option value="Alabanza">Alabanza</option>
                  <option value="Pastoral">Pastoral</option>
                  <option value="Misiones">Misiones</option>
                  <option value="Jóvenes">Jóvenes</option>
                  <option value="Instalaciones">Instalaciones</option>
                </select>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddPhotoModal(false)}
                className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={!photoTitle || !photoImageUrl}
                className="px-5 py-2 bg-[#0d2c4d] text-amber-400 rounded-xl text-xs font-bold hover:bg-[#183d66] transition-all cursor-pointer disabled:opacity-50"
              >
                Guardar en Galería
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};
