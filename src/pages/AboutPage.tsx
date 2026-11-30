import React from 'react';
import { ArrowRight, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import {
  PageRoute,
  SECTORS,
  STITCH_ASSETS,
  STUDIO_PROCESS,
  WHY_MAGNORA_PILLARS,
} from '../data/studioData';
import { ResilientImage, ServiceIcon } from '../components/ResilientImage';
import {
  AboutHeroDecorations,
  AboutSectionWaveDecor,
} from '../components/StudioDecorations';
import { AnimatedHeading } from '../components/AnimatedHeading';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col w-full">
      {/* Page Hero */}
      <section className="bg-gradient-hero-mesh text-white px-5 sm:px-6 lg:px-8 pt-10 pb-14 md:py-20 relative overflow-hidden border-b border-[#6554A4]/35">
        <AboutHeroDecorations />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C4A9E8]">
              About Magnora Studios
            </p>
            <AnimatedHeading
              as="h1"
              immediate
              className="font-serif text-4xl sm:text-5xl font-normal text-white leading-[1.14]"
              segments={[
                { text: 'Crafted in Hyderabad for' },
                { text: 'Ambitious Brands', className: 'text-gradient-lilac italic font-semibold' },
                { text: 'Worldwide.' },
              ]}
            />
            <p className="text-base md:text-lg text-[#F5F3FA]/85 font-light leading-relaxed max-w-2xl">
              Magnora Studios is an independent digital agency bridging editorial taste with commercial web engineering. We partner closely with founders, hospitality leaders, clinics, academies, and growing retail brands to build websites that inspire immediate confidence.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-[#F5F3FA]/90">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#C4A9E8]" aria-hidden="true" />
                Hyderabad, India
              </span>
              <span aria-hidden="true" className="text-[#C4A9E8]/60">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#C4A9E8]" aria-hidden="true" />
                Bespoke Strategy &amp; Engineering
              </span>
            </div>
          </div>

          {/* Leadership & Studio Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/95 backdrop-blur-xl p-6 sm:p-7 rounded-2xl border border-[#C4A9E8]/55 shadow-[0_24px_60px_-12px_rgba(15,10,28,0.5)] flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-[#f1ebff] shrink-0 border border-[#e5dff5]">
                  <ResilientImage
                    src={STITCH_ASSETS.avatar}
                    alt="Creative Director at Magnora Studios"
                    fallbackLabel="MS"
                  />
                </div>
                <div>
                  <p className="font-serif text-xl font-semibold text-[#1c1a29]">
                    Creative Leadership
                  </p>
                  <p className="text-xs font-medium text-[#6554a4] uppercase tracking-wider">
                    Design &amp; Technical Direction
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#484550] leading-relaxed italic font-serif">
                &ldquo;Every business deserves a digital home as thoughtful as the work it delivers in person. We never use cookie-cutter templates—each layout is composed around your audience and growth goals.&rdquo;
              </p>
              <div className="pt-3 border-t border-[#f1ebff] grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="font-serif text-2xl font-semibold text-[#4d3c8a] tabular-nums">
                    100%
                  </p>
                  <p className="text-[11px] text-[#797582]">Bespoke Code</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-[#4d3c8a] tabular-nums">
                    6+
                  </p>
                  <p className="text-[11px] text-[#797582]">Core Industries</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-[#4d3c8a] tabular-nums">
                    24h
                  </p>
                  <p className="text-[11px] text-[#797582]">Response SLA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Studio Principles */}
      <section className="relative overflow-hidden px-5 sm:px-6 lg:px-8 py-14 bg-gradient-to-b from-[#F5F3FA] to-[#ECE4FA]">
        <AboutSectionWaveDecor />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6554A4]">
              Studio Ethos
            </p>
            <AnimatedHeading
              as="h2"
              className="font-serif text-3xl md:text-4xl font-medium text-[#28243A] mt-1"
              segments={[
                { text: 'Four Pillars Behind' },
                { text: 'Every Launch', className: 'text-gradient-royal italic' },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {WHY_MAGNORA_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-white/95 p-6 rounded-xl border border-[#C4A9E8]/55 shadow-[0_8px_24px_-12px_rgba(101,84,164,0.16)] flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-lg bg-[#28243A] flex items-center justify-center text-[#C4A9E8] shrink-0">
                  <ServiceIcon name={pillar.iconName} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#28243A]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#484550] mt-1 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Process */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#F5F3FA]/80 px-5 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6554a4]">
              How We Work
            </p>
            <AnimatedHeading
              as="h2"
              className="font-serif text-3xl md:text-4xl font-medium text-[#1c1a29] mt-1"
              segments={[
                { text: 'From First Conversation to' },
                { text: 'Confident Launch', className: 'text-gradient-royal italic' },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STUDIO_PROCESS.map((phase) => (
              <div
                key={phase.step}
                className="bg-white p-6 rounded-xl border border-[#e5dff5] flex flex-col gap-3"
              >
                <span className="font-serif text-2xl font-semibold text-[#6554a4] tabular-nums">
                  {phase.step}.
                </span>
                <h3 className="font-serif text-lg font-semibold text-[#1c1a29]">
                  {phase.title}
                </h3>
                <p className="text-sm text-[#484550] leading-relaxed">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors We Serve + CTA */}
      <section className="px-5 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-7xl mx-auto bg-[#28243A] text-[#f4eeff] rounded-2xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ccbeff]">
              Industries We Partner With
            </p>
            <AnimatedHeading
              as="h2"
              className="font-serif text-3xl font-medium text-white"
              segments={[
                { text: 'Tailored Digital Architecture' },
                { text: 'Across Sectors', className: 'text-gradient-lilac italic' },
              ]}
            />
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {SECTORS.map((sector) => (
                <li
                  key={sector}
                  className="flex items-center gap-2 text-sm text-[#ddd7ed]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#ccbeff] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{sector}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact-us')}
              className="h-12 px-7 rounded-full bg-[#6554a4] hover:bg-[#4d3c8a] text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <span>Schedule a Discovery Call</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="h-12 px-7 rounded-full border border-white/25 hover:border-white text-white text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
            >
              Browse Selected Work
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
