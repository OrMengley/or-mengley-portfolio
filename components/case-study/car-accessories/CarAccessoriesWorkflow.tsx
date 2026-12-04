import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CAR_ACCESSORIES_DATA } from '@/data/carAccessoriesData';
import { Image as ImageIcon, CloudUpload } from 'lucide-react';

export function CarAccessoriesWorkflow() {
  const { workflowSteps } = CAR_ACCESSORIES_DATA;

  return (
    <section
      data-project-theme="car-accessories-pos"
      className="py-16 md:py-20 border-b border-border/60"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="05"
          eyebrow="System Workflow"
          title="Day-to-Day Operational Workflow"
          description="A sequential 5-step business workflow connecting authentication, catalog management, stock monitoring, POS checkout, and sales history."
        />

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mt-10">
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

        {/* Supporting Cloudinary Media Workflow Banner */}
        <div className="mt-8 p-5 sm:p-6 rounded-2xl border border-border/90 bg-muted/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
              <CloudUpload className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <span className="text-sm font-bold text-foreground block">
                Supporting Workflow: Cloudinary Media Upload &amp; Delivery
              </span>
              <span className="text-xs sm:text-sm text-muted-foreground leading-relaxed block mt-0.5">
                During Product Management (Step 02), product photos are uploaded to Cloudinary. The returned hosted image URLs are saved into Firestore documents to display product thumbnails during POS / Sale (Step 04).
              </span>
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-card border border-border text-xs font-semibold text-accent shrink-0">
            <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Cloudinary Media</span>
          </div>
        </div>
      </div>
    </section>
  );
}
