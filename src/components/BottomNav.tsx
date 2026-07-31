import React from 'react';

interface BottomNavProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  isAdmin: boolean;
  isLoggedInAdmin: boolean;
  onOpenLoginModal: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentView,
  setCurrentView,
  isAdmin,
  isLoggedInAdmin,
  onOpenLoginModal,
}) => {
  const navItems = [
    {
      id: 'home',
      label: 'Inicio',
      icon: 'home',
    },
    {
      id: 'events',
      label: 'Eventos',
      icon: 'event',
    },
    {
      id: 'prayer',
      label: 'Oración',
      icon: 'volunteer_activism',
    },
    {
      id: 'giving',
      label: 'Ofrendar',
      icon: 'payments',
    },
    {
      id: 'admin',
      label: 'Mi Cuenta',
      icon: 'account_circle',
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(13,44,77,0.08)] px-2 py-1.5 flex justify-around items-center">
      {navItems.map((item) => {
        const isActive = (item.id === 'admin' && (currentView === 'admin' || currentView === 'account')) || currentView === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => {
              if (item.id === 'admin') {
                if (isLoggedInAdmin) {
                  setCurrentView('admin');
                } else {
                  setCurrentView('account');
                }
              } else {
                setCurrentView(item.id);
              }
            }}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-lg transition-all cursor-pointer ${
              isActive
                ? 'text-[#0d2c4d] font-bold scale-105'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <span
              className={`material-symbols-outlined text-2xl ${
                isActive ? 'filled' : ''
              }`}
            >
              {item.icon}
            </span>
            <span className="text-[11px] font-medium tracking-tight mt-0.5">
              {item.label}
            </span>
            {isActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#0d2c4d] mt-0.5"></span>
            )}
          </button>
        );
      })}
    </nav>
  );
};
