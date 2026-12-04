import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SCHOOL_ATTENDANCE_DATA } from '@/data/schoolAttendanceData';
import { ShieldCheck, School, GraduationCap, Users, CheckCircle2 } from 'lucide-react';

export function SchoolAttendanceRoles() {
  const { roleAccess } = SCHOOL_ATTENDANCE_DATA;

  const roleIcons: Record<string, React.ReactNode> = {
    'Super Admin': <ShieldCheck className="w-5 h-5 text-accent" aria-hidden="true" />,
    Admin: <School className="w-5 h-5 text-accent" aria-hidden="true" />,
    Teacher: <GraduationCap className="w-5 h-5 text-accent" aria-hidden="true" />,
    Parent: <Users className="w-5 h-5 text-accent" aria-hidden="true" />,
  };

  return (
    <section
      data-project-theme="school-attendance"
      className="py-16 md:py-20 border-b border-border/60 bg-muted/20"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="04"
          eyebrow="Role-Based Access Control"
          title="Multi-Role Hierarchy & User Personas"
          description="The frontend enforces role-aware views and route authorization guards so each user persona accesses designated workflows."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {roleAccess.map((role) => (
            <div
              key={role.roleName}
              className="p-6 rounded-2xl border border-border/90 bg-card shadow-xs flex flex-col justify-between hover:border-accent/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    {roleIcons[role.roleName] || (
                      <Users className="w-5 h-5 text-accent" aria-hidden="true" />
                    )}
                  </div>
                  <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/25">
                    {role.badge}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-foreground">{role.roleName}</h3>
                <span className="text-xs font-semibold text-accent block mt-0.5 mb-2.5">
                  {role.scope}
                </span>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {role.description}
                </p>

                <div className="space-y-2.5 pt-3.5 border-t border-border/50">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground block">
                    Core Access Area:
                  </span>
                  {role.responsibilities.map((resp) => (
                    <div
                      key={resp}
                      className="flex items-start gap-2 text-xs sm:text-sm text-foreground"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-accent shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{resp}</span>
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
