import React from 'react';
import { SanctuaryPhoto } from '../types';

interface GalleryModalProps {
  photo: SanctuaryPhoto | null;
  onClose: () => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ photo, onClose }) => {
  if (!photo) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="relative max-w-4xl w-full bg-[#0d2c4d] text-white rounded-2xl overflow-hidden shadow-2xl border border-blue-900">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        {/* Photo */}
        <div className="relative max-h-[70vh] bg-black flex items-center justify-center">
          <img
            src={photo.imageUrl}
            alt={photo.title}
            className="max-h-[70vh] w-full object-contain"
          />
        </div>

        {/* Caption */}
        <div className="p-6 space-y-2 bg-[#0d2c4d]">
          <div className="flex items-center gap-2">
            <span className="bg-amber-500 text-[#0d2c4d] text-xs font-bold px-2.5 py-0.5 rounded-md">
              {photo.category}
            </span>
            {photo.date && (
              <span className="text-xs text-blue-200 font-mono">
                {photo.date}
              </span>
            )}
          </div>
          <h3 className="text-2xl font-bold text-white">{photo.title}</h3>
          <p className="text-sm text-blue-100">{photo.subtitle}</p>
        </div>

      </div>
    </div>
  );
};
