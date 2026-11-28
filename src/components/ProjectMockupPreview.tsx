import React from 'react';
import { PortfolioProject } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface ProjectMockupPreviewProps {
  project: PortfolioProject;
  variant?: 'card' | 'featured' | 'modal';
}

const BrowserChrome: React.FC<{
  urlText: string;
  dark?: boolean;
  accentDot?: string;
}> = ({ urlText, dark = false, accentDot = '#6554A4' }) => (
  <div
    className={`flex items-center justify-between px-3 py-1.5 border-b text-[9px] select-none shrink-0 ${
      dark
        ? 'bg-[#1D1B2A] border-white/10 text-white/60'
        : 'bg-[#FAF9FD] border-[#28243A]/8 text-[#28243A]/55'
    }`}
  >
    <div className="flex items-center gap-1">
      <span className="w-1.5 h-1.5 rounded-full bg-[#E57373]/80" />
      <span className="w-1.5 h-1.5 rounded-full bg-[#FFD54F]/80" />
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentDot }} />
    </div>
    <span
      className={`px-2 py-0.5 rounded text-[8px] font-medium tracking-wide truncate max-w-[65%] ${
        dark ? 'bg-white/8 text-white/70' : 'bg-[#F5F3FA] text-[#28243A]/65'
      }`}
    >
      {urlText}
    </span>
    <span className="w-4" aria-hidden="true" />
  </div>
);

