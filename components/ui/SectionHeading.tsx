import * as React from 'react';

export interface SectionHeadingProps {
  eyebrow?: string;
  index?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const alignmentClass = isCentered ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`max-w-3xl mb-12 md:mb-14 flex flex-col ${alignmentClass} ${className}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 mb-3">
          {index && (
            <span className="font-mono text-xs font-bold text-accent/80 tracking-widest">
              {index}
            </span>
          )}
          <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-accent">
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-foreground leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-[65ch]">
          {description}
        </p>
      )}
    </div>
  );
}
