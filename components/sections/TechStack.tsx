import * as React from 'react';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TechBadge } from '@/components/ui/TechBadge';
import {
  ReactIcon,
  TypeScriptIcon,
  NextJsIcon,
  FirebaseIcon,
  VueIcon,
  FlutterIcon,
  RestApiIcon,
  GoLangIcon,
  TailwindIcon,
  CloudinaryIcon,
} from '@/components/ui/TechIcons';

export function TechStack() {
  const iconMap: Record<string, React.ReactNode> = {
    React: <ReactIcon size={30} />,
    TypeScript: <TypeScriptIcon size={30} />,
    'Next.js': <NextJsIcon size={30} />,
    Firebase: <FirebaseIcon size={30} />,
    'Vue 3': <VueIcon size={28} />,
    Flutter: <FlutterIcon size={28} />,
    'Tailwind CSS': <TailwindIcon size={28} />,
    'REST APIs': <RestApiIcon size={28} />,
    'Go API Integration': <GoLangIcon size={28} />,
    Cloudinary: <CloudinaryIcon size={28} />,
  };

  const primaryStack = [
    {
      name: 'React',
      role: 'Core UI Library',
      desc: 'Component architecture, Hooks, Context API, and interactive state management.',
    },
    {
      name: 'TypeScript',
      role: 'Type System',
      desc: 'Type safety, strict data interfaces, and maintainable application codebases.',
    },
    {
      name: 'Next.js',
      role: 'React Framework',
      desc: 'App Router, Server & Client Components, routing, and modern page rendering.',
    },
    {
      name: 'Firebase',
      role: 'Cloud Backend Suite',
      desc: 'Firebase Firestore document database and Firebase Authentication workflows.',
    },
  ];

  const secondaryStack = [
    {
      name: 'Vue 3',
      role: 'Frontend Framework',
      desc: 'Composition & Options API for multi-module administrative web interfaces.',
    },
    {
      name: 'Flutter',
      role: 'Cross-Platform Mobile',
      desc: 'Mobile application user interfaces and cross-platform business workflows.',
    },
    {
      name: 'Tailwind CSS',
      role: 'Styling System',
      desc: 'Utility-first responsive layouts, design tokens, and dark/light theme systems.',
    },
    {
      name: 'REST APIs',
      role: 'Data Integration',
      desc: 'Client HTTP integration, request/response handling, and error state management.',
    },
    {
      name: 'Go API Integration',
      role: 'Backend Collaboration',
      desc: 'Connecting React and Vue 3 frontend applications to Golang REST API endpoints.',
    },
    {
      name: 'Cloudinary',
      role: 'Cloud Media Storage',
      desc: 'Direct product image uploads, cloud asset storage, and hosted image delivery.',
    },
  ];

  return (
    <Section id="tech-stack">
      <SectionHeading
        index="03"
        eyebrow="Tech Stack"
        title="Tools &amp; Technologies"
        description="Core frontend frameworks, cloud services, and API integration tools used for building practical business applications."
      />

      <div className="space-y-12">
        {/* Primary Stack */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-5 pb-3 border-b border-border/70">
            <h3 className="font-mono text-xs font-bold text-accent uppercase tracking-[0.16em]">
              Primary Technologies // Core Focus
            </h3>
            <span className="font-mono text-xs text-muted-foreground">04 Core Tools</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {primaryStack.map((tech) => (
              <div
                key={tech.name}
                className="group p-6 rounded-2xl border border-border/90 bg-card hover:border-accent/45 hover:shadow-sm transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-muted/70 border border-border/70 flex items-center justify-center shrink-0 group-hover:border-accent/30 transition-colors">
                      {iconMap[tech.name]}
                    </div>
                    <TechBadge label={tech.name} variant="accent" />
                  </div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground block">
                    {tech.role}
                  </span>
                  <h4 className="text-base font-bold text-foreground mt-0.5">{tech.name}</h4>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {tech.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Stack */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-5 pb-3 border-b border-border/70">
            <h3 className="font-mono text-xs font-bold text-muted-foreground uppercase tracking-[0.16em]">
              Additional Tools, Frameworks &amp; Integrations
            </h3>
            <span className="font-mono text-xs text-muted-foreground">06 Supporting Tools</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {secondaryStack.map((tech) => (
              <div
                key={tech.name}
                className="group p-5 sm:p-6 rounded-2xl border border-border/80 bg-card/70 hover:bg-card hover:border-accent/35 transition-all duration-200 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-muted/60 border border-border/60 flex items-center justify-center shrink-0">
                      {iconMap[tech.name]}
                    </div>
                    <TechBadge label={tech.name} variant="default" />
                  </div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground block">
                    {tech.role}
                  </span>
                  <h4 className="text-base font-bold text-foreground mt-0.5">{tech.name}</h4>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {tech.desc}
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
