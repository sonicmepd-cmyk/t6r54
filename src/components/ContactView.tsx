import React, { useState } from 'react';
import { ChurchRequest } from '../types';

interface ContactViewProps {
  onAddRequest: (request: ChurchRequest) => void;
  setCurrentView: (view: string) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({
  onAddRequest,
  setCurrentView,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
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
        formType: 'Contacto',
        subject: formData.subject,
        dateReceived: `${now.getDate()} Oct, ${now.getFullYear()} | ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`,
        rawDate: now,
        status: 'Nuevo',
        messageOrPrayer: `[Asunto: ${formData.subject}] ${formData.message}`,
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
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
    setIsSuccess(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20 lg:pb-12 animate-in fade-in duration-500">
      
      {/* Hero Banner with Image Overlay matching Image 8 */}
      <div className="relative rounded-2xl overflow-hidden shadow-md h-44 bg-[#0d2c4d] flex items-end p-6">
        <img
          src="https://images.unsplash.com/photo-1548625361-181513220551?auto=format&fit=crop&q=80&w=1200"
          alt="Auditorio TRF"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d2c4d] via-[#0d2c4d]/60 to-transparent" />
        
        <div className="relative z-10 text-white space-y-0.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Estamos para escucharte
          </h2>
          <p className="text-blue-200 text-xs sm:text-sm font-medium">
            Ministerio Asamblea de Dios • Templo de la Restauración Familiar
          </p>
        </div>
      </div>

      {/* Main Glass Contact Form Card */}
      <section className="glass-card rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80">
        {isSuccess ? (
          <div className="text-center py-10 space-y-4 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-blue-100 text-[#0d2c4d] flex items-center justify-center mx-auto shadow-inner">
              <span className="material-symbols-outlined text-4xl">mark_email_read</span>
            </div>
            <h3 className="text-2xl font-bold text-[#0d2c4d]">Mensaje Enviado</h3>
            <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
              Gracias, <strong className="text-[#0d2c4d]">{formData.name}</strong>. Nuestro equipo de recepción y secretaría se pondrá en contacto contigo a la brevedad.
            </p>

            <div className="pt-4 flex flex-wrap gap-3 justify-center">
              <button
                onClick={handleReset}
                className="bg-[#0d2c4d] text-white px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-[#183d66] transition-all"
              >
                Enviar Otro Mensaje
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
              <label className="font-semibold text-xs sm:text-sm text-[#0d2c4d] ml-1" htmlFor="cname">
                Nombre Completo
              </label>
              <input
                id="cname"
                type="text"
                required
                placeholder="Ej: Juan Pérez"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-medium text-slate-800 placeholder:text-slate-400 transition-all"
              />
            </div>

            {/* Correo Electrónico */}
            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-xs sm:text-sm text-[#0d2c4d] ml-1" htmlFor="cemail">
                Correo Electrónico
              </label>
              <input
                id="cemail"
                type="email"
                required
                placeholder="nombre@ejemplo.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-medium text-slate-800 placeholder:text-slate-400 transition-all"
              />
            </div>

            {/* Teléfono / WhatsApp */}
            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-xs sm:text-sm text-[#0d2c4d] ml-1" htmlFor="cphone">
                Teléfono / WhatsApp
              </label>
              <input
                id="cphone"
                type="tel"
                required
                placeholder="+595 900 000000"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-medium text-slate-800 placeholder:text-slate-400 transition-all"
              />
            </div>

            {/* Asunto Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-xs sm:text-sm text-[#0d2c4d] ml-1" htmlFor="csubject">
                Asunto
              </label>
              <div className="relative">
                <select
                  id="csubject"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-medium text-slate-800 appearance-none transition-all cursor-pointer"
                >
                  <option value="" disabled>Seleccione una opción</option>
                  <option value="Consulta General">Consulta General</option>
                  <option value="Consejería Pastoral">Consejería Pastoral</option>
                  <option value="Información sobre Ministerios">Información sobre Ministerios</option>
                  <option value="Petición de Visita">Petición de Visita Pastoral</option>
                  <option value="Otros">Otros</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  expand_more
                </span>
              </div>
            </div>

            {/* Tu Mensaje */}
            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-xs sm:text-sm text-[#0d2c4d] ml-1" htmlFor="cmessage">
                Tu Mensaje
              </label>
              <textarea
                id="cmessage"
                required
                rows={4}
                placeholder="¿En qué podemos ayudarte?"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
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
                  <span>Enviar Mensaje</span>
                  <span className="material-symbols-outlined text-lg">send</span>
                </>
              )}
            </button>
          </form>
        )}
      </section>

      {/* Location Card matching Image 8 */}
      <section className="space-y-3">
        <h3 className="text-xl font-bold text-[#0d2c4d]">Nuestra Ubicación</h3>
        
        <div className="relative rounded-2xl overflow-hidden border border-slate-300 shadow-sm bg-slate-100">
          {/* Visual Map Graphic Container */}
          <div className="h-48 sm:h-56 bg-slate-200 relative flex items-center justify-center overflow-hidden">
            <svg className="w-full h-full opacity-60" viewBox="0 0 600 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 50 Q 150 120 300 80 T 600 150" stroke="#94a3b8" strokeWidth="12" fill="none"/>
              <path d="M100 0 V 300" stroke="#cbd5e1" strokeWidth="8"/>
              <path d="M350 0 V 300" stroke="#3b82f6" strokeWidth="10" strokeDasharray="4 4"/>
              <path d="M0 200 H 600" stroke="#cbd5e1" strokeWidth="6"/>
              <circle cx="350" cy="140" r="12" fill="#ef4444" className="animate-ping opacity-75"/>
            </svg>

            {/* Location Pill */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-xl shadow-md border border-slate-200/90 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">location_on</span>
              </div>
              <div>
                <p className="font-extrabold text-[#0d2c4d] text-sm tracking-wide">
                  PDTE. FRANCO, PARAGUAY
                </p>
                <p className="text-xs text-slate-500 font-medium">
                  Av. Bernardino Caballero • Alto Paraná
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
