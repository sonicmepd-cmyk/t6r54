import React, { useState } from 'react';
import { ChurchRequest } from '../types';

interface EventRegistrationViewProps {
  onAddRequest: (request: ChurchRequest) => void;
  setCurrentView: (view: string) => void;
}

export const EventRegistrationView: React.FC<EventRegistrationViewProps> = ({
  onAddRequest,
  setCurrentView,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    event: '',
    attendees: 1,
    observations: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newId = `#TRF-${Math.floor(8820 + Math.random() * 100)}`;
      const now = new Date();
      
      const newReq: ChurchRequest = {
        id: newId,
        memberName: formData.name,
        phone: formData.phone,
        email: formData.email,
        city: 'Presidente Franco',
        formType: 'Inscripción a Eventos',
        eventName: formData.event,
        attendeesCount: Number(formData.attendees),
        dateReceived: `${now.getDate()} Oct, ${now.getFullYear()} | ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`,
        rawDate: now,
        status: 'Nuevo',
        messageOrPrayer: formData.observations || `Inscripción para ${formData.event} (${formData.attendees} asistentes)`,
        isUrgent: false,
      };

      onAddRequest(newReq);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      event: '',
      attendees: 1,
      observations: '',
    });
    setIsSuccess(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20 lg:pb-12 animate-in fade-in duration-500">
      
      {/* Hero Header */}
      <div className="text-left space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-[#0d2c4d] text-xs font-semibold">
          <span className="material-symbols-outlined text-sm">church</span>
          Restauración Familiar
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0d2c4d]">
          Inscripción a Eventos
        </h2>
        <p className="text-slate-600 text-sm sm:text-base">
          Únete a nuestras actividades y ministerios. Por favor, completa el siguiente formulario para asegurar tu lugar.
        </p>
      </div>

      {/* Form Card */}
      <section className="glass-card rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80">
        {isSuccess ? (
          <div className="text-center py-10 space-y-4 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <span className="material-symbols-outlined text-4xl">check_circle</span>
            </div>
            <h3 className="text-2xl font-bold text-[#0d2c4d]">¡Inscripción Exitosa!</h3>
            <p className="text-slate-600 max-w-md mx-auto text-sm">
              Muchas gracias, <strong className="text-[#0d2c4d]">{formData.name}</strong>. Hemos registrado tu cupo para <strong className="text-[#0d2c4d]">{formData.event}</strong>. Te esperamos con gozo en el Templo Central.
            </p>

            <div className="pt-4 flex flex-wrap gap-3 justify-center">
              <button
                onClick={handleReset}
                className="bg-[#0d2c4d] text-white px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-[#183d66] transition-all"
              >
                Inscribir a Otra Persona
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
          <form onSubmit={handleSubmit} className="space-y-5" id="registrationForm">
            
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-xs sm:text-sm text-[#0d2c4d] ml-1" htmlFor="name">
                Nombre Completo
              </label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0d2c4d] transition-colors">
                  person
                </span>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Ej. Juan Pérez"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-xl font-medium text-slate-800 placeholder:text-slate-400 transition-all"
                />
              </div>
            </div>

            {/* Contact Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <label className="font-semibold text-xs sm:text-sm text-[#0d2c4d] ml-1" htmlFor="phone">
                  Teléfono / WhatsApp
                </label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0d2c4d] transition-colors">
                    call
                  </span>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+595 9xx xxx xxx"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-xl font-medium text-slate-800 placeholder:text-slate-400 transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="font-semibold text-xs sm:text-sm text-[#0d2c4d] ml-1" htmlFor="email">
                  Correo Electrónico
                </label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0d2c4d] transition-colors">
                    mail
                  </span>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="correo@ejemplo.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-xl font-medium text-slate-800 placeholder:text-slate-400 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Event Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Event Selection */}
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="font-semibold text-xs sm:text-sm text-[#0d2c4d] ml-1" htmlFor="event">
                  Evento
                </label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0d2c4d] transition-colors">
                    event
                  </span>
                  <select
                    id="event"
                    name="event"
                    required
                    value={formData.event}
                    onChange={(e) => setFormData({ ...formData, event: e.target.value })}
                    className="w-full pl-10 pr-10 py-3 bg-white border border-slate-300 rounded-xl font-medium text-slate-800 appearance-none transition-all cursor-pointer"
                  >
                    <option value="" disabled>Selecciona un evento</option>
                    <option value="Conferencia de Matrimonios">Conferencia de Matrimonios</option>
                    <option value="Retiro de Jóvenes">Retiro de Jóvenes - Fuego y Pasión</option>
                    <option value="Escuela Dominical - Especial">Escuela Dominical - Especial</option>
                    <option value="Vigilia de Oración">Vigilia Unida de Oración</option>
                    <option value="Congreso Internacional de Misión">Congreso Internacional de Misión (25° Aniversario)</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    expand_more
                  </span>
                </div>
              </div>

              {/* Attendees */}
              <div className="flex flex-col gap-1.5">
                <label className="font-semibold text-xs sm:text-sm text-[#0d2c4d] ml-1" htmlFor="attendees">
                  Asistentes
                </label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0d2c4d] transition-colors">
                    group
                  </span>
                  <input
                    id="attendees"
                    name="attendees"
                    type="number"
                    min="1"
                    max="10"
                    required
                    value={formData.attendees}
                    onChange={(e) => setFormData({ ...formData, attendees: parseInt(e.target.value) || 1 })}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-xl font-medium text-slate-800 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Observations */}
            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-xs sm:text-sm text-[#0d2c4d] ml-1" htmlFor="observations">
                Observaciones / Peticiones
              </label>
              <textarea
                id="observations"
                name="observations"
                rows={4}
                placeholder="Alguna nota especial o petición de oración..."
                value={formData.observations}
                onChange={(e) => setFormData({ ...formData, observations: e.target.value })}
                className="w-full p-4 bg-white border border-slate-300 rounded-xl font-medium text-slate-800 placeholder:text-slate-400 transition-all resize-none"
              />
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
                  <span>Confirmar Inscripción</span>
                  <span className="material-symbols-outlined">send</span>
                </>
              )}
            </button>
          </form>
        )}
      </section>

      {/* Informative Footer */}
      <div className="text-center pt-2">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-200/60 text-slate-600 text-xs font-medium">
          <span className="material-symbols-outlined text-base text-emerald-600">verified_user</span>
          Tus datos están protegidos por nuestra política de privacidad.
        </div>
      </div>

    </div>
  );
};
