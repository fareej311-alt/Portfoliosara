import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Quote,
} from 'lucide-react';
import {
  ABOUT_WORKSPACE_IMAGE,
  BRAND_VOICE_SPECTRUM,
  CASE_STUDIES,
  CONSULTANT_EMAIL,
  CONSULTANT_WEBSITE,
  CONTENT_STUDIO_IMAGE,
  CaseStudy,
  FUNNEL_STAGES,
  HERO_METRICS,
  ROADMAP_PHASES,
  SERVICES,
  ServiceId,
  TESTIMONIALS,
  WHATSAPP_URL,
} from './data/consultantData';
import {
  EditorialImage,
  FunnelPhoneMockups,
  HeroEditorialFrame,
  ServiceGraphicPreview,
} from './components/EditorialVisuals';
import { Navbar } from './components/Navbar';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';

type PortfolioFilter = 'all' | ServiceId;

const FILTER_OPTIONS: { id: PortfolioFilter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'seo', label: 'SEO' },
  { id: 'social', label: 'Social Media' },
  { id: 'content', label: 'Content Writing' },
  { id: 'email', label: 'Email Marketing' },
];

export default function App() {
  const [activeServiceId, setActiveServiceId] = useState<ServiceId>('seo');
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>('all');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [activeFunnelId, setActiveFunnelId] = useState<string>(FUNNEL_STAGES[0].id);
  const [inquiryTopic, setInquiryTopic] = useState<string | undefined>(undefined);

  const activeService = useMemo(
    () => SERVICES.find((s) => s.id === activeServiceId) ?? SERVICES[0],
    [activeServiceId]
  );

  const filteredCaseStudies = useMemo(() => {
    if (portfolioFilter === 'all') return CASE_STUDIES;
    return CASE_STUDIES.filter((cs) => cs.services.includes(portfolioFilter));
  }, [portfolioFilter]);

  const activeFunnelStage = useMemo(
    () => FUNNEL_STAGES.find((f) => f.id === activeFunnelId) ?? FUNNEL_STAGES[0],
    [activeFunnelId]
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInquireSimilar = (studyTitle: string) => {
    setInquiryTopic(studyTitle);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#590B15] text-[#1C1214] flex flex-col">
      {/* Sticky 3-Zone Top Navigation */}
      <Navbar onNavigate={scrollToSection} />

      <main className="flex-1">
        {/* Outer Editorial Canvas Container */}
        <div className="max-w-[1360px] mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-4">
          {/* ============================================================== */}
          {/* HERO SECTION — White Editorial Showcase Banner                 */}
          {/* ============================================================== */}
          <section
            id="home"
            aria-labelledby="hero-heading"
            className="bg-white border border-[#DFD2D4] p-5 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left 7 Columns: Typographic Anchor */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="text-xs sm:text-sm font-medium tracking-wide text-[#6B4A4F] mb-3">
                    Sarah Ahmed <span aria-hidden="true">·</span> Freelance Digital Marketing
                    Consultant
                  </div>

                  {/* Editorial Headline Lockup matching the template's Bold Condensed + Script Overlay */}
                  <div className="relative">
                    <h1
                      id="hero-heading"
                      className="font-display font-bold uppercase tracking-tight text-[#590B15] leading-[0.94] text-balance"
                      style={{ fontSize: 'clamp(2.65rem, 5.2vw, 4.75rem)' }}
                    >
                      Digital Marketing
                    </h1>
                    {/* Bespoke Calligraphic Script Flourish echoing "Strategy" in template */}
                    <div className="-mt-2 sm:-mt-3 mb-4 pl-1" aria-hidden="true">
                      <svg
                        viewBox="0 0 360 58"
                        className="w-56 sm:w-72 h-auto text-[#1C1214]"
                        fill="none"
                      >
                        <text
                          x="2"
                          y="42"
                          fill="#1C1214"
                          fontFamily="Georgia, 'Times New Roman', serif"
                          fontStyle="italic"
                          fontSize="38"
                          letterSpacing="0.5"
                        >
                          Strategy &amp; Growth
                        </text>
                        <path
                          d="M6 50 C95 45, 210 46, 328 49"
                          stroke="#590B15"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>

                  <p className="text-base sm:text-lg text-[#3F2F32] max-w-2xl leading-relaxed">
                    I partner with founders and marketing teams to build organic search visibility,
                    channel-native social growth, conversion-focused content, and automated email
                    revenue—without bloated agency retainers.
                  </p>

                  {/* Primary Action Row */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => scrollToSection('contact')}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-[#590B15] hover:bg-[#43070F] text-white text-sm font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Book Discovery Call</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] border border-[#590B15] text-[#590B15] hover:bg-[#FAF7F7] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4 text-[#166534]" aria-hidden="true" />
                      <span>WhatsApp Consultation</span>
                    </a>
                  </div>
                </div>

                {/* Bottom Social & Domain Bar inside Hero (mirrors template bottom strip) */}
                <div className="mt-8 pt-5 border-t border-[#E5DADC] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Sarah Ahmed on LinkedIn"
                      className="w-9 h-9 border border-[#DFD2D4] inline-flex items-center justify-center text-[#1C1214] hover:border-[#590B15] hover:text-[#590B15] transition-colors"
                    >
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Sarah Ahmed on Instagram"
                      className="w-9 h-9 border border-[#DFD2D4] inline-flex items-center justify-center text-[#1C1214] hover:border-[#590B15] hover:text-[#590B15] transition-colors"
                    >
                      <Instagram className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={`mailto:${CONSULTANT_EMAIL}`}
                      aria-label="Email Sarah Ahmed"
                      className="w-9 h-9 border border-[#DFD2D4] inline-flex items-center justify-center text-[#1C1214] hover:border-[#590B15] hover:text-[#590B15] transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chat with Sarah Ahmed on WhatsApp"
                      className="w-9 h-9 border border-[#DFD2D4] inline-flex items-center justify-center text-[#166534] hover:border-[#166534] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>

                  <span className="font-display text-lg tracking-wider uppercase text-[#590B15]">
                    {CONSULTANT_WEBSITE}
                  </span>
                </div>
              </div>

              {/* Right 5 Columns: Matching Height Editorial Dossier Visual */}
              <div className="lg:col-span-5">
                <HeroEditorialFrame onScrollToPortfolio={() => scrollToSection('portfolio')} />
              </div>
            </div>

            {/* Full-Width 4-Column KPI Strip Below Hero Split */}
            <div className="mt-8 pt-6 border-t border-[#E5DADC] grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {HERO_METRICS.map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="font-display text-3xl sm:text-4xl font-bold text-[#590B15] tabular-nums">
                    {item.value}
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A383B] leading-snug">{item.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ============================================================== */}
          {/* BENTO ROW 1: About Me (Burgundy) + Services (White) + Funnel   */}
          {/* ============================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* ABOUT ME — Dark Burgundy Editorial Card (matches BRAND OVERVIEW) */}
            <section
              id="about"
              aria-labelledby="about-heading"
              className="lg:col-span-4 bg-[#460710] border border-white/25 text-white p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/20 pb-3 mb-4">
                  <h2
                    id="about-heading"
                    className="font-display text-3xl font-bold uppercase tracking-tight"
                  >
                    About Sarah
                  </h2>
                  <span className="font-mono text-xs text-[#F3DADF]">BIO · 06+ YRS</span>
                </div>

                <div className="aspect-[16/9] mb-4 border border-white/20 bg-[#38050C] overflow-hidden">
                  <EditorialImage
                    src={ABOUT_WORKSPACE_IMAGE}
                    alt="Editorial illustration of Sarah Ahmed's local strategy desk with search growth charts and tea"
                    fallbackTitle="Strategy Studio"
                    className="w-full h-full object-cover"
                  />
                </div>

                <p className="text-sm text-[#F8EBED] leading-relaxed">
                  I am a freelance digital marketing consultant specializing in full-funnel organic
                  and retention systems. Over the past six years, I have helped 42+ e-commerce,
                  SaaS, and service brands replace unpredictable ad spend with durable search,
                  social, editorial, and email assets.
                </p>

                <div className="mt-5 pt-4 border-t border-white/20">
                  <h3 className="font-display text-lg uppercase tracking-wide text-[#F3DADF] mb-2.5">
                    Why Clients Hire Me Directly
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#F8EBED]">
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[#F3DADF] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>Senior strategy and hands-on execution—never handed off to juniors.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[#F3DADF] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>Revenue-tied reporting across Search Console, GA4, and Klaviyo.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[#F3DADF] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>Flexible monthly retainers or focused 6-week sprint engagements.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/20 flex items-center justify-between text-xs text-[#F3DADF]">
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                  Dubai · London · Remote Worldwide
                </span>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="font-semibold text-white hover:underline cursor-pointer whitespace-nowrap"
                >
                  Work Together
                </button>
              </div>
            </section>

            {/* CORE SERVICES — White Card with Interactive 4-Discipline Tabs */}
            <section
              id="services"
              aria-labelledby="services-heading"
              className="lg:col-span-5 bg-white border border-[#DFD2D4] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5DADC] pb-3 mb-4">
                  <h2
                    id="services-heading"
                    className="font-display text-3xl font-bold uppercase tracking-tight text-[#590B15]"
                  >
                    Core Services
                  </h2>
                  <span className="text-xs text-[#6B4A4F]">Select a discipline</span>
                </div>

                {/* Interactive Service Switcher Tabs */}
                <div
                  role="tablist"
                  aria-label="Digital Marketing Services"
                  className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-[#FAF7F7] border border-[#E5DADC] mb-5"
                >
                  {SERVICES.map((svc) => {
                    const isActive = svc.id === activeService.id;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveServiceId(svc.id)}
                        className={`px-2.5 py-2 min-h-[40px] text-xs font-semibold transition-colors whitespace-nowrap truncate cursor-pointer ${
                          isActive
                            ? 'bg-[#590B15] text-white'
                            : 'text-[#4A383B] hover:text-[#590B15] hover:bg-white'
                        }`}
                      >
                        {svc.shortLabel}
                      </button>
                    );
                  })}
                </div>

                {/* Active Service Content */}
                <div role="tabpanel" className="space-y-4">
                  <div>
                    <div className="text-xs text-[#6B4A4F] font-mono">
                      {activeService.index}. {activeService.name}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#1C1214] mt-1 leading-tight text-balance">
                      {activeService.headline}
                    </h3>
                    <p className="text-sm text-[#4A383B] mt-2 leading-relaxed">
                      {activeService.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                    <ul className="sm:col-span-7 space-y-2 text-xs sm:text-sm text-[#1C1214]">
                      {activeService.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-4 h-4 text-[#590B15] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="sm:col-span-5">
                      <ServiceGraphicPreview type={activeService.visualType} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E5DADC] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#544043]">{activeService.cadence}</span>
                <span className="font-semibold text-[#590B15]">{activeService.outcomeMetric}</span>
              </div>
            </section>

            {/* MID-FUNNEL EXECUTION — Dark Burgundy Card (matches right card Row 1) */}
            <aside
              aria-labelledby="execution-heading"
              className="lg:col-span-3 bg-[#460710] border border-white/25 text-white p-6 flex flex-col justify-between"
            >
              <div>
                <h2
                  id="execution-heading"
                  className="font-display text-3xl font-bold uppercase tracking-tight border-b border-white/20 pb-3 mb-4"
                >
                  Channel Assets
                </h2>

                <FunnelPhoneMockups />

                <div className="mt-4 aspect-[16/9] border border-white/20 bg-[#38050C] overflow-hidden">
                  <EditorialImage
                    src={CONTENT_STUDIO_IMAGE}
                    alt="Editorial cartoon illustration of a hijabi strategist planning a social media calendar and shooting reels"
                    fallbackTitle="Content Production"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="mt-4 space-y-2">
                  <div>
                    <h3 className="font-display text-lg uppercase tracking-wide text-[#F3DADF]">
                      What Every Campaign Includes
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#F8EBED]">
                      <li>· Search-validated briefs &amp; conversion hooks</li>
                      <li>· Mobile-first landing copy &amp; UTM tracking</li>
                      <li>· Lifecycle email capture &amp; nurture sequences</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/20 text-xs text-[#F3DADF]">
                Built for measurable conversion, not vanity impressions.
              </div>
            </aside>
          </div>

          {/* ============================================================== */}
          {/* BENTO ROW 2: Consulting Spectrum (White) + Portfolio (Burgundy) */}
          {/* ============================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* CONSULTING APPROACH — White Card (matches BRAND IDENTITY spectrum bars) */}
            <section
              aria-labelledby="methodology-heading"
              className="lg:col-span-4 bg-white border border-[#DFD2D4] p-6 flex flex-col justify-between"
            >
              <div>
                <h2
                  id="methodology-heading"
                  className="font-display text-3xl font-bold uppercase tracking-tight text-[#590B15] border-b border-[#E5DADC] pb-3 mb-4"
                >
                  Strategy Balance
                </h2>
                <p className="text-sm text-[#4A383B] leading-relaxed mb-5">
                  Every brand requires a calibrated blend of analytical rigor and distinct
                  editorial voice. Here is how I balance engagements across channels.
                </p>

                <div className="space-y-4">
                  {BRAND_VOICE_SPECTRUM.map((row) => (
                    <div key={row.left} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-medium text-[#1C1214]">
                        <span>{row.left}</span>
                        <span>{row.right}</span>
                      </div>
                      <div className="relative h-2 bg-[#EFE6E8] w-full">
                        <div
                          className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-[#590B15] border-2 border-white shadow-sm"
                          style={{ left: `calc(${row.position}% - 7px)` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Ideal Client Fit */}
                <div className="mt-6 pt-5 border-t border-[#E5DADC]">
                  <h3 className="font-display text-xl uppercase tracking-tight text-[#1C1214] mb-2">
                    Best-Fit Partners
                  </h3>
                  <div className="grid grid-cols-2 gap-2 text-xs text-[#4A383B]">
                    <div className="bg-[#FAF7F7] border border-[#E5DADC] p-2.5">
                      <div className="font-semibold text-[#590B15]">D2C &amp; Retail</div>
                      <div className="mt-0.5">Skincare, fashion, home goods</div>
                    </div>
                    <div className="bg-[#FAF7F7] border border-[#E5DADC] p-2.5">
                      <div className="font-semibold text-[#590B15]">B2B &amp; SaaS</div>
                      <div className="mt-0.5">Seed to Series B software</div>
                    </div>
                    <div className="bg-[#FAF7F7] border border-[#E5DADC] p-2.5">
                      <div className="font-semibold text-[#590B15]">Health &amp; Wellness</div>
                      <div className="mt-0.5">Clinics, practitioners, retreats</div>
                    </div>
                    <div className="bg-[#FAF7F7] border border-[#E5DADC] p-2.5">
                      <div className="font-semibold text-[#590B15]">Advisory Firms</div>
                      <div className="mt-0.5">Boutique agencies &amp; studios</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* PORTFOLIO / CASE STUDIES — Dark Burgundy Card (matches MAJOR COMPETITORS showcase) */}
            <section
              id="portfolio"
              aria-labelledby="portfolio-heading"
              className="lg:col-span-8 bg-[#460710] border border-white/25 text-white p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/20 pb-4 mb-5">
                  <div>
                    <div className="text-xs text-[#F3DADF] mb-1">
                      Selected Client Work <span aria-hidden="true">·</span> Verified Outcomes
                    </div>
                    <h2
                      id="portfolio-heading"
                      className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight"
                    >
                      Portfolio &amp; Case Studies
                    </h2>
                  </div>

                  {/* Filter Buttons */}
                  <div
                    role="group"
                    aria-label="Filter case studies by service"
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {FILTER_OPTIONS.map((opt) => {
                      const active = portfolioFilter === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPortfolioFilter(opt.id)}
                          className={`px-3 py-1.5 min-h-[36px] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-white text-[#590B15]'
                              : 'bg-white/10 text-[#F8EBED] hover:bg-white/20'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Case Studies Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredCaseStudies.map((study) => (
                    <article
                      key={study.id}
                      className="bg-white text-[#1C1214] border border-white/40 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5 overflow-hidden"
                    >
                      <div>
                        <div className="aspect-[16/9] bg-[#FAF7F7] border-b border-[#E5DADC] overflow-hidden">
                          <EditorialImage
                            src={study.image}
                            alt={study.imageAlt}
                            fallbackTitle={study.client}
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                          />
                        </div>

                        <div className="p-5 pb-0">
                          <div className="flex items-center justify-between gap-2 text-xs text-[#6B4A4F]">
                            <span className="font-medium truncate">
                              {study.client} · {study.industry}
                            </span>
                            <span className="font-mono shrink-0">{study.timeframe}</span>
                          </div>

                          <h3 className="font-display text-2xl font-bold text-[#1C1214] mt-2 leading-tight text-balance">
                            {study.title}
                          </h3>

                          {/* Quantified Metric Highlight */}
                          <div className="mt-3 py-2.5 px-3 bg-[#FAF7F7] border border-[#E5DADC] flex items-center justify-between gap-2">
                            <span className="font-display text-xl font-bold text-[#590B15] tabular-nums">
                              {study.headlineMetric}
                            </span>
                            <span className="font-mono text-xs text-[#4A383B] tabular-nums">
                              {study.secondaryMetric}
                            </span>
                          </div>

                          <p className="text-sm text-[#4A383B] mt-3 leading-relaxed">
                            {study.summary}
                          </p>
                        </div>
                      </div>

                      <div className="m-5 mb-4 pt-3 border-t border-[#E5DADC] flex items-center justify-between gap-2">
                        <span className="text-xs text-[#6B4A4F]">
                          {study.serviceLabels.join(' · ')}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedCaseStudy(study)}
                          className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#590B15] hover:underline whitespace-nowrap shrink-0 cursor-pointer py-1"
                        >
                          <span>Read Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* ============================================================== */}
          {/* BENTO ROW 3: Roadmap (Burgundy) + Funnel (White) + SEO (Burg.) */}
          {/* ============================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* 90-DAY ROADMAP — Dark Burgundy Card (matches KPIS & GOALS ROADMAP) */}
            <section
              aria-labelledby="roadmap-heading"
              className="lg:col-span-4 bg-[#460710] border border-white/25 text-white p-6 flex flex-col justify-between"
            >
              <div>
                <h2
                  id="roadmap-heading"
                  className="font-display text-3xl font-bold uppercase tracking-tight border-b border-white/20 pb-3 mb-4"
                >
                  90-Day Growth Roadmap
                </h2>
                <div className="space-y-4">
                  {ROADMAP_PHASES.map((phase) => (
                    <div
                      key={phase.phase}
                      className="bg-[#590B15] border border-white/15 p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs text-[#F3DADF]">
                        <span className="font-mono font-semibold text-white">{phase.phase}</span>
                        <span>{phase.window}</span>
                      </div>
                      <h3 className="font-display text-lg uppercase tracking-wide text-white">
                        {phase.title}
                      </h3>
                      <ul className="space-y-1 text-xs text-[#F8EBED]">
                        {phase.focus.map((item) => (
                          <li key={item}>· {item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* INTERACTIVE MARKETING FUNNEL — White Card (matches MARKETING FUNNEL) */}
            <section
              aria-labelledby="funnel-heading"
              className="lg:col-span-4 bg-white border border-[#DFD2D4] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between border-b border-[#E5DADC] pb-3 mb-4">
                  <h2
                    id="funnel-heading"
                    className="font-display text-3xl font-bold uppercase tracking-tight text-[#590B15]"
                  >
                    Marketing Funnel
                  </h2>
                  <span className="text-xs text-[#6B4A4F]">Click stage to inspect</span>
                </div>

                {/* Clickable Funnel Tiers */}
                <div className="space-y-2 mb-5">
                  {FUNNEL_STAGES.map((stage, index) => {
                    const isSelected = stage.id === activeFunnelStage.id;
                    const widthClasses = ['w-full', 'w-[92%]', 'w-[84%]', 'w-[76%]'];
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => setActiveFunnelId(stage.id)}
                        className={`${widthClasses[index]} mx-auto block text-left px-4 py-2.5 min-h-[44px] border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#590B15] text-white border-[#590B15]'
                            : 'bg-[#FAF7F7] text-[#1C1214] border-[#DFD2D4] hover:border-[#590B15]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-mono font-semibold">{stage.stage}</span>
                          <span className="truncate font-medium">{stage.label}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Stage Breakdown */}
                <div className="bg-[#FAF7F7] border border-[#E5DADC] p-4 space-y-2.5">
                  <div className="text-xs font-mono text-[#590B15]">
                    {activeFunnelStage.stage} · {activeFunnelStage.label}
                  </div>
                  <p className="text-sm font-medium text-[#1C1214]">
                    {activeFunnelStage.objective}
                  </p>
                  <p className="text-xs text-[#4A383B] leading-relaxed">
                    {activeFunnelStage.tactics}
                  </p>
                  <div className="pt-2 border-t border-[#E5DADC] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#6B4A4F]">
                      {activeFunnelStage.channels.join(' · ')}
                    </span>
                    <span className="font-semibold text-[#590B15]">
                      {activeFunnelStage.kpiTarget}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* SEO & CONTENT PILLARS — Dark Burgundy Card (matches SEO STRATEGY 4-block card) */}
            <section
              aria-labelledby="seo-pillars-heading"
              className="lg:col-span-4 bg-[#460710] border border-white/25 text-white p-6 flex flex-col justify-between"
            >
              <div>
                <h2
                  id="seo-pillars-heading"
                  className="font-display text-3xl font-bold uppercase tracking-tight border-b border-white/20 pb-3 mb-4"
                >
                  SEO &amp; Content Pillars
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      num: '01',
                      title: 'Technical Health',
                      desc: 'Site architecture, crawl depth, Core Web Vitals, and clean schema markup.',
                    },
                    {
                      num: '02',
                      title: 'Intent Clusters',
                      desc: 'Bottom-funnel comparison pages and topical hubs built around buyer pain.',
                    },
                    {
                      num: '03',
                      title: 'Conversion Copy',
                      desc: 'Clear headline hierarchies, objection handling, and proof-adjacent CTAs.',
                    },
                    {
                      num: '04',
                      title: 'Digital PR & Links',
                      desc: 'Data-backed editorial studies and founder placements that earn authority.',
                    },
                  ].map((pillar) => (
                    <div
                      key={pillar.num}
                      className="bg-white text-[#1C1214] p-4 flex flex-col justify-between"
                    >
                      <div>
                        <span className="font-mono text-xs font-semibold text-[#590B15]">
                          {pillar.num}
                        </span>
                        <h3 className="font-display text-xl font-bold uppercase text-[#1C1214] mt-1">
                          {pillar.title}
                        </h3>
                        <p className="text-xs text-[#4A383B] mt-1.5 leading-relaxed">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/20 flex items-center justify-between text-xs text-[#F3DADF]">
                <span>Includes quarterly Search Console audits</span>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="font-semibold text-white hover:underline cursor-pointer"
                >
                  Request SEO Audit
                </button>
              </div>
            </section>
          </div>

          {/* ============================================================== */}
          {/* CLIENT TESTIMONIALS — 4-Column Row (matches CUSTOMER PERSONAS) */}
          {/* ============================================================== */}
          <section
            id="testimonials"
            aria-labelledby="testimonials-heading"
            className="bg-white border border-[#DFD2D4] p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E5DADC] pb-4 mb-6">
              <div>
                <div className="text-xs text-[#6B4A4F] mb-1">
                  Client Outcomes <span aria-hidden="true">·</span> Verified Engagements
                </div>
                <h2
                  id="testimonials-heading"
                  className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#590B15]"
                >
                  Client Testimonials
                </h2>
              </div>
              <span className="text-xs sm:text-sm text-[#4A383B]">
                Direct feedback from founders and marketing leaders
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="bg-[#FAF7F7] border border-[#E5DADC] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 bg-[#590B15] text-white font-display font-bold text-base flex items-center justify-center shrink-0">
                          {item.initials}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-[#1C1214] truncate">
                            {item.name}
                          </h3>
                          <p className="text-xs text-[#6B4A4F] truncate">
                            {item.role}, {item.company}
                          </p>
                        </div>
                      </div>
                      <Quote className="w-4 h-4 text-[#9E4B56] shrink-0" aria-hidden="true" />
                    </div>

                    <div className="font-display text-lg font-bold text-[#590B15] tabular-nums mb-2">
                      {item.metric}
                    </div>

                    <p className="text-xs sm:text-sm text-[#3F2F32] leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E5DADC] text-[11px] text-[#6B4A4F]">
                    {item.engagement}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ============================================================== */}
          {/* CONTACT FORM & WHATSAPP DIRECT CONSULTATION                    */}
          {/* ============================================================== */}
          <ContactSection preselectedTopic={inquiryTopic} />
        </div>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#38050C] border-t border-white/15 text-[#F3DADF] mt-6">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-bold tracking-wider uppercase text-white">
              SARAH AHMED
            </span>
            <span aria-hidden="true">·</span>
            <span>Freelance Digital Marketing Consultant</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#portfolio" className="hover:text-white transition-colors">
              Portfolio
            </a>
            <a href="#testimonials" className="hover:text-white transition-colors">
              Testimonials
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-semibold hover:underline"
            >
              WhatsApp
            </a>
          </div>

          <div>© {new Date().getFullYear()} Sarah Ahmed. All rights reserved.</div>
        </div>
      </footer>

      {/* Compact WhatsApp Quick-Action Button (well under 15% mobile sticky cap) */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Sarah Ahmed on WhatsApp"
        className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold shadow-lg border border-white/25 transition-colors whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Sarah</span>
        <span className="sm:hidden">WhatsApp</span>
      </a>

      {/* Case Study Detail Modal */}
      <CaseStudyModal
        study={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onInquireSimilar={handleInquireSimilar}
      />
    </div>
  );
}
