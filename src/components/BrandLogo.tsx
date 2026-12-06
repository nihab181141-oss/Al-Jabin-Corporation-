import React, { useState } from 'react';
import { Venture } from '../data/ventures';
import { VentureEmblem } from './Illustrations';

interface BrandLogoProps {
  venture: Pick<Venture, 'id' | 'name' | 'logoPath'>;
  className?: string;
}

/**
 * Reusable single-source-of-truth logo renderer for all Al Jabin Corporation ventures.
 * Preserves aspect ratio, transparency, and original asset colors via object-contain.
 */
export function BrandLogo({ venture, className = 'w-12 h-12' }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return <VentureEmblem id={venture.id} className={className} />;
  }

  return (
    <div className={`${className} shrink-0 flex items-center justify-center overflow-hidden`}>
      <img
        src={venture.logoPath}
        alt={`${venture.name} logo`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-contain select-none"
      />
    </div>
  );
}
