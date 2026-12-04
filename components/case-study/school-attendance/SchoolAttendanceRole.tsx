import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SCHOOL_ATTENDANCE_DATA } from '@/data/schoolAttendanceData';
import { UserCheck, CheckCircle2, Server, Layers } from 'lucide-react';

export function SchoolAttendanceRole() {
  const { frontendResponsibilities, myResponsibility } = SCHOOL_ATTENDANCE_DATA;

  return (
    <section
      data-project-theme="school-attendance"
      className="py-16 md:py-20 border-b border-border/60 bg-muted/25"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="02"
          eyebrow="My Role — Frontend Developer"
          title="Frontend Development & REST API Integration"
          description="Focusing on React and TypeScript user interface architecture, client-side state, and role-based workflows connected to the Golang backend API."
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
                React &amp; TypeScript Frontend Ownership
              </h3>
              <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                {myResponsibility}
              </p>
              <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                I built the frontend application using{' '}
                <strong className="text-foreground">React, TypeScript, and Vite</strong>, establishing clean component hierarchies, form validations, data tables, and JWT authentication state management. The backend service was developed with{' '}
                <strong className="text-foreground">Golang and MongoDB</strong> by the backend engineering team.
              </p>
            </div>

            {/* Clear Separation Notice */}
            <div className="mt-8 pt-5 border-t border-border/60 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-accent/5 border border-accent/25">
                <span className="font-semibold text-accent flex items-center gap-1.5 mb-1">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span>My Scope: Frontend Application</span>
                </span>
                <span className="text-muted-foreground leading-relaxed block">
                  Vite + React + TypeScript UI views, client-side state, role-aware navigation guards, and REST API integration.
                </span>
              </div>
              <div className="p-4 rounded-xl bg-muted/50 border border-border/60">
                <span className="font-semibold text-foreground flex items-center gap-1.5 mb-1">
                  <Server className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
                  <span>Backend Team Scope</span>
                </span>
                <span className="text-muted-foreground leading-relaxed block">
                  Golang REST API services, MongoDB document schemas, server controllers, and JWT token issuance.
                </span>
              </div>
            </div>
          </div>

          {/* Key Frontend Responsibilities Checklist Card */}
          <div className="lg:col-span-5 rounded-2xl border border-border/90 bg-card p-6 sm:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <h3 className="text-lg font-bold text-foreground tracking-tight mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent" aria-hidden="true" />
                <span>Key Frontend Responsibilities</span>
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
