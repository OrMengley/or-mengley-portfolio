import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { TechBadge } from '@/components/ui/TechBadge';
import { BrowserFrame } from '@/components/ui/BrowserFrame';
import { GithubIcon } from '@/components/ui/TechIcons';
import { ArrowLeft, ShoppingBag, Code2, Cloud, Layers, ArrowUpRight } from 'lucide-react';
import { CAR_ACCESSORIES_DATA } from '@/data/carAccessoriesData';

export function CarAccessoriesHero() {
  const { title, subtitle, role, frontendTech, cloudTech, githubUrl, overview } =
    CAR_ACCESSORIES_DATA;

  return (
    <header
      data-project-theme="car-accessories-pos"
      className="relative pt-8 pb-14 md:pt-12 md:pb-20 border-b border-border/80 bg-muted/20 overflow-hidden"
    >
      {/* Subtle Contextual Amber Glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[32rem] h-[32rem] rounded-full bg-amber-500/8 blur-3xl"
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

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              {'CASE STUDY 03 // CLOUD POS & STOCK MANAGEMENT'}
            </span>
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card text-xs font-semibold text-foreground hover:bg-muted hover:border-accent/50 transition-colors shadow-xs"
                aria-label="View Car Accessories POS source code on GitHub"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub Repo</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Hero Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Narrative & Metadata */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/12 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Serverless Cloud POS</span>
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
                  <Code2 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <span>My Role</span>
                </div>
                <p className="text-sm sm:text-base font-bold text-foreground mt-1.5">{role}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Next.js UI &amp; Direct Cloud Integration
                </p>
              </div>

              <div className="p-4 rounded-xl bg-card border border-border/90 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  <Layers className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <span>Architecture Model</span>
                </div>
                <p className="text-sm sm:text-base font-bold text-foreground mt-1.5">
                  Serverless Cloud
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Direct Firebase &amp; Cloudinary SDKs
                </p>
              </div>
            </div>

            {/* Technology Pills */}
            <div className="p-4 rounded-xl bg-card/80 border border-border/80 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <Cloud className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <span>Project Technologies</span>
                </span>
                <span className="text-[11px] font-medium text-muted-foreground">
                  Next.js + Managed Cloud Services
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {frontendTech.map((tech) => (
                  <TechBadge key={tech} label={tech} variant="accent" />
                ))}
                {cloudTech.map((tech) => (
                  <TechBadge key={tech} label={tech} variant="outline" />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Framed Real Screenshot Showcase */}
          <div className="lg:col-span-6">
            <BrowserFrame
              title="Car Accessories POS — Point of Sale Checkout Interface"
              domainLabel="pos.car-accessories.app/sales/checkout"
              category="POS / Sales Checkout"
              projectTheme="car-accessories-pos"
              actionLabel="Application Interface"
              className="shadow-xl"
            >
              <div className="relative aspect-[16/10] w-full rounded-xl bg-muted/60 overflow-hidden border border-border/80">
                <Image
                  src="/car_accessories/sale_ui.png"
                  alt="Car Accessories POS point-of-sale checkout interface showing product cards, Cloudinary images, and order summary"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            </BrowserFrame>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-muted-foreground">
              <span>Real application interface: POS / Sale Checkout &amp; Catalog Selection</span>
              <a
                href="#gallery"
                className="font-mono font-semibold text-amber-600 dark:text-amber-400 hover:underline"
              >
                {'Explore All 7 Categories (15 Screenshots) ->'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
