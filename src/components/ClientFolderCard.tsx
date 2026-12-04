import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderOpen } from 'lucide-react';
import type { ClientFolderItem } from '../data/portfolioData';

interface ClientFolderCardProps {
  folder: ClientFolderItem;
  index: number;
  onOpen: (folder: ClientFolderItem) => void;
}

const PREVIEW_TRANSFORMS = [
  {
    rest: { x: -12, y: 12, rotate: -6, scale: 0.92 },
    hover: { x: -46, y: -44, rotate: -12, scale: 1 },
  },
  {
    rest: { x: 0, y: 6, rotate: 0, scale: 0.94 },
    hover: { x: 0, y: -56, rotate: 0, scale: 1.04 },
  },
  {
    rest: { x: 12, y: 12, rotate: 6, scale: 0.92 },
    hover: { x: 46, y: -42, rotate: 12, scale: 1 },
  },
];

export const ClientFolderCard: React.FC<ClientFolderCardProps> = ({
  folder,
  index,
  onOpen,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '40px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      onClick={() => onOpen(folder)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      className="group relative w-full text-left pt-12 focus:outline-none cursor-pointer"
      aria-label={`Open ${folder.client} campaign folder`}
    >
      {/* 3D Folder Stage */}
      <div
        className="relative h-[265px] sm:h-[280px] w-full"
        style={{ perspective: '1200px' }}
      >
        {/* Back Folder Tab */}
        <motion.div
          animate={{ y: isHovered ? -7 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="absolute -top-7 left-0 h-10 w-[44%] rounded-t-[18px] px-4 flex items-center justify-between shadow-sm"
          style={{ backgroundColor: folder.tabColor }}
        >
          <span className="text-[11px] font-semibold uppercase tracking-widest text-white/95">
            {folder.number}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-white/80">
            {folder.year}
          </span>
        </motion.div>

        {/* Folder Back Plate */}
        <div
          className="absolute inset-0 rounded-[26px] rounded-tl-none border border-black/10 shadow-[0_18px_40px_rgba(12,12,12,0.12)]"
          style={{ backgroundColor: folder.folderColor }}
        />

        {/* Peeking Preview Thumbnails Inside Folder */}
        <div className="pointer-events-none absolute inset-x-4 top-5 bottom-8 flex items-center justify-center">
          {folder.previews.slice(0, 3).map((preview, pIdx) => {
            const state = PREVIEW_TRANSFORMS[pIdx] || PREVIEW_TRANSFORMS[1];
            return (
              <motion.div
                key={preview.src}
                animate={isHovered ? state.hover : state.rest}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 20,
                  delay: isHovered ? pIdx * 0.04 : 0,
                }}
                className="absolute w-[62%] h-[135px] sm:h-[145px] rounded-2xl overflow-hidden border-2 border-white/80 bg-[#0C0C0C] shadow-xl will-change-transform"
                style={{ zIndex: pIdx === 1 ? 15 : 10 + pIdx }}
              >
                <img
                  src={preview.src}
                  alt={preview.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Front Tilting Cover */}
        <motion.div
          animate={{
            rotateX: isHovered ? -30 : 0,
            y: isHovered ? 6 : 0,
          }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="absolute inset-x-0 bottom-0 h-[82%] rounded-[26px] p-5 sm:p-6 flex flex-col justify-between border border-white/15 shadow-[0_-4px_24px_rgba(0,0,0,0.28)] will-change-transform"
          style={{
            transformOrigin: 'bottom center',
            transformStyle: 'preserve-3d',
            background: `linear-gradient(155deg, ${folder.folderColor} 0%, #0C0C0C 100%)`,
          }}
        >
          {/* Top badge row */}
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white/95 border border-white/15 bg-white/10"
            >
              <FolderOpen className="w-3.5 h-3.5" style={{ color: folder.accentColor }} />
              {folder.category}
            </span>

            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white group-hover:text-[#0C0C0C]">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>

          {/* Client Title & Top Metric */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white leading-tight">
              {folder.client}
            </h3>
            <div className="mt-2.5 flex items-center justify-between gap-2 pt-2.5 border-t border-white/10">
              <span className="text-xs font-light text-[#D7E2EA]/75">
                {folder.metrics[0].label}:{' '}
                <strong className="font-semibold text-white">{folder.metrics[0].value}</strong>
              </span>
              <span
                className="text-[11px] font-medium uppercase tracking-wider transition-opacity duration-200"
                style={{ color: folder.accentColor }}
              >
                Open Folder
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.button>
  );
};
