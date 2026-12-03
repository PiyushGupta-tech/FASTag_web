import React from 'react';

interface FastpayLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export const FastpayLogo: React.FC<FastpayLogoProps> = ({
  variant = 'light',
  size = 'md',
}) => {
  const isDark = variant === 'dark';
  const textSize = size === 'sm' ? 'text-2xl' : 'text-[26px]';

  return (
    <div className="group inline-flex flex-col leading-none select-none transition-transform duration-300 hover:scale-[1.03]">
      <span
        className={`${textSize} font-black tracking-tight flex items-baseline ${
          isDark ? 'text-white' : 'text-[#0B1F3A]'
        }`}
      >
        <span className="italic tracking-[-0.04em]">FAST</span>
        <span
          className={`${
            isDark ? 'logo-pay-gradient-dark' : 'logo-pay-gradient'
          } font-extrabold tracking-[-0.02em]`}
        >
          pay
        </span>
      </span>

      {/* Animated Kinetic Speed Underline */}
      <span
        className={`relative mt-1 h-[3px] w-full rounded-full overflow-hidden ${
          isDark ? 'bg-white/15' : 'bg-slate-200/70'
        }`}
      >
        <span className="logo-speed-bar absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-[#004C8F] via-[#38BDF8] to-[#5B3FE4]" />
      </span>
    </div>
  );
};
