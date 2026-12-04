import React from 'react';
import type { HatTab } from '../data/portfolioData';

interface WardrobeCapProps {
  variant: HatTab['id'];
  isWorn?: boolean;
  className?: string;
}

interface CapPalette {
  crownTop: string;
  crownMid: string;
  crownDark: string;
  brimTop: string;
  brimEdge: string;
  underBrim: string;
  stitch: string;
  accent: string;
  accentGlow: string;
  patchBg: string;
  patchBorder: string;
}

const CAP_PALETTES: Record<HatTab['id'], CapPalette> = {
  'social-media': {
    crownTop: '#9D178D',
    crownMid: '#5B1178',
    crownDark: '#260738',
    brimTop: '#4A085E',
    brimEdge: '#1E0429',
    underBrim: '#B600A8',
    stitch: 'rgba(245, 208, 254, 0.55)',
    accent: '#F472B6',
    accentGlow: 'rgba(182, 0, 168, 0.45)',
    patchBg: '#190624',
    patchBorder: '#E879F9',
  },
  whatsapp: {
    crownTop: '#15803D',
    crownMid: '#0D5229',
    crownDark: '#052614',
    brimTop: '#0A3D20',
    brimEdge: '#031A0E',
    underBrim: '#25D366',
    stitch: 'rgba(167, 243, 208, 0.55)',
    accent: '#25D366',
    accentGlow: 'rgba(37, 211, 102, 0.4)',
    patchBg: '#041C0F',
    patchBorder: '#4ADE80',
  },
  'paid-campaigns': {
    crownTop: '#C2410C',
    crownMid: '#7C2D12',
    crownDark: '#27120B',
    brimTop: '#292524',
    brimEdge: '#0C0A09',
    underBrim: '#F97316',
    stitch: 'rgba(253, 186, 116, 0.58)',
    accent: '#FB923C',
    accentGlow: 'rgba(249, 115, 22, 0.42)',
    patchBg: '#1A110C',
    patchBorder: '#FB923C',
  },
};

const renderCrestIcon = (variant: HatTab['id'], palette: CapPalette) => {
  if (variant === 'social-media') {
    return (
      <g transform="translate(120, 62)">
        <rect
          x="-18"
          y="-15"
          width="36"
          height="30"
          rx="9"
          fill={palette.patchBg}
          stroke={palette.patchBorder}
          strokeWidth="2"
        />
        {/* Play reel triangle + spark */}
        <path
          d="M -5 -7 L 9 0 L -5 7 Z"
          fill={palette.accent}
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <circle cx="-10" cy="-8" r="1.6" fill="#FFFFFF" opacity="0.85" />
      </g>
    );
  }

  if (variant === 'whatsapp') {
    return (
      <g transform="translate(120, 62)">
        <circle
          cx="0"
          cy="0"
          r="17"
          fill={palette.patchBg}
          stroke={palette.patchBorder}
          strokeWidth="2"
        />
        {/* Conversational bubble + pulse */}
        <path
          d="M -8 -6 C -8 -9, 8 -9, 8 -6 L 8 3 C 8 6, -1 6, -3 6 L -8 10 L -7 4 C -8 3, -8 2, -8 -6 Z"
          fill="none"
          stroke={palette.accent}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="-3" cy="-1.5" r="1.3" fill="#FFFFFF" />
        <circle cx="0" cy="-1.5" r="1.3" fill="#FFFFFF" />
        <circle cx="3" cy="-1.5" r="1.3" fill="#FFFFFF" />
      </g>
    );
  }

  return (
    <g transform="translate(120, 62)">
      <polygon
        points="0,-18 17,0 0,18 -17,0"
        fill={palette.patchBg}
        stroke={palette.patchBorder}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Growth trajectory arrow */}
      <path
        d="M -7 5 L -1 -1 L 2 2 L 8 -5 M 3 -5 L 8 -5 L 8 0"
        fill="none"
        stroke={palette.accent}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
};

