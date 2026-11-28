import React from 'react';

interface SparkleProps {
  className?: string;
  color?: string;
  delay?: string;
  opacity?: number;
}

export const FourPointSparkle: React.FC<SparkleProps> = ({
  className = 'w-6 h-6',
  color = '#C4A9E8',
  delay = '0s',
  opacity = 0.72,
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
    className={`animate-sparkle-soft pointer-events-none ${className}`}
    style={{ animationDelay: delay }}
  >
    <path
      d="M14 2C14.6 9.5 18.5 13.4 26 14C18.5 14.6 14.6 18.5 14 26C13.4 18.5 9.5 14.6 2 14C9.5 13.4 13.4 9.5 14 2Z"
      fill={color}
      fillOpacity={opacity}
      stroke={color}
      strokeOpacity={Math.min(1, opacity + 0.2)}
      strokeWidth="1"
    />
  </svg>
);

/* Reusable 3D Shaded Violet/Lilac Sphere */
const GlossSphere: React.FC<{
  id: string;
  className?: string;
  variant?: 'lilac' | 'royal' | 'midnight';
}> = ({ id, className = 'w-20 h-20', variant = 'lilac' }) => {
  const stops =
    variant === 'royal'
      ? { hi: '#E7DEFF', mid: '#8D70C8', lo: '#28243A' }
      : variant === 'midnight'
      ? { hi: '#C4A9E8', mid: '#6554A4', lo: '#1C1829' }
      : { hi: '#FFFFFF', mid: '#C4A9E8', lo: '#6554A4' };

  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <radialGradient id={id} cx="32%" cy="28%" r="70%">
          <stop offset="0%" stopColor={stops.hi} stopOpacity="0.95" />
          <stop offset="48%" stopColor={stops.mid} stopOpacity="0.88" />
          <stop offset="100%" stopColor={stops.lo} stopOpacity="0.95" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="54" fill={`url(#${id})`} />
      <circle
        cx="60"
        cy="60"
        r="53"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
    </svg>
  );
};

