import React from 'react';
import { OfficialChurchBanner } from './OfficialChurchBanner';

interface HomeViewProps {
  setCurrentView: (view: string) => void;
  onOpenPhoto: (photo: any) => void;
  photos: any[];
}

export const HomeView: React.FC<HomeViewProps> = ({
  setCurrentView,
  onOpenPhoto,
  photos,
}) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20 lg:pb-12">
      
      {/* Official Church Banner matching input banner */}
      <OfficialChurchBanner setCurrentView={setCurrentView} />

      {/* Quick Access Navigation Buttons */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button
          onClick={() => setCurrentView('events')}
          className="glass-card p-5 rounded-2xl text-left hover:shadow-lg transition-all group border border-slate-200/80 hover:border-[#0d2c4d]/30 cursor-pointer"
        >
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0d2c4d] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-2xl">event_available</span>
          </div>
          <h3 className="font-bold text-[#0d2c4d] text-base group-hover:text-blue-700">Eventos & Congreso</h3>
          <p className="text-xs text-slate-500 mt-1">Conferencias, retiros y talleres ministeriales</p>
        </button>

        <button
          onClick={() => setCurrentView('prayer')}
          className="glass-card p-5 rounded-2xl text-left hover:shadow-lg transition-all group border border-slate-200/80 hover:border-[#0d2c4d]/30 cursor-pointer"
        >
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-2xl">church</span>
          </div>
          <h3 className="font-bold text-[#0d2c4d] text-base group-hover:text-amber-700">Petición de Oración</h3>
          <p className="text-xs text-slate-500 mt-1">Intercesión confidencial por tus necesidades</p>
        </button>

        <button
          onClick={() => setCurrentView('contact')}
          className="glass-card p-5 rounded-2xl text-left hover:shadow-lg transition-all group border border-slate-200/80 hover:border-[#0d2c4d]/30 cursor-pointer"
        >
          <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-2xl">location_on</span>
          </div>
          <h3 className="font-bold text-[#0d2c4d] text-base group-hover:text-indigo-700">Contacto y Ubicación</h3>
          <p className="text-xs text-slate-500 mt-1">Santuario en Pdte. Franco y contacto</p>
        </button>

        <button
          onClick={() => setCurrentView('giving')}
          className="glass-card p-5 rounded-2xl text-left hover:shadow-lg transition-all group border border-slate-200/80 hover:border-[#0d2c4d]/30 cursor-pointer"
        >
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-2xl">payments</span>
          </div>
          <h3 className="font-bold text-[#0d2c4d] text-base group-hover:text-emerald-700">Ofrendas & Diezmos</h3>
          <p className="text-xs text-slate-500 mt-1">Transferencias bancarias y giros</p>
        </button>
      </section>

      {/* Photo Gallery matching user prompt images */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-[#0d2c4d]">Galería del Templo & Celebraciones</h2>
            <p className="text-sm text-slate-600">Fotografías de nuestras celebraciones, adoración y ministerios</p>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#0d2c4d] bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
              {photos.length} Fotografías
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {photos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => onOpenPhoto(photo)}
              className="group relative h-64 rounded-2xl overflow-hidden shadow-md cursor-pointer border border-slate-200 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={photo.imageUrl}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-md bg-amber-500/90 text-[#0d2c4d] font-bold text-xs shadow">
                  {photo.category}
                </span>
              </div>

              <div className="absolute bottom-3 left-3 right-3 text-white">
                <h3 className="font-bold text-base line-clamp-1 group-hover:text-amber-300 transition-colors">
                  {photo.title}
                </h3>
                <p className="text-xs text-slate-200 line-clamp-1 mt-0.5">
                  {photo.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bible Verse Banner */}
      <section className="p-6 rounded-2xl bg-[#0d2c4d] text-white text-center space-y-2 shadow-lg border border-blue-900">
        <span className="material-symbols-outlined text-amber-400 text-3xl">auto_awesome</span>
        <blockquote className="text-lg sm:text-xl font-serif italic max-w-2xl mx-auto text-blue-100">
          "Mirad cuán bueno y cuán delicioso es habitar los hermanos juntos en armonía!"
        </blockquote>
        <p className="text-xs font-bold tracking-widest text-amber-300 uppercase">
          Salmos 133:1 • Iglesia T.R.F.
        </p>
      </section>

    </div>
  );
};
