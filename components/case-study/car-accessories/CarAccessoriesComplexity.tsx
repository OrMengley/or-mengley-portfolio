import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CAR_ACCESSORIES_DATA } from '@/data/carAccessoriesData';
import { Check } from 'lucide-react';

export function CarAccessoriesComplexity() {
  const { complexityFactors } = CAR_ACCESSORIES_DATA;

  return (
    <section
      data-project-theme="car-accessories-pos"
      className="py-16 md:py-20 border-b border-border/60"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="03"
          eyebrow="Challenges & Requirements"
          title="Project Complexity & Practical Considerations"
          description="Real-world frontend development challenges addressed while building direct cloud-integrated POS and inventory workflows."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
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
