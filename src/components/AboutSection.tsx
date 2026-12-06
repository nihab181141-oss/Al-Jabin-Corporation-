import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { VENTURES, VentureId } from '../data/ventures';
import { BrandLogo } from './BrandLogo';

interface AboutSectionProps {
  onBackHome: () => void;
  onSelectVenture: (id: VentureId) => void;
}

export function AboutSection({ onBackHome, onSelectVenture }: AboutSectionProps) {
  return (
    <section id="about" aria-labelledby="about-heading" className="pt-5 pb-8 sm:pt-10 sm:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb */}
        <div className="mb-5 sm:mb-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 min-h-[40px] font-mono-label text-[11px] sm:text-xs text-[#FFFDF6] hover:text-[#82E575] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82E575]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back to Home</span>
          </button>

          <span className="font-mono-label text-[11px] sm:text-xs text-[#82E575]">
            About &amp; Vision
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Primary Corporate Narrative Card */}
          <div className="lg:col-span-8 bg-[#F4EFE6] text-[#161616] rounded-2xl sm:rounded-3xl p-5 sm:p-10 flex flex-col justify-between gap-6 sm:gap-8">
            <div>
              <p className="font-mono-label text-[11px] sm:text-xs text-[#D50000] mb-2.5 sm:mb-3">
                About Us · Parent Business Group
              </p>
              <h1
                id="about-heading"
                className="font-display text-[2.2rem] sm:text-5xl lg:text-6xl tracking-tight text-[#004C41] leading-[0.95] text-balance"
              >
                More Than a Collection of Businesses
              </h1>

              <div className="mt-4 sm:mt-6 space-y-3.5 sm:space-y-4 font-condensed text-base sm:text-xl text-[#161616]/90 leading-relaxed max-w-3xl">
                <p>
                  Al Jabin Corporation represents an entrepreneurial vision built around developing independent ventures with distinct purposes and business directions.
                </p>
                <p>
                  Across different industries, our portfolio explores opportunities to create practical digital solutions, develop meaningful platforms, and build businesses with long-term potential.
                </p>
                <p>
                  Each venture operates with its own identity while contributing to the broader vision of the corporation.
                </p>
              </div>
            </div>

            {/* Clear Governance Distinction */}
            <div className="pt-6 border-t border-[#161616]/15 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="font-mono-label text-xs text-[#004C41] mb-1.5">
                  Role of the Parent Corporation
                </p>
                <p className="font-condensed text-base text-[#161616]/80 leading-relaxed">
                  Al Jabin Corporation guides overall entrepreneurial vision, cross-industry strategy, new venture creation, and partnership alignment across the group.
                </p>
              </div>
              <div>
                <p className="font-mono-label text-xs text-[#D50000] mb-1.5">
                  Role of Portfolio Ventures
                </p>
                <p className="font-condensed text-base text-[#161616]/80 leading-relaxed">
                  Each portfolio venture maintains its own dedicated website, brand presentation, and specialized scope tailored to the people and organizations it serves.
                </p>
              </div>
            </div>
          </div>

          {/* Right Portfolio Index Card */}
          <div className="lg:col-span-4 bg-[#004C41] text-[#FFFDF6] rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6">
            <div>
              <p className="font-mono-label text-[11px] sm:text-xs text-[#82E575] mb-2.5 sm:mb-3">
                Portfolio Directory
              </p>
              <h2 className="font-display text-2xl sm:text-3xl tracking-tight text-[#FFFDF6] leading-none">
                Six Active Industries
              </h2>
              <p className="mt-2.5 sm:mt-3 font-condensed text-base text-[#FFFDF6]/80 leading-relaxed">
                Select any venture below to open its dedicated venture page and full scope overview.
              </p>
            </div>

            <ul className="divide-y divide-[#FFFDF6]/15">
              {VENTURES.map((venture) => (
                <li key={venture.id}>
                  <button
                    type="button"
                    onClick={() => onSelectVenture(venture.id)}
                    className="w-full py-3.5 min-h-[56px] flex items-center justify-between gap-3 text-left group hover:text-[#82E575] transition-colors duration-150 cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-[#FFFDF6] p-1 flex items-center justify-center shrink-0">
                        <BrandLogo venture={venture} className="w-full h-full" />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-condensed font-bold text-base text-[#FFFDF6] group-hover:text-[#82E575] leading-tight truncate">
                          {venture.name}
                        </span>
                        <span className="block font-mono-label text-[11px] text-[#FFFDF6]/70 truncate">
                          {venture.industry}
                        </span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono-label text-xs text-[#82E575] shrink-0">
                      <span>{venture.number}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
