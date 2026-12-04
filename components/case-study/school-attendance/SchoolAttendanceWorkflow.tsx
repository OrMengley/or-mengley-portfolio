import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SCHOOL_ATTENDANCE_DATA } from '@/data/schoolAttendanceData';

export function SchoolAttendanceWorkflow() {
  const { workflowSteps } = SCHOOL_ATTENDANCE_DATA;

  return (
    <section
      data-project-theme="school-attendance"
      className="py-16 md:py-20 border-b border-border/60 bg-muted/20"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="06"
          eyebrow="System Workflow"
          title="End-to-End Academic & Attendance Flow"
          description="Sequential 8-stage pipeline illustrating how authentication, school hierarchy configuration, classroom enrollment, and daily attendance tracking connect."
        />

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {workflowSteps.map((step) => (
            <li
              key={step.step}
              className="p-6 rounded-2xl border border-border/90 bg-card shadow-xs flex flex-col justify-between hover:border-accent/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-accent/10 font-mono text-xs font-bold text-accent">
                    STEP {step.step}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {step.step} / 08
                  </span>
                </div>
                <h3 className="text-base font-bold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
