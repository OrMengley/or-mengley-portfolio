import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Check } from 'lucide-react';

export function ProjectComplexity() {
  const complexityFactors = [
    {
      title: 'Multi-Domain Business Logic Integration',
      description:
        'Connecting sales, purchase orders, multi-warehouse stock movement, and financial accounts into a unified Vue 3 frontend interface.',
    },
    {
      title: 'Multi-Company & Multi-Branch Hierarchy',
      description:
        'Managing isolated company entities, branch configurations, and specific user permission groups within a single administrative portal.',
    },
    {
      title: 'Product & Serialized Item Lookup',
      description:
        'Implementing search and selection workflows allowing hardware items to be tracked and dispatched by product catalog lookup or individual unit serial numbers.',
    },
    {
      title: 'Financial & Profit/Loss Reporting Views',
      description:
        'Constructing clear data table representations for profit & loss statements, unpaid balances, supplier losses, and promotional discounts.',
    },
  ];

  return (
    <section
      data-project-theme="tk-custom-admin"
      className="py-16 md:py-20 border-b border-border/60"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="03"
          eyebrow="Challenges & Requirements"
          title="Key Frontend Engineering & Domain Challenges"
          description="Core operational requirements and interface challenges addressed while building the Vue 3 frontend."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          {complexityFactors.map((factor) => (
            <div
              key={factor.title}
              className="flex items-start gap-4 p-6 rounded-2xl border border-border/90 bg-card shadow-xs hover:border-accent/40 transition-colors"
            >
              <div className="p-2.5 rounded-xl bg-accent/10 text-accent shrink-0 mt-0.5">
                <Check className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-foreground">{factor.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {factor.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