/* 1. HERO SECTION DECORATIONS (Dark Midnight Ink -> Royal Lavender Mesh) */
export const HeroDecorations: React.FC = () => (
  <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
    {/* Large glowing violet & lilac radial aura behind laptop mockup */}
    <div
      className="hidden lg:block absolute top-1/2 right-[2%] -translate-y-1/2 w-[48rem] h-[40rem] rounded-full blur-3xl animate-orb-pulse"
      style={{
        background:
          'radial-gradient(circle, rgba(196, 169, 232, 0.44) 0%, rgba(141, 112, 200, 0.28) 42%, rgba(101, 84, 164, 0) 72%)',
      }}
    />
    <div
      className="lg:hidden absolute bottom-[12%] left-1/2 -translate-x-1/2 w-[26rem] h-[22rem] rounded-full blur-3xl opacity-80"
      style={{
        background:
          'radial-gradient(circle, rgba(196, 169, 232, 0.42) 0%, rgba(101, 84, 164, 0.22) 50%, transparent 75%)',
      }}
    />

    {/* Soft left-side violet ambient orb */}
    <div
      className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full blur-3xl opacity-45"
      style={{
        background: 'radial-gradient(circle, rgba(141, 112, 200, 0.55) 0%, transparent 68%)',
      }}
    />

    {/* Visible Dotted-Grid Matrices */}
    <div className="absolute top-6 left-4 sm:left-8 w-44 h-44 bg-dot-dark-lilac opacity-80 [mask-image:radial-gradient(circle,black,transparent_74%)]" />
    <div className="hidden md:block absolute bottom-6 right-8 w-56 h-40 bg-dot-dark-lilac opacity-85 [mask-image:radial-gradient(circle,black,transparent_76%)]" />

    {/* Sweeping Glowing Line-Art Curves & 3D Orbital Rings */}
    <svg
      viewBox="0 0 760 520"
      fill="none"
      className="hidden md:block absolute right-0 top-0 w-[46rem] h-auto animate-doodle-float"
    >
      <path
        d="M55 360 C 135 120, 420 22, 710 140"
        stroke="#C4A9E8"
        strokeOpacity="0.48"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M110 435 C 285 495, 575 410, 725 225"
        stroke="#8D70C8"
        strokeOpacity="0.52"
        strokeWidth="1.4"
        strokeDasharray="7 7"
        strokeLinecap="round"
      />
      {/* Concentric geometric 3D-feel ring */}
      <ellipse
        cx="585"
        cy="135"
        rx="115"
        ry="52"
        transform="rotate(-18 585 135)"
        stroke="#C4A9E8"
        strokeOpacity="0.42"
        strokeWidth="1.4"
      />
      {/* Hand-drawn editorial wave */}
      <path
        d="M460 52 C 482 34, 504 68, 526 50 C 548 32, 570 64, 592 46"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>

    {/* Translucent Glassmorphic Geometric Frame + 3D Spheres */}
    <div
      className="hidden lg:block absolute top-14 right-[8%] w-24 h-24 rounded-2xl rotate-12 bg-white/[0.07] border border-[#C4A9E8]/35 backdrop-blur-md shadow-xl animate-doodle-drift"
    />
    <div
      className="hidden lg:block absolute bottom-14 left-[40%] w-16 h-16 rounded-full bg-white/[0.06] border border-[#C4A9E8]/35 backdrop-blur-sm animate-doodle-float"
      style={{ animationDelay: '1.8s' }}
    />

    <GlossSphere
      id="hero-sphere-1"
      variant="lilac"
      className="hidden sm:block absolute top-12 right-[3%] w-16 h-16 lg:w-22 lg:h-22 opacity-80 animate-doodle-float drop-shadow-[0_12px_28px_rgba(196,169,232,0.35)]"
    />
    <GlossSphere
      id="hero-sphere-2"
      variant="royal"
      className="hidden lg:block absolute bottom-10 right-[42%] w-12 h-12 opacity-75 animate-doodle-drift"
    />
    <GlossSphere
      id="hero-sphere-3"
      variant="midnight"
      className="hidden md:block absolute -bottom-6 left-[3%] w-20 h-20 opacity-70 animate-doodle-float"
    />

    {/* Visible Four-Point Starbursts & Sparkles */}
    <FourPointSparkle className="w-7 h-7 absolute top-14 left-[44%]" color="#FFFFFF" opacity={0.78} delay="0.1s" />
    <FourPointSparkle className="w-5 h-5 absolute bottom-20 right-[6%]" color="#C4A9E8" opacity={0.85} delay="1.4s" />
    <FourPointSparkle className="hidden sm:block w-4 h-4 absolute top-36 right-[46%]" color="#E7DEFF" opacity={0.75} delay="2.6s" />
  </div>
);

/* 2. SERVICES DECORATIONS (Alternating Lavender Mist + White, Rich Gradient Shapes & Dark Purple Accents) */
export const ServicesSectionDecorations: React.FC = () => (
  <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
    {/* Large soft lavender gradient blobs (25–35% visible presence) */}
    <div
      className="absolute -top-24 -right-24 w-[32rem] h-[32rem] rounded-full blur-3xl animate-orb-pulse"
      style={{
        background:
          'radial-gradient(circle, rgba(196, 169, 232, 0.48) 0%, rgba(101, 84, 164, 0.18) 52%, transparent 74%)',
      }}
    />
    <div
      className="absolute -bottom-24 -left-24 w-[28rem] h-[28rem] rounded-full blur-3xl opacity-75"
      style={{
        background:
          'radial-gradient(circle, rgba(141, 112, 200, 0.34) 0%, rgba(196, 169, 232, 0.14) 55%, transparent 76%)',
      }}
    />

    {/* Clearly visible dotted patterns */}
    <div className="absolute top-6 right-8 w-64 h-64 bg-dot-lavender opacity-85 [mask-image:radial-gradient(circle_at_top_right,black,transparent_72%)]" />
    <div className="hidden md:block absolute bottom-6 left-8 w-56 h-56 bg-dot-lavender opacity-80 [mask-image:radial-gradient(circle_at_bottom_left,black,transparent_72%)]" />

    {/* Visible Geometric Decorative Outlines & Flowing Wave Line-Art */}
    <svg
      viewBox="0 0 520 180"
      fill="none"
      className="hidden md:block absolute top-4 right-4 w-[28rem] h-auto animate-doodle-drift"
    >
      <path
        d="M16 112 C 110 34, 210 156, 315 74 C 388 18, 452 56, 508 32"
        stroke="#6554A4"
        strokeOpacity="0.42"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M58 142 C 145 78, 245 168, 355 96"
        stroke="#8D70C8"
        strokeOpacity="0.38"
        strokeWidth="1.25"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <circle cx="430" cy="82" r="34" stroke="#6554A4" strokeOpacity="0.28" strokeWidth="1.4" />
      <circle cx="430" cy="82" r="18" stroke="#28243A" strokeOpacity="0.24" strokeWidth="1.2" />
    </svg>

    <GlossSphere
      id="svc-sphere-1"
      variant="lilac"
      className="hidden lg:block absolute bottom-8 right-[4%] w-16 h-16 opacity-60 animate-doodle-float"
    />
    <FourPointSparkle className="w-5 h-5 absolute top-12 right-[22%]" color="#6554A4" opacity={0.55} delay="0.8s" />
  </div>
);

