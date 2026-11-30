import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PortfolioProject } from '../data/studioData';
import { ProjectMockupPreview } from './ProjectMockupPreview';
import { PortfolioCardCornerDecor } from './StudioDecorations';

interface PortfolioCardProps {
  project: PortfolioProject;
  onOpenProject: (project: PortfolioProject) => void;
  featuredSpan?: boolean;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({
  project,
  onOpenProject,
  featuredSpan = false,
}) => {
  return (
    <article
      data-cursor-magnetic="portfolio"
      className={`group relative z-10 bg-white/95 backdrop-blur-md rounded-2xl overflow-hidden border border-[#C4A9E8]/60 hover:border-[#6554A4]/65 shadow-[0_12px_32px_-14px_rgba(40,36,58,0.14)] hover:shadow-[0_22px_48px_-16px_rgba(101,84,164,0.26)] transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform flex flex-col ${
        featuredSpan ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Visual Preview Container (~4:3 standard, wider editorial on featured) */}
      <div
        onClick={() => onOpenProject(project)}
        className={`relative w-full overflow-hidden bg-[#F5F3FA] cursor-pointer border-b border-[#C4A9E8]/35 ${
          featuredSpan ? 'aspect-[4/3] lg:aspect-[16/9]' : 'aspect-[4/3]'
        }`}
      >
        <ProjectMockupPreview
          project={project}
          variant={featuredSpan ? 'featured' : 'card'}
        />

        {/* Subtle Hover Overlay revealing "View Project →" */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#28243A]/75 via-[#28243A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5 pointer-events-none"
        >
          <span className="text-xs font-medium text-[#F5F3FA]/90 tracking-wide">
            {project.brandSubtitle}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
            <span>View Project</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="relative p-6 flex-1 flex flex-col justify-between gap-4">
        <PortfolioCardCornerDecor featured={featuredSpan} />
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium text-[#6554A4] tracking-wide">
            {project.categoryTag}{' '}
            <span aria-hidden="true" className="text-[#C4A9E8] px-1">
              ·
            </span>
            <span className="text-[#28243A]/60">{project.typeLabel}</span>
          </p>

          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#28243A] leading-snug group-hover:text-[#6554A4] transition-colors">
            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6554A4] rounded"
            >
              {project.title}
            </button>
          </h3>

          <p className="text-sm text-[#28243A]/75 leading-relaxed line-clamp-2">
            {project.summary}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#C4A9E8]/25">
          <button
            type="button"
            onClick={() => onOpenProject(project)}
            className="text-xs font-semibold text-[#6554A4] hover:text-[#28243A] uppercase tracking-[0.12em] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6554A4] rounded py-1.5"
          >
            <span>View Project</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#28243A]/80 hover:text-[#6554A4] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors py-1.5"
            >
              <span>View Live Website</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
