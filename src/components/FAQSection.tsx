import React, { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/studioData';
import { FAQDecorations } from './StudioDecorations';
import { AnimatedHeading } from './AnimatedHeading';

interface FAQSectionProps {
  onContactClick: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onContactClick }) => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#F5F3FA] via-[#EBE2FA] to-[#F5F3FA] px-5 sm:px-6 lg:px-8 py-16 md:py-24 border-t border-[#C4A9E8]/45"
    >
      {/* Subtle Ambient Background Accent */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[28rem] h-[28rem] rounded-full bg-[#C4A9E8]/35 blur-3xl -translate-y-1/3 translate-x-1/4 pointer-events-none"
      />
      <FAQDecorations />

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col items-start gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#6554A4]" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6554A4]">
                GOT QUESTIONS?
              </p>
            </div>
            <AnimatedHeading
              as="h2"
              id="faq-heading"
              className="font-serif text-4xl sm:text-5xl font-medium text-[#28243A] leading-[1.08]"
              segments={[
                { text: 'Frequently Asked' },
                { text: 'Questions', className: 'italic text-[#6554A4]' },
              ]}
            />
            <p className="text-base text-[#28243A]/75 font-normal leading-relaxed max-w-md">
              Everything you need to know about working with Magnora Studios.
            </p>
          </div>

          {/* Minimal Decorative Lavender Graphic */}
          <div
            aria-hidden="true"
            className="w-full max-w-sm rounded-2xl bg-[#F5F3FA] border border-[#C4A9E8]/45 p-6 relative overflow-hidden"
          >
            <svg
              viewBox="0 0 320 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-24"
            >
              <circle
                cx="68"
                cy="60"
                r="46"
                stroke="#C4A9E8"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />
              <circle cx="68" cy="60" r="28" fill="#C4A9E8" fillOpacity="0.35" />
              <path
                d="M68 38L84 60L68 82L52 60L68 38Z"
                fill="#6554A4"
                fillOpacity="0.88"
              />
              <path
                d="M140 44H284"
                stroke="#28243A"
                strokeOpacity="0.18"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M140 60H252"
                stroke="#6554A4"
                strokeOpacity="0.55"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M140 76H220"
                stroke="#C4A9E8"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="284" cy="44" r="4" fill="#6554A4" />
              <circle cx="252" cy="60" r="3.5" fill="#C4A9E8" />
            </svg>
          </div>

          <button
            type="button"
            onClick={onContactClick}
            className="group h-12 px-7 rounded-full bg-[#6554A4] hover:bg-[#28243A] text-white text-xs font-semibold uppercase tracking-[0.12em] shadow-[0_10px_24px_-6px_rgba(101,84,164,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 inline-flex items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6554A4]"
          >
            <span>Still Have Questions? Contact Us</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* RIGHT COLUMN — ACCORDION */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-colors duration-200 ${
                  isOpen
                    ? 'bg-[#F5F3FA]/80 border-[#6554A4]/50 shadow-[0_8px_24px_-12px_rgba(101,84,164,0.18)]'
                    : 'bg-white border-[#C4A9E8]/50 hover:bg-[#F5F3FA]/70 hover:border-[#6554A4]/35'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-[#6554A4] rounded-xl"
                  >
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span className="text-xs font-semibold text-[#6554A4] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-lg sm:text-xl font-semibold text-[#28243A] leading-snug">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#6554A4] text-white'
                          : 'bg-[#F5F3FA] text-[#6554A4] border border-[#C4A9E8]/60'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-5 pt-0 pl-12 sm:pl-[3.25rem]">
                      <p className="text-sm sm:text-[15px] text-[#28243A]/80 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
