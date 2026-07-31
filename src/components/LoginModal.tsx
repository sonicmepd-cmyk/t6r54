import React, { useState } from 'react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('trf2026');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      // Allow admin / trf2026 or any non-empty password for simplicity
      if (username.trim() && password.trim()) {
        setIsLoading(false);
        onLoginSuccess();
      } else {
        setIsLoading(false);
        setError('Por favor ingrese un usuario y contraseña válidos.');
      }
    }, 600);
  };

  const handleDemoAccess = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors"
          title="Cerrar"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>

        {/* Header Icon & Title */}
        <div className="text-center space-y-2 pt-2">
          <div className="w-16 h-16 rounded-2xl bg-[#0d2c4d] text-amber-400 flex items-center justify-center mx-auto shadow-lg">
            <span className="material-symbols-outlined text-3xl filled">admin_panel_settings</span>
          </div>

          <h3 className="text-2xl font-extrabold text-[#0d2c4d]">
            Acceso Administrativo
          </h3>

          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            Ingresa tus credenciales autorizadas de la Iglesia T.R.F. para acceder al panel de control.
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-medium text-center">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#0d2c4d] mb-1">
              Usuario o Correo Electrónico
            </label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
                person
              </span>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin@trfiglesia.org"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#0d2c4d] transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0d2c4d] mb-1">
              Contraseña / Clave PIN
            </label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
                lock
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#0d2c4d] transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#0d2c4d] hover:bg-[#183d66] text-white py-3.5 rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
          >
            {isLoading ? (
              <>
                <span className="material-symbols-outlined animate-spin text-lg">sync</span>
                <span>Iniciando Sesión...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-lg">login</span>
                <span>Iniciar Sesión como Admin</span>
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Access Option */}
        <div className="pt-2 border-t border-slate-200 text-center space-y-2">
          <p className="text-[11px] text-slate-400 font-medium">¿Deseas probar el sistema rápidamente?</p>
          <button
            onClick={handleDemoAccess}
            disabled={isLoading}
            className="w-full bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">verified</span>
            <span>Acceso de Prueba (Demostración)</span>
          </button>
        </div>

      </div>
    </div>
  );
};
