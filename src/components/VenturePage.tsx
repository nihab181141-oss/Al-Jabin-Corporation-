import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { FOUNDER, VENTURES, Venture, VentureId } from '../data/ventures';
import { BrandLogo } from './BrandLogo';

interface VenturePageProps {
  venture: Venture;
  onBackHome: () => void;
  onSelectVenture: (id: VentureId) => void;
  onInquire: (id: VentureId) => void;
}

export function VenturePage({
  venture,
  onBackHome,
  onSelectVenture,
  onInquire,
}: VenturePageProps) {
  const currentIndex = VENTURES.findIndex((v) => v.id === venture.id);
  const prevVenture = VENTURES[(currentIndex - 1 + VENTURES.length) % VENTURES.length];
  const nextVenture = VENTURES[(currentIndex + 1) % VENTURES.length];

  return (
    <article aria-label={venture.name} className="pt-5 pb-10 sm:pt-10 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb Bar */}
        <div className="mb-5 sm:mb-6 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 min-h-[40px] font-mono-label text-[11px] sm:text-xs text-[#FFFDF6] hover:text-[#82E575] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82E575]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back to Al Jabin Corporation</span>
          </button>

          <span className="font-mono-label text-[11px] sm:text-xs text-[#82E575]">
            Venture {venture.number} of 0{VENTURES.length}
          </span>
        </div>

        {/* Hero Venture Summary + Strategic Context */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          <div className="lg:col-span-8 bg-[#F4EFE6] text-[#161616] rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 sm:gap-8">
            <div>
              <div className="flex items-start justify-between gap-3 sm:gap-4">
                <p className="font-mono-label text-[11px] sm:text-xs text-[#D50000]">
                  {venture.number} · {venture.industry}
                </p>
                <a
                  href={venture.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${venture.name} website (opens in a new tab)`}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#FFFDF6] border border-[#161616]/15 p-2 flex items-center justify-center shrink-0 hover:border-[#004C41] transition-colors duration-150"
                >
                  <BrandLogo venture={venture} className="w-full h-full" />
                </a>
              </div>

              <h1 className="mt-3 sm:mt-4 font-display text-[2.25rem] sm:text-5xl lg:text-7xl tracking-tight text-[#004C41] leading-[0.95] text-balance">
                {venture.name}
              </h1>

              <p className="mt-4 sm:mt-5 font-condensed font-bold text-lg sm:text-2xl text-[#161616] leading-snug max-w-3xl">
                {venture.overview}
              </p>

              <div className="mt-4 sm:mt-5 space-y-3.5 sm:space-y-4 font-condensed text-base sm:text-lg text-[#161616]/85 leading-relaxed max-w-3xl">
                {venture.detailedNarrative.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="pt-5 sm:pt-6 border-t border-[#161616]/15 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
              <a
                href={venture.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${venture.ctaLabel} (opens in a new tab)`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 min-h-[48px] rounded-2xl bg-[#D50000] text-[#FFFDF6] font-condensed font-bold text-base hover:bg-[#161616] transition-colors duration-150 text-center sm:whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
              >
                <span>{venture.ctaLabel}</span>
                <ArrowUpRight className="w-5 h-5 shrink-0" />
              </a>

              <button
                type="button"
                onClick={() => onInquire(venture.id)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 min-h-[48px] rounded-2xl bg-[#FFFDF6] border border-[#161616]/20 text-[#161616] font-condensed font-bold text-base hover:bg-[#004C41] hover:text-[#FFFDF6] transition-colors duration-150 text-center sm:whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
              >
                <span>Inquire About {venture.name}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Who It Serves & Role Within Al Jabin Corporation */}
          <div className="lg:col-span-4 flex flex-col gap-4 sm:gap-5">
            <div className="bg-[#004C41] text-[#FFFDF6] rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex-1 flex flex-col justify-between gap-5 sm:gap-6">
              <div>
                <p className="font-mono-label text-xs text-[#82E575]">
                  Target Audience
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl tracking-tight text-[#FFFDF6] leading-none">
                  Who It Serves
                </h2>
                <p className="mt-3 font-condensed text-lg text-[#FFFDF6]/90 leading-relaxed">
                  {venture.whoItServes}
                </p>
              </div>

              <div className="pt-5 border-t border-[#FFFDF6]/20">
                <p className="font-mono-label text-xs text-[#82E575]">
                  Role Within Al Jabin Corporation
                </p>
                <p className="mt-2 font-condensed text-base text-[#FFFDF6]/85 leading-relaxed">
                  {venture.strategicRole}
                </p>
              </div>
            </div>

            <div className="bg-[#D50000] rounded-2xl sm:rounded-3xl p-3 sm:p-5">
              <div className="bg-[#FFFDF6] text-[#161616] rounded-xl sm:rounded-2xl p-4 sm:p-5 flex flex-col gap-2">
                <p className="font-mono-label text-xs text-[#D50000]">
                  Corporate Governance
                </p>
                <p className="font-condensed text-base text-[#161616]/85 leading-relaxed">
                  {venture.name} operates as an independent portfolio venture under Al Jabin Corporation, founded and led by {FOUNDER.name}.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Core Focus & Scope Grid */}
        <div className="mt-8 sm:mt-10">
          <div className="mb-4 sm:mb-5">
            <p className="font-mono-label text-[11px] sm:text-xs text-[#82E575] mb-1.5">
              Detailed Scope
            </p>
            <h2 className="font-display text-3xl sm:text-4xl tracking-tight text-[#FFFDF6] leading-none">
              Core Focus &amp; Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            {venture.focus.map((item, idx) => {
              const spanClass =
                venture.focus.length === 5
                  ? idx < 2
                    ? 'lg:col-span-6'
                    : 'lg:col-span-4'
                  : idx === 0 || idx === 3
                    ? 'lg:col-span-7'
                    : 'lg:col-span-5';

              return (
                <div
                  key={item.title}
                  className={`${spanClass} bg-[#FFFDF6] text-[#161616] rounded-2xl sm:rounded-3xl p-5 sm:p-7 flex flex-col justify-between gap-3 sm:gap-4`}
                >
                  <p className="font-mono-label text-xs text-[#D50000]">
                    0{idx + 1} · Focus Area
                  </p>
                  <div>
                    <h3 className="font-display text-2xl tracking-tight text-[#004C41] leading-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-condensed text-base text-[#161616]/85 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Previous / Next Venture Navigation */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          <button
            type="button"
            onClick={() => onSelectVenture(prevVenture.id)}
            className="bg-[#F4EFE6] text-[#161616] rounded-2xl p-4 sm:p-5 min-h-[72px] flex items-center justify-between gap-4 hover:bg-[#82E575] transition-colors duration-150 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#82E575]"
          >
            <div className="min-w-0">
              <p className="font-mono-label text-[11px] sm:text-xs text-[#004C41] truncate">
                Previous Venture · {prevVenture.industry}
              </p>
              <p className="mt-1 font-display text-xl sm:text-2xl tracking-tight leading-none truncate">
                {prevVenture.name}
              </p>
            </div>
            <ArrowLeft className="w-5 h-5 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onSelectVenture(nextVenture.id)}
            className="bg-[#F4EFE6] text-[#161616] rounded-2xl p-4 sm:p-5 min-h-[72px] flex items-center justify-between gap-4 hover:bg-[#82E575] transition-colors duration-150 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#82E575]"
          >
            <div className="min-w-0">
              <p className="font-mono-label text-[11px] sm:text-xs text-[#004C41] truncate">
                Next Venture · {nextVenture.industry}
              </p>
              <p className="mt-1 font-display text-xl sm:text-2xl tracking-tight leading-none truncate">
                {nextVenture.name}
              </p>
            </div>
            <ArrowRight className="w-5 h-5 shrink-0" />
          </button>
        </div>
      </div>
    </article>
  );
}
