import * as React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TK_CUSTOM_ADMIN_DATA } from '@/data/tkCustomAdminData';
import { Building2, PackageCheck, Receipt, BarChart3, Store } from 'lucide-react';

export function ProjectOverview() {
  const { overview } = TK_CUSTOM_ADMIN_DATA;

  const coreDomains = [
    {
      icon: <Building2 className="w-5 h-5 text-accent" aria-hidden="true" />,
      title: 'Multi-Company & Multi-Branch',
      description:
        'Centralized administration across parent company entities and multiple retail branch locations with role-based permissions.',
    },
    {
      icon: <PackageCheck className="w-5 h-5 text-accent" aria-hidden="true" />,
      title: 'Warehouse & Serialized Inventory',
      description:
        'Stock movement, individual hardware serial number tracking, warehouse stock transfers, and inventory adjustments.',
    },
    {
      icon: <Receipt className="w-5 h-5 text-accent" aria-hidden="true" />,
      title: 'POS & Public Invoicing',
      description:
        'Product and serial-number sales checkout, customer invoice generation, and shareable public invoice viewing links.',
    },
    {
      icon: <BarChart3 className="w-5 h-5 text-accent" aria-hidden="true" />,
      title: 'Accounting & P&L Reporting',
      description:
        'Structured financial reporting including chart of accounts, income/expense tracking, profit & loss statements, and sales analytics.',
    },
  ];

  return (
    <section
      data-project-theme="tk-custom-admin"
      className="py-16 md:py-20 border-b border-border/60"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="01"
          eyebrow="Project Overview & Context"
          title="Computer Shop Operations & POS Management System"
          description={overview}
        />

        {/* Project Business Context Banner */}
        <div className="mt-8 p-6 sm:p-7 rounded-2xl border border-border/90 bg-muted/25 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              <Store className="w-4 h-4" aria-hidden="true" />
              <span>Operational Context</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-foreground">
              Built for High-Value Computer Retail &amp; Multi-Warehouse Inventory
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Computer retail stores manage serialized hardware components across multiple warehouses and branches. TK Custom Admin unifies procurement, warehouse stock transfers, point-of-sale checkout, and accounting reports into a single web platform.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="p-4 rounded-xl bg-card border border-border text-center">
              <span className="font-mono text-xl sm:text-2xl font-extrabold text-foreground block">
                10
              </span>
              <span className="text-xs text-muted-foreground mt-0.5 block">
                Functional Modules
              </span>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border text-center">
              <span className="font-mono text-xl sm:text-2xl font-extrabold text-foreground block">
                5-Stage
              </span>
              <span className="text-xs text-muted-foreground mt-0.5 block">
                Operational Flow
              </span>
            </div>
          </div>
        </div>

        {/* 4 Core Domain Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {coreDomains.map((domain) => (
            <div
              key={domain.title}
              className="p-6 rounded-2xl border border-border/90 bg-card shadow-xs transition-colors hover:border-accent/40"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                {domain.icon}
              </div>
              <h3 className="text-base font-bold text-foreground">{domain.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {domain.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
