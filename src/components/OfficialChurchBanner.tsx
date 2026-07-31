import React from 'react';
import { ChurchLogo } from './ChurchLogo';
import bannerImg from '../assets/images/church_official_banner_1785457777727.jpg';

interface OfficialChurchBannerProps {
  onOpenScheduleModal?: () => void;
  setCurrentView?: (view: string) => void;
}

export const OfficialChurchBanner: React.FC<OfficialChurchBannerProps> = ({
  setCurrentView,
}) => {
  return (
    <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl border border-blue-900/40 bg-gradient-to-br from-[#071828] via-[#0d2d4f] to-[#0a2038] text-white">
      {/* Background glow and subtle ambient effects matching input_file_1.png */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Banner Graphic Layout */}
      <div className="relative z-10 p-6 sm:p-8 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-8">
        
        {/* Left Column: Church Branding & Official Logo */}
        <div className="flex items-center gap-4 sm:gap-5 text-left shrink-0">
          <ChurchLogo size="xl" className="shadow-2xl ring-4 ring-white/10" />
          
          <div className="space-y-1">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-blue-200 uppercase">
              Iglesia Templo de la
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-none">
              RESTAURACIÓN FAMILIAR
            </h2>
            <p className="text-xs sm:text-sm font-medium text-cyan-300/90 pt-0.5">
              Ministerio Asamblea de Dios - PDTE. FRANCO
            </p>
          </div>
        </div>

        {/* Center Column: Official Service Schedules */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 text-center space-y-2.5 max-w-md w-full lg:w-auto shadow-inner">
          <div className="inline-flex items-center gap-2 text-amber-400 font-bold text-sm tracking-wide uppercase border-b border-amber-400/20 pb-1 px-2">
            <span className="material-symbols-outlined text-lg">schedule</span>
            <span>Horarios de Servicios</span>
          </div>

          <div className="space-y-1">
            <p className="text-base sm:text-lg font-bold text-white tracking-wide">
              Viernes <span className="text-amber-300">19:00H</span>
            </p>
            <p className="text-sm sm:text-base font-semibold text-blue-100 tracking-wide">
              Sábados <span className="text-amber-300">19:00H</span> <span className="text-white/40 px-1">|</span> Domingos <span className="text-amber-300">08:00H</span>
            </p>
          </div>

          <div className="pt-2 flex justify-center gap-2">
            {setCurrentView && (
              <button
                onClick={() => setCurrentView('events')}
                className="bg-amber-400 hover:bg-amber-300 text-[#0d2c4d] text-xs font-extrabold px-4 py-2 rounded-xl transition-all shadow hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-base">event_available</span>
                Inscribirse a Eventos
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Pastor Couple Photo & Pastoral Title */}
        <div className="flex flex-col items-center text-center space-y-2 shrink-0">
          <div className="relative group">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-amber-400/80 shadow-2xl bg-[#09223d]">
              <img
                src={bannerImg}
                alt="Pastores Presidentes William Dionisio y Raquel Dionisio"
                className="w-full h-full object-cover object-right scale-125 group-hover:scale-130 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-amber-400 text-[#0d2c4d] text-[10px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-full shadow border border-white/20 whitespace-nowrap">
              Pastores Presidentes
            </span>
          </div>

          <div className="pt-2">
            <h4 className="text-xs sm:text-sm font-bold text-white">
              William Dionisio y Raquel Dionisio
            </h4>
            <p className="text-[11px] text-blue-200">
              Presidente Franco, Paraguay
            </p>
          </div>
        </div>

      </div>

      {/* Decorative Bottom Bar */}
      <div className="bg-[#061421] px-6 py-2.5 flex flex-wrap items-center justify-between text-xs text-blue-300 border-t border-white/10">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Templo Abierto • Bienvenidos a la Casa de Dios
        </span>
        <span className="text-blue-200/80 font-medium">
          Asamblea de Dios — Pdte. Franco
        </span>
      </div>
    </div>
  );
};
