import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CAR_ACCESSORIES_DATA } from '@/data/carAccessoriesData';
import { Package, ShoppingCart, BarChart2, ShieldCheck, Store } from 'lucide-react';

export function CarAccessoriesOverview() {
  const { overview, domainHighlights, businessContext } = CAR_ACCESSORIES_DATA;

  const icons = [
    <Package key="0" className="w-5 h-5 text-accent" aria-hidden="true" />,
    <ShoppingCart key="1" className="w-5 h-5 text-accent" aria-hidden="true" />,
    <BarChart2 key="2" className="w-5 h-5 text-accent" aria-hidden="true" />,
    <ShieldCheck key="3" className="w-5 h-5 text-accent" aria-hidden="true" />,
  ];

  return (
    <section
      data-project-theme="car-accessories-pos"
      className="py-16 md:py-20 border-b border-border/60"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="01"
          eyebrow="Project Overview & Context"
          title="Practical Point of Sale & Stock Management"
          description={overview}
        />

        {/* Business Context Banner */}
        <div className="mt-8 p-6 sm:p-7 rounded-2xl border border-border/90 bg-muted/25 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              <Store className="w-4 h-4" aria-hidden="true" />
              <span>Business Context</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-foreground">
              {businessContext}
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Designed for straightforward daily retail operations: managing automotive accessory catalogs with hosted photos, monitoring stock quantities, processing customer sales at the counter, and reviewing historical sales transactions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="p-4 rounded-xl bg-card border border-border text-center">
              <span className="font-mono text-xl sm:text-2xl font-extrabold text-foreground block">
                5 Core
              </span>
              <span className="text-xs text-muted-foreground mt-0.5 block">
                Feature Groups
              </span>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border text-center">
              <span className="font-mono text-xl sm:text-2xl font-extrabold text-foreground block">
                3 Cloud
              </span>
              <span className="text-xs text-muted-foreground mt-0.5 block">
                Managed Services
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
