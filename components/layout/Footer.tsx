import * as React from 'react';
import Link from 'next/link';
import { GithubIcon, LinkedinIcon } from '@/components/ui/TechIcons';
import { Mail, ArrowUpRight } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const caseStudyLinks = [
    { label: 'TK Custom Admin', href: '/projects/tk-custom-admin' },
    { label: 'School Attendance System', href: '/projects/school-attendance' },
    { label: 'Car Accessories POS', href: '/projects/car-accessories-pos' },
  ];

  const sectionLinks = [
    { label: 'About', href: '/#about' },
    { label: 'Tech Stack', href: '/#tech-stack' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Contact', href: '/#contact' },
  ];

  return (
    <footer className="w-full border-t border-border bg-card/60 py-12 md:py-16 transition-colors">
      <div className="portfolio-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-border/60">
          {/* Brand & Positioning Column */}
          <div className="md:col-span-5">
            <Link
              href="/#hero"
              className="inline-flex items-center gap-1.5 text-lg font-extrabold text-foreground tracking-tight hover:text-accent transition-colors"
            >
              <span>Or Mengley</span>
              <span className="text-accent font-black">.</span>
            </Link>
            <p className="mt-2.5 text-sm font-semibold text-foreground/90">
              Frontend Developer | React, Next.js &amp; Firebase | Business Application Specialist
            </p>
            <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-sm">
              Building practical web interfaces for POS systems, inventory management, dashboards, and administrative workflows.
            </p>
          </div>

          {/* Case Studies Column */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground mb-3">
              Featured Case Studies
            </h3>
            <ul className="space-y-2 text-sm">
              {caseStudyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-accent transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation & Connect Column */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground mb-3">
              Navigation &amp; Connect
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm mb-5">
              {sectionLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2.5">
              <a
                href="mailto:mengley.developer@gmail.com"
                className="p-2 rounded-lg border border-border bg-card text-muted-foreground hover:text-accent hover:border-accent/40 transition-colors"
                aria-label="Email Or Mengley"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/OrMengley"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:border-accent/40 transition-colors"
                aria-label="Or Mengley GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/or-mengley-68a853221"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-border bg-card text-muted-foreground hover:text-accent hover:border-accent/40 transition-colors"
                aria-label="Or Mengley LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>
            &copy; {currentYear} <span className="font-semibold text-foreground">Or Mengley</span>. Built with Next.js, TypeScript &amp; Tailwind CSS.
          </div>
          <div className="flex items-center gap-2.5 font-mono text-[11px]">
            <span>Frontend Developer</span>
            <span>&bull;</span>
            <span>React, Next.js &amp; Firebase</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
