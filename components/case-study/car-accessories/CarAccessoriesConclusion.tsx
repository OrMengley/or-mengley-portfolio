import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GithubIcon } from '@/components/ui/TechIcons';
import { CAR_ACCESSORIES_DATA } from '@/data/carAccessoriesData';
import { CaseStudyCrossNav } from '@/components/case-study/CaseStudyCrossNav';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';

export function CarAccessoriesConclusion() {
  const { takeaways, githubUrl } = CAR_ACCESSORIES_DATA;

  return (
    <section
      data-project-theme="car-accessories-pos"
      className="py-16 md:py-24 bg-card/60"
    >
      <div className="portfolio-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            index="10"
            eyebrow="What I Learned & Project Takeaways"
            title="What This Project Demonstrates"
            description="Practical Next.js frontend development capabilities and direct cloud-service integration patterns applied throughout this project."
          />

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-background text-xs sm:text-sm font-semibold text-foreground hover:border-accent/50 hover:bg-muted transition-colors shadow-xs shrink-0 self-start md:self-auto"
              aria-label="View Car Accessories POS source code on GitHub"
            >
              <GithubIcon className="w-4 h-4" />
              <span>View Source on GitHub</span>
              <ArrowUpRight className="w-4 h-4 text-accent" aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {takeaways.map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl border border-border/90 bg-background shadow-xs flex items-start gap-3 hover:border-accent/40 transition-colors"
            >
              <div className="p-2 rounded-lg bg-accent/10 text-accent shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Cross-Case-Study Sequential & Related Navigation */}
        <CaseStudyCrossNav currentProjectId="car-accessories-pos" />
      </div>
    </section>
  );
}
