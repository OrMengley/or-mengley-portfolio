import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TechBadge } from '@/components/ui/TechBadge';
import { Monitor, Server, Database, KeyRound } from 'lucide-react';

export function SchoolAttendanceTechStack() {
  const stackCategories = [
    {
      title: 'Frontend Application',
      scope: 'My Primary Work',
      badgeVariant: 'accent' as const,
      icon: <Monitor className="w-5 h-5 text-accent" aria-hidden="true" />,
      items: [
        { name: 'React', desc: 'Component architecture, custom hooks, and interactive UI state' },
        { name: 'TypeScript', desc: 'Strict data contracts, interfaces, and prop typing' },
        { name: 'Vite', desc: 'Fast build tooling and modern frontend development environment' },
      ],
    },
    {
      title: 'Backend Integration',
      scope: 'Backend Team',
      badgeVariant: 'default' as const,
      icon: <Server className="w-5 h-5 text-accent" aria-hidden="true" />,
      items: [
        { name: 'Golang REST API', desc: 'Golang REST API endpoints and server controllers' },
      ],
    },
    {
      title: 'Database Layer',
      scope: 'Backend Team',
      badgeVariant: 'default' as const,
      icon: <Database className="w-5 h-5 text-accent" aria-hidden="true" />,
      items: [
        { name: 'MongoDB', desc: 'Document-oriented database storing academic records and attendance logs' },
      ],
    },
    {
      title: 'Authentication & Security',
      scope: 'Full Flow Integration',
      badgeVariant: 'accent' as const,
      icon: <KeyRound className="w-5 h-5 text-accent" aria-hidden="true" />,
      items: [
        { name: 'JWT Authentication', desc: 'Token-based session handling and protected API requests' },
      ],
    },
  ];

  return (
    <section
      data-project-theme="school-attendance"
      className="py-16 md:py-20 border-b border-border/60"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="07"
          eyebrow="Technical Implementation — Stack"
          title="Architectural Stack & System Technologies"
          description="Clear delineation between my React/TypeScript frontend implementation and the Golang/MongoDB backend services."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {stackCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-2xl border border-border/90 bg-card shadow-xs flex flex-col justify-between hover:border-accent/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    {category.icon}
                  </div>
                  <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-muted text-muted-foreground border border-border/60">
                    {category.scope}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-foreground mb-3">
                  {category.title}
                </h3>

                <div className="space-y-3">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="p-3 rounded-xl bg-muted/40 border border-border/50"
                    >
                      <div className="mb-1.5">
                        <TechBadge label={item.name} variant={category.badgeVariant} />
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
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
