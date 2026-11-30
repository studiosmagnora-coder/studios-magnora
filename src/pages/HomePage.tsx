import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Gauge,
  GraduationCap,
  HeartPulse,
  LayoutGrid,
  MessageSquare,
  ShoppingBag,
  Sparkles,
  Store,
  Utensils,
} from 'lucide-react';
import {
  INSIGHTS,
  InsightArticle,
  PORTFOLIO_PROJECTS,
  PageRoute,
  PortfolioProject,
  SECTORS,
  SERVICES,
  STITCH_ASSETS,
  WHY_MAGNORA_PILLARS,
} from '../data/studioData';
import heroShowcaseImg from '../assets/images/hero_showcase_with_logo_1795851712099.jpg';
import { ResilientImage, ServiceIcon } from '../components/ResilientImage';
import { PortfolioCard } from '../components/PortfolioCard';
import {
  HeroDecorations,
  PortfolioGridFloatingShapes,
  PortfolioSectionBackdrop,
  ResultsDecorations,
  ServiceCardCornerOutline,
  ServiceHeadingDoodle,
  ServicesSectionDecorations,
} from '../components/StudioDecorations';
import { Testimonials } from '../components/Testimonials';
import { FAQSection } from '../components/FAQSection';
import { AnimatedHeading } from '../components/AnimatedHeading';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectService: (serviceId: string) => void;
  onOpenProject: (project: PortfolioProject) => void;
  onOpenArticle: (article: InsightArticle) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectService,
  onOpenProject,
  onOpenArticle,
}) => {
  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-hero-mesh pt-10 pb-16 sm:pt-12 sm:pb-20 lg:py-24 px-5 sm:px-6 lg:px-8 border-b border-[#6554A4]/35">
        <HeroDecorations />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT COLUMN — LUXURY EDITORIAL TYPOGRAPHY & CONTENT */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6 animate-hero-fade-up">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C4A9E8]" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C4A9E8]">
                CREATIVE DIGITAL AGENCY
              </p>
            </div>

            <AnimatedHeading
              as="h1"
              immediate
              className="font-serif text-[2.5rem] leading-[1.08] sm:text-5xl xl:text-[3.75rem] font-medium tracking-[-0.025em] text-white"
              segments={[
                { text: 'We Turn' },
                { text: 'Bold Ideas', className: 'italic text-[#C4A9E8] font-semibold' },
                { text: 'Into' },
                { text: 'Digital Experiences.', className: 'text-gradient-lilac' },
              ]}
            />

            <p className="text-base sm:text-[17px] text-[#F5F3FA]/85 font-normal leading-[1.7] max-w-lg">
              We design and develop beautiful, high-performing websites that help ambitious businesses build their presence, connect with customers, and grow online.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3.5 pt-1 animate-hero-fade-up-delay">
              <button
                type="button"
                onClick={() => onNavigate('contact-us')}
                className="group h-13 px-7 rounded-full bg-gradient-to-r from-[#6554A4] via-[#7E68C7] to-[#6554A4] hover:from-[#7A63C2] hover:to-[#8D70C8] text-white text-xs font-semibold uppercase tracking-[0.12em] border border-[#C4A9E8]/55 shadow-[0_14px_34px_-6px_rgba(196,169,232,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4A9E8]"
              >
                <span>Let&apos;s Build Your Website</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="h-13 px-7 rounded-full bg-white/10 hover:bg-white/18 text-white border border-[#C4A9E8]/50 backdrop-blur-md shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-xs font-semibold uppercase tracking-[0.12em] flex items-center justify-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4A9E8]"
              >
                Explore Our Work
              </button>
            </div>

            <p className="text-xs sm:text-[13px] font-medium tracking-[0.06em] text-[#C4A9E8]/90 pt-1">
              Creative Strategy • Thoughtful Design • Digital Growth
            </p>
          </div>

          {/* RIGHT COLUMN — ART-DIRECTED HERO VISUAL */}
          <div className="lg:col-span-7 relative w-full pt-2 pb-4 lg:py-2 animate-hero-reveal">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#C4A9E8]/45 via-[#6554A4]/35 to-[#28243A]/20 blur-2xl pointer-events-none"
            />
            <div className="relative mx-auto max-w-[46rem] lg:max-w-none rounded-2xl overflow-hidden bg-[#F5F3FA] border border-[#C4A9E8]/55 shadow-[0_32px_72px_-12px_rgba(16,12,28,0.65)] ring-1 ring-white/25">
              <ResilientImage
                src={heroShowcaseImg}
                alt="Magnora Studios creative digital agency showcase featuring a silver laptop and matching smartphone branded with the Magnora Studios logo and Dream Bigger. Grow Online."
                fallbackLabel="Magnora Studios — Dream Bigger. Grow Online."
                className="w-full h-auto block object-cover"
              />
            </div>
          </div>
        </div>

      </section>

      {/* 2. TRUST / SECTOR STRIP */}
      <section
        id="home-sectors"
        className="w-full bg-[#f7f1ff] border-y border-[#e5dff5]/70 px-5 sm:px-6 lg:px-8 py-6"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-3 items-center text-center">
          <p className="text-[11px] text-[#797582] font-semibold uppercase tracking-[0.14em]">
            Creative Digital Solutions For Ambitious Businesses
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm font-medium text-[#28243A]">
            {SECTORS.map((sector, idx) => {
              const Icon =
                sector.includes('Healthcare')
                  ? HeartPulse
                  : sector.includes('Restaurants')
                  ? Utensils
                  : sector.includes('Salons')
                  ? Sparkles
                  : sector.includes('E-Commerce')
                  ? ShoppingBag
                  : sector.includes('Education')
                  ? GraduationCap
                  : Store;

              return (
                <React.Fragment key={sector}>
                  <span className="inline-flex items-center gap-2 px-2 py-1">
                    <Icon
                      className="w-4 h-4 text-[#6554A4] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{sector}</span>
                  </span>
                  {idx < SECTORS.length - 1 && (
                    <span aria-hidden="true" className="text-[#C4A9E8]">
                      ·
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW ("WHAT WE DO") */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5F3FA]/85 to-[#EDE5FA] px-5 sm:px-6 lg:px-8 py-14 md:py-20">
        <ServicesSectionDecorations />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl flex flex-col gap-2">
              <p className="text-[11px] text-[#6554A4] font-semibold uppercase tracking-[0.14em]">
                What We Do
              </p>
              <AnimatedHeading
                as="h2"
                className="font-serif text-3xl md:text-4xl font-medium text-[#28243A]"
                segments={[
                  { text: 'Everything Your Business Needs to' },
                  { text: 'Grow Online.', className: 'text-gradient-royal italic' },
                ]}
              />
              <ServiceHeadingDoodle />
              <p className="text-base text-[#28243A]/75 font-normal leading-relaxed">
                End-to-end studio capabilities designed to elevate every interaction and convert interest into enduring value.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="self-start md:self-auto text-xs font-semibold uppercase tracking-wider text-[#4d3c8a] hover:text-[#6554a4] inline-flex items-center gap-1.5 py-2 whitespace-nowrap shrink-0"
            >
              <span>All Capabilities</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* 6 Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service, idx) => {
              const isHighlighted = idx % 2 === 0;
              return (
                <div
                  key={service.id}
                  className={`relative p-6 rounded-xl border flex flex-col justify-between gap-5 group transition-all duration-300 overflow-hidden ${
                    isHighlighted
                      ? 'bg-white border-[#6554A4]/30 shadow-[0_10px_28px_-12px_rgba(40,36,58,0.16)] hover:border-[#28243A]/45 hover:bg-[#F5F3FA]'
                      : 'bg-white/95 border-[#C4A9E8]/60 shadow-[0_8px_24px_-12px_rgba(101,84,164,0.14)] hover:border-[#6554A4]/60 hover:bg-[#F5F3FA]'
                  }`}
                >
                  <ServiceCardCornerOutline />
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          isHighlighted
                            ? 'bg-[#28243A] text-[#C4A9E8]'
                            : 'bg-[#f1ebff] text-[#6554A4]'
                        }`}
                      >
                        <ServiceIcon name={service.iconName} className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-semibold text-[#6554A4]/80 tabular-nums pr-5">
                        {service.index}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-serif text-xl font-semibold text-[#28243A]">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#484550] leading-relaxed">
                        {service.shortDesc}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectService(service.id);
                      onNavigate('services');
                    }}
                    className="text-xs font-semibold text-[#6554A4] hover:text-[#28243A] uppercase tracking-wider inline-flex items-center gap-1.5 self-start py-1 whitespace-nowrap"
                  >
                    <span>Explore Service</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORK (Featured Portfolio Showcase) */}
      <section className="relative overflow-hidden px-5 sm:px-6 lg:px-8 py-14 md:py-20 bg-[#F5F3FA]">
        <PortfolioSectionBackdrop />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-9">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl flex flex-col gap-2">
              <p className="text-[11px] text-[#6554A4] font-semibold uppercase tracking-[0.16em]">
                Selected Work
              </p>
              <AnimatedHeading
                as="h2"
                className="font-serif text-3xl md:text-4xl font-medium text-[#28243A]"
                segments={[
                  { text: 'Creative Work.' },
                  { text: 'Real Digital Experiences.', className: 'text-gradient-royal italic' },
                ]}
              />
              <p className="text-base text-[#28243A]/75 font-normal leading-relaxed">
                A curated glimpse of bespoke platforms built with strategic insight and uncompromising aesthetic standards.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="self-start md:self-auto h-11 px-6 rounded-full bg-white hover:bg-[#6554A4] hover:text-white text-[#6554A4] border border-[#C4A9E8]/70 shadow-sm text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Explore All {PORTFOLIO_PROJECTS.length} Projects</span>
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* 6 Featured Project Cards */}
          <div className="relative">
            <PortfolioGridFloatingShapes />
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {PORTFOLIO_PROJECTS.slice(0, 6).map((project) => (
                <PortfolioCard
                  key={project.id}
                  project={project}
                  onOpenProject={onOpenProject}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE MAGNORA STUDIOS */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F5F3FA]/85 to-[#E9DFF9]/75 px-5 sm:px-6 lg:px-8 py-14 md:py-20">
        <div
          aria-hidden="true"
          className="absolute top-6 right-8 w-56 h-56 bg-dot-lavender opacity-75 [mask-image:radial-gradient(circle,black,transparent_72%)] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-8">
          <div className="max-w-2xl flex flex-col gap-2">
            <p className="text-[11px] text-[#6554A4] font-semibold uppercase tracking-[0.14em]">
              Why Magnora
            </p>
            <AnimatedHeading
              as="h2"
              className="font-serif text-3xl md:text-4xl font-medium text-[#28243A]"
              segments={[
                { text: 'More Than Websites. We Build' },
                { text: 'Digital Experiences.', className: 'text-gradient-royal italic' },
              ]}
            />
            <p className="text-base text-[#28243A]/75 font-normal leading-relaxed">
              We bridge architectural discipline with human empathy so every website becomes a formidable business engine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {WHY_MAGNORA_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-white/95 p-6 rounded-xl border border-[#C4A9E8]/55 shadow-[0_8px_24px_-12px_rgba(101,84,164,0.16)] flex gap-4 items-start"
              >
                <div className="w-11 h-11 rounded-lg bg-[#28243A] shrink-0 flex items-center justify-center text-[#C4A9E8]">
                  <ServiceIcon name={pillar.iconName} className="w-5 h-5" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-serif text-xl font-semibold text-[#28243A]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#484550] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RESULTS / BRAND STATEMENT SECTION */}
      <section className="w-full bg-gradient-midnight-royal text-[#F5F3FA] px-5 sm:px-6 lg:px-8 py-14 md:py-20 relative overflow-hidden">
        <ResultsDecorations />
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-3">
            <p className="text-[11px] text-[#C4A9E8] uppercase tracking-[0.14em] font-semibold">
              Transformative Digital Presence
            </p>
            <AnimatedHeading
              as="h2"
              className="font-serif text-3xl md:text-4xl font-medium text-white"
              segments={[
                { text: 'Your Next Digital Chapter' },
                { text: 'Starts Here.', className: 'text-gradient-lilac italic' },
              ]}
            />
            <p className="text-base text-[#F5F3FA]/85 font-light leading-relaxed max-w-xl">
              Let&apos;s turn your vision into a digital experience that makes your business impossible to ignore.
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={() => onNavigate('contact-us')}
                className="h-12 px-7 rounded-full bg-gradient-to-r from-[#6554A4] to-[#8D70C8] hover:brightness-110 border border-[#C4A9E8]/50 text-white text-xs font-semibold uppercase tracking-wider shadow-[0_12px_28px_-6px_rgba(196,169,232,0.4)] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Let&apos;s Build Your Website</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="bg-white/10 backdrop-blur-md border border-[#C4A9E8]/30 p-5 rounded-xl flex items-start gap-4 shadow-lg">
              <BookOpen
                className="w-6 h-6 text-[#C4A9E8] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-serif text-lg font-semibold text-white">
                  Authentic Storytelling
                </h3>
                <p className="text-sm text-[#F5F3FA]/85 mt-1 leading-relaxed">
                  Crafting digital identities rooted in brand truth and distinct visual tone.
                </p>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-[#C4A9E8]/30 p-5 rounded-xl flex items-start gap-4 shadow-lg">
              <Gauge
                className="w-6 h-6 text-[#C4A9E8] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-serif text-lg font-semibold text-white">
                  Performance Engineering
                </h3>
                <p className="text-sm text-[#F5F3FA]/85 mt-1 leading-relaxed">
                  Clean, semantic code engineered for ultra-fast loading and fluid interaction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <Testimonials onStartProject={() => onNavigate('contact-us')} />

      {/* 8. INSIGHTS / AGENCY PERSPECTIVE */}
      <section className="relative overflow-hidden px-5 sm:px-6 lg:px-8 py-14 md:py-20 bg-gradient-to-br from-[#EFE8FA] via-[#F5F3FA] to-[#E5D9FA]">
        <div
          aria-hidden="true"
          className="hidden md:block absolute bottom-6 left-8 w-52 h-48 bg-dot-lavender opacity-75 [mask-image:radial-gradient(circle,black,transparent_72%)] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-8">
          <div className="max-w-2xl flex flex-col gap-2">
            <p className="text-[11px] text-[#6554A4] font-semibold uppercase tracking-[0.14em]">
              Agency Perspective
            </p>
            <AnimatedHeading
              as="h2"
              className="font-serif text-3xl md:text-4xl font-medium text-[#28243A]"
              segments={[
                { text: 'Ideas That Inspire' },
                { text: 'Digital Growth.', className: 'text-gradient-royal italic' },
              ]}
            />
            <p className="text-base text-[#28243A]/75 font-normal leading-relaxed">
              Practical insights on design strategy, website engineering, and online growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {INSIGHTS.map((article) => (
              <article
                key={article.id}
                className="bg-white/95 p-6 rounded-xl border border-[#C4A9E8]/55 shadow-[0_10px_28px_-14px_rgba(101,84,164,0.18)] flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-2.5">
                  <p className="text-xs font-medium text-[#6554A4]">
                    {article.category} <span aria-hidden="true">·</span>{' '}
                    <span className="text-[#797582]">{article.date}</span>{' '}
                    <span aria-hidden="true">·</span>{' '}
                    <span className="text-[#797582]">{article.readTime}</span>
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#28243A]">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#484550] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenArticle(article)}
                  className="text-xs font-semibold text-[#6554A4] hover:text-[#28243A] uppercase tracking-wider inline-flex items-center gap-1.5 pt-1 self-start whitespace-nowrap"
                >
                  <span>Read Perspective</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <FAQSection onContactClick={() => onNavigate('contact-us')} />

      {/* 10. FINAL STUDIO CTA */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5F3FA] via-[#EDE6FA] to-[#E6DCFA] px-5 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="max-w-4xl mx-auto relative overflow-hidden bg-gradient-midnight-royal p-7 sm:p-11 rounded-2xl border border-[#C4A9E8]/40 shadow-[0_24px_60px_-14px_rgba(40,36,58,0.45)] flex flex-col gap-5 text-center items-center">
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#C4A9E8]/25 blur-3xl pointer-events-none"
          />
          <div className="w-12 h-12 rounded-full bg-white/15 border border-[#C4A9E8]/40 backdrop-blur-md flex items-center justify-center text-[#C4A9E8] shadow-sm relative z-10">
            <MessageSquare className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-2 max-w-xl relative z-10">
            <AnimatedHeading
              as="h2"
              className="font-serif text-3xl md:text-4xl font-medium text-white"
              segments={[
                { text: 'Ready to Build Something' },
                { text: 'Remarkable?', className: 'text-gradient-lilac italic' },
              ]}
            />
            <p className="text-base text-[#F5F3FA]/85 font-light leading-relaxed">
              Let&apos;s discuss your next website project and bring your ideas to life with tailored creative precision.
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 pt-1 w-full sm:w-auto relative z-10">
            <button
              type="button"
              onClick={() => onNavigate('contact-us')}
              className="w-full sm:w-auto h-12 px-8 rounded-full bg-gradient-to-r from-[#6554A4] via-[#8D70C8] to-[#6554A4] hover:brightness-110 border border-[#C4A9E8]/55 text-white text-xs font-semibold uppercase tracking-wider shadow-[0_12px_28px_-6px_rgba(196,169,232,0.45)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href="mailto:studiosmagnora@gmail.com"
              className="text-xs text-[#C4A9E8] hover:text-white transition-colors"
            >
              Direct inquiries: studiosmagnora@gmail.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
