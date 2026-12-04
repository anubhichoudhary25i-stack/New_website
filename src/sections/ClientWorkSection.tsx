import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { InteractiveEyes } from '../components/InteractiveEyes';
import { ClientFolderCard } from '../components/ClientFolderCard';
import { CLIENT_FOLDERS, type ClientFolderItem } from '../data/portfolioData';

export const ClientWorkSection: React.FC = () => {
  const [selectedFolder, setSelectedFolder] = useState<ClientFolderItem | null>(null);

  useEffect(() => {
    if (!selectedFolder) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedFolder(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedFolder]);

  return (
    <section
      id="client-work"
      className="relative bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-32 md:pb-40"
    >
      <div className="max-w-7xl mx-auto">
        {/* Display Heading with Interactive Cursor-Tracking Eyes inside "LOOK" */}
        <FadeIn delay={0} y={40}>
          <div className="text-center mb-14 sm:mb-20">
            <span className="inline-block rounded-full border border-[#0C0C0C]/15 bg-[#0C0C0C]/5 px-4 py-1.5 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#0C0C0C]/70 mb-5">
              Client Work Showcase
            </span>
            <h2
              className="font-black uppercase text-center leading-[0.95] tracking-tight text-[#0C0C0C] select-none"
              style={{ fontSize: 'clamp(2.4rem, 7.2vw, 108px)' }}
            >
              <span className="inline-block">
                A L<InteractiveEyes />K INTO
              </span>{' '}
              <span className="block sm:inline-block">MY CLIENT WORK</span>
            </h2>
            <p className="mt-5 max-w-xl mx-auto text-sm sm:text-base font-light text-[#0C0C0C]/65">
              Hover any desktop folder to peek inside the campaign assets, or click to expand full deliverables and results.
            </p>
          </div>
        </FadeIn>

        {/* Interactive 3D Desktop Folders Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12 sm:gap-y-14">
          {CLIENT_FOLDERS.map((folder, idx) => (
            <ClientFolderCard
              key={folder.id}
              folder={folder}
              index={idx}
              onOpen={setSelectedFolder}
            />
          ))}
        </div>
      </div>

      {/* Folder Drawer / Modal */}
      <AnimatePresence>
        {selectedFolder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6"
            onClick={() => setSelectedFolder(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 24 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[32px] border border-[#D7E2EA]/25 bg-[#0C0C0C] p-6 sm:p-8 md:p-10 text-[#D7E2EA] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedFolder(null)}
                aria-label="Close client folder"
                className="sticky float-right top-0 z-10 rounded-full bg-white/10 p-2 text-[#D7E2EA] hover:bg-white/20 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="mb-6 pr-10">
                <span
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white mb-3"
                  style={{ backgroundColor: selectedFolder.tabColor }}
                >
                  {selectedFolder.number} / {selectedFolder.category} • {selectedFolder.year}
                </span>
                <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
                  {selectedFolder.client}
                </h3>
                <p className="mt-3 text-sm sm:text-base font-light text-[#D7E2EA]/80 leading-relaxed max-w-2xl">
                  {selectedFolder.summary}
                </p>
              </div>

              {/* Metrics Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
                {selectedFolder.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.04] px-4 py-3.5"
                  >
                    <span
                      className="block text-2xl sm:text-3xl font-black"
                      style={{ color: selectedFolder.accentColor }}
                    >
                      {metric.value}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-[#D7E2EA]/65">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Deliverables Pills */}
              <div className="mb-7">
                <h4 className="text-xs font-semibold uppercase tracking-widest text-[#D7E2EA]/60 mb-3">
                  Campaign Deliverables
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedFolder.deliverables.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/20 bg-white/[0.05] px-3.5 py-1.5 text-xs sm:text-sm text-white"
                    >
                      <CheckCircle2
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: selectedFolder.accentColor }}
                      />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Visual Assets Grid */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-[#D7E2EA]/60 mb-3">
                  Campaign Visuals
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {selectedFolder.previews.map((preview) => (
                    <div
                      key={preview.src}
                      className="overflow-hidden rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03]"
                    >
                      <img
                        src={preview.src}
                        alt={preview.alt}
                        loading="lazy"
                        className="w-full h-44 sm:h-48 object-cover"
                      />
                      <div className="px-3.5 py-2.5 text-xs font-medium text-[#D7E2EA]/85">
                        {preview.caption}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