export const ServiceHeadingDoodle: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 160 16"
    fill="none"
    className="w-32 h-3.5 mt-0.5 pointer-events-none select-none"
  >
    <path
      d="M2 10 C 32 2, 68 14, 102 6 C 122 2, 140 5, 156 9"
      stroke="#6554A4"
      strokeOpacity="0.65"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="156" cy="9" r="2.2" fill="#28243A" fillOpacity="0.55" />
  </svg>
);

export const ServiceCardCornerOutline: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 56 56"
    fill="none"
    className="absolute top-2.5 right-2.5 w-11 h-11 pointer-events-none select-none opacity-75 group-hover:opacity-100 transition-opacity duration-300"
  >
    <path
      d="M14 8 H40 C44.4 8 48 11.6 48 16 V42"
      stroke="#6554A4"
      strokeOpacity="0.45"
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    <path
      d="M24 14 H38 C40.2 14 42 15.8 42 18 V32"
      stroke="#28243A"
      strokeOpacity="0.28"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <circle cx="48" cy="8" r="2.4" fill="#28243A" fillOpacity="0.45" />
  </svg>
);

/* Reusable 3D Beveled Glass Torus Ring */
const GlassRing3D: React.FC<{
  id: string;
  className?: string;
  tilt?: string;
}> = ({ id, className = 'w-28 h-28', tilt = '-14deg' }) => (
  <svg
    viewBox="0 0 140 140"
    aria-hidden="true"
    className={`pointer-events-none select-none drop-shadow-[0_14px_24px_rgba(101,84,164,0.24)] ${className}`}
    style={{ transform: `rotate(${tilt})` }}
  >
    <defs>
      <linearGradient id={`${id}-outer`} x1="12%" y1="10%" x2="88%" y2="90%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
        <stop offset="42%" stopColor="#C4A9E8" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#6554A4" stopOpacity="0.82" />
      </linearGradient>
      <linearGradient id={`${id}-inner`} x1="85%" y1="15%" x2="15%" y2="85%">
        <stop offset="0%" stopColor="#28243A" stopOpacity="0.32" />
        <stop offset="50%" stopColor="#C4A9E8" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.75" />
      </linearGradient>
    </defs>
    {/* Tilted 3D elliptical torus illusion */}
    <ellipse
      cx="70"
      cy="70"
      rx="54"
      ry="36"
      fill="none"
      stroke={`url(#${id}-outer)`}
      strokeWidth="15"
    />
    <ellipse
      cx="70"
      cy="70"
      rx="54"
      ry="36"
      fill="none"
      stroke={`url(#${id}-inner)`}
      strokeWidth="3.5"
    />
    <ellipse
      cx="70"
      cy="67"
      rx="52"
      ry="33"
      fill="none"
      stroke="#FFFFFF"
      strokeOpacity="0.58"
      strokeWidth="1.5"
    />
  </svg>
);

