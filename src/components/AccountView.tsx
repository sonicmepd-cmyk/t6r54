import React from 'react';
import { ChurchRequest } from '../types';
import { ChurchLogo } from './ChurchLogo';

interface AccountViewProps {
  isLoggedInAdmin: boolean;
  onOpenLoginModal: () => void;
  onLogout: () => void;
  setCurrentView: (view: string) => void;
  requests: ChurchRequest[];
}

export const AccountView: React.FC<AccountViewProps> = ({
  isLoggedInAdmin,
  onOpenLoginModal,
  onLogout,
  setCurrentView,
  requests,
}) => {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300 pb-20 lg:pb-10">
      
      {/* Account Profile Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left relative z-10">
          <div className="w-20 h-20 rounded-2xl bg-[#0d2c4d] text-amber-400 flex items-center justify-center font-bold text-3xl shadow-lg shrink-0">
            <span className="material-symbols-outlined text-4xl">account_circle</span>
          </div>

          <div className="space-y-2 flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h2 className="text-2xl font-extrabold text-[#0d2c4d]">
                Mi Cuenta & Servicios Pastorales
              </h2>
              {isLoggedInAdmin ? (
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">verified</span>
                  Administrador Activo
                </span>
              ) : (
                <span className="bg-blue-50 text-[#0d2c4d] text-xs font-bold px-3 py-1 rounded-full border border-blue-200">
                  Congregante / Visitante
                </span>
              )}
            </div>

            <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
              Bienvenido al portal digital de la Iglesia Templo de la Restauración Familiar. Desde aquí puedes acceder a la administración o enviar tus peticiones.
            </p>

            <div className="pt-3 flex flex-wrap items-center justify-center sm:justify-start gap-3">
              {isLoggedInAdmin ? (
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setCurrentView('admin')}
                    className="bg-[#0d2c4d] hover:bg-[#183d66] text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">dashboard</span>
                    Ir al Panel Admin
                  </button>
                  <button
                    onClick={onLogout}
                    className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">logout</span>
                    Cerrar Sesión
                  </button>
                </div>
              ) : (
                <button
                  onClick={onOpenLoginModal}
                  className="bg-[#0d2c4d] hover:bg-[#183d66] text-amber-400 px-6 py-3 rounded-xl text-xs font-extrabold shadow-lg hover:shadow-xl transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                >
                  <span className="material-symbols-outlined text-lg">admin_panel_settings</span>
                  Iniciar Sesión como Administrador
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Member Quick Services Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-[#0d2c4d] flex items-center gap-2">
          <span className="material-symbols-outlined text-amber-500">apps</span>
          Servicios Disponibles
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          
          <button
            onClick={() => setCurrentView('prayer')}
            className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-xl">volunteer_activism</span>
            </div>
            <h4 className="font-bold text-[#0d2c4d] text-sm group-hover:text-amber-600">Petición de Oración</h4>
            <p className="text-xs text-slate-500 mt-1">Envía tus motivos de oración confidenciales a la pastoral.</p>
          </button>

          <button
            onClick={() => setCurrentView('events')}
            className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0d2c4d] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-xl">event</span>
            </div>
            <h4 className="font-bold text-[#0d2c4d] text-sm group-hover:text-blue-700">Inscripción a Eventos</h4>
            <p className="text-xs text-slate-500 mt-1">Inscríbete a congresos, retiros y talleres ministeriales.</p>
          </button>

          <button
            onClick={() => setCurrentView('giving')}
            className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-xl">payments</span>
            </div>
            <h4 className="font-bold text-[#0d2c4d] text-sm group-hover:text-emerald-700">Ofrendas y Diezmos</h4>
            <p className="text-xs text-slate-500 mt-1">Consulta las cuentas bancarias para transferencias o giros.</p>
          </button>

        </div>
      </div>

      {/* Submitted Requests Summary if any */}
      {requests.length > 0 && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h4 className="font-bold text-[#0d2c4d] text-sm">Registro de Solicitudes en esta Sesión</h4>
              <p className="text-xs text-slate-500">Formularios enviados recientemente desde este dispositivo</p>
            </div>
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {requests.length} Registros
            </span>
          </div>

          <div className="divide-y divide-slate-100 space-y-2">
            {requests.slice(0, 3).map((req) => (
              <div key={req.id} className="pt-2 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-[#0d2c4d]">{req.memberName}</p>
                  <p className="text-slate-500">{req.formType} • {req.dateReceived}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  req.status === 'Nuevo' ? 'bg-blue-100 text-blue-800' :
                  req.status === 'En Proceso' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {req.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Church Info Card */}
      <div className="bg-[#0d2c4d] text-white rounded-2xl p-6 shadow-lg border border-blue-900 space-y-3">
        <div className="flex items-center gap-3">
          <ChurchLogo size="md" />
          <div>
            <h4 className="font-extrabold text-white text-base">
              Iglesia Templo de la Restauración Familiar
            </h4>
            <p className="text-xs text-blue-200">
              Presidente Franco, Paraguay • Pastores William & Raquel Dionisio
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
