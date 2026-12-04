import * as React from 'react';

export interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  mutedBg?: boolean;
}

export function Section({
  id,
  children,
  className = '',
  containerClassName = '',
  mutedBg = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-20 md:py-28 lg:py-32 transition-colors ${
        mutedBg ? 'bg-muted/45 border-y border-border/60' : 'bg-background'
      } ${className}`}
    >
      <div className={`portfolio-container ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
}
