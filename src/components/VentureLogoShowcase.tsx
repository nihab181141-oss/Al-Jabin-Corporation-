import React from 'react';
import { VENTURES, VentureId } from '../data/ventures';

interface VentureLogoShowcaseProps {
  activeVentureId?: VentureId | null;
  onSelectVenture: (id: VentureId) => void;
}

function VentureLockup({ id }: { id: VentureId }) {
  switch (id) {
    case 'felow-webstar':
      return (
        <div className="flex flex-col items-center justify-center select-none leading-[0.86] text-[#161616]">
          <span className="font-sans font-black text-[1.15rem] sm:text-[1.75rem] tracking-[-0.04em]">
            FeLoW
          </span>
          <span className="font-sans font-black text-[1.15rem] sm:text-[1.75rem] tracking-[-0.04em]">
            WebStaR
          </span>
        </div>
      );

    case 'sable':
      return (
        <div className="flex items-center gap-2 sm:gap-2.5 select-none text-[#161616]">
          {/* Stepped pathway pillar emblem */}
          <svg
            viewBox="0 0 44 52"
            fill="none"
            className="w-6 h-8 sm:w-9 sm:h-11 shrink-0"
            aria-hidden="true"
          >
            <path d="M6 12L17 4V48H6V12Z" fill="#004C41" />
            <path d="M19 4L30 10V48H19V4Z" fill="#00695C" />
            <path d="M32 10L40 15V48H32V10Z" fill="#161616" />
            <path
              d="M11 48C11 36 27 33 27 23C27 17 20 15 16 14"
              stroke="#F4EFE6"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-sans font-black text-[1.1rem] sm:text-[1.6rem] tracking-[0.06em] uppercase">
            SABLE
          </span>
        </div>
      );

    case 'al-jabin-publications':
      return (
        <div className="flex flex-col items-center justify-center select-none text-[#161616] text-center">
          <span className="font-serif font-bold text-[1.1rem] sm:text-[1.65rem] leading-[0.9] tracking-[-0.03em]">
            AL JABIN
          </span>
          <span className="font-serif font-semibold text-[0.62rem] sm:text-[0.9rem] leading-none tracking-[0.08em] mt-1">
            PUBLICATIONS
          </span>
        </div>
      );

    case 'floraxen-labs':
      return (
        <div className="flex items-center gap-1.5 sm:gap-2 select-none text-[#004C41]">
          <svg
            viewBox="0 0 36 36"
            fill="none"
            className="w-5 h-5 sm:w-8 sm:h-8 shrink-0"
            aria-hidden="true"
          >
            <circle cx="18" cy="18" r="11" stroke="#004C41" strokeWidth="2.5" />
            <path
              d="M13 23L22 14M22 14H15.5M22 14V20.5"
              stroke="#D50000"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-sans font-bold text-[1rem] sm:text-[1.6rem] tracking-[-0.03em] text-[#004C41] whitespace-nowrap">
            Floraxen Labs
          </span>
        </div>
      );

    case 'medprofile-bangladesh':
      return (
        <div className="flex flex-col items-center justify-center select-none text-center">
          <div className="flex items-center font-sans font-black text-[1.5rem] sm:text-[2.15rem] leading-none tracking-[-0.06em]">
            <span className="text-[#161616]">M</span>
            <span className="relative inline-flex items-center text-[#004C41]">
              P
              <span
                aria-hidden="true"
                className="absolute right-[2px] sm:right-[3px] top-[5px] sm:top-[8px] w-2 h-2 sm:w-2.5 sm:h-2.5 flex items-center justify-center"
              >
                <span className="absolute w-2 sm:w-2.5 h-[2px] sm:h-[2.5px] bg-[#F4EFE6]" />
                <span className="absolute h-2 sm:h-2.5 w-[2px] sm:w-[2.5px] bg-[#F4EFE6]" />
              </span>
            </span>
          </div>
          <span className="font-sans font-bold text-[0.6rem] sm:text-[0.78rem] tracking-[0.14em] text-[#004C41] leading-none mt-1">
            MEDPROFILE
          </span>
          <span className="font-mono-label text-[7px] sm:text-[9px] tracking-[0.18em] sm:tracking-[0.22em] text-[#161616]/75 leading-none mt-1 whitespace-nowrap">
            — BANGLADESH —
          </span>
        </div>
      );

    case 'lumora-studio':
      return (
        <div className="flex items-center gap-2 sm:gap-2.5 select-none text-[#161616]">
          <svg
            viewBox="0 0 36 42"
            fill="none"
            className="w-5 h-6 sm:w-8 sm:h-9 shrink-0"
            aria-hidden="true"
          >
            <path d="M5 4L15 11V30H5V4Z" fill="#161616" />
            <path d="M5 30H31L23 39H5V30Z" fill="#161616" />
            <path d="M15 22L23 30H15V22Z" fill="#D50000" />
          </svg>
          <div className="flex flex-col leading-none text-left">
            <span className="font-sans font-black text-[0.9rem] sm:text-[1.2rem] tracking-[0.06em] uppercase">
              LUMORA
            </span>
            <span className="font-mono-label text-[8px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.22em] text-[#004C41] mt-0.5">
              STUDIO
            </span>
          </div>
        </div>
      );
  }
}

const ROW_ONE_IDS: VentureId[] = [
  'felow-webstar',
  'sable',
  'al-jabin-publications',
];

const ROW_TWO_IDS: VentureId[] = [
  'floraxen-labs',
  'medprofile-bangladesh',
  'lumora-studio',
];

export function VentureLogoShowcase({
  activeVentureId = null,
  onSelectVenture,
}: VentureLogoShowcaseProps) {
  const ventureMap = new Map(VENTURES.map((v) => [v.id, v]));

  const renderLogoButton = (id: VentureId) => {
    const venture = ventureMap.get(id);
    if (!venture) return null;
    const isActive = activeVentureId === id;

    return (
      <button
        key={id}
        type="button"
        onClick={() => onSelectVenture(id)}
        aria-current={isActive ? 'page' : undefined}
        aria-label={`Open ${venture.name} page (${venture.industry})`}
        className={`group relative py-2.5 px-1 sm:px-2 min-h-[52px] flex flex-col items-center justify-center bg-transparent border-0 cursor-pointer transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004C41] ${
          isActive ? 'opacity-100' : 'opacity-90 hover:opacity-100'
        }`}
      >
        <VentureLockup id={id} />
        {isActive && (
          <span
            aria-hidden="true"
            className="block mx-auto mt-2 w-8 h-0.5 bg-[#D50000]"
          />
        )}
      </button>
    );
  };

  return (
    <section
      aria-label="Al Jabin Corporation venture brands showcase"
      className="bg-[#F4EFE6] text-[#161616] border-t border-[#161616]/12"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-14">
        <p className="text-center font-mono-label text-[10px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.18em] text-[#004C41] mb-4 sm:mb-5">
          AL JABIN CORPORATION · SIX PORTFOLIO VENTURES
        </p>

        {/* Top Hairline Divider */}
        <div className="h-px w-full bg-[#161616]/15" />

        {/* Unboxed Borderless Floating Logo Showcase */}
        <div className="py-7 sm:py-12">
          {/* Tablet & Desktop: Balanced 3 + 3 Centered Rows */}
          <div className="hidden sm:flex flex-col items-center gap-10">
            <div className="w-full flex items-center justify-around gap-8 md:gap-12">
              {ROW_ONE_IDS.map(renderLogoButton)}
            </div>
            <div className="w-full flex items-center justify-around gap-8 md:gap-12">
              {ROW_TWO_IDS.map(renderLogoButton)}
            </div>
          </div>

          {/* Mobile: Clean 2-Column Unboxed Grid Sized Safely Down to 320px */}
          <div className="sm:hidden grid grid-cols-2 gap-x-3 gap-y-6 items-center justify-items-center">
            {[...ROW_ONE_IDS, ...ROW_TWO_IDS].map(renderLogoButton)}
          </div>
        </div>

        {/* Bottom Hairline Divider */}
        <div className="h-px w-full bg-[#161616]/15" />

        <p className="mt-4 text-center font-mono-label text-[10px] sm:text-[11px] text-[#161616]/65 leading-relaxed">
          Tap any venture brand above to open its dedicated page
        </p>
      </div>
    </section>
  );
}
