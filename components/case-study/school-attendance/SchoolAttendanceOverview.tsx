import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SCHOOL_ATTENDANCE_DATA } from '@/data/schoolAttendanceData';
import { School, Users2, CalendarCheck, ShieldCheck, BookOpen } from 'lucide-react';

export function SchoolAttendanceOverview() {
  const { overview, domainHighlights } = SCHOOL_ATTENDANCE_DATA;

  const icons = [
    <School key="0" className="w-5 h-5 text-accent" aria-hidden="true" />,
    <Users2 key="1" className="w-5 h-5 text-accent" aria-hidden="true" />,
    <CalendarCheck key="2" className="w-5 h-5 text-accent" aria-hidden="true" />,
    <ShieldCheck key="3" className="w-5 h-5 text-accent" aria-hidden="true" />,
  ];

  return (
    <section
      data-project-theme="school-attendance"
      className="py-16 md:py-20 border-b border-border/60"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="01"
          eyebrow="Project Overview & Context"
          title="School Management & Attendance Web Application"
          description={overview}
        />

        {/* Institutional Context Banner */}
        <div className="mt-8 p-6 sm:p-7 rounded-2xl border border-border/90 bg-muted/25 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Academic Operational Context</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-foreground">
              Connecting Academic Hierarchy, Classroom Enrollment &amp; Daily Attendance
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Managing student attendance requires a structured academic hierarchy first: schools, departments, grade levels, terms, and classrooms must be configured before students and teachers are enrolled and daily check-in/check-out records are logged.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="p-4 rounded-xl bg-card border border-border text-center">
              <span className="font-mono text-xl sm:text-2xl font-extrabold text-foreground block">
                4 Roles
              </span>
              <span className="text-xs text-muted-foreground mt-0.5 block">
                Permission Tiers
              </span>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border text-center">
              <span className="font-mono text-xl sm:text-2xl font-extrabold text-foreground block">
                8-Step
              </span>
              <span className="text-xs text-muted-foreground mt-0.5 block">
                Academic Pipeline
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {domainHighlights.map((domain, idx) => (
            <div
              key={domain.title}
              className="p-6 rounded-2xl border border-border/90 bg-card shadow-xs transition-colors hover:border-accent/40 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  {icons[idx % icons.length]}
                </div>
                <h3 className="text-base font-bold text-foreground">{domain.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {domain.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
