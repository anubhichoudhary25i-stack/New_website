import React from 'react';
import { Magnet } from './Magnet';

interface LiveProjectButtonProps {
  onClick?: () => void;
  href?: string;
  className?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  onClick,
  href,
  className = '',
}) => {
  const sharedClasses = `inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA]/10 transition-colors duration-200 cursor-pointer ${className}`;

  if (href) {
    return (
      <Magnet padding={50} magnetStrength={3.5}>
        <a href={href} target="_blank" rel="noreferrer" className={sharedClasses}>
          Live Project
        </a>
      </Magnet>
    );
  }

  return (
    <Magnet padding={50} magnetStrength={3.5}>
      <button type="button" onClick={onClick} className={sharedClasses}>
        Live Project
      </button>
    </Magnet>
  );
};
