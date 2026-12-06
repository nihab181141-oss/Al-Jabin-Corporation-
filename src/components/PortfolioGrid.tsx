import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { VENTURES, Venture, VentureId } from '../data/ventures';
import { BrandLogo } from './BrandLogo';

interface PortfolioGridProps {
  selectedVentureId?: VentureId | null;
  onSelectVenture: (id: VentureId) => void;
}

function VentureCard({
  venture,
  isHighlighted,
  onSelectVenture,
}: {
  venture: Venture;
  isHighlighted: boolean;
  onSelectVenture: (id: VentureId) => void;
}) {
  const highlightRing = isHighlighted ? 'ring-2 ring-[#82E575]' : '';

  if (venture.cardTheme === 'crimson') {
    return (
      <article
        id={venture.id}
        className={`${venture.gridSpan} ${highlightRing} bg-[#D50000] rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex transition-shadow duration-150`}
      >
        <div className="bg-[#F4EFE6] text-[#161616] rounded-xl sm:rounded-2xl p-5 sm:p-7 w-full flex flex-col justify-between gap-5 sm:gap-6">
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
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#FFFDF6] p-1.5 border border-[#161616]/12 flex items-center justify-center shrink-0 hover:border-[#D50000] transition-colors duration-150"
              >
                <BrandLogo venture={venture} className="w-full h-full" />
              </a>
            </div>

            <h3 className="mt-3 sm:mt-4 font-display text-2xl sm:text-4xl tracking-tight text-[#D50000] leading-none">
              {venture.name}
            </h3>

            <p className="mt-2.5 sm:mt-3 font-condensed text-base sm:text-lg text-[#161616]/90 leading-relaxed">
              {venture.overview}
            </p>

            <div className="mt-4 space-y-2">
              <p className="font-mono-label text-[11px] text-[#004C41] leading-relaxed">
                Core Focus: {venture.focus.map((f) => f.title).join(' · ')}
              </p>
              <p className="font-condensed text-sm text-[#161616]/75 leading-relaxed">
                <span className="font-bold text-[#161616]">Serves:</span> {venture.whoItServes}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#161616]/15 flex flex-col-reverse sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelectVenture(venture.id)}
              className="inline-flex items-center justify-center sm:justify-start gap-1.5 min-h-[40px] font-mono-label text-xs text-[#161616] hover:text-[#D50000] underline underline-offset-4 cursor-pointer"
            >
              <span>Read Venture Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href={venture.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${venture.ctaLabel} (opens in a new tab)`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 sm:py-2.5 min-h-[44px] rounded-xl bg-[#D50000] text-[#FFFDF6] font-condensed font-bold text-sm hover:bg-[#161616] transition-colors duration-150 sm:whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
            >
              <span>{venture.ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  const themeClasses: Record<
    Exclude<Venture['cardTheme'], 'crimson'>,
    {
      bg: string;
      text: string;
      accent: string;
      meta: string;
      focus: string;
      servesLabel: string;
      servesText: string;
      divider: string;
      link: string;
      btn: string;
    }
  > = {
    forest: {
      bg: 'bg-[#004C41]',
      text: 'text-[#FFFDF6]',
      accent: 'text-[#82E575]',
      meta: 'text-[#FFFDF6]/85',
      focus: 'text-[#82E575]',
      servesLabel: 'text-[#FFFDF6]',
      servesText: 'text-[#FFFDF6]/80',
      divider: 'border-[#FFFDF6]/20',
      link: 'text-[#FFFDF6] hover:text-[#82E575]',
      btn: 'bg-[#82E575] text-[#161616] hover:bg-[#FFFDF6]',
    },
    cream: {
      bg: 'bg-[#F4EFE6]',
      text: 'text-[#161616]',
      accent: 'text-[#004C41]',
      meta: 'text-[#161616]/85',
      focus: 'text-[#D50000]',
      servesLabel: 'text-[#161616]',
      servesText: 'text-[#161616]/75',
      divider: 'border-[#161616]/15',
      link: 'text-[#161616] hover:text-[#004C41]',
      btn: 'bg-[#004C41] text-[#FFFDF6] hover:bg-[#161616]',
    },
    offwhite: {
      bg: 'bg-[#FFFDF6]',
      text: 'text-[#161616]',
      accent: 'text-[#161616]',
      meta: 'text-[#161616]/85',
      focus: 'text-[#004C41]',
      servesLabel: 'text-[#161616]',
      servesText: 'text-[#161616]/75',
      divider: 'border-[#161616]/15',
      link: 'text-[#161616] hover:text-[#D50000]',
      btn: 'bg-[#161616] text-[#FFFDF6] hover:bg-[#D50000]',
    },
  };

  const theme = themeClasses[venture.cardTheme];

  return (
    <article
      id={venture.id}
      className={`${venture.gridSpan} ${highlightRing} ${theme.bg} ${theme.text} rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6 transition-shadow duration-150`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 sm:gap-4">
          <p className={`font-mono-label text-[11px] sm:text-xs ${theme.meta}`}>
            {venture.number} · {venture.industry}
          </p>
          <a
            href={venture.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${venture.name} website (opens in a new tab)`}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#FFFDF6] p-1.5 border border-[#161616]/12 flex items-center justify-center shrink-0 hover:border-[#82E575] transition-colors duration-150"
          >
            <BrandLogo venture={venture} className="w-full h-full" />
          </a>
        </div>

        <h3 className={`mt-3 sm:mt-4 font-display text-2xl sm:text-4xl tracking-tight leading-none ${theme.accent}`}>
          {venture.name}
        </h3>

        <p className={`mt-2.5 sm:mt-3 font-condensed text-base sm:text-lg leading-relaxed ${theme.meta}`}>
          {venture.overview}
        </p>

        <div className="mt-4 space-y-2">
          <p className={`font-mono-label text-[11px] leading-relaxed ${theme.focus}`}>
            Core Focus: {venture.focus.map((f) => f.title).join(' · ')}
          </p>
          <p className={`font-condensed text-sm leading-relaxed ${theme.servesText}`}>
            <span className={`font-bold ${theme.servesLabel}`}>Serves:</span> {venture.whoItServes}
          </p>
        </div>
      </div>

      <div className={`pt-4 border-t ${theme.divider} flex flex-col-reverse sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3`}>
        <button
          type="button"
          onClick={() => onSelectVenture(venture.id)}
          className={`inline-flex items-center justify-center sm:justify-start gap-1.5 min-h-[40px] font-mono-label text-xs underline underline-offset-4 cursor-pointer ${theme.link}`}
        >
          <span>Read Venture Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <a
          href={venture.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${venture.ctaLabel} (opens in a new tab)`}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 sm:py-2.5 min-h-[44px] rounded-xl font-condensed font-bold text-sm transition-colors duration-150 sm:whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#82E575] ${theme.btn}`}
        >
          <span>{venture.ctaLabel}</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </a>
      </div>
    </article>
  );
}

export function PortfolioGrid({ selectedVentureId = null, onSelectVenture }: PortfolioGridProps) {
  return (
    <section id="ventures" aria-labelledby="ventures-heading" className="py-8 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-6 sm:mb-8">
          <p className="font-mono-label text-[11px] sm:text-xs text-[#82E575] mb-2">
            Our Venture Portfolio
          </p>
          <h2
            id="ventures-heading"
            className="font-display text-[2.15rem] sm:text-5xl tracking-tight text-[#FFFDF6] leading-[0.96] text-balance"
          >
            Our Ventures
          </h2>
          <p className="mt-2.5 sm:mt-3 font-condensed text-base sm:text-xl text-[#FFFDF6]/80 leading-relaxed">
            A growing portfolio of independent ventures, each focused on solving different problems and creating opportunities within its respective industry. Open any venture&apos;s dedicated page for a full breakdown or visit its official website directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {VENTURES.map((venture) => (
            <VentureCard
              key={venture.id}
              venture={venture}
              isHighlighted={selectedVentureId === venture.id}
              onSelectVenture={onSelectVenture}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
