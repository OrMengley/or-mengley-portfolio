import * as React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { TechBadge } from '@/components/ui/TechBadge';
import { ProjectThemeKey } from '@/components/ui/BrowserFrame';
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers } from 'lucide-react';

export interface CaseStudyNavProject {
  id: 'tk-custom-admin' | 'school-attendance' | 'car-accessories-pos';
  title: string;
  category: string;
  summary: string;
  href: string;
  technologies: string[];
  theme: ProjectThemeKey;
}

const CASE_STUDY_CATALOG: CaseStudyNavProject[] = [
  {
    id: 'tk-custom-admin',
    title: 'TK Custom Admin',
    category: 'Computer Shop Management / POS / Inventory System',
    summary:
      'Business management system for a computer retail shop covering sales, purchases, multi-warehouse inventory, serial number lookup, and financial reporting.',
    href: '/projects/tk-custom-admin',
    technologies: ['Vue 3', 'Golang REST API'],
    theme: 'tk-custom-admin',
  },
  {
    id: 'school-attendance',
    title: 'School Attendance Management System',
    category: 'School Management / Attendance Management Web Application',
    summary:
      'Role-based web application for managing schools, academic terms, classrooms, student/teacher enrollment, and daily attendance records.',
    href: '/projects/school-attendance',
    technologies: ['React', 'TypeScript', 'Vite', 'Golang REST API'],
    theme: 'school-attendance',
  },
  {
    id: 'car-accessories-pos',
    title: 'Car Accessories POS',
    category: 'Point of Sale / Stock Management Web Application',
    summary:
      'Internal business web application built with Next.js, Firebase Firestore, Firebase Authentication, and Cloudinary for car accessories sales and stock tracking.',
    href: '/projects/car-accessories-pos',
    technologies: ['Next.js', 'Firebase Firestore', 'Firebase Auth', 'Cloudinary'],
    theme: 'car-accessories-pos',
  },
];

export interface CaseStudyCrossNavProps {
  currentProjectId: 'tk-custom-admin' | 'school-attendance' | 'car-accessories-pos';
  primaryActionHref?: string;
  primaryActionLabel?: string;
}

export function CaseStudyCrossNav({
  currentProjectId,
}: CaseStudyCrossNavProps) {
  const currentIndex = CASE_STUDY_CATALOG.findIndex((p) => p.id === currentProjectId);
  const prevProject = currentIndex > 0 ? CASE_STUDY_CATALOG[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < CASE_STUDY_CATALOG.length - 1
      ? CASE_STUDY_CATALOG[currentIndex + 1]
      : null;

  const relatedProjects = CASE_STUDY_CATALOG.filter((p) => p.id !== currentProjectId);

  const themeBadgeClasses: Record<ProjectThemeKey, string> = {
    default: 'bg-accent/10 text-accent border-accent/25',
    'tk-custom-admin': 'bg-project-tk-soft text-project-tk border-project-tk-border',
    'school-attendance':
      'bg-project-attendance-soft text-project-attendance border-project-attendance-border',
    'school-attendance-system':
      'bg-project-attendance-soft text-project-attendance border-project-attendance-border',
    'car-accessories-pos': 'bg-project-pos-soft text-project-pos border-project-pos-border',
  };

  const themeTopStripe: Record<ProjectThemeKey, string> = {
    default: 'bg-accent',
    'tk-custom-admin': 'bg-project-tk',
    'school-attendance': 'bg-project-attendance',
    'school-attendance-system': 'bg-project-attendance',
    'car-accessories-pos': 'bg-project-pos',
  };

  return (
    <div className="mt-14 pt-12 border-t border-border/80">
      {/* Sequential Previous / Next Navigation Bar */}
      <nav
        aria-label="Case study sequential navigation"
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12"
      >
        {prevProject ? (
          <Link
            href={prevProject.href}
            className="group p-5 rounded-2xl border border-border/90 bg-muted/30 hover:bg-card hover:border-accent/45 transition-all flex flex-col justify-between text-left"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground group-hover:text-accent transition-colors">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Previous Project</span>
            </span>
            <span className="text-base sm:text-lg font-bold text-foreground mt-2 block">
              {prevProject.title}
            </span>
            <span className="text-xs text-muted-foreground mt-0.5 block">
              {prevProject.category}
            </span>
          </Link>
        ) : (
          <Link
            href="/#projects"
            className="group p-5 rounded-2xl border border-border/90 bg-muted/30 hover:bg-card hover:border-accent/45 transition-all flex flex-col justify-between text-left"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground group-hover:text-accent transition-colors">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Portfolio Index</span>
            </span>
            <span className="text-base sm:text-lg font-bold text-foreground mt-2 block">
              Back to All Featured Projects
            </span>
            <span className="text-xs text-muted-foreground mt-0.5 block">
              Return to homepage project showcase
            </span>
          </Link>
        )}

        {nextProject ? (
          <Link
            href={nextProject.href}
            className="group p-5 rounded-2xl border border-border/90 bg-muted/30 hover:bg-card hover:border-accent/45 transition-all flex flex-col justify-between sm:text-right sm:items-end"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground group-hover:text-accent transition-colors">
              <span>Next Project</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
            <span className="text-base sm:text-lg font-bold text-foreground mt-2 block">
              {nextProject.title}
            </span>
            <span className="text-xs text-muted-foreground mt-0.5 block">
              {nextProject.category}
            </span>
          </Link>
        ) : (
          <Link
            href="/#projects"
            className="group p-5 rounded-2xl border border-border/90 bg-muted/30 hover:bg-card hover:border-accent/45 transition-all flex flex-col justify-between sm:text-right sm:items-end"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground group-hover:text-accent transition-colors">
              <span>Portfolio Index</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
            <span className="text-base sm:text-lg font-bold text-foreground mt-2 block">
              Back to All Featured Projects
            </span>
            <span className="text-xs text-muted-foreground mt-0.5 block">
              Explore all featured business systems
            </span>
          </Link>
        )}
      </nav>

      {/* Related Case Studies Grid */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-accent" aria-hidden="true" />
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-foreground">
              {'Related Case Studies // Explore Other Systems'}
            </h3>
          </div>
          <Link
            href="/#projects"
            className="font-mono text-xs font-semibold text-accent hover:underline inline-flex items-center gap-1"
          >
            <span>All Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {relatedProjects.map((project) => (
            <Link
              key={project.id}
              href={project.href}
              data-project-theme={project.theme}
              className="group relative overflow-hidden rounded-2xl border border-border/90 bg-background p-6 shadow-xs hover:border-accent/45 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 ${themeTopStripe[project.theme]}`}
                aria-hidden="true"
              />
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${themeBadgeClasses[project.theme]}`}
                  >
                    Case Study
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-accent">
                    <span>Read Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-foreground tracking-tight group-hover:text-accent transition-colors">
                  {project.title}
                </h4>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-border/60 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <TechBadge key={tech} label={tech} variant="default" />
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Portfolio & Contact Actions */}
      <div className="mt-10 pt-8 border-t border-border/60 flex flex-wrap items-center justify-between gap-4">
        <Button variant="outline" size="md" href="/#projects">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Projects</span>
        </Button>

        <Button variant="primary" size="md" href="/#contact">
          <span>Discuss a Frontend Project</span>
          <ArrowUpRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
