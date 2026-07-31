import React, { useState } from 'react';
import { ChurchRequest } from '../types';

interface PrayerRequestViewProps {
  onAddRequest: (request: ChurchRequest) => void;
  setCurrentView: (view: string) => void;
}

export const PrayerRequestView: React.FC<PrayerRequestViewProps> = ({
  onAddRequest,
  setCurrentView,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    city: '',
    reason: '',
    confidentialAccepted: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.confidentialAccepted) {
      alert('Por favor acepte la cláusula de confidencialidad.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newId = `#TRF-${Math.floor(8820 + Math.random() * 100)}`;
      const now = new Date();

      const newReq: ChurchRequest = {
        id: newId,
        memberName: formData.name,
        phone: formData.contact.includes('@') ? '' : formData.contact,
        email: formData.contact.includes('@') ? formData.contact : '',
        city: formData.city || 'Presidente Franco',
        formType: 'Petición de Oración',
        dateReceived: `${now.getDate()} Oct, ${now.getFullYear()} | ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`,
        rawDate: now,
        status: 'Nuevo',
        messageOrPrayer: formData.reason,
        isUrgent: true,
      };

      onAddRequest(newReq);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      contact: '',
      city: '',
      reason: '',
      confidentialAccepted: false,
    });
    setIsSuccess(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20 lg:pb-12 animate-in fade-in duration-500">
      
      {/* Header Badge */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-[#0d2c4d] text-xs font-semibold">
          <span className="material-symbols-outlined text-sm">church</span>
          Iglesia T.R.F. • Ministerio Asamblea de Dios
        </div>

        <h2 className="text-3xl font-extrabold text-[#0d2c4d] tracking-tight">
          Petición de Oración
        </h2>

        <p className="text-slate-600 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
          No estás solo. Permítenos acompañarte en oración y llevar tus necesidades ante la presencia del Señor.
        </p>
      </div>

      {/* Main Glass Form Card */}
      <section className="glass-card rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80">
        {isSuccess ? (
          <div className="text-center py-10 space-y-4 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto shadow-inner">
              <span className="material-symbols-outlined text-4xl">favorite</span>
            </div>
            <h3 className="text-2xl font-bold text-[#0d2c4d]">Petición Recibida</h3>
            <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
              Estimado/a <strong className="text-[#0d2c4d]">{formData.name}</strong>, tu motivo de oración ha sido derivado confidencialmente a nuestro equipo ministerial de intercesión. Estamos clamando por ti.
            </p>

            <div className="pt-4 flex flex-wrap gap-3 justify-center">
              <button
                onClick={handleReset}
                className="bg-[#0d2c4d] text-white px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-[#183d66] transition-all"
              >
                Enviar Otra Petición
              </button>
              <button
                onClick={() => setCurrentView('home')}
                className="bg-slate-100 text-slate-700 px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-slate-200 transition-all"
              >
                Volver al Inicio
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Nombre Completo */}
            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-xs sm:text-sm text-[#0d2c4d] ml-1" htmlFor="pname">
                Nombre Completo
              </label>
              <input
                id="pname"
                type="text"
                required
                placeholder="Tu nombre y apellido"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-medium text-slate-800 placeholder:text-slate-400 transition-all"
              />
            </div>

            {/* Teléfono o Email */}
            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-xs sm:text-sm text-[#0d2c4d] ml-1" htmlFor="pcontact">
                Teléfono o Email (Opcional)
              </label>
              <input
                id="pcontact"
                type="text"
                placeholder="Ej: +595..."
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-medium text-slate-800 placeholder:text-slate-400 transition-all"
              />
            </div>

            {/* Ciudad */}
            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-xs sm:text-sm text-[#0d2c4d] ml-1" htmlFor="pcity">
                Ciudad
              </label>
              <input
                id="pcity"
                type="text"
                placeholder="Tu ciudad actual"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-medium text-slate-800 placeholder:text-slate-400 transition-all"
              />
            </div>

            {/* Motivo de Oración */}
            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-xs sm:text-sm text-[#0d2c4d] ml-1" htmlFor="preason">
                Motivo de Oración
              </label>
              <textarea
                id="preason"
                required
                rows={4}
                placeholder="Cuéntanos brevemente cómo podemos orar por ti..."
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                className="w-full p-4 bg-white border border-slate-300 rounded-xl font-medium text-slate-800 placeholder:text-slate-400 transition-all resize-none"
              />
            </div>

            {/* Checkbox Confidencialidad */}
            <div className="flex items-start gap-3 pt-1">
              <input
                id="confidential"
                type="checkbox"
                required
                checked={formData.confidentialAccepted}
                onChange={(e) => setFormData({ ...formData, confidentialAccepted: e.target.checked })}
                className="mt-1 w-4 h-4 rounded text-[#0d2c4d] focus:ring-[#0d2c4d] cursor-pointer"
              />
              <label htmlFor="confidential" className="text-xs text-slate-600 leading-snug cursor-pointer">
                Acepto que mis datos sean tratados con confidencialidad por el equipo ministerial de intercesión.
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#0d2c4d] hover:bg-[#183d66] text-white py-4 rounded-xl font-bold text-base transition-all shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer disabled:opacity-75"
            >
              {isSubmitting ? (
                <>
                  <span className="material-symbols-outlined animate-spin">sync</span>
                  <span>Enviando...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-lg">send</span>
                  <span>Enviar Petición</span>
                </>
              )}
            </button>
          </form>
        )}
      </section>

      {/* Bible Verse Card */}
      <div className="text-center p-6 bg-blue-50/80 rounded-2xl border border-blue-100 space-y-1">
        <p className="text-sm sm:text-base font-serif italic text-[#0d2c4d] max-w-lg mx-auto">
          "Clama a mí, y yo te responderé, y te enseñaré cosas grandes y ocultas que tú no conoces."
        </p>
        <p className="text-xs font-bold text-amber-700 tracking-wider uppercase">
          Jeremías 33:3
        </p>
      </div>

    </div>
  );
};
