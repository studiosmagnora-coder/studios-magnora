import React, { useEffect } from 'react';
import { X, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { InsightArticle, PortfolioProject } from '../data/studioData';
import { ProjectMockupPreview } from './ProjectMockupPreview';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onStartSimilar: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onStartSimilar,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#1c1a29]/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div className="bg-white w-full sm:max-w-2xl rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="relative h-60 sm:h-72 w-full shrink-0 bg-[#F5F3FA] overflow-hidden">
          <ProjectMockupPreview project={project} variant="modal" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#28243A]/85 via-[#28243A]/20 to-transparent pointer-events-none" />
          <button
            type="button"
            aria-label="Close case study"
            onClick={onClose}
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/95 text-[#1c1a29] hover:text-[#4d3c8a] flex items-center justify-center shadow-md focus-visible:outline-2 focus-visible:outline-[#4d3c8a] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <p className="text-xs font-medium text-[#e1d6ff] uppercase tracking-wider">
              {project.categoryTag} · {project.typeLabel} · {project.year}
            </p>
            <h3
              id="project-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold mt-1"
            >
              {project.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-7 overflow-y-auto flex flex-col gap-5">
          <div className="bg-[#f7f1ff] border border-[#e5dff5] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6554a4]">
                Measured Outcome
              </p>
              <p className="font-serif text-lg font-semibold text-[#1c1a29]">
                {project.impactMetric}
              </p>
            </div>
            <p className="text-xs text-[#484550]">{project.clientLocation}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <h4 className="font-serif text-base font-semibold text-[#1c1a29] mb-1.5">
                The Challenge
              </h4>
              <p className="text-sm text-[#484550] leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div>
              <h4 className="font-serif text-base font-semibold text-[#1c1a29] mb-1.5">
                Studio Solution
              </h4>
              <p className="text-sm text-[#484550] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-[#1c1a29] mb-2.5">
              Scope &amp; Deliverables
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-[#484550]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#6554a4] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 border-t border-[#f1ebff] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="h-11 px-5 rounded-full border border-[#cac4d2] text-xs font-semibold uppercase tracking-wider text-[#484550] hover:text-[#1c1a29] hover:border-[#4d3c8a] transition-colors"
            >
              Back to Work
            </button>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-5 rounded-full border border-[#6554a4] text-xs font-semibold uppercase tracking-wider text-[#6554a4] hover:bg-[#f7f1ff] flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <span>Visit Live Site</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onStartSimilar(project.title)}
                className="h-11 px-6 rounded-full bg-[#6554a4] hover:bg-[#4d3c8a] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors whitespace-nowrap"
              >
                <span>Request Similar Build</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ArticleModalProps {
  article: InsightArticle | null;
  onClose: () => void;
  onDiscussProject: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  onClose,
  onDiscussProject,
}) => {
  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#1c1a29]/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <div className="bg-white w-full sm:max-w-2xl rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-5 bg-[#f7f1ff] border-b border-[#e5dff5] flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#6554a4] tracking-wide">
              {article.category} · {article.date} · {article.readTime}
            </p>
            <h3
              id="article-modal-title"
              className="font-serif text-xl sm:text-2xl font-semibold text-[#1c1a29] mt-1.5"
            >
              {article.title}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close article"
            onClick={onClose}
            className="w-11 h-11 rounded-full bg-white text-[#1c1a29] hover:text-[#4d3c8a] flex items-center justify-center shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-[#4d3c8a]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-7 overflow-y-auto flex flex-col gap-4">
          {article.body.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-[15px] text-[#484550] leading-relaxed"
            >
              {paragraph}
            </p>
          ))}

          <div className="mt-2 p-4 rounded-xl bg-[#f7f1ff] border border-[#e5dff5]">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6554a4] mb-1">
              Studio Takeaway
            </p>
            <p className="text-sm font-medium text-[#1c1a29] leading-relaxed">
              {article.keyTakeaway}
            </p>
          </div>

          <div className="pt-3 border-t border-[#f1ebff] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="h-11 px-5 rounded-full border border-[#cac4d2] text-xs font-semibold uppercase tracking-wider text-[#484550] hover:text-[#1c1a29]"
            >
              Close Reader
            </button>
            <button
              type="button"
              onClick={onDiscussProject}
              className="h-11 px-6 rounded-full bg-[#6554a4] hover:bg-[#4d3c8a] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
