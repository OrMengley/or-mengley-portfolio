import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SCHOOL_ATTENDANCE_DATA } from '@/data/schoolAttendanceData';
import {
  Network,
  Loader2,
  AlertTriangle,
  Lock,
  Shield,
  FileEdit,
  Table,
  Users,
} from 'lucide-react';

export function SchoolAttendanceApiIntegration() {
  const { apiIntegrationPoints } = SCHOOL_ATTENDANCE_DATA;

  const iconMap: Record<string, React.ReactNode> = {
    Network: <Network className="w-5 h-5 text-accent" aria-hidden="true" />,
    Loader2: <Loader2 className="w-5 h-5 text-accent" aria-hidden="true" />,
    AlertTriangle: <AlertTriangle className="w-5 h-5 text-accent" aria-hidden="true" />,
    Lock: <Lock className="w-5 h-5 text-accent" aria-hidden="true" />,
    Shield: <Shield className="w-5 h-5 text-accent" aria-hidden="true" />,
    FileEdit: <FileEdit className="w-5 h-5 text-accent" aria-hidden="true" />,
    Table: <Table className="w-5 h-5 text-accent" aria-hidden="true" />,
    Users: <Users className="w-5 h-5 text-accent" aria-hidden="true" />,
  };

  return (
    <section
      data-project-theme="school-attendance"
      className="py-16 md:py-20 border-b border-border/60 bg-muted/20"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="08"
          eyebrow="Technical Implementation — API Integration"
          title="Frontend & REST API Integration"
          description="How the React and TypeScript frontend communicates with the Golang REST API to manage data fetching, JWT sessions, route protection, and form validation."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {apiIntegrationPoints.map((point) => (
            <div
              key={point.title}
              className="p-6 rounded-2xl border border-border/90 bg-card shadow-xs transition-colors hover:border-accent/40 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  {iconMap[point.iconName] || (
                    <Network className="w-5 h-5 text-accent" aria-hidden="true" />
                  )}
                </div>
                <h3 className="text-base font-bold text-foreground">{point.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {point.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
