import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CAR_ACCESSORIES_DATA } from '@/data/carAccessoriesData';
import { CheckCircle2, LayoutGrid } from 'lucide-react';

export function CarAccessoriesFeatures() {
  const { featureGroups } = CAR_ACCESSORIES_DATA;

  return (
    <section
      data-project-theme="car-accessories-pos"
      className="py-16 md:py-20 border-b border-border/60 bg-muted/20"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="04"
          eyebrow="Key Features & Functional Scope"
          title="5 Core Feature Groups"
          description="Practical business features designed for daily car accessories sales, stock management, user access, and product image hosting."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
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

                <div className="space-y-2.5 pt-3 border-t border-border/50">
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