export const WardrobeCap: React.FC<WardrobeCapProps> = ({
  variant,
  isWorn = false,
  className = '',
}) => {
  const palette = CAP_PALETTES[variant];
  const uid = `cap-${variant}`;

  return (
    <svg
      viewBox="0 0 240 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none overflow-visible ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${uid}-crown`} cx="42%" cy="28%" r="72%">
          <stop offset="0%" stopColor={palette.crownTop} />
          <stop offset="55%" stopColor={palette.crownMid} />
          <stop offset="100%" stopColor={palette.crownDark} />
        </radialGradient>

        <linearGradient id={`${uid}-side`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.crownMid} />
          <stop offset="100%" stopColor={palette.crownDark} />
        </linearGradient>

        <linearGradient id={`${uid}-brim`} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor={palette.brimTop} />
          <stop offset="70%" stopColor={palette.brimEdge} />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>

        <linearGradient id={`${uid}-sheen`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <radialGradient id={`${uid}-browShadow`} cx="50%" cy="35%" r="55%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.58" />
          <stop offset="70%" stopColor="#000000" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft cast shadow onto Anubhi's forehead/hairline only when worn */}
      {isWorn && (
        <ellipse
          cx="120"
          cy="118"
          rx="74"
          ry="20"
          fill={`url(#${uid}-browShadow)`}
        />
      )}

      {/* Back inner sweatband rim peeking subtly */}
      <path
        d="M 46 104 C 66 116, 174 116, 194 104 C 188 118, 160 124, 120 124 C 80 124, 52 118, 46 104 Z"
        fill="#0B0B0F"
      />

      {/* Side & Back Crown Panels */}
      <path
        d="M 43 102 C 42 52, 74 21, 120 21 C 166 21, 198 52, 197 102 C 172 91, 68 91, 43 102 Z"
        fill={`url(#${uid}-side)`}
      />

      {/* Structured Front Crown Panels */}
      <path
        d="M 68 96 C 68 48, 90 21, 120 21 C 150 21, 172 48, 172 96 C 148 90, 92 90, 68 96 Z"
        fill={`url(#${uid}-crown)`}
      />

      {/* Top Studio Sheen */}
      <path
        d="M 55 82 C 58 43, 85 23, 120 23 C 142 23, 160 32, 171 50 C 138 38, 92 44, 55 82 Z"
        fill={`url(#${uid}-sheen)`}
      />

      {/* 6-Panel Seam Lines */}
      <path
        d="M 120 21 C 94 42, 82 68, 78 94"
        stroke={palette.stitch}
        strokeWidth="1.25"
        strokeDasharray="3 2.5"
        strokeLinecap="round"
      />
      <path
        d="M 120 21 C 146 42, 158 68, 162 94"
        stroke={palette.stitch}
        strokeWidth="1.25"
        strokeDasharray="3 2.5"
        strokeLinecap="round"
      />
      <path
        d="M 120 21 L 120 42"
        stroke={palette.stitch}
        strokeWidth="1.25"
        strokeDasharray="2.5 2.5"
        strokeLinecap="round"
      />

      {/* Side Embroidered Eyelets */}
      <circle
        cx="65"
        cy="60"
        r="3"
        fill="#0A0A0D"
        stroke={palette.stitch}
        strokeWidth="1.3"
      />
      <circle
        cx="175"
        cy="60"
        r="3"
        fill="#0A0A0D"
        stroke={palette.stitch}
        strokeWidth="1.3"
      />

      {/* Crown Base Binding Seam */}
      <path
        d="M 43 102 C 74 88, 166 88, 197 102"
        stroke="#0A0A0E"
        strokeWidth="2.5"
        strokeOpacity="0.45"
      />

      {/* Top Squatchee Button */}
      <ellipse
        cx="120"
        cy="20"
        rx="8.5"
        ry="4.2"
        fill={palette.crownTop}
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1"
      />

      {/* Role Crest Patch on Front Panel */}
      {renderCrestIcon(variant, palette)}

      {/* Subtle Side Woven Label Tag on WhatsApp Cap */}
      {variant === 'whatsapp' && (
        <g transform="translate(174, 83) rotate(12)">
          <rect
            x="-12"
            y="-6"
            width="24"
            height="12"
            rx="3"
            fill="#041C0F"
            stroke="#25D366"
            strokeWidth="1"
          />
          <text
            x="0"
            y="2.5"
            textAnchor="middle"
            fill="#A7F3D0"
            fontSize="7"
            fontWeight="800"
            fontFamily="Kanit, sans-serif"
          >
            75+
          </text>
        </g>
      )}

      {/* Under-Visor Color Rim (creates curved 3D thickness) */}
      <path
        d="M 33 105 C 66 135, 174 135, 207 105 C 194 133, 158 145, 120 145 C 82 145, 46 133, 33 105 Z"
        fill={palette.underBrim}
        opacity="0.92"
      />

      {/* Visor / Brim Top Surface */}
      <path
        d="M 33 104 C 68 85, 172 85, 207 104 C 187 127, 155 137, 120 137 C 85 137, 53 127, 33 104 Z"
        fill={`url(#${uid}-brim)`}
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.2"
      />

      {/* Brim Specular Highlight */}
      <path
        d="M 52 103 C 82 91, 158 91, 188 103 C 165 113, 136 116, 108 113 C 85 111, 66 108, 52 103 Z"
        fill="#FFFFFF"
        opacity="0.1"
      />

      {/* Concentric Brim Stitching */}
      <path
        d="M 42 106 C 72 126, 168 126, 198 106"
        stroke={palette.stitch}
        strokeWidth="1.15"
        strokeDasharray="3.2 2.4"
        strokeLinecap="round"
      />
      <path
        d="M 49 111 C 76 130, 164 130, 191 111"
        stroke={palette.stitch}
        strokeWidth="1.05"
        strokeDasharray="3.2 2.4"
        strokeLinecap="round"
      />
    </svg>
  );
};
