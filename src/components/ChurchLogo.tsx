import React from 'react';
import churchIconImg from '../assets/images/church_official_icon_1785457766507.jpg';

interface ChurchLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  useImage?: boolean;
}

export const ChurchLogo: React.FC<ChurchLogoProps> = ({
  className = '',
  size = 'md',
  useImage = false,
}) => {
  const sizeClasses = {
    sm: 'w-7 h-7',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  };

  if (useImage) {
    return (
      <img
        src={churchIconImg}
        alt="Logo Iglesia TRF"
        className={`rounded-full object-cover shadow-sm ${sizeClasses[size]} ${className}`}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <div
      className={`rounded-full bg-white flex items-center justify-center p-1 border-2 border-[#1c416b] shadow-sm shrink-0 ${sizeClasses[size]} ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full text-[#1c416b]"
      >
        {/* Outer Ring */}
        <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="6" fill="white" />
        
        {/* Stylized TRF Flame / Leaf Symbol */}
        <path
          d="M48 22C48 22 65 35 60 58C56 76 43 82 43 82C43 82 52 70 51 58C50 46 41 38 48 22Z"
          fill="currentColor"
        />
        <path
          d="M38 62C38 62 48 72 44 82C40 78 35 70 38 62Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
};
