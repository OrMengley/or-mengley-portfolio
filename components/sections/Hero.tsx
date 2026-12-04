'use client';

import * as React from 'react';
import { Button } from '@/components/ui/Button';
import { TechBadge } from '@/components/ui/TechBadge';
import { BrowserFrame, ProjectThemeKey } from '@/components/ui/BrowserFrame';
import { ArrowRight, Mail, Layers, Terminal } from 'lucide-react';

interface HeroPreviewItem {
  id: string;
  label: string;
  title: string;
  category: string;
  domainLabel: string;
  imagePath: string;
  caseStudyUrl: string;
  theme: ProjectThemeKey;
  stackSummary: string;
}

const HERO_PREVIEWS: HeroPreviewItem[] = [
  {
    id: 'tk-custom-admin',
    label: '01 / TK Custom Admin',
    title: 'TK Custom Admin',
    category: 'Computer Shop Management / POS / Inventory System',
    domainLabel: 'tk-custom-admin / pos-sales',
    imagePath: '/tkcustom/saleui.png',
    caseStudyUrl: '/projects/tk-custom-admin',
    theme: 'tk-custom-admin',
    stackSummary: 'Vue 3 • REST API Integration',
  },
  {
    id: 'school-attendance',
    label: '02 / School Attendance',
    title: 'School Attendance Management System',
    category: 'School Management / Attendance Management Web Application',
    domainLabel: 'school-attendance / dashboard',
    imagePath: '/attendance/dashboard.png',
    caseStudyUrl: '/projects/school-attendance',
    theme: 'school-attendance',
    stackSummary: 'React • TypeScript • Vite • Golang REST API',
  },
  {
    id: 'car-accessories-pos',
    label: '03 / Car Accessories POS',
    title: 'Car Accessories POS',
    category: 'Point of Sale / Stock Management Web Application',
    domainLabel: 'car-accessories-pos / checkout',
    imagePath: '/car_accessories/sale_ui.png',
    caseStudyUrl: '/projects/car-accessories-pos',
    theme: 'car-accessories-pos',
    stackSummary: 'Next.js • Firebase Firestore & Auth • Cloudinary',
  },
];

export function Hero() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const activePreview = HERO_PREVIEWS[activeIndex];

  const primaryTechnologies = ['React', 'TypeScript', 'Next.js', 'Firebase'];
  const additionalTech = ['Vue 3', 'Flutter', 'REST APIs', 'Go API Integration'];

  const tabActiveStyles: Record<ProjectThemeKey, string> = {
    default: 'bg-accent/10 text-accent border-accent/30',
    'tk-custom-admin': 'bg-project-tk-soft text-project-tk border-project-tk-border',
    'school-attendance':
      'bg-project-attendance-soft text-project-attendance border-project-attendance-border',
    'school-attendance-system':
      'bg-project-attendance-soft text-project-attendance border-project-attendance-border',
    'car-accessories-pos': 'bg-project-pos-soft text-project-pos border-project-pos-border',
  };

  return (
    <section
      id="hero"
      className="relative pt-10 pb-20 md:pt-16 md:pb-28 lg:pt-20 lg:pb-32 flex flex-col justify-center overflow-hidden border-b border-border/50"
    >
      {/* Subtle Architectural Grid Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
        aria-hidden="true"
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="portfolio-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Identity & Positioning */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Availability / Subheading Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-border bg-card/80 shadow-2xs text-xs font-medium text-muted-foreground mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              <span>Available for Frontend &amp; Web Application Development</span>
            </div>

            {/* Monospace Kicker */}
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2">
              PORTFOLIO // BUSINESS APPLICATION FRONTEND
            </span>

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-extrabold tracking-tight text-foreground leading-[1.04]">
              Or Mengley
            </h1>

            {/* Positioning Headline */}
            <p className="mt-4 text-lg sm:text-xl md:text-2xl font-bold text-foreground/90 leading-snug tracking-tight">
              Frontend Developer <span className="text-accent font-normal">|</span> React, Next.js &amp; Firebase{' '}
              <span className="text-accent font-normal">|</span>{' '}
              <span className="text-accent">Business Application Specialist</span>
            </p>

            {/* Factual Description */}
            <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              I build practical web applications for real-world business workflows, including POS systems, inventory management, dashboards, and administrative platforms.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button variant="primary" size="lg" href="#projects">
                <span>View Featured Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Button>

              <Button variant="outline" size="lg" href="#contact">
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </Button>
            </div>

            {/* Core Tech Stack Strip */}
            <div className="mt-10 pt-7 border-t border-border/70 w-full">
              <div className="flex items-center gap-2 mb-3.5">
                <Terminal className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <p className="font-mono text-xs font-semibold text-muted-foreground uppercase tracking-[0.14em]">
                  Core Tech Stack &amp; Skills
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {primaryTechnologies.map((tech) => (
                  <TechBadge key={tech} label={tech} variant="accent" />
                ))}
                {additionalTech.map((tech) => (
                  <TechBadge key={tech} label={tech} variant="default" />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Real Project System Stage */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="rounded-2xl border border-border/90 bg-card/60 p-3 sm:p-4 shadow-sm">
              {/* System Switcher Header */}
              <div className="flex items-center justify-between gap-2 mb-3 px-1">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  <Layers className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>Selected System Interfaces</span>
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {activeIndex + 1} / {HERO_PREVIEWS.length}
                </span>
              </div>

              {/* Interactive System Tabs */}
              <div
                className="grid grid-cols-3 gap-1.5 mb-3"
                role="tablist"
                aria-label="Preview featured business application interfaces"
              >
                {HERO_PREVIEWS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`hero-preview-panel-${item.id}`}
                      id={`hero-preview-tab-${item.id}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`px-2.5 py-2 rounded-lg text-left font-mono text-[11px] font-semibold border transition-all cursor-pointer truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive
                          ? tabActiveStyles[item.theme]
                          : 'bg-muted/50 text-muted-foreground border-border/60 hover:text-foreground hover:bg-muted'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Active BrowserFrame Preview */}
              <div
                id={`hero-preview-panel-${activePreview.id}`}
                role="tabpanel"
                aria-labelledby={`hero-preview-tab-${activePreview.id}`}
              >
                <a
                  href={activePreview.caseStudyUrl}
                  className="block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
                  aria-label={`Open ${activePreview.title} case study`}
                >
                  <BrowserFrame
                    title={activePreview.title}
                    category={activePreview.stackSummary}
                    domainLabel={activePreview.domainLabel}
                    imagePath={activePreview.imagePath}
                    imageAlt={`${activePreview.title} application interface preview`}
                    projectTheme={activePreview.theme}
                    actionLabel="Explore Case Study"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
