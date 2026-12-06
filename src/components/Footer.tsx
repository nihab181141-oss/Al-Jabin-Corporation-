import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FOUNDER, VENTURES } from '../data/ventures';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigatePage: (
    target: 'home' | 'about' | 'leadership' | 'contact',
    scrollSelector?: string
  ) => void;
}

export function Footer({ onNavigatePage }: FooterProps) {
  return (
    <footer className="border-t border-[#FFFDF6]/12 bg-[#161616] text-[#FFFDF6] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          {/* Column 01 — Corporation */}
          <div className="lg:col-span-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('home');
              }}
              className="font-display text-2xl sm:text-3xl tracking-tight text-[#FFFDF6] hover:text-[#82E575] transition-colors duration-150"
            >
              AL JABIN CORPORATION
            </a>
            <p className="mt-2 font-condensed italic font-bold text-lg text-[#82E575]">
              Building Ventures. Creating Possibilities.
            </p>
            <p className="mt-2 font-condensed text-base text-[#FFFDF6]/75 max-w-sm leading-relaxed">
              An entrepreneurial business group developing ventures across multiple industries.
            </p>
          </div>

          {/* Column 02 — Corporate */}
          <div className="lg:col-span-2">
            <p className="font-mono-label text-xs text-[#82E575] mb-3">
              Corporate
            </p>
            <ul className="space-y-1.5">
              {[
                { label: 'About Us', target: 'about' as const },
                { label: 'Our Vision', target: 'about' as const, scrollSelector: '#vision' },
                { label: 'Leadership', target: 'leadership' as const },
                { label: 'Our Ventures', target: 'home' as const, scrollSelector: '#ventures' },
                { label: 'Contact', target: 'contact' as const },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.target === 'home' ? '#/' : `#/${item.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePage(item.target, item.scrollSelector);
                    }}
                    className="inline-flex items-center min-h-[36px] font-condensed font-bold text-base text-[#FFFDF6]/85 hover:text-[#82E575] transition-colors duration-150"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 03 — Our Ventures */}
          <div className="lg:col-span-3">
            <p className="font-mono-label text-xs text-[#82E575] mb-3">
              Our Ventures
            </p>
            <ul className="space-y-1.5">
              {VENTURES.map((venture) => (
                <li key={venture.id}>
                  <a
                    href={venture.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${venture.name} (opens in a new tab)`}
                    className="inline-flex items-center gap-2 min-h-[36px] font-condensed font-bold text-base text-[#FFFDF6]/85 hover:text-[#82E575] transition-colors duration-150"
                  >
                    <span className="w-5 h-5 rounded-md bg-[#FFFDF6] p-0.5 flex items-center justify-center shrink-0">
                      <BrandLogo venture={venture} className="w-full h-full" />
                    </span>
                    <span>{venture.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-75 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 04 — Connect */}
          <div className="lg:col-span-3">
            <p className="font-mono-label text-xs text-[#82E575] mb-3">
              Connect
            </p>
            <p className="font-condensed text-base text-[#FFFDF6]/85">
              Founder: <span className="font-bold text-[#FFFDF6]">{FOUNDER.name}</span>
            </p>
            <div className="mt-3 space-y-1.5">
              <a
                href={FOUNDER.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Nihab Al Mahjabin portfolio (opens in a new tab)"
                className="inline-flex items-center gap-1 min-h-[36px] font-mono-label text-xs text-[#FFFDF6]/80 hover:text-[#82E575] underline underline-offset-4"
              >
                <span>Founder Portfolio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <div>
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('contact');
                  }}
                  className="inline-flex items-center min-h-[36px] font-mono-label text-xs text-[#82E575] hover:text-[#FFFDF6] underline underline-offset-4"
                >
                  Partnership Inquiries
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-9 sm:mt-10 pt-6 border-t border-[#FFFDF6]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 font-mono-label text-[11px] sm:text-xs text-[#FFFDF6]/65">
          <p>© 2026 Al Jabin Corporation. All Rights Reserved.</p>
          <p>Founded and led by Nihab Al Mahjabin.</p>
        </div>
      </div>
    </footer>
  );
}
