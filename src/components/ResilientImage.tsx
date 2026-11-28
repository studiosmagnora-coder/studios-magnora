import React, { useState } from 'react';
import {
  MonitorSmartphone,
  Code2,
  PenTool,
  Flag,
  ShoppingBag,
  Megaphone,
  Compass,
  Palette,
  LayoutGrid,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import { STITCH_ASSETS } from '../data/studioData';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#e7deff] via-[#f1ebff] to-[#d9bdfe] flex flex-col items-center justify-center p-4 text-center"
      >
        <Sparkles className="w-6 h-6 text-[#4d3c8a] mb-2" aria-hidden="true" />
        <span className="font-serif text-sm font-medium text-[#1c1a29]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

interface MagnoraLogoProps {
  inverted?: boolean;
  className?: string;
}

export const MagnoraLogo: React.FC<MagnoraLogoProps> = ({
  inverted = false,
  className = 'w-8 h-8',
}) => {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    if (inverted) {
      return (
        <span
          className={`relative inline-block overflow-hidden rounded-lg border border-white/15 shadow-sm shrink-0 ${className.includes('w-') ? className : `w-9 h-9 ${className}`}`}
        >
          <img
            src={STITCH_ASSETS.logo}
            alt="Magnora Studios"
            onError={() => setImgError(true)}
            className="absolute max-w-none pointer-events-none select-none"
            style={{
              width: '482.31%',
              height: '482.31%',
              left: '-353.85%',
              top: '-347.69%',
            }}
          />
        </span>
      );
    }

    return (
      <span
        className={`relative inline-block overflow-hidden rounded-lg shrink-0 ${className.includes('w-') ? className : `w-9 h-9 ${className}`}`}
      >
        <img
          src={STITCH_ASSETS.logo}
          alt="Magnora Studios"
          onError={() => setImgError(true)}
          className="absolute max-w-none pointer-events-none select-none mix-blend-multiply"
          style={{
            width: '313.5%',
            height: '313.5%',
            left: '-113.5%',
            top: '-24.75%',
          }}
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center w-8 h-8 rounded-lg font-serif font-semibold text-base shrink-0 ${
        inverted ? 'bg-[#6554a4] text-white' : 'bg-[#4d3c8a] text-white'
      }`}
      aria-hidden="true"
    >
      M
    </span>
  );
};

export const ServiceIcon: React.FC<{
  name: string;
  className?: string;
}> = ({ name, className = 'w-6 h-6' }) => {
  switch (name) {
    case 'devices':
      return <MonitorSmartphone className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'draw':
      return <PenTool className={className} aria-hidden="true" />;
    case 'flag':
      return <Flag className={className} aria-hidden="true" />;
    case 'shopping_bag':
      return <ShoppingBag className={className} aria-hidden="true" />;
    case 'campaign':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'explore':
      return <Compass className={className} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} aria-hidden="true" />;
    case 'responsive_layout':
      return <LayoutGrid className={className} aria-hidden="true" />;
    case 'trending_up':
      return <TrendingUp className={className} aria-hidden="true" />;
    default:
      return <Sparkles className={className} aria-hidden="true" />;
  }
};
