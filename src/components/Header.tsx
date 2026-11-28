import React, { useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { PageRoute, STITCH_ASSETS } from '../data/studioData';
import { MagnoraLogo, ResilientImage } from './ResilientImage';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About Us', route: 'about-us' },
  { label: 'Services', route: 'services' },
  { label: 'Portfolio', route: 'portfolio' },
  { label: 'Contact Us', route: 'contact-us' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  drawerOpen,
  setDrawerOpen,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen, setDrawerOpen]);

  const handleLinkClick = (route: PageRoute) => {
    onNavigate(route);
    setDrawerOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 pt-safe bg-[#F5F3FA]/88 backdrop-blur-2xl border-b border-[#C4A9E8]/35 shadow-[0_8px_30px_-12px_rgba(40,36,58,0.1)] before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-[2px] before:bg-gradient-to-r before:from-[#C4A9E8]/70 before:via-[#6554A4] before:to-[#C4A9E8]/70">
        <div className="max-w-7xl mx-auto h-14 md:h-[72px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setDrawerOpen(true)}
              className="md:hidden w-11 h-11 -ml-2 flex items-center justify-center rounded-xl text-[#28243A] hover:bg-white/70 hover:text-[#6554A4] focus-visible:outline-2 focus-visible:outline-[#6554A4] transition-colors"
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6554A4] rounded-lg py-1"
            >
              <span className="transition-transform duration-200 group-hover:scale-105">
                <MagnoraLogo className="w-8 h-8 md:w-9 md:h-9" />
              </span>
              <span className="font-serif text-lg md:text-[22px] font-semibold tracking-[-0.02em] text-[#28243A] whitespace-nowrap shrink-0">
                Magnora Studios
              </span>
            </button>
          </div>

          {/* Zone 2: Desktop Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => {
              const isActive = currentPage === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative py-1.5 text-[13.5px] tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#6554A4] rounded ${
                    isActive
                      ? 'text-[#6554A4] font-semibold'
                      : 'text-[#28243A]/75 hover:text-[#28243A] font-medium'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#6554A4] to-[#C4A9E8] transition-transform duration-200 origin-left ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('contact-us')}
              className="group h-10 md:h-11 px-4 md:px-6 rounded-full bg-gradient-to-r from-[#6554A4] to-[#4d3c8a] hover:from-[#28243A] hover:to-[#28243A] text-white text-xs font-semibold uppercase tracking-[0.11em] whitespace-nowrap shrink-0 shadow-[0_8px_22px_-6px_rgba(101,84,164,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6554A4]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Agency Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[60] bg-[#28243a]/45 backdrop-blur-sm md:hidden transition-opacity"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Studio navigation drawer"
        >
          <div className="fixed top-0 left-0 bottom-0 w-5/6 max-w-sm bg-white p-5 flex flex-col justify-between shadow-2xl pt-safe pb-safe">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between h-12">
                <div className="flex items-center gap-2">
                  <MagnoraLogo className="w-8 h-8" />
                  <span className="font-serif text-lg font-semibold text-[#1c1a29]">
                    Magnora
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close Menu"
                  onClick={() => setDrawerOpen(false)}
                  className="w-11 h-11 flex items-center justify-center rounded-lg text-[#1c1a29] hover:text-[#4d3c8a] focus-visible:outline-2 focus-visible:outline-[#4d3c8a]"
                >
                  <X className="w-6 h-6" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-3 py-3 border-b border-[#f1ebff]">
                <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 bg-[#f1ebff]">
                  <ResilientImage
                    src={STITCH_ASSETS.avatar}
                    alt="Creative Director at Magnora Studios"
                    fallbackLabel="MS"
                  />
                </div>
                <div>
                  <p className="font-serif text-base font-semibold text-[#1c1a29]">
                    Creative Director
                  </p>
                  <p className="text-[11px] font-medium text-[#797582] uppercase tracking-wider">
                    Curated Leadership
                  </p>
                </div>
              </div>

              <nav className="flex flex-col gap-1" aria-label="Drawer navigation">
                {NAV_LINKS.map((item) => {
                  const isActive = currentPage === item.route;
                  return (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => handleLinkClick(item.route)}
                      className={`flex items-center h-12 px-3 rounded-xl font-serif text-lg text-left transition-colors ${
                        isActive
                          ? 'bg-[#f7f1ff] text-[#4d3c8a] font-semibold'
                          : 'text-[#1c1a29] hover:bg-[#f7f1ff] hover:text-[#4d3c8a]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-[#f1ebff] flex flex-col gap-1">
              <p className="text-[11px] font-semibold text-[#797582] uppercase tracking-wider">
                Direct Inquiries
              </p>
              <a
                href="mailto:studiosmagnora@gmail.com"
                className="text-sm text-[#1c1a29] hover:text-[#4d3c8a] transition-colors"
              >
                studiosmagnora@gmail.com
              </a>
              <p className="text-sm text-[#797582]">Hyderabad, India</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
