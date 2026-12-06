import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { FOUNDER } from '../data/ventures';

interface LeadershipSectionProps {
  onBackHome: () => void;
  onContact: () => void;
}

export function LeadershipSection({ onBackHome, onContact }: LeadershipSectionProps) {
  return (
    <section id="leadership" aria-labelledby="leadership-heading" className="pt-5 pb-10 sm:pt-10 sm:pb-16">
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
            Corporate Leadership
          </span>
        </div>

        <div className="bg-[#F4EFE6] text-[#161616] rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono-label text-[11px] sm:text-xs text-[#D50000] mb-2">
              Leadership
            </p>
            <h1
              id="leadership-heading"
              className="font-display text-[2.25rem] sm:text-5xl lg:text-6xl tracking-tight text-[#004C41] leading-[0.95]"
            >
              {FOUNDER.name}
            </h1>
            <p className="mt-2 font-condensed italic font-bold text-lg sm:text-xl text-[#161616]">
              {FOUNDER.position} · Al Jabin Corporation
            </p>

            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
              <a
                href={FOUNDER.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${FOUNDER.name} portfolio website (opens in a new tab)`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 min-h-[46px] rounded-xl bg-[#161616] text-[#FFFDF6] font-condensed font-bold text-sm hover:bg-[#004C41] transition-colors duration-150 sm:whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
              >
                <span>Founder Portfolio</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={onContact}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 min-h-[46px] rounded-xl bg-[#FFFDF6] border border-[#161616]/20 text-[#161616] font-condensed font-bold text-sm hover:bg-[#D50000] hover:text-[#FFFDF6] transition-colors duration-150 sm:whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
              >
                <span>Contact Leadership</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4 sm:space-y-5 pt-5 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#161616]/15 lg:pl-8">
            <p className="font-condensed text-lg sm:text-2xl text-[#161616]/90 leading-relaxed">
              {FOUNDER.description}
            </p>
            <p className="font-condensed text-base sm:text-lg text-[#161616]/80 leading-relaxed">
              {FOUNDER.stewardshipDetails}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
