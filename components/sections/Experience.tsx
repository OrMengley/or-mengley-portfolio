import * as React from 'react';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Briefcase, GraduationCap, ArrowRight, Smartphone, Globe, Code2 } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      company: 'COSMOS DIGITAL',
      role: 'Mobile Developer',
      period: 'January 2019 – November 2025',
      icon: <Smartphone className="w-5 h-5 text-accent" aria-hidden="true" />,
      description:
        'Worked primarily on mobile application development and frontend implementation, contributing to application interfaces, business features, and software development workflows.',
    },
    {
      company: 'Freelance Frontend Developer',
      role: 'Web & Application Development',
      period: 'January 2026 – Present',
      icon: <Globe className="w-5 h-5 text-accent" aria-hidden="true" />,
      description:
        'Working on web and application projects with a focus on frontend development, business systems, and modern JavaScript frameworks.',
    },
  ];

  const journeySteps = [
    { label: 'Flutter + Firebase', desc: 'Mobile application workflows' },
    { label: 'React / TypeScript', desc: 'Component architecture & typing' },
    { label: 'Next.js / Firebase', desc: 'Direct cloud web applications' },
    { label: 'Vue 3 + REST APIs', desc: 'Team-based system development' },
    { label: 'Business Application Frontend', desc: 'Practical management and business workflows' },
  ];

  return (
    <Section id="experience" mutedBg>
      <SectionHeading
        index="04"
        eyebrow="Background"
        title="Experience &amp; Education"
        description="Professional work background, academic foundation, and frontend development journey."
      />

      <div className="space-y-12">
        {/* Work Experience & Education Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Work Experience (Left 8 Cols) */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-border/70">
              <Briefcase className="w-4 h-4 text-accent" aria-hidden="true" />
              <h3 className="font-mono text-xs font-bold text-foreground uppercase tracking-[0.16em]">
                Professional Work Experience
              </h3>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l-2 border-border/80 space-y-6 flex-1">
              {experiences.map((exp, idx) => (
                <div
                  key={exp.company}
                  className="relative p-6 sm:p-7 rounded-2xl border border-border/90 bg-card shadow-xs transition-all duration-200 hover:border-accent/45 hover:shadow-sm"
                >
                  {/* Timeline Node Marker */}
                  <div
                    className={`absolute -left-[33px] sm:-left-[41px] top-7 w-4 h-4 rounded-full border-2 ${
                      idx === 1
                        ? 'bg-accent border-accent ring-4 ring-accent/15'
                        : 'bg-card border-accent'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                        {exp.icon}
                      </div>
                      <div>
                        <h4 className="text-lg sm:text-xl font-bold text-foreground tracking-tight">
                          {exp.company}
                        </h4>
                        <span className="text-sm font-semibold text-accent block mt-0.5">
                          {exp.role}
                        </span>
                      </div>
                    </div>

                    <span className="font-mono text-xs font-semibold px-3 py-1 rounded-lg bg-muted text-foreground border border-border/70">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education (Right 4 Cols) */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-border/70">
              <GraduationCap className="w-4 h-4 text-accent" aria-hidden="true" />
              <h3 className="font-mono text-xs font-bold text-foreground uppercase tracking-[0.16em]">
                Academic Foundation
              </h3>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl border border-border/90 bg-card shadow-xs flex-1 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-5">
                  <GraduationCap className="w-6 h-6 text-accent" aria-hidden="true" />
                </div>

                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent block mb-1">
                  University Degree
                </span>
                <h4 className="text-xl font-bold text-foreground tracking-tight">
                  Build Bright University
                </h4>
                <span className="text-sm text-muted-foreground block mt-1">
                  Battambang Campus
                </span>

                <div className="mt-6 pt-5 border-t border-border/60 space-y-2">
                  <span className="text-sm font-bold text-foreground block">
                    Bachelor Degree in Information Technology
                  </span>
                  <span className="inline-block font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-muted text-muted-foreground border border-border/60">
                    2017 – 2021
                  </span>
                </div>
              </div>

              <p className="mt-6 pt-4 border-t border-border/50 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Academic foundation in software development, information systems, and database fundamentals.
              </p>
            </div>
          </div>
        </div>

        {/* Development Journey & Focus Areas Line */}
        <div className="pt-8 border-t border-border/70">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2.5">
              <Code2 className="w-4 h-4 text-accent" aria-hidden="true" />
              <h3 className="font-mono text-xs font-bold text-muted-foreground uppercase tracking-[0.16em]">
                Development Journey &amp; Focus Areas
              </h3>
            </div>
            <span className="hidden sm:inline font-mono text-xs text-muted-foreground">
              01 &rarr; 05 Progression
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {journeySteps.map((step, idx) => (
              <div
                key={step.label}
                className="p-5 rounded-2xl border border-border/80 bg-card hover:border-accent/40 transition-colors flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-accent/10 text-accent">
                      0{idx + 1}
                    </span>
                    {idx < journeySteps.length - 1 && (
                      <ArrowRight
                        className="hidden xl:block w-4 h-4 text-muted-foreground/50"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-foreground tracking-tight">
                    {step.label}
                  </h4>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
