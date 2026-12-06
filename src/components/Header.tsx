import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { PageRoute } from '../App';
import { FOUNDER, VENTURES, VentureId } from '../data/ventures';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigatePage: (
    target: 'home' | 'about' | 'leadership' | 'contact',
    scrollSelector?: string
  ) => void;
  onSelectVenture: (id: VentureId) => void;
}

export function Header({
  currentRoute,
  onNavigatePage,
  onSelectVenture,
}: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const handlePageClick = (
    target: 'home' | 'about' | 'leadership' | 'contact',
    scrollSelector?: string
  ) => {
    setDrawerOpen(false);
    onNavigatePage(target, scrollSelector);
  };

  const handleVentureClick = (id: VentureId) => {
    setDrawerOpen(false);
    onSelectVenture(id);
  };

  const activeVentureId =
    currentRoute.type === 'venture' ? currentRoute.ventureId : null;

  const navItems: {
    label: string;
    target: 'home' | 'about' | 'leadership' | 'contact';
    scrollSelector?: string;
    isActive: boolean;
  }[] = [
    { label: 'Home', target: 'home', isActive: currentRoute.type === 'home' },
    { label: 'About', target: 'about', isActive: currentRoute.type === 'about' },
    {
      label: 'Our Ventures',
      target: 'home',
      scrollSelector: '#ventures',
      isActive: currentRoute.type === 'venture',
    },
    {
      label: 'Leadership',
      target: 'leadership',
      isActive: currentRoute.type === 'leadership',
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#161616]/95 backdrop-blur-sm border-b border-[#FFFDF6]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-3 sm:gap-6 lg:gap-8">
          {/* Zone 1: Parent corporation wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handlePageClick('home');
            }}
            className="font-display text-lg sm:text-xl md:text-2xl tracking-tight text-[#FFFDF6] hover:text-[#82E575] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82E575] rounded-sm"
          >
            AL JABIN CORPORATION
          </a>

          {/* Zone 2: Corporate Page Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.target === 'home' ? '#/' : `#/${item.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handlePageClick(item.target, item.scrollSelector);
                }}
                aria-current={item.isActive && !item.scrollSelector ? 'page' : undefined}
                className={`font-mono-label text-xs tracking-tight py-1 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82E575] ${
                  item.isActive
                    ? 'text-[#82E575] border-[#82E575]'
                    : 'text-[#FFFDF6]/85 border-transparent hover:text-[#82E575] hover:border-[#82E575]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Contact Page CTA + Hamburger Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                handlePageClick('contact');
              }}
              aria-current={currentRoute.type === 'contact' ? 'page' : undefined}
              className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl font-condensed font-bold text-sm tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#82E575] ${
                currentRoute.type === 'contact'
                  ? 'bg-[#82E575] text-[#161616]'
                  : 'bg-[#D50000] text-[#FFFDF6] hover:bg-[#FFFDF6] hover:text-[#161616]'
              }`}
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="venture-navigation-drawer"
              aria-label="Open venture and corporate navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#F4EFE6] text-[#161616] hover:bg-[#82E575] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#82E575]"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Right-to-Left Slide-Out Drawer Menu */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 bg-[#161616]/75"
            />

            <motion.aside
              id="venture-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Ventures and corporate pages navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md h-full bg-[#F4EFE6] text-[#161616] border-l border-[#161616]/15 flex flex-col justify-between overflow-y-auto p-5 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 sm:pb-5 border-b border-[#161616]/15">
                  <span className="font-display text-xl sm:text-2xl tracking-tight text-[#004C41] truncate">
                    AL JABIN CORPORATION
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#161616] text-[#FFFDF6] hover:bg-[#D50000] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Six Venture Single Pages */}
                <div className="mt-6">
                  <p className="font-mono-label text-xs text-[#D50000] mb-3">
                    Six Venture Pages
                  </p>
                  <nav aria-label="Venture single pages" className="space-y-2">
                    {VENTURES.map((venture) => {
                      const isActive = activeVentureId === venture.id;
                      return (
                        <button
                          key={venture.id}
                          type="button"
                          onClick={() => handleVentureClick(venture.id)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`w-full px-4 py-3 rounded-2xl flex items-center justify-between gap-3 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616] ${
                            isActive
                              ? 'bg-[#004C41] text-[#FFFDF6]'
                              : 'bg-[#FFFDF6] text-[#161616] hover:bg-[#82E575]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-9 h-9 rounded-xl bg-[#FFFDF6] border border-[#161616]/12 p-1 flex items-center justify-center shrink-0">
                              <BrandLogo venture={venture} className="w-full h-full" />
                            </span>
                            <div className="min-w-0">
                              <span className="block font-condensed font-bold text-lg leading-tight truncate">
                                {venture.number}. {venture.name}
                              </span>
                              <span
                                className={`block font-mono-label text-[11px] mt-0.5 truncate ${
                                  isActive ? 'text-[#82E575]' : 'text-[#161616]/65'
                                }`}
                              >
                                {venture.industry}
                              </span>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Corporate Pages */}
                <div className="mt-7 pt-6 border-t border-[#161616]/15">
                  <p className="font-mono-label text-xs text-[#004C41] mb-3">
                    Corporate Pages
                  </p>
                  <nav aria-label="Corporate pages" className="grid grid-cols-2 gap-2">
                    {[
                      { label: 'Home & Ventures', target: 'home' as const },
                      { label: 'About & Vision', target: 'about' as const },
                      { label: 'Leadership', target: 'leadership' as const },
                      { label: 'Contact', target: 'contact' as const },
                    ].map((link) => {
                      const isCurrent = currentRoute.type === link.target;
                      return (
                        <button
                          key={link.label}
                          type="button"
                          onClick={() => handlePageClick(link.target)}
                          className={`px-3 py-3 min-h-[44px] rounded-xl font-condensed font-bold text-sm sm:text-base text-left transition-colors duration-150 cursor-pointer ${
                            isCurrent
                              ? 'bg-[#004C41] text-[#FFFDF6]'
                              : 'bg-[#FFFDF6] text-[#161616] hover:bg-[#161616] hover:text-[#FFFDF6]'
                          }`}
                        >
                          {link.label}
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="mt-8 pt-5 border-t border-[#161616]/15 flex items-center justify-between gap-4">
                <div>
                  <p className="font-condensed font-bold text-sm text-[#161616]">
                    {FOUNDER.name}
                  </p>
                  <p className="font-mono-label text-[11px] text-[#161616]/70">
                    {FOUNDER.position}
                  </p>
                </div>

                <a
                  href={FOUNDER.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit founder portfolio website (opens in a new tab)"
                  className="inline-flex items-center gap-1 font-mono-label text-xs text-[#004C41] hover:text-[#D50000] underline underline-offset-4"
                >
                  <span>Founder Portfolio</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
