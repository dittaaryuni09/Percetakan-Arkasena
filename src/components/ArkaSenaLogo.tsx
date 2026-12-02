import React from 'react';

interface ArkaSenaLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export const ArkaSenaLogo: React.FC<ArkaSenaLogoProps> = ({ 
  className = "w-11 h-11", 
  size = 44,
  showText = false
}) => {
  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-xs"
        aria-label="ArkaSena Logo"
      >
        <defs>
          {/* Golden Sun & Swoosh Gradient */}
          <linearGradient id="goldGrad1" x1="50" y1="20" x2="160" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E9B238" />
            <stop offset="45%" stopColor="#DF9820" />
            <stop offset="100%" stopColor="#BA7512" />
          </linearGradient>

          <linearGradient id="goldGrad2" x1="120" y1="40" x2="180" y2="130" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5C754" />
            <stop offset="50%" stopColor="#E09F27" />
            <stop offset="100%" stopColor="#C47E15" />
          </linearGradient>

          {/* Deep Royal Navy to Azure Paper Gradients */}
          <linearGradient id="blueGradDark" x1="40" y1="80" x2="150" y2="130" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B1A3A" />
            <stop offset="60%" stopColor="#0F2D60" />
            <stop offset="100%" stopColor="#1B498E" />
          </linearGradient>

          <linearGradient id="blueGradMid" x1="50" y1="70" x2="165" y2="105" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#123B7A" />
            <stop offset="50%" stopColor="#1A5AB8" />
            <stop offset="100%" stopColor="#257CE4" />
          </linearGradient>

          <linearGradient id="blueGradLight" x1="60" y1="65" x2="170" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E65C9" />
            <stop offset="70%" stopColor="#2F8DF5" />
            <stop offset="100%" stopColor="#4AA3FF" />
          </linearGradient>
        </defs>

        {/* 1. Golden Sun Rays Arc (Top Half - Arka: Terang/Cemerlang) */}
        {/* Ray 1 */}
        <path
          d="M 68 82 A 52 52 0 0 1 76 56 L 62 44 A 72 72 0 0 0 52 78 Z"
          fill="url(#goldGrad1)"
        />
        {/* Ray 2 */}
        <path
          d="M 80 52 A 52 52 0 0 1 97 42 L 93 26 A 72 72 0 0 0 69 39 Z"
          fill="url(#goldGrad2)"
        />
        {/* Ray 3 */}
        <path
          d="M 103 42 A 52 52 0 0 1 120 46 L 123 27 A 72 72 0 0 0 100 25 Z"
          fill="url(#goldGrad1)"
        />
        {/* Ray 4 */}
        <path
          d="M 125 49 A 52 52 0 0 1 138 61 L 150 48 A 72 72 0 0 0 131 33 Z"
          fill="url(#goldGrad2)"
        />
        {/* Ray 5 */}
        <path
          d="M 142 66 A 52 52 0 0 1 149 84 L 166 76 A 72 72 0 0 0 156 55 Z"
          fill="url(#goldGrad1)"
        />

        {/* Inner white circle hole / aperture */}
        <circle cx="106" cy="92" r="28" fill="white" className="dark:fill-neutral-900" opacity="0.9" />

        {/* 2. Lower Golden Crescent Swoosh (Cradling the base and sweeping right) */}
        <path
          d="M 102 144 C 128 142 152 124 162 100 C 168 85 170 70 171 58 C 167 76 158 104 140 120 C 126 132 108 138 90 137 C 82 136 74 133 66 128 C 76 138 88 144 102 144 Z"
          fill="url(#goldGrad1)"
        />

        {/* 3. Sweeping Printed Sheets (Sena: Tangguh & Presisi Percetakan) */}
        {/* Sheet Layer 1 (Base deep navy) */}
        <path
          d="M 68 132 C 78 132 88 126 98 116 L 94 140 C 82 140 72 136 68 132 Z"
          fill="#08142A"
        />
        <path
          d="M 65 122 C 78 126 92 120 102 110 L 98 134 C 84 134 72 128 65 122 Z"
          fill="url(#blueGradDark)"
        />

        {/* Sheet Layer 2 (Folded book / paper stack base) */}
        <path
          d="M 62 112 C 76 116 88 108 97 99 L 102 136 C 88 136 72 124 62 112 Z"
          fill="#0B1A3A"
        />

        {/* Dynamic sweeping blue wing / wave of pages pointing upwards right */}
        {/* Under-shadow */}
        <path
          d="M 60 104 L 88 90 L 102 124 C 92 128 80 128 68 124 L 60 104 Z"
          fill="#071224"
        />
        {/* Main Dark Blue Page Fold */}
        <path
          d="M 60 104 L 92 88 C 114 106 138 108 162 76 C 152 110 126 134 98 128 L 60 104 Z"
          fill="url(#blueGradDark)"
        />

        {/* Mid Royal Blue Ribbon / Page Curve */}
        <path
          d="M 64 96 L 94 82 C 118 98 142 96 166 64 C 154 98 128 120 98 114 L 64 96 Z"
          fill="url(#blueGradMid)"
        />

        {/* Top Crisp Light Blue Page Highlight Sheet */}
        <path
          d="M 70 88 L 96 76 C 122 90 144 86 169 54 C 158 86 132 108 100 102 L 70 88 Z"
          fill="url(#blueGradLight)"
        />

        {/* Crisp paper folding spine highlight */}
        <path
          d="M 96 76 L 100 102 L 98 128 L 94 140"
          stroke="#EBF4FE"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.8"
        />
      </svg>

      {showText && (
        <div className="flex flex-col ml-3 text-left">
          <span className="font-display font-extrabold text-xl tracking-tight text-neutral-900 leading-none">
            ARKASENA
          </span>
          <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-neutral-600 mt-1">
            DIGITAL PRINTING
          </span>
        </div>
      )}
    </div>
  );
};
