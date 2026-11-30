import React from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { PageRoute, SERVICES } from '../data/studioData';
import { ServiceIcon } from '../components/ResilientImage';
import {
  ServiceCardCornerOutline,
  ServiceHeadingDoodle,
  ServicesSectionDecorations,
} from '../components/StudioDecorations';
import { AnimatedHeading } from '../components/AnimatedHeading';

interface ServicesPageProps {
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
  onInquireService: (serviceTitle: string) => void;
  onNavigate: (page: PageRoute) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  selectedServiceId,
  onSelectService,
  onInquireService,
  onNavigate,
}) => {
  const activeService =
    SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="relative overflow-hidden px-5 sm:px-6 lg:px-8 pt-10 pb-12 md:py-16 bg-gradient-to-br from-[#F5F3FA] via-[#EAE0FA] to-[#DFD0F8] border-b border-[#C4A9E8]/55">
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-6 right-8 w-56 h-44 bg-dot-lavender opacity-80 [mask-image:radial-gradient(circle,black,transparent_72%)] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6554A4]">
            Studio Capabilities
          </p>
          <AnimatedHeading
            as="h1"
            immediate
            className="font-serif text-4xl sm:text-5xl font-normal text-[#28243A]"
            segments={[
              { text: 'Digital Services Built Around' },
              { text: 'Measurable Growth.', className: 'text-gradient-royal italic' },
            ]}
          />
          <ServiceHeadingDoodle />
          <p className="text-base text-[#28243A]/75 font-normal max-w-2xl leading-relaxed">
            Select any capability below to inspect deliverables, typical build timelines, and how we tailor the engagement to your business.
          </p>
        </div>
      </section>

      {/* Interactive Service Explorer */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5F3FA]/75 to-[#ECE3FA] px-5 sm:px-6 lg:px-8 py-12 md:py-16">
        <ServicesSectionDecorations />
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Service Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  className={`w-full text-left p-5 rounded-xl border transition-all flex items-start gap-4 ${
                    isSelected
                      ? 'bg-[#28243A] text-white border-[#6554A4] shadow-[0_14px_30px_-10px_rgba(40,36,58,0.4)]'
                      : 'bg-white/95 border-[#C4A9E8]/55 hover:bg-[#F5F3FA] hover:border-[#6554A4]/60'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-[#6554A4] text-[#F5F3FA]'
                        : 'bg-[#f1ebff] text-[#6554A4]'
                    }`}
                  >
                    <ServiceIcon name={service.iconName} className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-medium tabular-nums ${
                          isSelected ? 'text-[#C4A9E8]' : 'text-[#797582]'
                        }`}
                      >
                        {service.index}
                      </span>
                      <span
                        className={`text-[11px] font-medium tabular-nums ${
                          isSelected ? 'text-[#C4A9E8]' : 'text-[#6554A4]'
                        }`}
                      >
                        {service.timeline}
                      </span>
                    </div>
                    <h2
                      className={`font-serif text-lg font-semibold mt-0.5 ${
                        isSelected ? 'text-white' : 'text-[#28243A]'
                      }`}
                    >
                      {service.title}
                    </h2>
                    <p
                      className={`text-xs mt-1 line-clamp-2 ${
                        isSelected ? 'text-[#F5F3FA]/80' : 'text-[#484550]'
                      }`}
                    >
                      {service.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Service Detail Panel */}
          <div className="relative overflow-hidden lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-[#e5dff5] shadow-[0_8px_28px_rgba(101,84,164,0.06)] flex flex-col gap-6 lg:sticky lg:top-24 group">
            <ServiceCardCornerOutline />
            <div className="flex items-center justify-between flex-wrap gap-3 pb-5 border-b border-[#f1ebff]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#f1ebff] flex items-center justify-center text-[#4d3c8a]">
                  <ServiceIcon name={activeService.iconName} className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6554a4] tabular-nums">
                    Capability {activeService.index}
                  </p>
                  <AnimatedHeading
                    key={activeService.id}
                    as="h2"
                    immediate
                    className="font-serif text-2xl sm:text-3xl font-semibold text-[#1c1a29]"
                    segments={[{ text: activeService.title }]}
                  />
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#484550] bg-[#f7f1ff] px-3 py-1.5 rounded-lg">
                <Clock className="w-3.5 h-3.5 text-[#6554a4]" aria-hidden="true" />
                <span className="tabular-nums">{activeService.timeline}</span>
              </div>
            </div>

            <p className="text-base text-[#484550] leading-relaxed">
              {activeService.fullDesc}
            </p>

            <div>
              <h3 className="font-serif text-lg font-semibold text-[#1c1a29] mb-3">
                What&apos;s Included
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeService.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#484550] bg-[#fdf8ff] p-3 rounded-lg border border-[#e5dff5]/70"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#6554a4] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[#f7f1ff] border border-[#e5dff5]">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6554a4]">
                Ideal For
              </p>
              <p className="text-sm text-[#1c1a29] font-medium mt-1">
                {activeService.idealFor}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onInquireService(activeService.title)}
                className="h-12 px-7 rounded-full bg-[#6554a4] hover:bg-[#4d3c8a] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors whitespace-nowrap"
              >
                <span>Inquire About This Service</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="h-12 px-7 rounded-full border border-[#cac4d2] hover:border-[#4d3c8a] text-xs font-semibold uppercase tracking-wider text-[#484550] hover:text-[#1c1a29] flex items-center justify-center transition-colors whitespace-nowrap"
              >
                See Related Work
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
