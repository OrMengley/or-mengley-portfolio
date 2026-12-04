import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { TechBadge } from '@/components/ui/TechBadge';
import { BrowserFrame } from '@/components/ui/BrowserFrame';
import { ArrowLeft, ShieldCheck, Users, Code2, Server, Lock } from 'lucide-react';
import { TK_CUSTOM_ADMIN_DATA } from '@/data/tkCustomAdminData';

export function ProjectHero() {
  const { title, subtitle, role, teamSummary, frontendTech, backendTech, overview } =
    TK_CUSTOM_ADMIN_DATA;

  return (
    <header
      data-project-theme="tk-custom-admin"
      className="relative pt-8 pb-14 md:pt-12 md:pb-20 border-b border-border/80 bg-muted/20 overflow-hidden"
    >
      {/* Subtle Contextual Indigo Glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[32rem] h-[32rem] rounded-full bg-indigo-500/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="portfolio-container relative">
        {/* Top Breadcrumb / Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-accent transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg px-2 py-1 -ml-2"
          >
            <ArrowLeft
              className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
              aria-hidden="true"
            />
            <span>Back to All Projects</span>
          </Link>

          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
            {'CASE STUDY 01 // RETAIL & POS OPERATIONS'}
          </span>
        </div>

        {/* Hero Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Narrative & Metadata */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/12 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Flagship Case Study</span>
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-card text-muted-foreground border border-border/80">
                {subtitle}
              </span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-[1.08]">
                {title}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                {overview}
              </p>
            </div>

            {/* Key Project Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="p-4 rounded-xl bg-card border border-border/90 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  <Code2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                  <span>My Role</span>
                </div>
                <p className="text-sm sm:text-base font-bold text-foreground mt-1.5">{role}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Vue 3 UI &amp; REST API Integration
                </p>
              </div>

              <div className="p-4 rounded-xl bg-card border border-border/90 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  <Users className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                  <span>Team Allocation</span>
                </div>
                <p className="text-sm sm:text-base font-bold text-foreground mt-1.5">4 Developers</p>
                <p className="text-xs text-muted-foreground mt-0.5">{teamSummary}</p>
              </div>
            </div>

            {/* Technology Pills */}
            <div className="p-4 rounded-xl bg-card/80 border border-border/80 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                  <span>Project Technologies</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                  <Lock className="w-3 h-3 text-indigo-500" aria-hidden="true" />
                  <span>Sanitized Production Views</span>
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {frontendTech.map((tech) => (
                  <TechBadge key={tech} label={tech} variant="accent" />
                ))}
                {backendTech.map((tech) => (
                  <TechBadge key={tech} label={tech} variant="outline" />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Framed Real Screenshot Showcase */}
          <div className="lg:col-span-6">
            <BrowserFrame
              title="TK Custom Admin — Sales & POS Management Interface"
              domainLabel="app.tkcustom.internal/sales/pos"
              category="Sales & Serial Lookup"
              projectTheme="tk-custom-admin"
              isFlagship
              actionLabel="Production Interface"
              className="shadow-xl"
            >
              <div className="relative aspect-[16/10] w-full rounded-xl bg-muted/60 overflow-hidden border border-border/80">
                <Image
                  src="/tkcustom/saleui.png"
                  alt="TK Custom Admin Sales and POS interface showing product lookup and serialized order management"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            </BrowserFrame>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-muted-foreground">
              <span>Real production interface: Sales Management &amp; Serial Number Lookup</span>
              <a
                href="#gallery"
                className="font-mono font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                {'Explore All 5 Screenshots ->'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
