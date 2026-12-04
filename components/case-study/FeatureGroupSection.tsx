import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TK_CUSTOM_ADMIN_DATA } from '@/data/tkCustomAdminData';
import { CheckCircle2, LayoutGrid } from 'lucide-react';

export function FeatureGroupSection() {
  const { featureGroups } = TK_CUSTOM_ADMIN_DATA;

  return (
    <section
      data-project-theme="tk-custom-admin"
      className="py-16 md:py-20 border-b border-border/60"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="05"
          eyebrow="Key Features & Functional Scope"
          title="10 Core Functional Domains"
          description="Detailed breakdown of business features implemented across the Vue 3 frontend interface. Financial and Profit & Loss capabilities are documented as structured text specifications to preserve client data privacy."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          {featureGroups.map((group) => (
            <div
              key={group.groupName}
              className="p-6 rounded-2xl border border-border/90 bg-card shadow-xs flex flex-col justify-between hover:border-accent/40 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <LayoutGrid className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <h3 className="text-base sm:text-lg font-bold text-foreground tracking-tight">
                    {group.groupName}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{group.description}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-border/50">
                  {group.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-foreground p-2.5 rounded-xl bg-muted/40 border border-border/50"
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
          ))}
        </div>
      </div>
    </section>
  );
}
