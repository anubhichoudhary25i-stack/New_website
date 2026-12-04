import React, { useEffect, useRef, useState } from 'react';

interface EyeTrackState {
  x: number;
  y: number;
}

const SingleEye: React.FC<{ offset: EyeTrackState; blinking: boolean }> = ({
  offset,
  blinking,
}) => {
  return (
    <span
      className="relative inline-flex items-center justify-center align-middle mx-[0.03em] overflow-hidden rounded-full bg-white border-[2.5px] sm:border-[3px] border-[#0C0C0C] shadow-[inset_0_4px_8px_rgba(12,12,12,0.18)]"
      style={{
        width: '0.66em',
        height: '0.78em',
        verticalAlign: '-0.06em',
      }}
      aria-hidden="true"
    >
      {/* Iris + Pupil */}
      <span
        className="relative flex items-center justify-center rounded-full bg-[#19202B] transition-transform duration-75 ease-out will-change-transform"
        style={{
          width: '46%',
          height: '46%',
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        }}
      >
        <span className="w-[54%] h-[54%] rounded-full bg-[#07090D]" />
        {/* Specular Pixar catchlight */}
        <span className="absolute top-[16%] right-[18%] w-[26%] h-[26%] rounded-full bg-white" />
        <span className="absolute bottom-[20%] left-[22%] w-[12%] h-[12%] rounded-full bg-white/75" />
      </span>

      {/* Eyelid blink */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 bg-[#0C0C0C] transition-transform duration-100 ease-in-out origin-top will-change-transform"
        style={{
          height: '100%',
          transform: blinking ? 'scaleY(1)' : 'scaleY(0)',
        }}
      />
    </span>
  );
};

export const InteractiveEyes: React.FC = () => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [gaze, setGaze] = useState<EyeTrackState>({ x: 0, y: 0 });
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const angle = Math.atan2(dy, dx);
      const maxTravel = Math.max(4, Math.min(11, rect.height * 0.14));
      const distanceFactor = Math.min(1, Math.hypot(dx, dy) / 260);

      targetX = Math.cos(angle) * maxTravel * distanceFactor;
      targetY = Math.sin(angle) * maxTravel * distanceFactor;

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          setGaze({ x: targetX, y: targetY });
          rafId = 0;
        });
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let blinkTimeout: number | undefined;
    const scheduleBlink = () => {
      const wait = 2600 + Math.random() * 3400;
      blinkTimeout = window.setTimeout(() => {
        setBlinking(true);
        window.setTimeout(() => {
          setBlinking(false);
          scheduleBlink();
        }, 140);
      }, wait);
    };

    scheduleBlink();
    return () => {
      if (blinkTimeout) clearTimeout(blinkTimeout);
    };
  }, []);

  return (
    <span ref={containerRef} className="inline-flex items-center">
      <SingleEye offset={gaze} blinking={blinking} />
      <SingleEye offset={gaze} blinking={blinking} />
    </span>
  );
};
