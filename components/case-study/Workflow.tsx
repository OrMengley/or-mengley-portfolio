import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TK_CUSTOM_ADMIN_DATA } from '@/data/tkCustomAdminData';
import { Code2, Server, Layers, ShieldCheck } from 'lucide-react';

export function Workflow() {
  const { workflowSteps } = TK_CUSTOM_ADMIN_DATA;

  const implementationNotes = [
    {
      icon: <Code2 className="w-4 h-4 text-accent" aria-hidden="true" />,
      title: 'Vue 3 Frontend Architecture',
      description:
        'Modular component hierarchy managing data tables, multi-field search forms, and view-level state across 10 administrative modules.',
    },
    {
      icon: <Server className="w-4 h-4 text-accent" aria-hidden="true" />,
      title: 'Golang REST API Integration',
      description:
        'Connected frontend screens to backend REST endpoints for inventory transfers, serialized sales checkout, and report queries.',
    },
    {
      icon: <Layers className="w-4 h-4 text-accent" aria-hidden="true" />,
      title: 'Serialized Hardware Tracking',
      description:
        'Supported searching purchases and sales by individual unit serial numbers or product catalog filters.',
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-accent" aria-hidden="true" />,
      title: 'Multi-Company Access Controls',
      description:
        'Role-based permission checks gating company settings, warehouse operations, and financial reporting views.',
    },
  ];

  return (
    <section
      data-project-theme="tk-custom-admin"
      className="py-16 md:py-20 border-b border-border/60 bg-muted/20"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="06"
          eyebrow="System Workflow & Technical Implementation"
          title="End-to-End Retail & Inventory Flow"
          description="How operational data progresses across supplier setup, purchase receiving, multi-warehouse stock control, POS dispatch, and reporting."
        />

        {/* Responsive 5-Step Operational Workflow Grid */}
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mt-10">
          {workflowSteps.map((step) => (
            <li
              key={step.step}
              className="p-6 rounded-2xl border border-border/90 bg-card shadow-xs flex flex-col justify-between hover:border-accent/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-accent/10 font-mono text-xs font-bold text-accent">
                    STEP {step.step}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {step.step} / 05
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

        {/* Technical Implementation Summary */}
        <div className="mt-10 pt-10 border-t border-border/60">
          <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground mb-5">
            {'Technical Implementation // Vue 3 & REST API Integration'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {implementationNotes.map((note) => (
              <div
                key={note.title}
                className="p-5 rounded-xl border border-border/80 bg-card/90 shadow-xs"
              >
                <div className="flex items-center gap-2 mb-2">
                  {note.icon}
                  <h4 className="text-sm font-bold text-foreground">{note.title}</h4>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {note.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
