import React, { useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { VENTURES, Venture, VentureId } from '../data/ventures';
import { BrandLogo } from './BrandLogo';

interface VentureNetworkProps {
  selectedVentureId: VentureId | null;
  onSelectVentureNode: (id: VentureId | null) => void;
  onOpenVenturePage: (id: VentureId) => void;
  onExploreAllVentures: () => void;
}

// Exact vertical centers (px) inside the 516px-tall desktop probability tree
// 6 rows * 76px height + 5 gaps * 12px = 516px
const TREE_HEIGHT = 516;
const ROOT_Y = 258;
const NODE_Y_CENTERS = [38, 126, 214, 302, 390, 478];

// Level-2 right column: Summary card (228px, center = 114) + 12px gap + 276px focus leaf stack
const SUMMARY_CARD_CENTER_Y = 114;
const FOCUS_Y_4 = [270, 342, 414, 486]; // 4 * 60px + 3 * 12px = 276px (starts at 240)
const FOCUS_Y_5 = [264, 321, 378, 435, 492]; // 5 * 48px + 4 * 9px = 276px (starts at 240)

function getFocusLeafCenters(count: number): number[] {
  if (count === 5) return FOCUS_Y_5;
  return FOCUS_Y_4.slice(0, count);
}

function MobileExpandedBranch({
  venture,
  onClose,
  onOpenVenturePage,
}: {
  venture: Venture;
  onClose: () => void;
  onOpenVenturePage: (id: VentureId) => void;
}) {
  return (
    <motion.div
      key={venture.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="relative pl-3.5 sm:pl-7 mt-2.5 sm:mt-3 border-l-2 border-[#82E575] ml-1.5 sm:ml-4 space-y-2.5 sm:space-y-3"
    >
      {/* Level-2 Venture Overview Node */}
      <div className="relative bg-[#F4EFE6] text-[#161616] rounded-2xl border-2 border-[#82E575] p-4 sm:p-5">
        <span
          aria-hidden="true"
          className="absolute -left-3.5 sm:-left-7 top-7 w-3.5 sm:w-7 h-0.5 bg-[#82E575]"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[19px] sm:-left-[33px] top-[23px] w-2.5 h-2.5 rounded-full bg-[#82E575] border-2 border-[#161616]"
        />

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href={venture.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${venture.name} official website (opens in a new tab)`}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#FFFDF6] border border-[#161616]/15 p-1.5 sm:p-2 flex items-center justify-center shrink-0"
            >
              <BrandLogo venture={venture} className="w-full h-full" />
            </a>
            <div className="min-w-0">
              <p className="font-mono-label text-[10px] sm:text-[11px] text-[#D50000] truncate">
                {venture.number} · {venture.industry}
              </p>
              <h3 className="font-display text-xl sm:text-2xl tracking-tight text-[#004C41] leading-none mt-0.5 truncate">
                {venture.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Collapse ${venture.name} branch`}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#161616] text-[#FFFDF6] hover:bg-[#D50000] transition-colors duration-150 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-3 font-condensed text-base text-[#161616]/90 leading-relaxed">
          {venture.overview}
        </p>

        <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5">
          <a
            href={venture.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${venture.ctaLabel} (opens in a new tab)`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[44px] rounded-xl bg-[#D50000] text-[#FFFDF6] font-condensed font-bold text-sm hover:bg-[#161616] transition-colors duration-150 sm:whitespace-nowrap text-center"
          >
            <span>{venture.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>

          <button
            type="button"
            onClick={() => onOpenVenturePage(venture.id)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[44px] rounded-xl bg-[#FFFDF6] border border-[#161616]/20 text-[#161616] font-condensed font-bold text-sm hover:bg-[#004C41] hover:text-[#FFFDF6] transition-colors duration-150 sm:whitespace-nowrap cursor-pointer"
          >
            <span>Open Venture Page</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>

      {/* Level-2 Focus Area Sub-Branches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {venture.focus.map((item, idx) => (
          <div
            key={item.title}
            className="relative bg-[#FFFDF6] text-[#161616] rounded-xl border border-[#161616]/15 px-3.5 sm:px-4 py-3 flex items-center justify-between gap-2.5"
          >
            <span
              aria-hidden="true"
              className="md:hidden absolute -left-3.5 sm:-left-7 top-1/2 -translate-y-1/2 w-3.5 sm:w-7 h-0.5 bg-[#82E575]"
            />
            <span
              aria-hidden="true"
              className="md:hidden absolute -left-[19px] sm:-left-[33px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#82E575] border-2 border-[#161616]"
            />
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-5 h-5 rounded-md bg-[#82E575] text-[#161616] flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
              <span className="font-condensed font-bold text-sm sm:text-base leading-tight">
                {item.title}
              </span>
            </div>
            <span className="font-mono-label text-[10px] sm:text-[11px] text-[#004C41] shrink-0">
              {venture.number}.{idx + 1}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function VentureNetwork({
  selectedVentureId,
  onSelectVentureNode,
  onOpenVenturePage,
  onExploreAllVentures,
}: VentureNetworkProps) {
  const [hoveredVentureId, setHoveredVentureId] = useState<VentureId | null>(null);

  const activeIndex = selectedVentureId
    ? VENTURES.findIndex((v) => v.id === selectedVentureId)
    : -1;
  const activeVenture = activeIndex >= 0 ? VENTURES[activeIndex] : null;
  const hoveredIndex = hoveredVentureId
    ? VENTURES.findIndex((v) => v.id === hoveredVentureId)
    : -1;

  const handleToggleNode = (id: VentureId) => {
    onSelectVentureNode(selectedVentureId === id ? null : id);
  };

  const focusCenters = activeVenture
    ? getFocusLeafCenters(activeVenture.focus.length)
    : [];

  return (
    <section
      id="corporate-network"
      aria-labelledby="network-heading"
      className="py-8 sm:py-14"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-6 sm:mb-8">
          <div className="max-w-2xl">
            <p className="font-mono-label text-[11px] sm:text-xs text-[#82E575] mb-2">
              OUR CORPORATE STRUCTURE
            </p>
            <h2
              id="network-heading"
              className="font-display text-[2.15rem] sm:text-5xl tracking-tight text-[#FFFDF6] leading-[0.96] text-balance"
            >
              One Vision. Six Ventures.
            </h2>
            <p className="mt-2.5 sm:mt-3 font-condensed text-base sm:text-xl text-[#FFFDF6]/80 leading-relaxed">
              Explore how Al Jabin Corporation branches from one parent company into six independent ventures across distinct industries. Select any venture branch to trace its focus areas.
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreAllVentures}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-2xl bg-[#F4EFE6] text-[#161616] font-condensed font-bold text-sm sm:text-base hover:bg-[#82E575] transition-colors duration-150 whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#82E575]"
          >
            <span>Explore All Ventures</span>
            <ArrowDownRight className="w-4 h-4" />
          </button>
        </div>

        {/* Architectural Probability Tree Canvas */}
        <div
          className="rounded-2xl sm:rounded-3xl border border-[#FFFDF6]/15 bg-[#161616] p-3.5 sm:p-7 lg:p-8"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255, 253, 246, 0.08) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        >
          {/* ================= DESKTOP PROBABILITY TREE (LEFT -> RIGHT) ================= */}
          <div className="hidden lg:block">
            {/* Tree Stage Headings */}
            <div className="flex items-center pb-5 mb-5 border-b border-[#FFFDF6]/12 font-mono-label text-[11px] tracking-wider text-[#FFFDF6]/55">
              <div className="w-[175px] xl:w-[215px] shrink-0">
                ROOT · PARENT GROUP
              </div>
              <div className="w-[64px] xl:w-[96px] shrink-0" />
              <div className="w-[232px] xl:w-[270px] shrink-0 text-[#82E575]">
                STAGE 01 · SIX VENTURE BRANCHES
              </div>
              <div className="w-[56px] xl:w-[88px] shrink-0" />
              <div className="flex-1 min-w-0">
                STAGE 02 · OUTCOME &amp; BUSINESS FOCUS LEAVES
              </div>
            </div>

            <div className="flex items-stretch">
              {/* LEVEL 0: Root Parent Node (Vertically centered at y = 258) */}
              <div className="w-[175px] xl:w-[215px] h-[516px] shrink-0 flex items-center">
                <div className="relative w-full bg-[#F4EFE6] text-[#161616] rounded-2xl border-2 border-[#82E575] px-4 py-6">
                  <p className="font-mono-label text-[10px] text-[#D50000] tracking-wider">
                    PARENT COMPANY
                  </p>
                  <p className="mt-1.5 font-display text-2xl xl:text-[1.7rem] tracking-tight text-[#004C41] leading-[0.95]">
                    AL JABIN CORPORATION
                  </p>
                  <p className="mt-2 font-condensed text-sm text-[#161616]/75 leading-snug">
                    1 Group · 6 Independent Ventures
                  </p>

                  {/* Root Branching Vertex Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#82E575] border-2 border-[#161616] z-10"
                  />
                </div>
              </div>

              {/* STAGE 1 BRANCHES: Straight Diagonal Probability Tree Limbs (Root -> 6 Ventures) */}
              <div className="w-[64px] xl:w-[96px] h-[516px] shrink-0" aria-hidden="true">
                <svg
                  viewBox={`0 0 100 ${TREE_HEIGHT}`}
                  fill="none"
                  className="w-full h-[516px] overflow-visible"
                  preserveAspectRatio="none"
                >
                  {/* Unhighlighted Tree Branches */}
                  {VENTURES.map((venture, idx) => {
                    const targetY = NODE_Y_CENTERS[idx];
                    const isHighlighted =
                      selectedVentureId === venture.id || hoveredVentureId === venture.id;
                    if (isHighlighted) return null;

                    return (
                      <motion.path
                        key={venture.id}
                        d={`M 0 ${ROOT_Y} L 100 ${targetY}`}
                        stroke={
                          selectedVentureId
                            ? 'rgba(255, 253, 246, 0.16)'
                            : 'rgba(255, 253, 246, 0.30)'
                        }
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0.4 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      />
                    );
                  })}

                  {/* Active / Hovered Tree Branch */}
                  {VENTURES.map((venture, idx) => {
                    const targetY = NODE_Y_CENTERS[idx];
                    const isSelected = selectedVentureId === venture.id;
                    const isHovered = hoveredVentureId === venture.id;
                    if (!isSelected && !isHovered) return null;

                    return (
                      <motion.path
                        key={`branch-active-${venture.id}`}
                        d={`M 0 ${ROOT_Y} L 100 ${targetY}`}
                        stroke="#82E575"
                        strokeWidth={isSelected ? 3 : 2.25}
                        strokeLinecap="round"
                        initial={{ pathLength: 0.15 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      />
                    );
                  })}
                </svg>
              </div>

              {/* LEVEL 1: Six Venture Branch Nodes (Fixed 76px rows + 12px gaps = 516px) */}
              <div
                role="list"
                aria-label="Al Jabin Corporation venture tree branches"
                className="w-[232px] xl:w-[270px] h-[516px] shrink-0 flex flex-col gap-[12px]"
              >
                {VENTURES.map((venture) => {
                  const isSelected = selectedVentureId === venture.id;
                  const isHovered = hoveredVentureId === venture.id;

                  return (
                    <div key={venture.id} role="listitem" className="relative h-[76px] shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleNode(venture.id)}
                        onMouseEnter={() => setHoveredVentureId(venture.id)}
                        onMouseLeave={() => setHoveredVentureId(null)}
                        aria-expanded={isSelected}
                        aria-label={`${venture.name} — ${venture.industry}. ${
                          isSelected ? 'Collapse branch outcomes' : 'Expand branch outcomes'
                        }`}
                        className={`relative w-full h-[76px] rounded-2xl px-3.5 flex items-center justify-between gap-2.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#82E575] ${
                          isSelected
                            ? 'bg-[#004C41] text-[#FFFDF6] border-2 border-[#82E575]'
                            : 'bg-[#FFFDF6]/[0.06] text-[#FFFDF6] border border-[#FFFDF6]/20 hover:bg-[#FFFDF6]/[0.12] hover:border-[#82E575]/70'
                        }`}
                      >
                        {/* Left Input Vertex Dot */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-[#161616] transition-colors duration-150 ${
                            isSelected || isHovered ? 'bg-[#82E575]' : 'bg-[#FFFDF6]/50'
                          }`}
                        />

                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-[#FFFDF6] p-1.5 flex items-center justify-center border border-[#161616]/15 shrink-0">
                            <BrandLogo venture={venture} className="w-full h-full" />
                          </div>

                          <div className="min-w-0">
                            <span className="block font-condensed font-bold text-[15px] leading-tight truncate">
                              {venture.number}. {venture.name}
                            </span>
                            <span
                              className={`block mt-0.5 font-mono-label text-[10px] leading-tight truncate ${
                                isSelected ? 'text-[#82E575]' : 'text-[#FFFDF6]/65'
                              }`}
                            >
                              {venture.industry}
                            </span>
                          </div>
                        </div>

                        <ChevronRight
                          className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                            isSelected ? 'text-[#82E575] translate-x-0.5' : 'text-[#FFFDF6]/50'
                          }`}
                        />

                        {/* Right Output Vertex Dot */}
                        <span
                          aria-hidden="true"
                          className={`absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-[#161616] transition-colors duration-150 ${
                            isSelected || isHovered ? 'bg-[#82E575]' : 'bg-[#FFFDF6]/35'
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* STAGE 2 BRANCHES: Venture -> Outcome Card & Business Focus Leaves */}
              <div className="w-[56px] xl:w-[88px] h-[516px] shrink-0" aria-hidden="true">
                <svg
                  viewBox={`0 0 100 ${TREE_HEIGHT}`}
                  fill="none"
                  className="w-full h-[516px] overflow-visible"
                  preserveAspectRatio="none"
                >
                  {activeVenture && activeIndex >= 0 ? (
                    <>
                      {/* Branch to Venture Overview & Action Card */}
                      <motion.path
                        key={`sub-summary-${activeVenture.id}`}
                        d={`M 0 ${NODE_Y_CENTERS[activeIndex]} L 100 ${SUMMARY_CARD_CENTER_Y}`}
                        stroke="#82E575"
                        strokeWidth="2.75"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      />

                      {/* Branches to Each Business Focus Leaf */}
                      {focusCenters.map((targetY, leafIdx) => (
                        <motion.path
                          key={`sub-leaf-${activeVenture.id}-${leafIdx}`}
                          d={`M 0 ${NODE_Y_CENTERS[activeIndex]} L 100 ${targetY}`}
                          stroke="#82E575"
                          strokeWidth="2"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{
                            duration: 0.25,
                            delay: 0.04 * (leafIdx + 1),
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        />
                      ))}
                    </>
                  ) : (
                    /* Subtle Dotted Preview Stems When Collapsed */
                    VENTURES.map((venture, idx) => {
                      const isHovered = hoveredIndex === idx;
                      return (
                        <path
                          key={`preview-stem-${venture.id}`}
                          d={`M 0 ${NODE_Y_CENTERS[idx]} L 100 ${ROOT_Y}`}
                          stroke={isHovered ? '#82E575' : 'rgba(255, 253, 246, 0.16)'}
                          strokeWidth={isHovered ? 2 : 1.25}
                          strokeDasharray={isHovered ? undefined : '4 5'}
                          strokeLinecap="round"
                        />
                      );
                    })
                  )}
                </svg>
              </div>

              {/* LEVEL 2: Outcome Panel + Individual Focus Leaf Nodes (516px exact height) */}
              <div className="flex-1 min-w-0 h-[516px]">
                <AnimatePresence mode="wait">
                  {activeVenture ? (
                    <motion.div
                      key={`stage2-${activeVenture.id}`}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="h-[516px] flex flex-col justify-between"
                    >
                      {/* Top Outcome Summary & CTA Node (228px) */}
                      <div className="relative h-[228px] bg-[#F4EFE6] text-[#161616] rounded-2xl border-2 border-[#82E575] p-5 flex flex-col justify-between">
                        <span
                          aria-hidden="true"
                          className="absolute -left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#82E575] border-2 border-[#161616]"
                        />

                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <a
                              href={activeVenture.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Visit ${activeVenture.name} official website (opens in a new tab)`}
                              className="w-12 h-12 rounded-xl bg-[#FFFDF6] border border-[#161616]/15 p-1.5 flex items-center justify-center hover:border-[#004C41] transition-colors duration-150 shrink-0"
                            >
                              <BrandLogo venture={activeVenture} className="w-full h-full" />
                            </a>
                            <div className="min-w-0">
                              <p className="font-mono-label text-[10px] text-[#D50000] truncate">
                                BRANCH {activeVenture.number} · {activeVenture.industry}
                              </p>
                              <h3 className="font-display text-2xl xl:text-[1.75rem] tracking-tight text-[#004C41] leading-none mt-0.5 truncate">
                                {activeVenture.name}
                              </h3>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => onSelectVentureNode(null)}
                            aria-label={`Collapse ${activeVenture.name} branch`}
                            className="inline-flex items-center gap-1 font-mono-label text-[11px] text-[#161616]/70 hover:text-[#D50000] shrink-0 cursor-pointer"
                          >
                            <span>Collapse</span>
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="font-condensed text-sm xl:text-[15px] text-[#161616]/90 leading-snug">
                          {activeVenture.overview}
                        </p>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <a
                            href={activeVenture.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${activeVenture.ctaLabel} (opens in a new tab)`}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D50000] text-[#FFFDF6] font-condensed font-bold text-sm hover:bg-[#161616] transition-colors duration-150 whitespace-nowrap"
                          >
                            <span>{activeVenture.ctaLabel}</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>

                          <button
                            type="button"
                            onClick={() => onOpenVenturePage(activeVenture.id)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFFDF6] border border-[#161616]/20 text-[#161616] font-condensed font-bold text-sm hover:bg-[#004C41] hover:text-[#FFFDF6] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                          >
                            <span>Open Venture Page</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Bottom Focus Area Leaf Branches (276px exact height) */}
                      <div
                        className={`h-[276px] flex flex-col ${
                          activeVenture.focus.length === 5 ? 'gap-[9px]' : 'gap-[12px]'
                        }`}
                      >
                        {activeVenture.focus.map((item, idx) => (
                          <div
                            key={item.title}
                            className={`relative bg-[#FFFDF6] text-[#161616] rounded-xl px-4 border border-[#161616]/15 flex items-center justify-between gap-3 ${
                              activeVenture.focus.length === 5 ? 'h-[48px]' : 'h-[60px]'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#82E575] border-2 border-[#161616]"
                            />

                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="w-5 h-5 rounded-md bg-[#82E575] text-[#161616] flex items-center justify-center shrink-0">
                                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                              </span>
                              <span className="font-condensed font-bold text-[15px] leading-tight truncate">
                                {item.title}
                              </span>
                            </div>

                            <span className="font-mono-label text-[10px] text-[#004C41] shrink-0">
                              {activeVenture.number}.{idx + 1}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    /* Initial Collapsed Guide Node Centered at y = 258 */
                    <motion.div
                      key="stage2-empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="h-[516px] flex items-center"
                    >
                      <div className="relative w-full rounded-2xl border border-dashed border-[#FFFDF6]/25 bg-[#FFFDF6]/[0.03] p-7">
                        <span
                          aria-hidden="true"
                          className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#FFFDF6]/40 border-2 border-[#161616]"
                        />

                        <p className="font-mono-label text-xs text-[#82E575]">
                          STAGE 02 · BRANCH OUTCOMES
                        </p>
                        <h3 className="mt-2 font-display text-3xl tracking-tight text-[#FFFDF6] leading-[0.98]">
                          Select Any Venture Branch
                        </h3>
                        <p className="mt-3 font-condensed text-lg text-[#FFFDF6]/75 leading-relaxed">
                          Click any of the six ventures in Stage 01 to trace its tree branch into its business overview, focus area leaf nodes, and official destination.
                        </p>

                        <div className="mt-5 pt-4 border-t border-[#FFFDF6]/12 flex items-center justify-between font-mono-label text-[11px] text-[#FFFDF6]/60">
                          <span>1 PARENT GROUP</span>
                          <span>→</span>
                          <span>6 VENTURES</span>
                          <span>→</span>
                          <span>25 FOCUS LEAVES</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* ================= TABLET & MOBILE VERTICAL TREE DIAGRAM ================= */}
          <div className="lg:hidden">
            {/* Root Parent Node */}
            <div className="relative bg-[#F4EFE6] text-[#161616] rounded-2xl border-2 border-[#82E575] p-4 sm:p-5">
              <p className="font-mono-label text-[10px] sm:text-[11px] text-[#D50000]">
                ROOT · PARENT COMPANY
              </p>
              <p className="mt-1 font-display text-2xl sm:text-3xl tracking-tight text-[#004C41] leading-none">
                AL JABIN CORPORATION
              </p>
              <p className="mt-1.5 font-mono-label text-[10px] text-[#161616]/65">
                Tap any venture branch below to expand its focus leaves
              </p>
              <span
                aria-hidden="true"
                className="absolute -bottom-2 left-2 sm:left-4 w-3.5 h-3.5 rounded-full bg-[#82E575] border-2 border-[#161616]"
              />
            </div>

            {/* Vertical Tree Trunk + 6 Venture Branches */}
            <div className="relative pl-4 sm:pl-8 mt-4 space-y-2.5 sm:space-y-3 border-l-2 border-[#FFFDF6]/25 ml-2 sm:ml-4">
              {VENTURES.map((venture) => {
                const isSelected = selectedVentureId === venture.id;

                return (
                  <div key={venture.id} className="relative">
                    {/* Horizontal Tree Branch Connector */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-4 sm:-left-8 top-8 w-4 sm:w-8 h-0.5 transition-colors duration-150 ${
                        isSelected ? 'bg-[#82E575]' : 'bg-[#FFFDF6]/30'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[21px] sm:-left-[37px] top-[27px] w-2.5 h-2.5 rounded-full border-2 border-[#161616] ${
                        isSelected ? 'bg-[#82E575]' : 'bg-[#FFFDF6]/50'
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => handleToggleNode(venture.id)}
                      aria-expanded={isSelected}
                      className={`w-full min-h-[64px] rounded-2xl p-3 sm:p-4 flex items-center justify-between gap-3 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#82E575] ${
                        isSelected
                          ? 'bg-[#004C41] text-[#FFFDF6] border-2 border-[#82E575]'
                          : 'bg-[#FFFDF6]/[0.06] text-[#FFFDF6] border border-[#FFFDF6]/20 hover:bg-[#FFFDF6]/[0.12]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FFFDF6] p-1.5 flex items-center justify-center shrink-0">
                          <BrandLogo venture={venture} className="w-full h-full" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-condensed font-bold text-base sm:text-lg leading-tight truncate">
                            {venture.number}. {venture.name}
                          </p>
                          <p
                            className={`font-mono-label text-[10px] sm:text-[11px] truncate ${
                              isSelected ? 'text-[#82E575]' : 'text-[#FFFDF6]/70'
                            }`}
                          >
                            {venture.industry}
                          </p>
                        </div>
                      </div>

                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-150 ${
                          isSelected ? 'rotate-180 text-[#82E575]' : 'text-[#FFFDF6]/60'
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isSelected && (
                        <MobileExpandedBranch
                          venture={venture}
                          onClose={() => onSelectVentureNode(null)}
                          onOpenVenturePage={onOpenVenturePage}
                        />
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
