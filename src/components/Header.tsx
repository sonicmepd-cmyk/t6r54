import React from 'react';
import { ChurchLogo } from './ChurchLogo';

interface HeaderProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  isAdmin: boolean;
  isLoggedInAdmin: boolean;
  onOpenLoginModal: () => void;
  onLogout: () => void;
  newRequestsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setCurrentView,
  isAdmin,
  isLoggedInAdmin,
  onOpenLoginModal,
  onLogout,
  newRequestsCount,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#0d2c4d] text-white shadow-md transition-all border-b border-[#1b3d63]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        
        {/* Logo & Church Name */}
        <div 
          onClick={() => {
            setCurrentView('home');
          }} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <ChurchLogo size="md" />
          <div>
            <h1 className="text-lg md:text-xl font-bold tracking-tight text-white flex items-center gap-2">
              Restauración Familiar
              <span className="hidden sm:inline-block text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full font-medium border border-amber-500/30">
                Iglesia T.R.F.
              </span>
            </h1>
            <p className="text-xs text-blue-200">Ministerio Asamblea de Dios • Pdte. Franco</p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#09223d] p-1.5 rounded-xl border border-blue-900/50">
          <button
            onClick={() => setCurrentView('home')}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              currentView === 'home' && !isAdmin
                ? 'bg-[#1b3d63] text-white shadow-sm'
                : 'text-blue-200 hover:text-white hover:bg-white/5'
            }`}
          >
            Inicio
          </button>

          <button
            onClick={() => setCurrentView('events')}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              currentView === 'events' && !isAdmin
                ? 'bg-[#1b3d63] text-white shadow-sm'
                : 'text-blue-200 hover:text-white hover:bg-white/5'
            }`}
          >
            Inscripción Eventos
          </button>

          <button
            onClick={() => setCurrentView('prayer')}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              currentView === 'prayer' && !isAdmin
                ? 'bg-[#1b3d63] text-white shadow-sm'
                : 'text-blue-200 hover:text-white hover:bg-white/5'
            }`}
          >
            Petición de Oración
          </button>

          <button
            onClick={() => setCurrentView('contact')}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              currentView === 'contact' && !isAdmin
                ? 'bg-[#1b3d63] text-white shadow-sm'
                : 'text-blue-200 hover:text-white hover:bg-white/5'
            }`}
          >
            Contacto
          </button>

          <button
            onClick={() => setCurrentView('giving')}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              currentView === 'giving' && !isAdmin
                ? 'bg-[#1b3d63] text-white shadow-sm'
                : 'text-blue-200 hover:text-white hover:bg-white/5'
            }`}
          >
            Ofrendar
          </button>
        </nav>

        {/* Right Actions: Admin Portal & Auth */}
        <div className="flex items-center gap-2 sm:gap-3">
          {isLoggedInAdmin ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  if (isAdmin) {
                    setCurrentView('home');
                  } else {
                    setCurrentView('admin');
                  }
                }}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all border cursor-pointer ${
                  isAdmin
                    ? 'bg-amber-500 text-[#0d2c4d] border-amber-400 font-bold shadow-md'
                    : 'bg-[#1b3d63] text-white border-blue-400/30 hover:bg-[#254d7b]'
                }`}
                title="Cambiar vista"
              >
                <span className="material-symbols-outlined text-lg">
                  {isAdmin ? 'dashboard' : 'admin_panel_settings'}
                </span>
                <span className="hidden sm:inline">
                  {isAdmin ? 'Vista Congregación' : 'Portal Admin'}
                </span>
              </button>

              <button
                onClick={onLogout}
                className="p-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-red-500/20 text-red-200 hover:bg-red-500/30 border border-red-400/30 text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                title="Cerrar Sesión Admin"
              >
                <span className="material-symbols-outlined text-base">logout</span>
                <span className="hidden md:inline">Salir</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLoginModal}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium bg-[#1b3d63] text-white border border-blue-400/30 hover:bg-[#254d7b] transition-all cursor-pointer"
              title="Acceder como Administrador"
            >
              <span className="material-symbols-outlined text-lg">admin_panel_settings</span>
              <span>Acceso Admin</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
};
