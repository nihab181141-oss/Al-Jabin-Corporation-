import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { HandshakeIllustration, PuzzleHandIllustration } from './Illustrations';

interface HeroBentoProps {
  onExploreVentures: () => void;
  onDiscoverCorporation: () => void;
}

export function HeroBento({ onExploreVentures, onDiscoverCorporation }: HeroBentoProps) {
  return (
    <section aria-label="Al Jabin Corporation overview" className="pt-5 pb-8 sm:pt-10 sm:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Wide Landscape Main Hero Card */}
          <div className="md:col-span-2 lg:col-start-1 lg:col-span-8 lg:row-start-1 bg-[#F4EFE6] text-[#161616] rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 sm:gap-8">
            <div>
              <p className="font-mono-label text-[11px] sm:text-xs text-[#D50000] tracking-wide mb-3 sm:mb-4">
                AL JABIN CORPORATION
              </p>

              <h1 className="font-display text-[2.2rem] sm:text-[3.85rem] lg:text-[4.75rem] leading-[0.95] tracking-tight text-[#004C41] text-balance">
                Building Ventures.
                <br />
                Creating Possibilities.
              </h1>

              <p className="mt-4 sm:mt-6 font-condensed text-lg sm:text-2xl text-[#161616]/85 leading-snug max-w-2xl">
                An entrepreneurial business group developing ventures across technology, creative services, education, healthcare digital identity, career solutions, and publishing.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1 sm:pt-2">
              <button
                type="button"
                onClick={onExploreVentures}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-2xl bg-[#D50000] text-[#FFFDF6] font-condensed font-bold text-base hover:bg-[#161616] transition-colors duration-150 sm:whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
              >
                <span>Explore Our Ventures</span>
                <ArrowDownRight className="w-5 h-5 shrink-0" />
              </button>

              <button
                type="button"
                onClick={onDiscoverCorporation}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-2xl bg-[#FFFDF6] border border-[#161616]/20 text-[#161616] font-condensed font-bold text-base hover:bg-[#004C41] hover:text-[#FFFDF6] transition-colors duration-150 sm:whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
              >
                <span>Discover Our Corporation</span>
              </button>
            </div>
          </div>

          {/* Tall Portrait Right Card */}
          <div className="md:col-span-2 lg:col-start-9 lg:col-span-4 lg:row-start-1 lg:row-span-2 bg-[#004C41] text-[#FFFDF6] rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6">
            <div>
              <p className="font-mono-label text-[11px] sm:text-xs text-[#82E575]">
                Founder-Led Business Group
              </p>
              <h2 className="mt-2.5 sm:mt-3 font-display text-2xl sm:text-4xl tracking-tight leading-[0.96] text-[#FFFDF6]">
                Six Independent Ventures
              </h2>
              <p className="mt-2.5 sm:mt-3 font-condensed text-base text-[#FFFDF6]/85 leading-relaxed">
                Each venture operates with its own identity and purpose while contributing to one shared entrepreneurial vision.
              </p>
            </div>

            <div className="my-1 sm:my-2 flex-1 flex items-center justify-center">
              <HandshakeIllustration className="w-full h-full max-h-[190px] sm:max-h-[260px]" />
            </div>

            <div className="pt-3.5 sm:pt-4 border-t border-[#FFFDF6]/20 font-mono-label text-xs text-[#82E575]">
              [ al jabin corporation ]
            </div>
          </div>

          {/* Side-by-Side Bottom-Left Card */}
          <div className="lg:col-start-1 lg:col-span-4 lg:row-start-2 bg-[#D50000] rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex">
            <div className="bg-[#F4EFE6] text-[#161616] rounded-xl sm:rounded-2xl p-4 sm:p-5 w-full flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono-label text-xs text-[#D50000]">
                  Portfolio Structure
                </p>
                <PuzzleHandIllustration className="w-14 h-10 sm:w-16 sm:h-11 shrink-0" />
              </div>
              <p className="font-condensed italic font-bold text-xl sm:text-2xl text-[#161616] leading-snug">
                Distinct ventures built around practical real-world needs.
              </p>
            </div>
          </div>

          {/* Side-by-Side Bottom-Center Card */}
          <div className="lg:col-start-5 lg:col-span-4 lg:row-start-2 bg-[#FFFDF6] text-[#161616] rounded-2xl sm:rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-3 sm:gap-4">
            <p className="font-mono-label text-xs text-[#004C41]">
              Industries Covered
            </p>
            <p className="font-condensed font-bold text-lg sm:text-xl text-[#161616] leading-snug">
              Technology · Creative Services · Healthcare Identity · Education Tech · Career Tools · Publishing
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
