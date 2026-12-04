import * as React from 'react';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Building2, LayoutDashboard, Layers, Code2 } from 'lucide-react';

export function About() {
  const focusAreas = [
    {
      index: '01',
      icon: <Building2 className="w-5 h-5 text-accent" aria-hidden="true" />,
      title: 'Business & POS Systems',
      description:
        'Building practical point-of-sale interfaces, sales tracking, and checkout workflows for retail operations.',
    },
    {
      index: '02',
      icon: <LayoutDashboard className="w-5 h-5 text-accent" aria-hidden="true" />,
      title: 'Dashboards & Admin Panels',
      description:
        'Creating structured administrative management systems with intuitive navigation and clear data overviews.',
    },
    {
      index: '03',
      icon: <Layers className="w-5 h-5 text-accent" aria-hidden="true" />,
      title: 'Inventory & Stock Management',
      description:
        'Developing stock visibility, inventory adjustment views, and catalog categorization interfaces.',
    },
    {
      index: '04',
      icon: <Code2 className="w-5 h-5 text-accent" aria-hidden="true" />,
      title: 'API & Cloud Integration',
      description:
        'Connecting frontend applications directly to Firebase services and collaborating with backend REST APIs.',
    },
  ];

  const progressionMilestones = [
    {
      phase: 'Foundation',
      stack: 'Flutter & Firebase',
      note: 'Started with mobile application workflows and cloud services',
    },
    {
      phase: 'Modern Web',
      stack: 'React & TypeScript',
      note: 'Moved into component architecture and typed frontend codebases',
    },
    {
      phase: 'Cloud Web Apps',
      stack: 'Next.js & Firebase',
      note: 'Built direct cloud-integrated POS and stock web applications',
    },
    {
      phase: 'Team Systems',
      stack: 'Vue 3 & REST APIs',
      note: 'Collaborated on multi-warehouse and multi-branch admin systems',
    },
  ];

  return (
    <Section id="about" mutedBg>
      <SectionHeading
        index="01"
        eyebrow="About Me"
        title="Frontend Developer Focused on Practical Business Applications"
        description="Building user interfaces for management systems, POS operations, and day-to-day business workflows."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Column: Editorial Bio & Progression */}
        <div className="lg:col-span-6 rounded-3xl border border-border/90 bg-card p-6 sm:p-8 lg:p-10 shadow-xs flex flex-col justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent block mb-3">
              DEVELOPER PROFILE // BACKGROUND
            </span>

            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p className="text-foreground text-lg sm:text-xl font-semibold leading-snug">
                Hi, I&apos;m <span className="text-accent">Or Mengley</span>, a frontend developer with experience building web and mobile applications for business and management workflows.
              </p>
              <p>
                My development journey started with <strong className="text-foreground font-semibold">Flutter and Firebase</strong> before I moved into modern web development using <strong className="text-foreground font-semibold">React, TypeScript, Next.js, and Vue 3</strong>.
              </p>
              <p>
                Over time, I have worked on projects involving POS systems, inventory management, school attendance, dashboards, product management, sales workflows, and REST API integration.
              </p>
              <p>
                My current focus is frontend development with <strong className="text-foreground font-semibold">React, Next.js, TypeScript, and Firebase</strong>, while continuing to improve my experience working with backend APIs and larger application workflows.
              </p>
            </div>
          </div>

          {/* Factual Stack Progression Strip */}
          <div className="mt-8 pt-6 border-t border-border/70">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-3.5">
              Technical Progression
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {progressionMilestones.map((item) => (
                <div
                  key={item.stack}
                  className="p-3.5 rounded-xl bg-muted/45 border border-border/60"
                >
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent block">
                    {item.phase}
                  </span>
                  <span className="text-sm font-bold text-foreground block mt-0.5">
                    {item.stack}
                  </span>
                  <span className="text-xs text-muted-foreground block mt-1 leading-snug">
                    {item.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: 4 Core Focus Pillars (2x2 Bento Grid) */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {focusAreas.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border/90 bg-card p-6 transition-all duration-200 hover:border-accent/45 hover:shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="font-mono text-xs font-bold text-muted-foreground/70">
                    {item.index}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-foreground tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
