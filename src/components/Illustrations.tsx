import React from 'react';
import { VentureId } from '../data/ventures';

/**
 * Editorial hand-drawn SVG illustrations strictly adhering to the 7-color palette:
 * #161616, #F4EFE6, #004C41, #D50000, #82E575, #FFFDF6, #FFFFFF
 */

export function HandshakeIllustration({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 250" fill="none" className={className} aria-hidden="true">
      <path
        d="M168 38L172 64M196 42L186 68M144 54L158 70"
        stroke="#82E575"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M12 206C30 202 42 226 30 232C20 236 18 220 34 218C52 216 66 236 90 236"
        stroke="#82E575"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M252 238C268 208 294 202 314 218C332 232 346 218 354 204"
        stroke="#82E575"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M-10 38L84 114L44 166L-10 120Z"
        fill="#FFFDF6"
        stroke="#161616"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="52" cy="128" r="3" fill="#161616" />
      <circle cx="62" cy="136" r="3" fill="#161616" />
      <path
        d="M84 114C102 104 128 100 148 108L188 126C198 131 196 144 184 146L154 142C144 140 134 148 128 158L116 176C106 184 90 176 80 166L44 166L84 114Z"
        fill="#004C41"
        stroke="#FFFDF6"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M324 -10L226 106L278 148L374 28Z"
        fill="#004C41"
        stroke="#FFFDF6"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M256 72L284 96M270 56L298 80M284 40L312 64" stroke="#FFFDF6" strokeWidth="3.5" strokeLinecap="round" />
      <rect
        x="230"
        y="94"
        width="26"
        height="32"
        rx="6"
        transform="rotate(40 230 94)"
        fill="#004C41"
        stroke="#FFFDF6"
        strokeWidth="3.5"
      />
      <circle cx="232" cy="116" r="7" fill="#FFFDF6" />
      <path d="M232 112V116L235 118" stroke="#004C41" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M226 106L182 96C166 93 152 104 142 118L128 136C122 144 134 154 144 146L164 128L186 138C194 142 204 152 198 162L174 192C166 202 152 196 146 188L122 168"
        fill="#004C41"
        stroke="#FFFDF6"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M120 174C116 184 124 192 132 186M132 186C130 196 140 202 148 194M148 194C148 204 158 208 166 200"
        stroke="#FFFDF6"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M214 166L220 176M206 180L212 188" stroke="#82E575" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function PuzzleHandIllustration({ className = 'w-16 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 22H26C26 17 31 14 35 14C39 14 44 17 44 22H54V33C59 33 62 37 62 41C62 45 59 49 54 49V56H14V45C19 45 22 41 22 37C22 33 19 29 14 29V22Z"
        fill="#D50000"
        stroke="#161616"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M46 28C52 21 62 19 72 22L88 28L82 46L64 42C58 40 53 36 48 33"
        fill="#FFFDF6"
        stroke="#161616"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M48 28C45 31 46 36 51 37C55 38 60 36 62 32"
        fill="#FFFDF6"
        stroke="#161616"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path d="M77 23L92 28L85 48L70 43Z" fill="#161616" />
    </svg>
  );
}

export function VentureEmblem({ id, className = 'w-12 h-12' }: { id: VentureId; className?: string }) {
  switch (id) {
    case 'floraxen-labs':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="10" width="48" height="44" rx="10" fill="#82E575" stroke="#161616" strokeWidth="2.8" />
          <path d="M18 25L26 32L18 39" stroke="#161616" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M31 39H46" stroke="#161616" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="44" cy="21" r="3.5" fill="#004C41" stroke="#161616" strokeWidth="2" />
        </svg>
      );
    case 'lumora-studio':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#FFFDF6" stroke="#161616" strokeWidth="2.8" />
          <path
            d="M32 16L36.5 27.5L48 32L36.5 36.5L32 48L27.5 36.5L16 32L27.5 27.5L32 16Z"
            fill="#D50000"
            stroke="#161616"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'medprofile-bangladesh':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="10" width="44" height="44" rx="12" fill="#004C41" stroke="#161616" strokeWidth="2.8" />
          <path
            d="M27 19H37V27H45V37H37V45H27V37H19V27H27V19Z"
            fill="#82E575"
            stroke="#161616"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'felow-webstar':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 18C18 14 26 15 32 20C38 15 46 14 54 18V48C46 44 38 45 32 50C26 45 18 44 10 48V18Z"
            fill="#82E575"
            stroke="#161616"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M32 20V50" stroke="#161616" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="21" cy="29" r="3" fill="#FFFDF6" stroke="#161616" strokeWidth="2" />
          <circle cx="43" cy="29" r="3" fill="#FFFDF6" stroke="#161616" strokeWidth="2" />
        </svg>
      );
    case 'sable':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="8" width="36" height="48" rx="6" fill="#FFFDF6" stroke="#161616" strokeWidth="2.8" />
          <circle cx="26" cy="21" r="4.5" fill="#D50000" stroke="#161616" strokeWidth="2.2" />
          <path d="M35 19H43M35 24H41" stroke="#161616" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M21 34H43M21 41H43M21 48H35" stroke="#161616" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'al-jabin-publications':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="10" width="40" height="44" rx="6" fill="#F4EFE6" stroke="#161616" strokeWidth="2.8" />
          <path d="M21 10V54" stroke="#161616" strokeWidth="2.8" />
          <rect x="27" y="19" width="18" height="10" rx="2" fill="#82E575" stroke="#161616" strokeWidth="2.2" />
          <path d="M27 37H44M27 43H39" stroke="#161616" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
  }
}
