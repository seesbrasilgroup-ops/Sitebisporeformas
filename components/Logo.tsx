import React from 'react';

export const LogoIcon: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Left Side - Orange */}
    <path d="M50 10 L10 25 L10 38 L50 23 Z" fill="#ff6b35" /> 
    <path d="M22 46 L45 37.5 L45 50.5 L22 59 Z" fill="#ff6b35" />
    <path d="M50 65 L10 80 L10 93 L50 78 Z" fill="#ff6b35" />

    {/* Right Side - Dark Blue */}
    <path d="M50 10 L90 25 L90 38 L50 23 Z" fill="#0d4a9e" />
    <path d="M78 46 L55 37.5 L55 50.5 L78 59 Z" fill="#0d4a9e" />
    <path d="M50 65 L90 80 L90 93 L50 78 Z" fill="#0d4a9e" />
  </svg>
);

interface LogoProps {
  className?: string;
  light?: boolean;
  showSlogan?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "", light = false, showSlogan = true }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <LogoIcon className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0" />
      <div className="flex flex-col justify-center">
        <h1 className={`font-display font-bold text-xl md:text-2xl leading-none tracking-tight ${light ? 'text-white' : 'text-brand-darkBlue'}`}>
          Bispo <span className={light ? 'text-brand-orange' : 'text-brand-darkBlue'}>Reformas</span>
        </h1>
        {showSlogan && (
          <span className={`font-sans text-[0.6rem] md:text-[0.7rem] font-medium tracking-wide uppercase mt-1 ${light ? 'text-gray-300' : 'text-brand-darkBlue/80'}`}>
            Compromisso com seu projeto
          </span>
        )}
      </div>
    </div>
  );
};

export default Logo;