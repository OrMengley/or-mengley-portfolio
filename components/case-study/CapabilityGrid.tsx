import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TK_CUSTOM_ADMIN_DATA } from '@/data/tkCustomAdminData';
import { CheckCircle2, ShieldAlert, Hash, GitCompare, Landmark, Layers } from 'lucide-react';

export function CapabilityGrid() {
  const { capabilities } = TK_CUSTOM_ADMIN_DATA;

  const capabilityIcons = [
    <Landmark key="0" className="w-5 h-5 text-accent" aria-hidden="true" />,
    <Layers key="1" className="w-5 h-5 text-accent" aria-hidden="true" />,
    <Hash key="2" className="w-5 h-5 text-accent" aria-hidden="true" />,
    <GitCompare key="3" className="w-5 h-5 text-accent" aria-hidden="true" />,
    <CheckCircle2 key="4" className="w-5 h-5 text-accent" aria-hidden="true" />,
    <ShieldAlert key="5" className="w-5 h-5 text-accent" aria-hidden="true" />,
  ];

  return (
    <section
      data-project-theme="tk-custom-admin"
      className="py-16 md:py-20 border-b border-border/60 bg-muted/20"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="04"
          eyebrow="Key Capabilities"
          title="Engineered for Retail Business & POS Operations"
          description="Core operational capabilities handled by the TK Custom Admin frontend application."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {capabilities.map((cap, index) => (
            <div
              key={cap.title}
              className="p-6 rounded-2xl border border-border/90 bg-card shadow-xs transition-all duration-200 hover:border-accent/40"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                {capabilityIcons[index % capabilityIcons.length]}
              </div>
              <h3 className="text-base sm:text-lg font-bold text-foreground">{cap.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
