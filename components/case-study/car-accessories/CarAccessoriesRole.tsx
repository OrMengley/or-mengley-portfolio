import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CAR_ACCESSORIES_DATA } from '@/data/carAccessoriesData';
import { UserCheck, CheckCircle2, Layers, Cloud } from 'lucide-react';

export function CarAccessoriesRole() {
  const { frontendResponsibilities, myResponsibility } = CAR_ACCESSORIES_DATA;

  return (
    <section
      data-project-theme="car-accessories-pos"
      className="py-16 md:py-20 border-b border-border/60 bg-muted/25"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="02"
          eyebrow="My Role — Frontend Developer"
          title="Frontend Development & Cloud Services Integration"
          description="Focusing on Next.js user interface architecture, retail POS workflows, and direct integration with Firebase and Cloudinary."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-10">
          {/* Main Responsibility Statement Card */}
          <div className="lg:col-span-7 rounded-2xl border border-border/90 bg-card p-6 sm:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/10 text-xs font-semibold text-accent mb-4">
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                <span>Frontend Developer</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                Next.js Application Development &amp; Direct Cloud Integration
              </h3>
              <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                {myResponsibility}
              </p>
              <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                I built the application using <strong className="text-foreground">Next.js</strong>, crafting responsive interfaces for product catalog management, stock updates, POS checkout, and user access. The frontend communicates directly with{' '}
                <strong className="text-foreground">Firebase Firestore</strong> for business data persistence,{' '}
                <strong className="text-foreground">Firebase Authentication</strong> for user login sessions, and{' '}
                <strong className="text-foreground">Cloudinary</strong> for product image uploads and delivery.
              </p>
            </div>

            {/* Architecture Scope Notice */}
            <div className="mt-8 pt-5 border-t border-border/60 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-accent/5 border border-accent/25">
                <span className="font-semibold text-accent flex items-center gap-1.5 mb-1">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span>Frontend Architecture</span>
                </span>
                <span className="text-muted-foreground leading-relaxed block">
                  Next.js component structure, catalog forms, POS checkout flows, stock views, and direct Firebase/Cloudinary SDK integrations.
                </span>
              </div>
              <div className="p-4 rounded-xl bg-muted/50 border border-border/60">
                <span className="font-semibold text-foreground flex items-center gap-1.5 mb-1">
                  <Cloud className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
                  <span>Cloud Services Model</span>
                </span>
                <span className="text-muted-foreground leading-relaxed block">
                  Uses managed cloud services directly from the Next.js application without requiring a separate custom REST API server.
                </span>
              </div>
            </div>
          </div>

          {/* Key Frontend Responsibilities Checklist Card */}
          <div className="lg:col-span-5 rounded-2xl border border-border/90 bg-card p-6 sm:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <h3 className="text-lg font-bold text-foreground tracking-tight mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent" aria-hidden="true" />
                <span>Key Responsibilities &amp; Work</span>
              </h3>

              <div className="space-y-2.5">
                {frontendResponsibilities.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground p-3 rounded-xl bg-muted/40 border border-border/50"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-accent shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
