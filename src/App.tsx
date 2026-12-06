import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { HeroBento } from './components/HeroBento';
import { VentureNetwork } from './components/VentureNetwork';
import { AboutSection } from './components/AboutSection';
import { PortfolioGrid } from './components/PortfolioGrid';
import { VisionSection } from './components/VisionSection';
import { LeadershipSection } from './components/LeadershipSection';
import { VenturePage } from './components/VenturePage';
import { ContactSection } from './components/ContactSection';
import { VentureLogoShowcase } from './components/VentureLogoShowcase';
import { Footer } from './components/Footer';
import { VENTURES, VentureId } from './data/ventures';

export type PageRoute =
  | { type: 'home' }
  | { type: 'about' }
  | { type: 'leadership' }
  | { type: 'contact' }
  | { type: 'venture'; ventureId: VentureId };

const VALID_VENTURE_IDS = new Set<VentureId>(VENTURES.map((v) => v.id));

function parseRouteFromHash(): PageRoute {
  if (typeof window === 'undefined') return { type: 'home' };
  const hash = window.location.hash;

  if (hash === '#/about') return { type: 'about' };
  if (hash === '#/leadership') return { type: 'leadership' };
  if (hash === '#/contact') return { type: 'contact' };

  if (hash.startsWith('#/')) {
    const candidate = hash.slice(2) as VentureId;
    if (VALID_VENTURE_IDS.has(candidate)) {
      return { type: 'venture', ventureId: candidate };
    }
  }

  // Fallback for direct clean URL paths on Vercel (e.g. /about, /sable)
  const pathname = window.location.pathname.replace(/\/+$/, '');
  if (pathname === '/about') return { type: 'about' };
  if (pathname === '/leadership') return { type: 'leadership' };
  if (pathname === '/contact') return { type: 'contact' };

  if (pathname.startsWith('/')) {
    const pathCandidate = pathname.slice(1) as VentureId;
    if (VALID_VENTURE_IDS.has(pathCandidate)) {
      return { type: 'venture', ventureId: pathCandidate };
    }
  }

  return { type: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromHash());
  const [selectedNetworkVentureId, setSelectedNetworkVentureId] = useState<VentureId | null>(null);
  const [contactTarget, setContactTarget] = useState<VentureId | 'corporation'>('corporation');

  useEffect(() => {
    const onRouteChange = () => {
      setRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  useEffect(() => {
    switch (route.type) {
      case 'about':
        document.title = 'About & Vision — Al Jabin Corporation';
        break;
      case 'leadership':
        document.title = 'Leadership — Al Jabin Corporation';
        break;
      case 'contact':
        document.title = 'Contact & Partnerships — Al Jabin Corporation';
        break;
      case 'venture': {
        const venture = VENTURES.find((v) => v.id === route.ventureId);
        document.title = venture
          ? `${venture.name} — Al Jabin Corporation`
          : 'Al Jabin Corporation';
        break;
      }
      default:
        document.title = 'Al Jabin Corporation — Building Ventures. Creating Possibilities.';
    }
  }, [route]);

  const scrollToElement = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateToPage = (
    target: 'home' | 'about' | 'leadership' | 'contact',
    scrollSelector?: string
  ) => {
    const nextRoute: PageRoute = { type: target };
    setRoute(nextRoute);

    const hashPath = target === 'home' ? '/' : `#/${target}`;
    window.history.pushState(null, '', hashPath);

    if (scrollSelector) {
      setTimeout(() => {
        scrollToElement(scrollSelector);
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectVenture = (id: VentureId) => {
    setRoute({ type: 'venture', ventureId: id });
    setSelectedNetworkVentureId(id);
    setContactTarget(id);
    window.history.pushState(null, '', `#/${id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInquireFromVenture = (id: VentureId) => {
    setContactTarget(id);
    navigateToPage('contact');
  };

  const handleNetworkNodeSelect = (id: VentureId | null) => {
    setSelectedNetworkVentureId(id);
    if (id) {
      setContactTarget(id);
    }
  };

  const activeVenture =
    route.type === 'venture'
      ? VENTURES.find((v) => v.id === route.ventureId) ?? null
      : null;

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[#161616] text-[#FFFDF6] flex flex-col">
        <Header
          currentRoute={route}
          onNavigatePage={navigateToPage}
          onSelectVenture={handleSelectVenture}
        />

        <main className="flex-1">
          {route.type === 'home' && (
            <>
              <HeroBento
                onExploreVentures={() => scrollToElement('#ventures')}
                onDiscoverCorporation={() => navigateToPage('about')}
              />
              <VentureNetwork
                selectedVentureId={selectedNetworkVentureId}
                onSelectVentureNode={handleNetworkNodeSelect}
                onOpenVenturePage={handleSelectVenture}
                onExploreAllVentures={() => scrollToElement('#ventures')}
              />
              <PortfolioGrid
                selectedVentureId={selectedNetworkVentureId}
                onSelectVenture={handleSelectVenture}
              />
            </>
          )}

          {route.type === 'about' && (
            <>
              <AboutSection
                onBackHome={() => navigateToPage('home')}
                onSelectVenture={handleSelectVenture}
              />
              <VisionSection />
              <VentureNetwork
                selectedVentureId={selectedNetworkVentureId}
                onSelectVentureNode={handleNetworkNodeSelect}
                onOpenVenturePage={handleSelectVenture}
                onExploreAllVentures={() => navigateToPage('home', '#ventures')}
              />
            </>
          )}

          {route.type === 'leadership' && (
            <>
              <LeadershipSection
                onBackHome={() => navigateToPage('home')}
                onContact={() => navigateToPage('contact')}
              />
              <VentureNetwork
                selectedVentureId={selectedNetworkVentureId}
                onSelectVentureNode={handleNetworkNodeSelect}
                onOpenVenturePage={handleSelectVenture}
                onExploreAllVentures={() => navigateToPage('home', '#ventures')}
              />
            </>
          )}

          {route.type === 'contact' && (
            <>
              <ContactSection
                preselectedTarget={contactTarget}
                onBackHome={() => navigateToPage('home')}
              />
              <VentureNetwork
                selectedVentureId={selectedNetworkVentureId}
                onSelectVentureNode={handleNetworkNodeSelect}
                onOpenVenturePage={handleSelectVenture}
                onExploreAllVentures={() => navigateToPage('home', '#ventures')}
              />
            </>
          )}

          {route.type === 'venture' && activeVenture && (
            <VenturePage
              venture={activeVenture}
              onBackHome={() => navigateToPage('home')}
              onSelectVenture={handleSelectVenture}
              onInquire={handleInquireFromVenture}
            />
          )}

          <VentureLogoShowcase
            activeVentureId={activeVenture?.id ?? null}
            onSelectVenture={handleSelectVenture}
          />
        </main>

        <Footer onNavigatePage={navigateToPage} />
      </div>
    </MotionConfig>
  );
}
