import React from 'react';
import { APPROACH_PRINCIPLES } from '../data/ventures';

const PRINCIPLE_LAYOUTS = [
  'lg:col-start-5 lg:col-span-4 lg:row-start-1 bg-[#F4EFE6] text-[#161616]',
  'lg:col-start-9 lg:col-span-4 lg:row-start-1 bg-[#FFFDF6] text-[#161616]',
  'lg:col-start-5 lg:col-span-4 lg:row-start-2 bg-[#FFFDF6] text-[#161616]',
  'lg:col-start-9 lg:col-span-4 lg:row-start-2',
];

export function VisionSection() {
  return (
    <section id="vision" aria-labelledby="vision-heading" className="py-8 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Tall Portrait Vision Card */}
          <div className="md:col-span-2 lg:col-start-1 lg:col-span-4 lg:row-start-1 lg:row-span-2 bg-[#004C41] text-[#FFFDF6] rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6">
            <div>
              <p className="font-mono-label text-[11px] sm:text-xs text-[#82E575] mb-2.5 sm:mb-3">
                Our Vision &amp; Approach
              </p>
              <h2
                id="vision-heading"
                className="font-display text-[2.15rem] sm:text-5xl tracking-tight leading-[0.95] text-balance"
              >
                A Vision Built on Entrepreneurship
              </h2>
            </div>

            <div className="space-y-3.5 sm:space-y-4 font-condensed text-base sm:text-lg text-[#FFFDF6]/90 leading-relaxed">
              <p>
                Our vision is to develop a diverse portfolio of ventures that explore opportunities across industries, respond to evolving needs, and create meaningful long-term value.
              </p>
              <p>
                We believe in building businesses through innovation, execution, adaptability, and continuous development—structuring each venture around a distinct real-world need.
              </p>
            </div>

            <div className="pt-3.5 sm:pt-4 border-t border-[#FFFDF6]/20 font-mono-label text-xs text-[#82E575]">
              Four Core Principles
            </div>
          </div>

          {/* Side-by-Side 2x2 Bento Principle Cards */}
          {APPROACH_PRINCIPLES.map((principle, idx) => {
            if (idx === 3) {
              return (
                <div
                  key={principle.number}
                  className={`${PRINCIPLE_LAYOUTS[idx]} bg-[#D50000] rounded-2xl sm:rounded-3xl p-3 sm:p-4 flex`}
                >
                  <div className="bg-[#F4EFE6] text-[#161616] rounded-xl sm:rounded-2xl p-4 sm:p-5 w-full flex flex-col justify-between gap-3 sm:gap-4">
                    <p className="font-mono-label text-xs text-[#D50000]">
                      {principle.number} · Principle
                    </p>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl tracking-tight text-[#D50000] leading-none">
                        {principle.title}
                      </h3>
                      <p className="mt-2 font-condensed font-bold text-base text-[#161616] leading-snug">
                        {principle.summary}
                      </p>
                      <p className="mt-2 font-condensed text-sm text-[#161616]/80 leading-relaxed">
                        {principle.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={principle.number}
                className={`${PRINCIPLE_LAYOUTS[idx]} rounded-2xl sm:rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-3 sm:gap-4`}
              >
                <p className="font-mono-label text-xs text-[#004C41]">
                  {principle.number} · Principle
                </p>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl tracking-tight text-[#004C41] leading-none">
                    {principle.title}
                  </h3>
                  <p className="mt-2 font-condensed font-bold text-base text-[#161616] leading-snug">
                    {principle.summary}
                  </p>
                  <p className="mt-2 font-condensed text-sm text-[#161616]/80 leading-relaxed">
                    {principle.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
