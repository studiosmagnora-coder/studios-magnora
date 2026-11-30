import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  PageRoute,
  PortfolioFilter,
  PortfolioProject,
} from '../data/studioData';
import { PortfolioCard } from '../components/PortfolioCard';
import {
  PortfolioGridFloatingShapes,
  PortfolioSectionBackdrop,
} from '../components/StudioDecorations';
import { AnimatedHeading } from '../components/AnimatedHeading';

interface PortfolioPageProps {
  onOpenProject: (project: PortfolioProject) => void;
  onNavigate: (page: PageRoute) => void;
}

const FILTER_OPTIONS: PortfolioFilter[] = [
  'All Projects',
  'Restaurants & Food',
  'Healthcare',
  'Beauty & Wellness',
  'E-commerce',
  'Education',
  'Fitness',
  'Home & Lifestyle',
  'Technology & Services',
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onOpenProject,
  onNavigate,
}) => {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('All Projects');

  const filteredProjects =
    activeFilter === 'All Projects'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) =>
          project.filterCategories.includes(activeFilter)
        );

  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* Editorial Portfolio Header */}
      <section className="relative overflow-hidden px-5 sm:px-6 lg:px-8 pt-10 pb-10 md:py-16 bg-gradient-to-br from-[#F5F3FA] via-[#EBE2FA] to-[#E0D2F7] border-b border-[#C4A9E8]/55">
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-6 right-8 w-56 h-44 bg-dot-lavender opacity-80 [mask-image:radial-gradient(circle,black,transparent_72%)] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-2.5 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#6554A4]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6554A4]">
                  Curated Agency Showcase
                </p>
              </div>
              <AnimatedHeading
                as="h1"
                immediate
                className="font-serif text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#28243A]"
                segments={[
                  { text: 'Creative Work.' },
                  { text: 'Real Digital Experiences.', className: 'text-gradient-royal italic' },
                ]}
              />
              <p className="text-base text-[#28243A]/75 font-normal leading-relaxed">
                Explore bespoke websites, e-commerce flagships, and service platforms crafted across diverse industries by Magnora Studios.
              </p>
            </div>

            <div className="flex items-center gap-6 text-xs text-[#28243A]/70 shrink-0">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#28243A] tabular-nums">
                  {PORTFOLIO_PROJECTS.length}
                </p>
                <p className="uppercase tracking-[0.12em] text-[10px] font-semibold text-[#6554A4]">
                  Projects Crafted
                </p>
              </div>
              <span className="h-8 w-px bg-[#C4A9E8]/60" aria-hidden="true" />
              <div>
                <p className="font-serif text-2xl font-semibold text-[#28243A] tabular-nums">
                  {FILTER_OPTIONS.length - 1}
                </p>
                <p className="uppercase tracking-[0.12em] text-[10px] font-semibold text-[#6554A4]">
                  Industries Served
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Category Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <div
              role="tablist"
              aria-label="Filter portfolio projects by industry"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_OPTIONS.map((category) => {
                const isSelected = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(category)}
                    className={`h-10 px-4 rounded-xl text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6554A4] ${
                      isSelected
                        ? 'bg-[#6554A4] text-white shadow-[0_8px_20px_-6px_rgba(101,84,164,0.45)]'
                        : 'bg-white text-[#28243A]/80 border border-[#C4A9E8]/55 hover:text-[#6554A4] hover:border-[#6554A4] hover:bg-[#F5F3FA]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-[#28243A]/60 whitespace-nowrap tabular-nums">
              Showing {filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'project' : 'projects'}
            </p>
          </div>
        </div>
      </section>

      {/* Responsive Portfolio Grid */}
      <section className="relative overflow-hidden px-5 sm:px-6 lg:px-8 py-12 md:py-16 bg-[#F5F3FA]">
        <PortfolioSectionBackdrop />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="relative">
            <PortfolioGridFloatingShapes extended />
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProjects.map((project) => (
                <PortfolioCard
                  key={project.id}
                  project={project}
                  onOpenProject={onOpenProject}
                  featuredSpan={
                    activeFilter === 'All Projects' && Boolean(project.featured)
                  }
                />
              ))}
            </div>
          </div>

          {/* CTA Banner */}
          <div className="mt-16 bg-white/95 backdrop-blur-md rounded-2xl p-7 sm:p-10 border border-[#C4A9E8]/70 shadow-[0_14px_36px_-14px_rgba(40,36,58,0.16)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6554A4] mb-1">
                Start A Conversation
              </p>
              <AnimatedHeading
                as="h2"
                className="font-serif text-2xl sm:text-3xl font-medium text-[#28243A]"
                segments={[
                  { text: 'Have a similar project' },
                  { text: 'in mind?', className: 'text-gradient-royal italic' },
                ]}
              />
              <p className="text-sm text-[#28243A]/75 mt-1">
                Tell us about your business goals and we&apos;ll share a tailored plan and timeline.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact-us')}
              className="h-12 px-7 rounded-full bg-[#6554A4] hover:bg-[#28243A] text-white text-xs font-semibold uppercase tracking-[0.12em] flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors shadow-sm"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