export const ProjectMockupPreview: React.FC<ProjectMockupPreviewProps> = ({
  project,
  variant = 'card',
}) => {
  const isFeatured = variant === 'featured';

  const renderShowcase = () => {
    switch (project.id) {
      /* 1. RELIABLE MATTRESS HYDERABAD — Sunlit Travertine MacBook Pro Mockup */
      case 'reliable-mattress':
        return (
          <div className="relative w-full h-full overflow-hidden bg-[#F5F3FA]">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              fallbackLabel={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        );

      /* 2. DENTIST (Dr. SK Dental Clinic Hyderabad) — Clean Clinical Tablet/Browser + Dental Suite Photo */
      case 'dental-studio':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-[#EEF6F9] via-[#F5F3FA] to-[#E3EFF5] p-3.5 sm:p-4 flex items-center justify-center overflow-hidden">
            <div className="w-full h-full rounded-2xl bg-[#1E2B35] p-1.5 shadow-[0_18px_36px_-14px_rgba(20,58,82,0.24)] flex flex-col">
              <div className="w-full h-full rounded-[11px] bg-white overflow-hidden flex flex-col">
                <BrowserChrome urlText="drskdentalclinic.in" accentDot="#0E7490" />
                <div className="flex-1 grid grid-cols-12 overflow-hidden">
                  <div className="col-span-7 p-3 flex flex-col justify-between bg-gradient-to-b from-[#F9FCFD] to-white">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#0E7490]" />
                        <span className="text-[8px] font-bold text-[#13384C]">Dr. SK Dental Clinic</span>
                      </div>
                      <p className="font-serif text-[12.5px] font-semibold text-[#13384C] leading-tight">
                        Precision Dentistry &amp; Confident Smiles
                      </p>
                      <p className="text-[7px] text-[#13384C]/65 mt-1">
                        Dr. Safreena Khathun · Hyderabad
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-1 pt-1">
                      {['Root Canal', 'Implants', 'Aligners'].map((item) => (
                        <div
                          key={item}
                          className="rounded bg-[#F0F8FA] border border-[#0E7490]/12 px-1 py-1 text-center"
                        >
                          <p className="text-[6.5px] font-semibold text-[#13384C] truncate">{item}</p>
                        </div>
                      ))}
                    </div>
                    <span className="self-start px-2.5 py-1 rounded bg-[#0E7490] text-white text-[7px] font-semibold">
                      Book Visit
                    </span>
                  </div>
                  <div className="col-span-5 relative h-full overflow-hidden">
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackLabel={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      /* 3. FIXORA MOBILE SERVICE — Matte Space-Gray Laptop & Smartphone Mockup */
      case 'fixora-mobile':
        return (
          <div className="relative w-full h-full overflow-hidden bg-[#1D202F]">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              fallbackLabel={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        );

      /* 4. HIDDEN BEAUTY SALON — Luxury Travertine Vanity Laptop Mockup */
      case 'hidden-beauty':
        return (
          <div className="relative w-full h-full overflow-hidden bg-[#F5F3FA]">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              fallbackLabel={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        );

      /* 5. RESTAURANTS — Fine Dining Photo inside Moody Espresso Browser Frame */
      case 'restaurants':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-[#231B18] via-[#28243A] to-[#1A1412] p-3.5 sm:p-4 flex items-center justify-center overflow-hidden">
            <div className="w-full h-full rounded-xl bg-[#181412] border border-[#D4AF37]/25 shadow-2xl overflow-hidden flex flex-col">
              <BrowserChrome urlText="saffronandstone.in" dark accentDot="#D4AF37" />
              <div className="relative flex-1 overflow-hidden">
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackLabel={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#14100E]/92 via-[#14100E]/55 to-transparent p-3.5 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-[10px] tracking-[0.14em] uppercase text-[#F3D78B]">
                      Saffron &amp; Stone
                    </span>
                    <span className="text-[7px] text-white/75 tracking-wider uppercase">
                      Menu · Reserve
                    </span>
                  </div>
                  <div className="max-w-[65%]">
                    <p className="font-serif text-[14px] leading-tight font-medium text-white">
                      Seasonal Tasting &amp; Fire-Roasted Cuisine
                    </p>
                    <div className="mt-2 inline-flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded bg-[#D4AF37] text-[#181412] text-[7px] font-bold uppercase tracking-wider">
                        Book a Table
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      /* 6. SHOES — Luxury Footwear E-Commerce Browser with Real Product Photo + Size Selector */
      case 'shoes':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-[#EFECE6] via-[#F5F3FA] to-[#E6E0D8] p-3.5 sm:p-4 flex items-center justify-center overflow-hidden">
            <div className="w-full h-full rounded-xl bg-white border border-[#28243A]/10 shadow-lg overflow-hidden flex flex-col">
              <BrowserChrome urlText="ateliersole.store" accentDot="#6554A4" />
              <div className="flex-1 grid grid-cols-12 overflow-hidden">
                <div className="col-span-7 relative h-full overflow-hidden bg-[#ECE8E1]">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackLabel={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-5 p-2.5 sm:p-3 flex flex-col justify-between bg-white">
                  <div>
                    <p className="text-[7px] uppercase tracking-[0.14em] text-[#6554A4] font-semibold">
                      Atelier Sole
                    </p>
                    <p className="font-serif text-[11px] sm:text-[12px] font-semibold text-[#28243A] leading-tight mt-0.5">
                      Travertine Low Top
                    </p>
                    <p className="text-[9px] font-semibold text-[#28243A] mt-1">₹8,400</p>
                  </div>
                  <div>
                    <p className="text-[6.5px] text-[#28243A]/55 uppercase tracking-wider mb-1">
                      Select EU Size
                    </p>
                    <div className="grid grid-cols-4 gap-1">
                      {['40', '41', '42', '43'].map((sz, i) => (
                        <span
                          key={sz}
                          className={`text-center py-0.5 rounded text-[7px] font-semibold border ${
                            i === 1
                              ? 'bg-[#28243A] text-white border-[#28243A]'
                              : 'border-[#28243A]/15 text-[#28243A]'
                          }`}
                        >
                          {sz}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="py-1 rounded-full bg-[#6554A4] text-white text-center text-[7px] font-semibold uppercase tracking-wider">
                    Add to Bag
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      /* 7. WOODWORK — Featured Editorial Timber & Joinery Showcase */
      case 'woodwork':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-[#F2EAE1] via-[#F7F3EE] to-[#E6D9CA] p-3.5 sm:p-5 flex items-center justify-center overflow-hidden">
            <div className="w-full h-full max-w-[95%] rounded-xl bg-[#FAF7F2] border border-[#5C3D28]/15 shadow-[0_20px_40px_-14px_rgba(62,40,24,0.22)] overflow-hidden flex flex-col">
              <BrowserChrome urlText="kasturiwoodwork.in" accentDot="#7C4D2B" />
              <div className="flex-1 grid grid-cols-12 overflow-hidden">
                <div className="col-span-7 relative h-full overflow-hidden">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackLabel={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-5 p-3 sm:p-4 flex flex-col justify-between bg-[#FAF7F2]">
                  <div>
                    <p className="text-[7px] font-semibold uppercase tracking-[0.16em] text-[#7C4D2B]">
                      Bespoke Joinery
                    </p>
                    <p className="font-serif text-[13px] sm:text-[15px] font-semibold text-[#2E1F14] leading-tight mt-1">
                      Handcrafted Solid Walnut &amp; Teak
                    </p>
                    <p className="text-[7.5px] text-[#2E1F14]/70 mt-1.5 leading-snug">
                      Architectural dining tables, fluted cabinetry &amp; custom millwork.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-[6.5px] uppercase tracking-wider text-[#2E1F14]/55">
                      Timber Finishes
                    </p>
                    <div className="flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-[#5C3A21] ring-2 ring-offset-1 ring-[#7C4D2B]" />
                      <span className="w-4 h-4 rounded-full bg-[#8D603B]" />
                      <span className="w-4 h-4 rounded-full bg-[#C8A67D]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      /* 8. CAREVIA HEALTH — Sunlit Oak Medical Studio Laptop Mockup */
      case 'carevia-health':
        return (
          <div className="relative w-full h-full overflow-hidden bg-[#F5F3FA]">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              fallbackLabel={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        );

      /* 9. JUICYDROP — Vibrant Cold-Pressed Juice Photography + Bundle Builder Browser */
      case 'juicydrop':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-[#FFF2E2] via-[#F9ECFF] to-[#FFE5EC] p-3.5 sm:p-4 flex items-center justify-center overflow-hidden">
            <div className="w-full h-full rounded-xl bg-white border border-[#F97316]/15 shadow-lg overflow-hidden flex flex-col">
              <BrowserChrome urlText="juicydrop.in" accentDot="#F97316" />
              <div className="flex-1 grid grid-cols-12 overflow-hidden bg-gradient-to-br from-[#FFFBF5] to-[#FDF6FF]">
                <div className="col-span-6 p-3 flex flex-col justify-between">
                  <div>
                    <p className="text-[7px] font-bold uppercase tracking-[0.14em] text-[#EA580C]">
                      100% Cold-Pressed
                    </p>
                    <p className="font-serif text-[13px] font-semibold text-[#28243A] leading-tight mt-0.5">
                      Fresh Fruit Drops. Zero Added Sugar.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[7px] font-semibold text-[#28243A]">
                      <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                      <span>Mango · Berry · Mint</span>
                    </div>
                    <div className="inline-block px-2.5 py-1 rounded-full bg-[#28243A] text-white text-[7px] font-semibold">
                      Build 6-Pack · ₹599
                    </div>
                  </div>
                </div>
                <div className="col-span-6 relative h-full overflow-hidden">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackLabel={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      /* 10. FEETZONE GYM — Athletic Dark Slate Browser with Generated Gym Photo */
      case 'feetzone-gym':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-[#14131E] via-[#28243A] to-[#111827] p-3.5 sm:p-4 flex items-center justify-center overflow-hidden">
            <div className="w-full h-full rounded-xl bg-[#161522] border border-[#C4A9E8]/20 shadow-2xl overflow-hidden flex flex-col">
              <BrowserChrome urlText="feetzonegym.in" dark accentDot="#A855F7" />
              <div className="relative flex-1 overflow-hidden">
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackLabel={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12111C] via-[#12111C]/55 to-transparent p-3 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#D8B4FE]">
                      FEETZONE
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#6554A4] text-white text-[6.5px] font-semibold uppercase">
                      7-Day Trial
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="font-serif text-[13px] font-semibold text-white leading-tight">
                        Strength, Conditioning &amp; Athletic Coaching
                      </p>
                    </div>
                    <div className="hidden sm:block rounded bg-black/55 backdrop-blur-sm border border-white/15 px-2 py-1 shrink-0">
                      <p className="text-[6.5px] text-[#C4A9E8] font-semibold">06:30 HIIT</p>
                      <p className="text-[6.5px] text-white/80">18:30 Lift</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      /* 11. GLOWCARE BEAUTY SALON — Luxury Daylight Skincare Photo inside Soft Lavender Browser */
      case 'glowcare-salon':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-[#F7F1FA] via-[#FDF8F6] to-[#EDE5F7] p-3.5 sm:p-4 flex items-center justify-center overflow-hidden">
            <div className="w-full h-full rounded-xl bg-white border border-[#C4A9E8]/40 shadow-lg overflow-hidden flex flex-col">
              <BrowserChrome urlText="glowcarebeauty.in" accentDot="#9333EA" />
              <div className="flex-1 grid grid-cols-12 overflow-hidden">
                <div className="col-span-5 p-3 flex flex-col justify-between bg-[#FAF6FC]">
                  <div>
                    <p className="text-[7px] font-semibold uppercase tracking-[0.15em] text-[#6554A4]">
                      GlowCare Salon
                    </p>
                    <p className="font-serif text-[12px] font-semibold text-[#28243A] leading-tight mt-1">
                      Botanical Skin &amp; Luminous Facials
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="rounded bg-white border border-[#C4A9E8]/40 px-2 py-1 text-[7px] text-[#28243A] font-medium">
                      Peptide Glow Therapy
                    </div>
                    <div className="rounded bg-[#6554A4] px-2 py-1 text-[7px] text-white font-semibold text-center">
                      Book Consultation
                    </div>
                  </div>
                </div>
                <div className="col-span-7 relative h-full overflow-hidden">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackLabel={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      /* 12. DR. A. K. FATIMA NUTRITIONIST — Clinical Nutrition Photo + Wellness Plan Cards */
      case 'dr-fatima-nutrition':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-[#EDF5EF] via-[#F5F3FA] to-[#E6EFE8] p-3.5 sm:p-4 flex items-center justify-center overflow-hidden">
            <div className="w-full h-full rounded-xl bg-white border border-[#2E6F40]/15 shadow-lg overflow-hidden flex flex-col">
              <BrowserChrome urlText="drfatimanutrition.in" accentDot="#2E6F40" />
              <div className="flex-1 grid grid-cols-12 overflow-hidden">
                <div className="col-span-6 relative h-full overflow-hidden">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackLabel={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-6 p-3 flex flex-col justify-between bg-[#FAFDFB]">
                  <div>
                    <p className="text-[7px] font-bold uppercase tracking-[0.12em] text-[#2E6F40]">
                      Clinical Nutrition
                    </p>
                    <p className="font-serif text-[12px] font-semibold text-[#1B3123] leading-tight mt-0.5">
                      Dr. A. K. Fatima
                    </p>
                    <p className="text-[7px] text-[#1B3123]/65 mt-1">
                      Metabolic, PCOS &amp; Therapeutic Diet Protocols
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between rounded bg-[#EDF6EF] px-2 py-1 text-[6.8px] font-semibold text-[#1B3123]">
                      <span>12-Week Metabolic</span>
                      <span>Online</span>
                    </div>
                    <div className="py-1 rounded bg-[#2E6F40] text-white text-center text-[7px] font-semibold">
                      Schedule Diet Consult
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      /* 13. ALEX SALON — Warm Charcoal & Champagne Split Hair Studio Showcase with Interior Photo */
      case 'alex-salon':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-[#232024] via-[#312B35] to-[#1A181C] p-3.5 sm:p-4 flex items-center justify-center overflow-hidden">
            <div className="w-full h-full rounded-xl bg-[#19171B] border border-[#E2C28B]/25 shadow-2xl overflow-hidden flex flex-col">
              <BrowserChrome urlText="alexsalon.studio" dark accentDot="#E2C28B" />
              <div className="flex-1 grid grid-cols-12 overflow-hidden">
                <div className="col-span-6 p-3.5 flex flex-col justify-between">
                  <div>
                    <p className="text-[7px] uppercase tracking-[0.22em] text-[#E2C28B]">
                      Alex Salon
                    </p>
                    <p className="font-serif text-[13px] font-medium text-white leading-tight mt-1">
                      Precision Cuts &amp; Dimensional Colour
                    </p>
                    <p className="text-[7.2px] text-white/65 mt-1">
                      Balayage, keratin gloss &amp; signature grooming.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded bg-[#E2C28B] text-[#19171B] text-[7px] font-bold uppercase tracking-wider">
                      Book Stylist
                    </span>
                    <span className="text-[7px] text-white/60">Lookbook</span>
                  </div>
                </div>
                <div className="col-span-6 relative h-full overflow-hidden border-l border-white/10">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackLabel={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      /* 14. SCHOOL — Institutional Academic Browser + Real Sandstone Campus Photo */
      case 'school':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-[#F4F3EE] via-[#F5F3FA] to-[#E9ECE6] p-3.5 sm:p-4 flex items-center justify-center overflow-hidden">
            <div className="w-full h-full rounded-xl bg-white border border-[#1E3A5F]/15 shadow-lg overflow-hidden flex flex-col">
              <BrowserChrome urlText="oakridgeacademy.edu" accentDot="#1E3A5F" />
              <div className="flex-1 grid grid-cols-12 overflow-hidden">
                <div className="col-span-6 p-3 flex flex-col justify-between bg-gradient-to-b from-[#FBFBF9] to-white">
                  <div>
                    <p className="text-[7px] font-bold uppercase tracking-[0.14em] text-[#1E3A5F]">
                      Admissions 2026
                    </p>
                    <p className="font-serif text-[12.5px] font-semibold text-[#1B263B] leading-tight mt-0.5">
                      Shaping Curious Minds &amp; Leaders
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-[6.8px] text-[#1E3A5F] font-medium">
                      <span>Primary</span>
                      <span>·</span>
                      <span>Middle</span>
                      <span>·</span>
                      <span>IB Diploma</span>
                    </div>
                    <span className="inline-block rounded px-2.5 py-1 bg-[#1E3A5F] text-white text-[7px] font-semibold">
                      Book Campus Tour
                    </span>
                  </div>
                </div>
                <div className="col-span-6 relative h-full overflow-hidden">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackLabel={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      /* 15. SCARS — Matte Graphite Basalt Studio Laptop Mockup */
      case 'scars':
        return (
          <div className="relative w-full h-full overflow-hidden bg-[#28243A]">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              fallbackLabel={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        );

      /* 16. PORTABLE BINS — Waste Management & Commercial Bin Rental Website with Photo */
      case 'portable-bins':
      default:
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-[#E7F3ED] via-[#F5F3FA] to-[#DDECE5] p-3.5 sm:p-4 flex items-center justify-center overflow-hidden">
            <div className="w-full h-full rounded-xl bg-white border border-[#14532D]/15 shadow-lg overflow-hidden flex flex-col">
              <BrowserChrome urlText="portablebins.in" accentDot="#15803D" />
              <div className="flex-1 grid grid-cols-12 overflow-hidden">
                <div className="col-span-6 p-3 flex flex-col justify-between bg-gradient-to-b from-[#F7FBF8] to-white">
                  <div>
                    <p className="text-[7px] font-bold uppercase tracking-[0.14em] text-[#15803D]">
                      Portable Bins
                    </p>
                    <p className="font-serif text-[12px] font-semibold text-[#14291E] leading-tight mt-0.5">
                      Commercial Waste &amp; Portable Bin Rentals
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-[6.8px] text-[#14291E]/75 font-medium">
                      <span>240L</span>
                      <span>·</span>
                      <span>1100L Skip</span>
                      <span>·</span>
                      <span>6m³</span>
                    </div>
                    <span className="inline-block px-2.5 py-1 rounded bg-[#15803D] text-white text-[7px] font-semibold">
                      Request Doorstep Quote
                    </span>
                  </div>
                </div>
                <div className="col-span-6 relative h-full overflow-hidden">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackLabel={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      role="img"
      aria-label={project.imageAlt}
      className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    >
      {renderShowcase()}
    </div>
  );
};
