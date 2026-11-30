import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Quote,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { TESTIMONIALS, Testimonial } from '../data/studioData';
import { AnimatedHeading } from './AnimatedHeading';

interface TestimonialsProps {
  onStartProject?: () => void;
}

type ViewMode = 'slider' | 'grid';

const TestimonialCard: React.FC<{
  item: Testimonial;
  featured?: boolean;
}> = ({ item, featured = false }) => (
  <article
    className={`bg-white rounded-xl border border-[#e5dff5]/90 shadow-[0_6px_24px_rgba(101,84,164,0.06)] flex flex-col justify-between gap-5 ${
      featured ? 'p-6 sm:p-8' : 'p-6 h-full'
    }`}
  >
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div
          className="flex items-center gap-1 text-[#6554a4]"
          aria-label="Rated 5 out of 5 stars"
        >
          {[0, 1, 2, 3, 4].map((star) => (
            <Star
              key={star}
              className="w-4 h-4 fill-[#6554a4]"
              aria-hidden="true"
            />
          ))}
        </div>
        <span className="text-xs font-semibold text-[#4d3c8a] tabular-nums">
          {item.outcome}
        </span>
      </div>

      <div className="relative">
        <Quote
          className="w-6 h-6 text-[#e7deff] mb-2"
          aria-hidden="true"
        />
        <blockquote
          className={`font-serif text-[#1c1a29] italic leading-relaxed ${
            featured ? 'text-lg sm:text-xl md:text-2xl' : 'text-base sm:text-lg'
          }`}
        >
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>
    </div>

    <div className="flex items-center gap-3 pt-4 border-t border-[#f1ebff]">
      <div className="w-11 h-11 rounded-full bg-[#ebe5fb] flex items-center justify-center text-[#4d3c8a] font-semibold text-xs shrink-0">
        {item.initials}
      </div>
      <div className="flex flex-col min-w-0">
        <p className="font-serif text-base font-semibold text-[#1c1a29] truncate">
          {item.authorName}
        </p>
        <p className="text-xs text-[#797582] truncate">
          {item.role}, {item.company} · {item.sector} · {item.location}
        </p>
      </div>
    </div>
  </article>
);

export const Testimonials: React.FC<TestimonialsProps> = ({ onStartProject }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('slider');
  const [activeIndex, setActiveIndex] = useState(0);

  const total = TESTIMONIALS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (viewMode !== 'slider') return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5F3FA] via-white to-[#F5F3FA]/80 px-5 sm:px-6 lg:px-8 py-14 md:py-20"
    >
      <div
        aria-hidden="true"
        className="absolute -top-16 left-[12%] w-80 h-80 rounded-full bg-[#C4A9E8]/30 blur-3xl pointer-events-none"
      />
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-8">
        {/* Section Header + Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="max-w-2xl flex flex-col gap-2">
            <p className="text-[11px] text-[#6554a4] font-semibold uppercase tracking-[0.14em]">
              Client Stories
            </p>
            <AnimatedHeading
              as="h2"
              id="testimonials-heading"
              className="font-serif text-3xl md:text-4xl font-medium text-[#1c1a29]"
              segments={[
                { text: 'Trusted by Founders &' },
                { text: 'Growing Brands', className: 'text-gradient-royal italic' },
              ]}
            />
            <p className="text-base text-[#484550] font-light leading-relaxed">
              Verified outcomes from hospitality, education, retail, and B2B partners across India.
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 flex-wrap">
            {/* Slider / Grid Segmented Toggle */}
            <div
              role="group"
              aria-label="Testimonial layout mode"
              className="inline-flex items-center p-1 rounded-xl bg-[#f1ebff] border border-[#e5dff5]"
            >
              <button
                type="button"
                onClick={() => setViewMode('slider')}
                aria-pressed={viewMode === 'slider'}
                className={`h-9 px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'slider'
                    ? 'bg-white text-[#4d3c8a] shadow-sm'
                    : 'text-[#484550] hover:text-[#1c1a29]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Slider</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`h-9 px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#4d3c8a] shadow-sm'
                    : 'text-[#484550] hover:text-[#1c1a29]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Grid</span>
              </button>
            </div>

            {/* Slider Controls */}
            {viewMode === 'slider' && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={handlePrev}
                  className="w-11 h-11 rounded-full bg-white border border-[#e5dff5] flex items-center justify-center text-[#484550] hover:text-[#4d3c8a] hover:border-[#6554a4] transition-colors focus-visible:outline-2 focus-visible:outline-[#4d3c8a]"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <span className="text-xs font-medium text-[#797582] px-1 tabular-nums min-w-[3.2rem] text-center">
                  {activeIndex + 1} / {total}
                </span>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={handleNext}
                  className="w-11 h-11 rounded-full bg-white border border-[#e5dff5] flex items-center justify-center text-[#484550] hover:text-[#4d3c8a] hover:border-[#6554a4] transition-colors focus-visible:outline-2 focus-visible:outline-[#4d3c8a]"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Layout Content: Slider OR Grid */}
        {viewMode === 'slider' ? (
          <div
            tabIndex={0}
            onKeyDown={handleKeyDown}
            aria-roledescription="carousel"
            aria-label="Client testimonials slider"
            className="flex flex-col gap-5 focus-visible:outline-2 focus-visible:outline-[#4d3c8a] rounded-xl"
          >
            <div className="overflow-hidden rounded-xl">
              <div
                className="flex transition-transform duration-300 ease-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {TESTIMONIALS.map((item) => (
                  <div key={item.id} className="w-full shrink-0">
                    <TestimonialCard item={item} featured />
                  </div>
                ))}
              </div>
            </div>

            {/* Slide Selector Strip */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div
                className="flex items-center gap-2 overflow-x-auto py-1"
                role="tablist"
                aria-label="Choose client story"
              >
                {TESTIMONIALS.map((item, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-10 px-3.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isCurrent
                          ? 'bg-[#6554a4] text-white'
                          : 'bg-[#f7f1ff] text-[#484550] hover:bg-[#ebe5fb] hover:text-[#1c1a29]'
                      }`}
                    >
                      {item.company}
                    </button>
                  );
                })}
              </div>

              {onStartProject && (
                <button
                  type="button"
                  onClick={onStartProject}
                  className="text-xs font-semibold text-[#6554a4] hover:text-[#4d3c8a] uppercase tracking-wider inline-flex items-center gap-1.5 py-2 whitespace-nowrap shrink-0"
                >
                  <span>Become Our Next Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TESTIMONIALS.map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
