'use client';

import * as React from 'react';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TechBadge } from '@/components/ui/TechBadge';
import { Button } from '@/components/ui/Button';
import { BrowserFrame, ProjectThemeKey, resolveProjectTheme } from '@/components/ui/BrowserFrame';
import { CaseStudyModal } from '@/components/ui/CaseStudyModal';
import { FEATURED_PROJECTS } from '@/data/featuredProjects';
import { FeaturedProject } from '@/types/project';
import { GithubIcon } from '@/components/ui/TechIcons';
import { Check, ArrowUpRight, ShieldCheck, Users } from 'lucide-react';

export function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = React.useState<FeaturedProject | null>(null);

  const flagshipProject = FEATURED_PROJECTS.find((p) => p.isFlagship) || FEATURED_PROJECTS[0];
  const secondaryProjects = FEATURED_PROJECTS.filter((p) => !p.isFlagship);

  const projectAccentStyles: Record<
    ProjectThemeKey,
    {
      badgeBg: string;
      badgeText: string;
      badgeBorder: string;
      accentText: string;
      checkColor: string;
      cardHoverBorder: string;
      topStripe: string;
    }
  > = {
    default: {
      badgeBg: 'bg-accent/10',
      badgeText: 'text-accent',
      badgeBorder: 'border-accent/25',
      accentText: 'text-accent',
      checkColor: 'text-accent',
      cardHoverBorder: 'hover:border-accent/45',
      topStripe: 'bg-accent',
    },
    'tk-custom-admin': {
      badgeBg: 'bg-project-tk-soft',
      badgeText: 'text-project-tk',
      badgeBorder: 'border-project-tk-border',
      accentText: 'text-project-tk',
      checkColor: 'text-project-tk',
      cardHoverBorder: 'hover:border-project-tk-border',
      topStripe: 'bg-project-tk',
    },
    'school-attendance': {
      badgeBg: 'bg-project-attendance-soft',
      badgeText: 'text-project-attendance',
      badgeBorder: 'border-project-attendance-border',
      accentText: 'text-project-attendance',
      checkColor: 'text-project-attendance',
      cardHoverBorder: 'hover:border-project-attendance-border',
      topStripe: 'bg-project-attendance',
    },
    'school-attendance-system': {
      badgeBg: 'bg-project-attendance-soft',
      badgeText: 'text-project-attendance',
      badgeBorder: 'border-project-attendance-border',
      accentText: 'text-project-attendance',
      checkColor: 'text-project-attendance',
      cardHoverBorder: 'hover:border-project-attendance-border',
      topStripe: 'bg-project-attendance',
    },
    'car-accessories-pos': {
      badgeBg: 'bg-project-pos-soft',
      badgeText: 'text-project-pos',
      badgeBorder: 'border-project-pos-border',
      accentText: 'text-project-pos',
      checkColor: 'text-project-pos',
      cardHoverBorder: 'hover:border-project-pos-border',
      topStripe: 'bg-project-pos',
    },
  };

  const flagshipTheme = resolveProjectTheme(flagshipProject.id);
  const flagshipStyles = projectAccentStyles[flagshipTheme];

  return (
    <Section id="projects" mutedBg>
      <SectionHeading
        index="02"
        eyebrow="Selected Systems"
        title="Featured Business Projects"
        description="Business applications developed for POS operations, inventory management, school management, and administrative workflows."
      />

      <div className="space-y-12 md:space-y-16">
        {/* 01 — Flagship Project: TK Custom Admin */}
        <article
          data-project-theme={flagshipTheme}
          className={`group relative overflow-hidden rounded-3xl border border-border/90 bg-card p-6 sm:p-8 lg:p-10 shadow-xs transition-all duration-300 ${flagshipStyles.cardHoverBorder} hover:shadow-md`}
        >
          {/* Subtle Contextual Top Accent Bar */}
          <div className={`absolute inset-x-0 top-0 h-1 ${flagshipStyles.topStripe}`} aria-hidden="true" />

          {/* Header Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-bold text-muted-foreground">
                {'01 //'}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${flagshipStyles.badgeBg} ${flagshipStyles.badgeText} ${flagshipStyles.badgeBorder}`}
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Flagship Project</span>
              </span>
            </div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {flagshipProject.category}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Narrative Column */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight leading-tight">
                  {flagshipProject.title}
                </h3>

                {/* Role & Team Metadata */}
                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs sm:text-sm font-medium text-muted-foreground">
                  <span className="px-3 py-1 rounded-lg bg-muted border border-border/70 text-foreground font-semibold">
                    Role: {flagshipProject.role}
                  </span>
                  {flagshipProject.team && (
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <Users className={`w-4 h-4 ${flagshipStyles.accentText}`} aria-hidden="true" />
                      <span>{flagshipProject.team}</span>
                    </span>
                  )}
                </div>

                <p className="mt-5 text-base text-muted-foreground leading-relaxed">
                  {flagshipProject.description}
                </p>

                {/* Clean Editorial Capabilities List */}
                <div className="mt-6 pt-5 border-t border-border/60">
                  <span
                    className={`font-mono text-xs font-semibold uppercase tracking-wider block mb-3.5 ${flagshipStyles.accentText}`}
                  >
                    Key Highlights &amp; Capabilities
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {flagshipProject.keyHighlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-foreground leading-snug"
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${flagshipStyles.checkColor}`}
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technology Stack Pills */}
                <div className="mt-6 pt-5 border-t border-border/60">
                  <div className="flex flex-wrap gap-2">
                    {flagshipProject.technologies.map((tech) => (
                      <TechBadge key={tech} label={tech} variant="accent" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  variant="primary"
                  size="md"
                  href={flagshipProject.caseStudyUrl || '/projects/tk-custom-admin'}
                >
                  <span>View Full Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Button>

                <Button
                  variant="outline"
                  size="md"
                  onClick={() => setSelectedProject(flagshipProject)}
                >
                  <span>Quick Summary</span>
                </Button>

                {flagshipProject.githubUrl && (
                  <Button
                    variant="outline"
                    size="md"
                    href={flagshipProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View GitHub repository for ${flagshipProject.title}`}
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </Button>
                )}
              </div>
            </div>

            {/* Right Interactive BrowserFrame Stage */}
            <div className="lg:col-span-6">
              <BrowserFrame
                title={flagshipProject.title}
                category={flagshipProject.category}
                domainLabel="tk-custom-admin / pos-sales"
                imagePath={flagshipProject.imagePath}
                projectTheme={flagshipTheme}
                isFlagship
                actionLabel="Quick Summary & Preview"
                onActionClick={() => setSelectedProject(flagshipProject)}
              />
            </div>
          </div>
        </article>

        {/* 02 & 03 — Secondary Featured Projects */}
        {secondaryProjects.map((project, index) => {
          const isEven = index % 2 === 0;
          const projectNumber = `0${index + 2}`;
          const themeKey = resolveProjectTheme(project.id);
          const styles = projectAccentStyles[themeKey];

          return (
            <article
              key={project.id}
              data-project-theme={themeKey}
              className={`group relative overflow-hidden rounded-3xl border border-border/90 bg-card p-6 sm:p-8 lg:p-10 shadow-xs transition-all duration-300 ${styles.cardHoverBorder} hover:shadow-md`}
            >
              {/* Subtle Contextual Top Accent Bar */}
              <div className={`absolute inset-x-0 top-0 h-1 ${styles.topStripe}`} aria-hidden="true" />

              {/* Header Metadata Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-muted-foreground">
                    {`${projectNumber} //`}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${styles.badgeBg} ${styles.badgeText} ${styles.badgeBorder}`}
                  >
                    <span>Case Study</span>
                  </span>
                </div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {project.category}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* BrowserFrame Preview Column */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-last' : 'lg:order-first'}`}>
                  <BrowserFrame
                    title={project.title}
                    category={project.category}
                    imagePath={project.imagePath}
                    projectTheme={themeKey}
                    actionLabel="Quick Summary & Preview"
                    onActionClick={() => setSelectedProject(project)}
                  />
                </div>

                {/* Narrative Content Column */}
                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight leading-tight">
                      {project.title}
                    </h3>

                    {/* Role */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-lg bg-muted text-xs sm:text-sm font-semibold text-foreground border border-border/70">
                        Role: {project.role}
                      </span>
                    </div>

                    <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Highlights */}
                    <div className="mt-6 pt-5 border-t border-border/60">
                      <span
                        className={`font-mono text-xs font-semibold uppercase tracking-wider block mb-3 ${styles.accentText}`}
                      >
                        Key Highlights &amp; Capabilities
                      </span>
                      <ul className="space-y-2.5">
                        {project.keyHighlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-sm text-foreground leading-snug"
                          >
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${styles.checkColor}`}
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="mt-6 pt-5 border-t border-border/60">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <TechBadge key={tech} label={tech} variant="default" />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    {project.caseStudyUrl ? (
                      <>
                        <Button variant="primary" size="md" href={project.caseStudyUrl}>
                          <span>View Full Case Study</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="md"
                          onClick={() => setSelectedProject(project)}
                        >
                          <span>Quick Summary</span>
                        </Button>
                      </>
                    ) : (
                      <Button
                        variant="outline"
                        size="md"
                        onClick={() => setSelectedProject(project)}
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Button>
                    )}

                    {project.githubUrl && (
                      <Button
                        variant="outline"
                        size="md"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View GitHub repository for ${project.title}`}
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>GitHub</span>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Detail Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </Section>
  );
}
