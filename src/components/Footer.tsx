import React from 'react';
import { PageRoute, SERVICES } from '../data/studioData';
import { MagnoraLogo } from './ResilientImage';
import { FooterDecorations } from './StudioDecorations';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onSelectService?: (serviceId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectService }) => {
  return (
    <footer className="relative overflow-hidden w-full bg-[#28243A] border-t border-[#6554A4]/35 text-[#f4eeff] pt-14 pb-24 md:pb-12 px-5 sm:px-6 lg:px-8">
      <FooterDecorations />
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Description */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 self-start text-left focus-visible:outline-2 focus-visible:outline-[#ccbeff] rounded"
            >
              <MagnoraLogo inverted className="w-9 h-9" />
              <span className="font-serif text-xl font-semibold text-white">
                Magnora Studios
              </span>
            </button>
            <p className="text-sm text-[#ddd7ed] leading-relaxed max-w-sm">
              A creative digital agency helping businesses build a powerful online presence through bespoke website design and digital solutions.
            </p>
          </div>

          {/* Navigation + Expertise */}
          <div className="md:col-span-4 grid grid-cols-2 gap-8">
            <div className="flex flex-col gap-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#ccbeff] mb-1">
                Navigation
              </p>
              {(
                [
                  { label: 'Home', route: 'home' },
                  { label: 'About Us', route: 'about-us' },
                  { label: 'Services', route: 'services' },
                  { label: 'Portfolio', route: 'portfolio' },
                  { label: 'Contact Us', route: 'contact-us' },
                ] as { label: string; route: PageRoute }[]
              ).map((item) => (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="text-sm text-[#ddd7ed] hover:text-white text-left transition-colors py-0.5 self-start"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#ccbeff] mb-1">
                Expertise
              </p>
              {SERVICES.map((svc) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => {
                    if (onSelectService) onSelectService(svc.id);
                    onNavigate('services');
                  }}
                  className="text-sm text-[#ddd7ed] hover:text-white text-left transition-colors py-0.5 self-start"
                >
                  {svc.title.replace(' Website Development', ' Dev').replace(' & Lead Generation', '')}
                </button>
              ))}
            </div>
          </div>

          {/* Contact & Connect */}
          <div className="md:col-span-4 flex flex-col gap-2.5 pt-6 md:pt-0 border-t md:border-t-0 border-white/10">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#ccbeff] mb-1">
              Contact &amp; Connect
            </p>
            <p className="text-sm text-[#ddd7ed]">Hyderabad, India</p>
            <a
              href="mailto:studiosmagnora@gmail.com"
              className="text-sm text-[#ddd7ed] hover:text-white transition-colors self-start"
            >
              Email: studiosmagnora@gmail.com
            </a>
            <a
              href="https://wa.me/919014425733"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#ddd7ed] hover:text-white transition-colors self-start tabular-nums"
            >
              Phone / WhatsApp: +91 90144 25733
            </a>
            <div className="flex items-center gap-5 pt-2">
              <a
                href="https://www.facebook.com/profile.php?id=61590283425135"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#ccbeff] hover:text-white underline underline-offset-4 transition-colors"
              >
                Facebook
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact-us')}
                className="text-sm text-[#ccbeff] hover:text-white underline underline-offset-4 transition-colors"
              >
                Instagram
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact-us')}
                className="text-sm text-[#ccbeff] hover:text-white underline underline-offset-4 transition-colors"
              >
                LinkedIn
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-xs text-[#cac4d2] tracking-wider">
            © 2026 Magnora Studios. All Rights Reserved.
          </p>
          <p className="text-xs text-[#cac4d2]">
            Crafted with strategic clarity in Hyderabad, India
          </p>
        </div>
      </div>
    </footer>
  );
};
