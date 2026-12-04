import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TK_CUSTOM_ADMIN_DATA } from '@/data/tkCustomAdminData';
import { CaseStudyCrossNav } from '@/components/case-study/CaseStudyCrossNav';
import { CheckCircle2 } from 'lucide-react';

export function ProjectConclusion() {
  const { takeaways } = TK_CUSTOM_ADMIN_DATA;

  return (
    <section
      data-project-theme="tk-custom-admin"
      className="py-16 md:py-24 bg-card/60"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="08"
          eyebrow="What I Learned & Project Takeaways"
          title="Key Engineering Takeaways"
          description="Building the TK Custom Admin frontend in Vue 3 strengthened my ability to translate multi-warehouse retail operations, serialized inventory tracking, and multi-branch permissions into clean, reliable web interfaces."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {takeaways.map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl border border-border/90 bg-background shadow-xs flex items-start gap-3.5 hover:border-accent/40 transition-colors"
            >
              <div className="p-2 rounded-lg bg-accent/10 text-accent shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Cross-Case-Study Sequential & Related Navigation */}
        <CaseStudyCrossNav currentProjectId="tk-custom-admin" />
      </div>
    </section>
  );
}