/* 3. PORTFOLIO DECORATIONS (Lavender Mist + Large Lavender-to-Purple Glow + Unobstructed Previews) */
export const PortfolioSectionBackdrop: React.FC = () => (
  <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
    {/* Large rich lavender-to-purple gradient behind featured project areas */}
    <div
      className="absolute top-6 left-1/2 -translate-x-1/2 w-[66rem] h-[34rem] rounded-full blur-3xl animate-orb-pulse"
      style={{
        background:
          'radial-gradient(ellipse at center, rgba(101, 84, 164, 0.28) 0%, rgba(196, 169, 232, 0.36) 45%, rgba(245, 243, 250, 0) 75%)',
      }}
    />
    <div
      className="absolute bottom-10 right-[-6%] w-[30rem] h-[30rem] rounded-full blur-3xl opacity-65"
      style={{
        background:
          'radial-gradient(circle, rgba(141, 112, 200, 0.32) 0%, transparent 70%)',
      }}
    />

    {/* Visible Dot Patterns */}
    <div className="absolute top-12 right-6 w-64 h-64 bg-dot-lavender opacity-85 [mask-image:radial-gradient(circle,black,transparent_72%)]" />
    <div className="hidden lg:block absolute bottom-12 left-6 w-64 h-64 bg-dot-lavender opacity-80 [mask-image:radial-gradient(circle,black,transparent_72%)]" />

    {/* Sweeping Geometric Rings & Flowing Curves around grid */}
    <svg
      viewBox="0 0 440 160"
      fill="none"
      className="hidden md:block absolute top-6 left-6 w-96 h-auto animate-doodle-float"
    >
      <path
        d="M12 88 Q 108 16, 212 72 T 426 42"
        stroke="#6554A4"
        strokeOpacity="0.42"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="212" cy="72" r="24" stroke="#6554A4" strokeOpacity="0.3" strokeWidth="1.3" />
      <circle cx="212" cy="72" r="5" fill="#28243A" fillOpacity="0.35" />
    </svg>

    <GlossSphere
      id="port-sphere-1"
      variant="lilac"
      className="hidden lg:block absolute top-16 right-[4%] w-16 h-16 opacity-70 animate-portfolio-float"
    />
    <FourPointSparkle className="w-6 h-6 absolute top-14 right-[16%]" color="#6554A4" opacity={0.6} delay="0.5s" />
    <FourPointSparkle className="hidden sm:block w-5 h-5 absolute bottom-20 left-[12%]" color="#6554A4" opacity={0.5} delay="2.2s" />
  </div>
);

/* Slow-floating 3D geometric spheres, rings, and glassmorphism accents around portfolio project cards */
export const PortfolioGridFloatingShapes: React.FC<{ extended?: boolean }> = ({
  extended = false,
}) => (
  <div
    aria-hidden="true"
    className="absolute inset-0 pointer-events-none select-none z-0 overflow-visible"
  >
    {/* Top-left frosted glassmorphic ring + floating orb peeking around first card */}
    <div className="hidden md:flex items-center justify-center absolute -top-9 -left-10 w-28 h-28 rounded-full bg-white/30 backdrop-blur-md border border-white/70 shadow-[0_18px_40px_-14px_rgba(101,84,164,0.32)] animate-portfolio-float">
      <div className="w-16 h-16 rounded-full border-2 border-[#6554A4]/25 bg-[#F5F3FA]/30" />
    </div>

    {/* Upper-right 3D tilted glass ring */}
    <div className="hidden sm:block absolute -top-8 -right-8 animate-portfolio-ring">
      <GlassRing3D id="pgrid-ring-top" className="w-32 h-32 opacity-85" tilt="-18deg" />
    </div>

    {/* Mid-left 3D Royal Lavender sphere inside a soft glass halo */}
    <div className="hidden lg:flex items-center justify-center absolute top-[26%] -left-12 w-24 h-24 rounded-2xl rotate-12 bg-white/35 backdrop-blur-lg border border-white/75 shadow-[0_20px_44px_-16px_rgba(40,36,58,0.22)] animate-portfolio-ring">
      <GlossSphere
        id="pgrid-sphere-left"
        variant="royal"
        className="w-14 h-14 opacity-90 -rotate-12"
      />
    </div>

    {/* Mid-right soft glassmorphic sphere & subtle ring */}
    <div className="hidden lg:block absolute top-[44%] -right-12 animate-portfolio-float" style={{ animationDelay: '1.8s' }}>
      <div className="relative w-24 h-24 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/55 to-[#C4A9E8]/25 backdrop-blur-md border border-white/70 shadow-[0_14px_32px_-12px_rgba(101,84,164,0.28)]" />
        <GlossSphere
          id="pgrid-sphere-right"
          variant="lilac"
          className="relative w-12 h-12 opacity-90"
        />
      </div>
    </div>

    {/* Lower-right floating glass capsule & 3D sphere */}
    <div className="hidden md:flex items-center justify-center absolute -bottom-8 -right-6 w-28 h-20 rounded-2xl -rotate-6 bg-white/38 backdrop-blur-md border border-white/75 shadow-[0_16px_38px_-14px_rgba(101,84,164,0.26)] animate-portfolio-float" style={{ animationDelay: '3s' }}>
      <GlossSphere
        id="pgrid-sphere-bottom"
        variant="lilac"
        className="w-11 h-11 opacity-85"
      />
    </div>

    {/* Extra depth shapes along longer 16-card PortfolioPage grid */}
    {extended && (
      <>
        <div
          className="hidden lg:block absolute top-[68%] -left-11 animate-portfolio-float"
          style={{ animationDelay: '2.4s' }}
        >
          <GlassRing3D id="pgrid-ring-mid" className="w-28 h-28 opacity-80" tilt="22deg" />
        </div>
        <div
          className="hidden lg:flex items-center justify-center absolute top-[84%] -right-10 w-24 h-24 rounded-full bg-white/30 backdrop-blur-lg border border-white/65 shadow-[0_18px_38px_-14px_rgba(40,36,58,0.2)] animate-portfolio-ring"
          style={{ animationDelay: '1.2s' }}
        >
          <GlossSphere
            id="pgrid-sphere-deep"
            variant="midnight"
            className="w-12 h-12 opacity-80"
          />
        </div>
      </>
    )}
  </div>
);

