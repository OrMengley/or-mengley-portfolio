import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TK_CUSTOM_ADMIN_DATA } from '@/data/tkCustomAdminData';
import { UserCheck, Users, CheckCircle2 } from 'lucide-react';

export function ProjectRole() {
  const { teamStructure, myResponsibility } = TK_CUSTOM_ADMIN_DATA;

  const frontendResponsibilities = [
    'Developing modular Vue 3 user interfaces for POS checkout, inventory lists, and purchase management',
    'Integrating frontend views with Golang REST API endpoints developed by the backend team',
    'Implementing serial number and product lookup filters for sales and procurement tracking',
    'Building multi-warehouse stock transfer and inventory adjustment forms with validation',
    'Creating role-aware navigation and multi-branch configuration views',
    'Rendering structured accounting tables, sales summaries, and profit & loss report views',
  ];

  return (
    <section
      data-project-theme="tk-custom-admin"
      className="py-16 md:py-20 border-b border-border/60 bg-muted/25"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="02"
          eyebrow="My Role & Team Collaboration"
          title="Frontend Development & REST API Integration"
          description="Clear separation of frontend engineering ownership and backend collaboration inside a 4-developer team."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-10">
          {/* Main Responsibility Card */}
          <div className="lg:col-span-7 rounded-2xl border border-border/90 bg-card p-6 sm:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/10 text-xs font-semibold text-accent mb-4">
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                <span>Frontend Developer</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                Vue 3 Frontend Ownership &amp; REST API Integration
              </h3>
              <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                I worked as a <strong className="text-foreground">Frontend Developer</strong> in a{' '}
                <strong className="text-foreground">4-developer team</strong> consisting of{' '}
                <strong className="text-foreground">2 frontend developers</strong> and{' '}
                <strong className="text-foreground">2 backend developers</strong>. {myResponsibility}
              </p>

              <ul className="mt-6 space-y-2.5">
                {frontendResponsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-foreground leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-accent shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-border/60 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl bg-muted/50 border border-border/50">
                <span className="font-semibold text-foreground block">My Frontend Scope</span>
                <span className="text-muted-foreground mt-0.5 block">
                  Vue 3 UI Components, State &amp; REST API Integration
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-muted/50 border border-border/50">
                <span className="font-semibold text-foreground block">Backend Team Scope</span>
                <span className="text-muted-foreground mt-0.5 block">
                  Golang REST API Services &amp; Database Architecture
                </span>
              </div>
            </div>
          </div>

          {/* Team Structure Breakdown Card */}
          <div className="lg:col-span-5 rounded-2xl border border-border/90 bg-card p-6 sm:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-foreground tracking-tight mb-5 flex items-center gap-2">
                <Users className="w-5 h-5 text-accent" aria-hidden="true" />
                <span>Team Composition (4 Developers)</span>
              </h3>

              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-accent/35 bg-accent/5">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-accent mb-1.5">
                    <span>Frontend Engineering Team</span>
                    <span className="font-mono">2 Developers</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Built the Vue 3 user interfaces, interactive POS and inventory forms, data table filters, serial number search workflows, and client-side REST API integration.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-border bg-muted/40">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-foreground mb-1.5">
                    <span>Backend Engineering Team</span>
                    <span className="font-mono">2 Developers</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Designed and maintained the Golang REST API server, database schemas, authentication middleware, and core business logic endpoints.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-border/60 text-sm text-muted-foreground leading-relaxed">
              {teamStructure.collaborationDesc}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
