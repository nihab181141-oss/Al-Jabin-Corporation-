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

// Cinematic editorial easing curve
const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.34, ease: CINEMATIC_EASE }}
      className="relative pl-3.5 sm:pl-7 mt-2.5 sm:mt-3 border-l-2 border-[#82E575] ml-1.5 sm:ml-4 space-y-2.5 sm:space-y-3"
    >
      {/* Level-2 Venture Overview Node */}
      <motion.div
        initial={{ opacity: 0, x: 12, scale: 0.985 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.38, delay: 0.04, ease: CINEMATIC_EASE }}
        className="relative bg-[#F4EFE6] text-[#161616] rounded-2xl border-2 border-[#82E575] p-4 sm:p-5"
      >
        <span
          aria-hidden="true"
          className="absolute -left-3.5 sm:-left-7 top-7 w-3.5 sm:w-7 h-0.5 bg-[#82E575]"
        />
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.25, delay: 0.1, ease: CINEMATIC_EASE }}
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
      </motion.div>

      {/* Level-2 Focus Area Sub-Branches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {venture.focus.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.32,
              delay: 0.1 + idx * 0.055,
              ease: CINEMATIC_EASE,
            }}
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
          </motion.div>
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

        {/* Architectural Probability Tree Canvas (Target Element) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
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
              <div className="flex-1 min-w-0 transition-colors duration-300">
                {activeVenture ? (
                  <span className="text-[#82E575]">
                    STAGE 02 · {activeVenture.name.toUpperCase()} OUTCOMES
                  </span>
                ) : (
                  <span>STAGE 02 · OUTCOME &amp; BUSINESS FOCUS LEAVES</span>
                )}
              </div>
            </div>

            <div className="flex items-stretch">
              {/* LEVEL 0: Root Parent Node (Vertically centered at y = 258) */}
              <motion.div
                initial={{ opacity: 0, x: -16, scale: 0.96 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: CINEMATIC_EASE }}
                className="w-[175px] xl:w-[215px] h-[516px] shrink-0 flex items-center"
              >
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
                  <motion.span
                    aria-hidden="true"
                    animate={{
                      scale: selectedVentureId || hoveredVentureId ? 1.2 : 1,
                    }}
                    transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
                    className="absolute -right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#82E575] border-2 border-[#161616] z-10"
                  />
                </div>
              </motion.div>

              {/* STAGE 1 BRANCHES: Straight Diagonal Probability Tree Limbs (Root -> 6 Ventures) */}
              <div className="w-[64px] xl:w-[96px] h-[516px] shrink-0" aria-hidden="true">
                <svg
                  viewBox={`0 0 100 ${TREE_HEIGHT}`}
                  fill="none"
                  className="w-full h-[516px] overflow-visible"
                  preserveAspectRatio="none"
                >
                  {/* Base Tree Branches */}
                  {VENTURES.map((venture, idx) => {
                    const targetY = NODE_Y_CENTERS[idx];
                    const isHighlighted =
                      selectedVentureId === venture.id || hoveredVentureId === venture.id;
                    if (isHighlighted) return null;

                    return (
                      <motion.path
                        key={venture.id}
                        d={`M 0 ${ROOT_Y} L 100 ${targetY}`}
                        stroke="#FFFDF6"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, strokeOpacity: 0 }}
                        whileInView={{
                          pathLength: 1,
                          strokeOpacity: selectedVentureId ? 0.14 : 0.28,
                        }}
                        viewport={{ once: true, amount: 0.2 }}
                        animate={{
                          strokeOpacity: selectedVentureId ? 0.14 : 0.28,
                        }}
                        transition={{
                          pathLength: {
                            duration: 0.65,
                            delay: 0.1 + idx * 0.055,
                            ease: CINEMATIC_EASE,
                          },
                          strokeOpacity: { duration: 0.32, ease: CINEMATIC_EASE },
                        }}
                      />
                    );
                  })}

                  {/* Active / Hovered Tree Branch + Traveling Pulse */}
                  {VENTURES.map((venture, idx) => {
                    const targetY = NODE_Y_CENTERS[idx];
                    const isSelected = selectedVentureId === venture.id;
                    const isHovered = hoveredVentureId === venture.id;
                    if (!isSelected && !isHovered) return null;

                    return (
                      <g key={`branch-active-group-${venture.id}`}>
                        <motion.path
                          key={`branch-active-${venture.id}-${isSelected ? 'sel' : 'hov'}`}
                          d={`M 0 ${ROOT_Y} L 100 ${targetY}`}
                          stroke="#82E575"
                          strokeWidth={isSelected ? 3 : 2.25}
                          strokeLinecap="round"
                          initial={{ pathLength: 0.08, opacity: 0.4 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{ duration: 0.42, ease: CINEMATIC_EASE }}
                        />
                        {isSelected && (
                          <motion.path
                            key={`branch-pulse-${venture.id}`}
                            d={`M 0 ${ROOT_Y} L 100 ${targetY}`}
                            stroke="#FFFDF6"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            initial={{ pathLength: 0.18, pathOffset: 0, opacity: 0 }}
                            animate={{
                              pathLength: 0.18,
                              pathOffset: 0.85,
                              opacity: [0, 0.95, 0],
                            }}
                            transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
                          />
                        )}
                      </g>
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
                {VENTURES.map((venture, idx) => {
                  const isSelected = selectedVentureId === venture.id;
                  const isHovered = hoveredVentureId === venture.id;
                  const isDimmed = Boolean(selectedVentureId) && !isSelected && !isHovered;

                  return (
                    <motion.div
                      key={venture.id}
                      role="listitem"
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.18 + idx * 0.055,
                        ease: CINEMATIC_EASE,
                      }}
                      className="relative h-[76px] shrink-0"
                    >
                      <motion.button
                        type="button"
                        onClick={() => handleToggleNode(venture.id)}
                        onMouseEnter={() => setHoveredVentureId(venture.id)}
                        onMouseLeave={() => setHoveredVentureId(null)}
                        aria-expanded={isSelected}
                        aria-label={`${venture.name} — ${venture.industry}. ${
                          isSelected ? 'Collapse branch outcomes' : 'Expand branch outcomes'
                        }`}
                        animate={{
                          x: isSelected ? 4 : isHovered ? 2 : 0,
                          opacity: isDimmed ? 0.56 : 1,
                        }}
                        transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
                        className={`relative w-full h-[76px] rounded-2xl px-3.5 flex items-center justify-between gap-2.5 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#82E575] ${
                          isSelected
                            ? 'bg-[#004C41] text-[#FFFDF6] border-2 border-[#82E575]'
                            : 'bg-[#FFFDF6]/[0.06] text-[#FFFDF6] border border-[#FFFDF6]/20 hover:bg-[#FFFDF6]/[0.12] hover:border-[#82E575]/70'
                        }`}
                      >
                        {/* Left Input Vertex Dot */}
                        <motion.span
                          aria-hidden="true"
                          animate={{ scale: isSelected || isHovered ? 1.2 : 1 }}
                          transition={{ duration: 0.22, ease: CINEMATIC_EASE }}
                          className={`absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-[#161616] transition-colors duration-200 ${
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
                              className={`block mt-0.5 font-mono-label text-[10px] leading-tight truncate transition-colors duration-200 ${
                                isSelected ? 'text-[#82E575]' : 'text-[#FFFDF6]/65'
                              }`}
                            >
                              {venture.industry}
                            </span>
                          </div>
                        </div>

                        <ChevronRight
                          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                            isSelected ? 'text-[#82E575] translate-x-0.5' : 'text-[#FFFDF6]/50'
                          }`}
                        />

                        {/* Right Output Vertex Dot */}
                        <motion.span
                          aria-hidden="true"
                          animate={{ scale: isSelected ? 1.25 : 1 }}
                          transition={{ duration: 0.22, ease: CINEMATIC_EASE }}
                          className={`absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-[#161616] transition-colors duration-200 ${
                            isSelected || isHovered ? 'bg-[#82E575]' : 'bg-[#FFFDF6]/35'
                          }`}
                        />
                      </motion.button>
                    </motion.div>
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
                    <g key={`sub-group-${activeVenture.id}`}>
                      {/* Primary Branch to Venture Overview & Action Card */}
                      <motion.path
                        key={`sub-summary-${activeVenture.id}`}
                        d={`M 0 ${NODE_Y_CENTERS[activeIndex]} L 100 ${SUMMARY_CARD_CENTER_Y}`}
                        stroke="#82E575"
                        strokeWidth="2.75"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0.35 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.42, delay: 0.05, ease: CINEMATIC_EASE }}
                      />

                      {/* Traveling Highlight Pulse on Primary Stage-2 Branch */}
                      <motion.path
                        key={`sub-summary-pulse-${activeVenture.id}`}
                        d={`M 0 ${NODE_Y_CENTERS[activeIndex]} L 100 ${SUMMARY_CARD_CENTER_Y}`}
                        stroke="#FFFDF6"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0.2, pathOffset: 0, opacity: 0 }}
                        animate={{
                          pathLength: 0.2,
                          pathOffset: 0.85,
                          opacity: [0, 0.95, 0],
                        }}
                        transition={{ duration: 0.58, delay: 0.14, ease: CINEMATIC_EASE }}
                      />

                      {/* Staggered Branches to Each Business Focus Leaf */}
                      {focusCenters.map((targetY, leafIdx) => (
                        <motion.path
                          key={`sub-leaf-${activeVenture.id}-${leafIdx}`}
                          d={`M 0 ${NODE_Y_CENTERS[activeIndex]} L 100 ${targetY}`}
                          stroke="#82E575"
                          strokeWidth="2"
                          strokeLinecap="round"
                          initial={{ pathLength: 0, opacity: 0.3 }}
                          animate={{ pathLength: 1, opacity: 0.92 }}
                          transition={{
                            duration: 0.38,
                            delay: 0.1 + leafIdx * 0.055,
                            ease: CINEMATIC_EASE,
                          }}
                        />
                      ))}
                    </g>
                  ) : (
                    /* Subtle Dotted Preview Stems When Collapsed */
                    VENTURES.map((venture, idx) => {
                      const isHovered = hoveredIndex === idx;
                      return (
                        <motion.path
                          key={`preview-stem-${venture.id}`}
                          d={`M 0 ${NODE_Y_CENTERS[idx]} L 100 ${ROOT_Y}`}
                          stroke={isHovered ? '#82E575' : '#FFFDF6'}
                          strokeDasharray={isHovered ? undefined : '4 5'}
                          strokeLinecap="round"
                          initial={{ pathLength: 0, strokeOpacity: 0 }}
                          whileInView={{ pathLength: 1, strokeOpacity: 0.15 }}
                          viewport={{ once: true, amount: 0.2 }}
                          animate={{
                            strokeOpacity: isHovered ? 0.85 : 0.15,
                            strokeWidth: isHovered ? 2.25 : 1.25,
                          }}
                          transition={{
                            pathLength: {
                              duration: 0.55,
                              delay: 0.28 + idx * 0.04,
                              ease: CINEMATIC_EASE,
                            },
                            strokeOpacity: { duration: 0.24, ease: CINEMATIC_EASE },
                          }}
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
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.22, ease: CINEMATIC_EASE }}
                      className="h-[516px] flex flex-col justify-between"
                    >
                      {/* Top Outcome Summary & CTA Node (228px) */}
                      <motion.div
                        initial={{ opacity: 0, x: 18, scale: 0.985 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ duration: 0.44, delay: 0.1, ease: CINEMATIC_EASE }}
                        className="relative h-[228px] bg-[#F4EFE6] text-[#161616] rounded-2xl border-2 border-[#82E575] p-5 flex flex-col justify-between"
                      >
                        <motion.span
                          aria-hidden="true"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.28, delay: 0.16, ease: CINEMATIC_EASE }}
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
                      </motion.div>

                      {/* Bottom Focus Area Leaf Branches (276px exact height) */}
                      <div
                        className={`h-[276px] flex flex-col ${
                          activeVenture.focus.length === 5 ? 'gap-[9px]' : 'gap-[12px]'
                        }`}
                      >
                        {activeVenture.focus.map((item, idx) => (
                          <motion.div
                            key={item.title}
                            initial={{ opacity: 0, x: 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.36,
                              delay: 0.16 + idx * 0.055,
                              ease: CINEMATIC_EASE,
                            }}
                            className={`relative bg-[#FFFDF6] text-[#161616] rounded-xl px-4 border border-[#161616]/15 flex items-center justify-between gap-3 ${
                              activeVenture.focus.length === 5 ? 'h-[48px]' : 'h-[60px]'
                            }`}
                          >
                            <motion.span
                              aria-hidden="true"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{
                                duration: 0.24,
                                delay: 0.2 + idx * 0.055,
                                ease: CINEMATIC_EASE,
                              }}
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
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    /* Initial Collapsed Guide Node Centered at y = 258 */
                    <motion.div
                      key="stage2-empty"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.36, ease: CINEMATIC_EASE }}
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
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
              className="relative bg-[#F4EFE6] text-[#161616] rounded-2xl border-2 border-[#82E575] p-4 sm:p-5"
            >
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
            </motion.div>

            {/* Vertical Tree Trunk + 6 Venture Branches */}
            <div className="relative pl-4 sm:pl-8 mt-4 space-y-2.5 sm:space-y-3 border-l-2 border-[#FFFDF6]/25 ml-2 sm:ml-4">
              {VENTURES.map((venture, idx) => {
                const isSelected = selectedVentureId === venture.id;

                return (
                  <motion.div
                    key={venture.id}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.38,
                      delay: idx * 0.05,
                      ease: CINEMATIC_EASE,
                    }}
                    className="relative"
                  >
                    {/* Horizontal Tree Branch Connector */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-4 sm:-left-8 top-8 w-4 sm:w-8 h-0.5 transition-colors duration-200 ${
                        isSelected ? 'bg-[#82E575]' : 'bg-[#FFFDF6]/30'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[21px] sm:-left-[37px] top-[27px] w-2.5 h-2.5 rounded-full border-2 border-[#161616] transition-colors duration-200 ${
                        isSelected ? 'bg-[#82E575]' : 'bg-[#FFFDF6]/50'
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => handleToggleNode(venture.id)}
                      aria-expanded={isSelected}
                      className={`w-full min-h-[64px] rounded-2xl p-3 sm:p-4 flex items-center justify-between gap-3 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#82E575] ${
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
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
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
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