export const PortfolioCardCornerDecor: React.FC<{ featured?: boolean }> = ({
  featured = false,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 44 44"
    fill="none"
    className="absolute bottom-2.5 right-2.5 w-9 h-9 pointer-events-none select-none opacity-65 group-hover:opacity-100 transition-opacity duration-300"
  >
    <path
      d="M10 36 H32 C34.2 36 36 34.2 36 32 V10"
      stroke={featured ? '#28243A' : '#6554A4'}
      strokeOpacity={featured ? '0.45' : '0.4'}
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <circle
      cx="36"
      cy="36"
      r="2.2"
      fill={featured ? '#6554A4' : '#C4A9E8'}
      fillOpacity="0.85"
    />
  </svg>
);

/* 4. ABOUT DECORATIONS (Rich Purple Gradient Statement Hero + Light Section Waves) */
export const AboutHeroDecorations: React.FC = () => (
  <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
    {/* Large glowing violet & lilac orbs */}
    <div
      className="absolute -top-20 right-[4%] w-[34rem] h-[34rem] rounded-full blur-3xl animate-orb-pulse"
      style={{
        background:
          'radial-gradient(circle, rgba(196, 169, 232, 0.4) 0%, rgba(141, 112, 200, 0.22) 48%, transparent 72%)',
      }}
    />
    <div
      className="absolute -bottom-24 -left-20 w-[28rem] h-[28rem] rounded-full blur-3xl opacity-55"
      style={{
        background: 'radial-gradient(circle, rgba(101, 84, 164, 0.52) 0%, transparent 70%)',
      }}
    />

    <div className="absolute top-8 left-8 w-52 h-44 bg-dot-dark-lilac opacity-80 [mask-image:radial-gradient(circle,black,transparent_74%)]" />

    {/* Sweeping decorative curves & glowing concentric rings */}
    <svg
      viewBox="0 0 560 320"
      fill="none"
      className="hidden md:block absolute right-0 bottom-0 w-[34rem] h-auto animate-doodle-drift"
    >
      <circle
        cx="400"
        cy="195"
        r="112"
        stroke="#C4A9E8"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />
      <circle
        cx="400"
        cy="195"
        r="72"
        stroke="#FFFFFF"
        strokeOpacity="0.32"
        strokeWidth="1.3"
      />
      <path
        d="M36 260 C 160 175, 300 285, 480 150"
        stroke="#C4A9E8"
        strokeOpacity="0.52"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>

    <GlossSphere
      id="about-sphere-1"
      variant="lilac"
      className="hidden lg:block absolute top-10 right-[34%] w-16 h-16 opacity-80 animate-doodle-float"
    />
    <GlossSphere
      id="about-sphere-2"
      variant="royal"
      className="hidden sm:block absolute bottom-6 right-[3%] w-14 h-14 opacity-75 animate-doodle-drift"
    />
    <FourPointSparkle className="w-6 h-6 absolute top-14 right-[14%]" color="#FFFFFF" opacity={0.8} delay="0.6s" />
  </div>
);

export const AboutSectionWaveDecor: React.FC = () => (
  <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
    <div className="hidden md:block absolute top-4 right-8 w-56 h-48 bg-dot-lavender opacity-80 [mask-image:radial-gradient(circle,black,transparent_72%)]" />
    <svg
      viewBox="0 0 640 160"
      fill="none"
      className="hidden md:block absolute -top-2 right-0 w-[38rem] h-auto opacity-90"
    >
      <path
        d="M20 96 C 140 24, 300 132, 460 54 C 530 20, 580 38, 620 22"
        stroke="#6554A4"
        strokeOpacity="0.4"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M90 122 C 210 56, 360 144, 530 74"
        stroke="#8D70C8"
        strokeOpacity="0.4"
        strokeWidth="1.3"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

/* 5. FAQ DECORATIONS (Soft Lavender Background + Dark-Purple Corner Shapes + Visible Abstract Line-Art) */
export const FAQDecorations: React.FC = () => (
  <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
    {/* Soft lavender gradient highlights */}
    <div
      className="absolute -top-20 -right-20 w-[30rem] h-[30rem] rounded-full blur-3xl opacity-70"
      style={{
        background:
          'radial-gradient(circle, rgba(196, 169, 232, 0.5) 0%, rgba(101, 84, 164, 0.18) 52%, transparent 74%)',
      }}
    />

    {/* Dark-purple corner geometric arcs (top-left & bottom-right corners) */}
    <svg
      viewBox="0 0 220 220"
      fill="none"
      className="hidden sm:block absolute -top-6 -left-6 w-48 h-48 opacity-85"
    >
      <circle cx="40" cy="40" r="110" fill="#28243A" fillOpacity="0.08" />
      <circle cx="40" cy="40" r="136" stroke="#28243A" strokeOpacity="0.28" strokeWidth="1.5" />
      <circle cx="40" cy="40" r="88" stroke="#6554A4" strokeOpacity="0.42" strokeWidth="1.3" strokeDasharray="5 5" />
    </svg>

    <svg
      viewBox="0 0 240 240"
      fill="none"
      className="hidden sm:block absolute -bottom-10 -right-10 w-56 h-56 opacity-90"
    >
      <circle cx="190" cy="190" r="115" fill="#28243A" fillOpacity="0.1" />
      <circle cx="190" cy="190" r="144" stroke="#6554A4" strokeOpacity="0.38" strokeWidth="1.5" />
    </svg>

    {/* Dotted patch & flowing decorative curve */}
    <div className="hidden md:block absolute bottom-12 left-8 w-52 h-48 bg-dot-lavender opacity-85 [mask-image:radial-gradient(circle,black,transparent_72%)]" />
    <svg
      viewBox="0 0 380 180"
      fill="none"
      className="hidden lg:block absolute bottom-6 left-4 w-80 h-auto animate-doodle-float"
    >
      <path
        d="M18 142 C 92 66, 204 156, 326 68"
        stroke="#6554A4"
        strokeOpacity="0.44"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="326" cy="68" r="5" fill="#28243A" fillOpacity="0.4" />
    </svg>

    <FourPointSparkle className="w-6 h-6 absolute top-14 left-[7%]" color="#6554A4" opacity={0.65} delay="0.4s" />
    <FourPointSparkle className="hidden sm:block w-5 h-5 absolute bottom-20 right-[5%]" color="#28243A" opacity={0.45} delay="2.1s" />
  </div>
);

/* 6. CONTACT DECORATIONS (Dark Midnight Ink & Royal Lavender Mesh + Glowing Violet Orbs + 3D Spheres) */
export const ContactDecorations: React.FC = () => (
  <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
    {/* Glowing violet & soft lilac orbs */}
    <div
      className="absolute -top-24 right-[6%] w-[36rem] h-[36rem] rounded-full blur-3xl animate-orb-pulse"
      style={{
        background:
          'radial-gradient(circle, rgba(196, 169, 232, 0.36) 0%, rgba(141, 112, 200, 0.22) 45%, transparent 72%)',
      }}
    />
    <div
      className="absolute -bottom-24 left-[2%] w-[32rem] h-[32rem] rounded-full blur-3xl opacity-70"
      style={{
        background:
          'radial-gradient(circle, rgba(101, 84, 164, 0.45) 0%, transparent 72%)',
      }}
    />

    {/* Visible Dotted Grids */}
    <div className="absolute top-6 right-8 w-64 h-64 bg-dot-dark-lilac opacity-85 [mask-image:radial-gradient(circle,black,transparent_74%)]" />
    <div className="hidden md:block absolute bottom-10 left-6 w-56 h-56 bg-dot-dark-lilac opacity-80 [mask-image:radial-gradient(circle,black,transparent_74%)]" />

    {/* Sweeping Geometric Circles & Flowing Wave */}
    <svg
      viewBox="0 0 380 280"
      fill="none"
      className="hidden lg:block absolute bottom-6 right-6 w-72 h-auto animate-doodle-drift"
    >
      <circle cx="245" cy="175" r="88" stroke="#C4A9E8" strokeOpacity="0.44" strokeWidth="1.5" />
      <circle cx="245" cy="175" r="54" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1.25" strokeDasharray="5 5" />
      <path d="M24 224 C 98 148, 178 214, 304 114" stroke="#C4A9E8" strokeOpacity="0.48" strokeWidth="1.6" strokeLinecap="round" />
    </svg>

    <GlossSphere
      id="contact-sphere-1"
      variant="lilac"
      className="hidden lg:block absolute top-14 right-[4%] w-16 h-16 opacity-80 animate-doodle-float"
    />
    <FourPointSparkle className="w-6 h-6 absolute top-14 right-[14%]" color="#FFFFFF" opacity={0.78} delay="0.9s" />
    <FourPointSparkle className="hidden sm:block w-5 h-5 absolute bottom-16 left-[12%]" color="#C4A9E8" opacity={0.75} delay="2.4s" />
  </div>
);

/* 7. FOOTER DECORATIONS (Deep Midnight Ink + Purple Lighting Glow + Visible Line Art & Dots) */
export const FooterDecorations: React.FC = () => (
  <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
    {/* Subtle purple gradient lighting */}
    <div
      className="absolute -top-24 right-[-6%] w-[36rem] h-[24rem] rounded-full blur-3xl opacity-60"
      style={{
        background:
          'radial-gradient(circle, rgba(101, 84, 164, 0.55) 0%, rgba(141, 112, 200, 0.22) 48%, transparent 74%)',
      }}
    />
    <div
      className="absolute -bottom-24 left-[-6%] w-[28rem] h-[20rem] rounded-full blur-3xl opacity-45"
      style={{
        background: 'radial-gradient(circle, rgba(196, 169, 232, 0.3) 0%, transparent 70%)',
      }}
    />

    {/* Visible dot-grid pattern */}
    <div className="absolute inset-0 bg-dot-dark-lilac opacity-65 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_78%)]" />

    {/* Restrained decorative line art */}
    <svg
      viewBox="0 0 680 180"
      fill="none"
      className="hidden md:block absolute top-2 right-0 w-[40rem] h-auto opacity-90"
    >
      <path
        d="M80 34 C 215 104, 375 16, 540 84 C 594 106, 636 88, 666 68"
        stroke="#C4A9E8"
        strokeOpacity="0.38"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="540" cy="84" r="26" stroke="#C4A9E8" strokeOpacity="0.28" strokeWidth="1.25" />
      <circle cx="540" cy="84" r="4" fill="#FFFFFF" fillOpacity="0.45" />
    </svg>
  </div>
);

/* 8. RESULTS / BRAND STATEMENT DECORATIONS */
export const ResultsDecorations: React.FC = () => (
  <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
    <div
      className="absolute -top-24 right-[8%] w-[30rem] h-[30rem] rounded-full blur-3xl animate-orb-pulse"
      style={{
        background:
          'radial-gradient(circle, rgba(196, 169, 232, 0.34) 0%, rgba(101, 84, 164, 0.22) 50%, transparent 72%)',
      }}
    />
    <div className="absolute inset-0 bg-dot-dark-lilac opacity-55 [mask-image:radial-gradient(circle_at_right,black,transparent_70%)]" />
    <svg
      viewBox="0 0 420 220"
      fill="none"
      className="hidden lg:block absolute bottom-0 left-0 w-96 h-auto"
    >
      <path
        d="M-10 180 C 90 95, 220 195, 360 110"
        stroke="#C4A9E8"
        strokeOpacity="0.34"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="80" cy="145" r="32" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="4 4" />
    </svg>
    <GlossSphere
      id="results-sphere-1"
      variant="lilac"
      className="hidden lg:block absolute top-6 right-[3%] w-14 h-14 opacity-70 animate-doodle-float"
    />
  </div>
);
