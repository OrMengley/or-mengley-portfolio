'use client';

import * as React from 'react';
import { Monitor, Layers, ImageOff, ArrowUpRight } from 'lucide-react';

export type ProjectThemeKey =
  | 'default'
  | 'tk-custom-admin'
  | 'school-attendance'
  | 'school-attendance-system'
  | 'car-accessories-pos';

export interface BrowserFrameProps {
  title: string;
  category?: string;
  domainLabel?: string;
  imagePath?: string;
  imageAlt?: string;
  projectTheme?: ProjectThemeKey;
  isFlagship?: boolean;
  actionLabel?: string;
  onActionClick?: () => void;
  className?: string;
  children?: React.ReactNode;
}

export function resolveProjectTheme(
  titleOrId?: string,
  explicitTheme?: ProjectThemeKey
): ProjectThemeKey {
  if (explicitTheme && explicitTheme !== 'default') return explicitTheme;
  const normalized = (titleOrId || '').toLowerCase();
  if (normalized.includes('tk custom') || normalized.includes('tk-custom')) {
    return 'tk-custom-admin';
  }
  if (normalized.includes('attendance') || normalized.includes('school')) {
    return 'school-attendance';
  }
  if (normalized.includes('car accessories') || normalized.includes('pos')) {
    return 'car-accessories-pos';
  }
  return 'default';
}

export function BrowserFrame({
  title,
  category,
  domainLabel,
  imagePath,
  imageAlt,
  projectTheme,
  isFlagship = false,
  actionLabel = 'Case Study Details',
  onActionClick,
  className = '',
  children,
}: BrowserFrameProps) {
  let displayImage = imagePath;
  if (
    displayImage &&
    !displayImage.startsWith('/') &&
    !displayImage.startsWith('http') &&
    !displayImage.startsWith('data:')
  ) {
    displayImage = `/${displayImage}`;
  }

  const [prevImage, setPrevImage] = React.useState(displayImage);
  const [imageError, setImageError] = React.useState(false);

  if (displayImage !== prevImage) {
    setPrevImage(displayImage);
    setImageError(false);
  }

  const showImage = Boolean(displayImage && !imageError);
  const resolvedTheme = resolveProjectTheme(title, projectTheme);

  const themeAccentStyles: Record<
    ProjectThemeKey,
    {
      badgeBg: string;
      badgeText: string;
      badgeBorder: string;
      stageTint: string;
      hoverBorder: string;
      accentText: string;
    }
  > = {
    default: {
      badgeBg: 'bg-accent/10',
      badgeText: 'text-accent',
      badgeBorder: 'border-accent/25',
      stageTint: 'from-card via-muted/35 to-card',
      hoverBorder: 'group-hover:border-accent/45',
      accentText: 'text-accent',
    },
    'tk-custom-admin': {
      badgeBg: 'bg-project-tk-soft',
      badgeText: 'text-project-tk',
      badgeBorder: 'border-project-tk-border',
      stageTint: 'from-card via-project-tk-soft to-card',
      hoverBorder: 'group-hover:border-project-tk-border',
      accentText: 'text-project-tk',
    },
    'school-attendance': {
      badgeBg: 'bg-project-attendance-soft',
      badgeText: 'text-project-attendance',
      badgeBorder: 'border-project-attendance-border',
      stageTint: 'from-card via-project-attendance-soft to-card',
      hoverBorder: 'group-hover:border-project-attendance-border',
      accentText: 'text-project-attendance',
    },
    'school-attendance-system': {
      badgeBg: 'bg-project-attendance-soft',
      badgeText: 'text-project-attendance',
      badgeBorder: 'border-project-attendance-border',
      stageTint: 'from-card via-project-attendance-soft to-card',
      hoverBorder: 'group-hover:border-project-attendance-border',
      accentText: 'text-project-attendance',
    },
    'car-accessories-pos': {
      badgeBg: 'bg-project-pos-soft',
      badgeText: 'text-project-pos',
      badgeBorder: 'border-project-pos-border',
      stageTint: 'from-card via-project-pos-soft to-card',
      hoverBorder: 'group-hover:border-project-pos-border',
      accentText: 'text-project-pos',
    },
  };

  const currentTheme = themeAccentStyles[resolvedTheme] || themeAccentStyles.default;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!onActionClick) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onActionClick();
    }
  };

  const interactiveProps = onActionClick
    ? {
        role: 'button' as const,
        tabIndex: 0,
        onClick: onActionClick,
        onKeyDown: handleKeyDown,
        'aria-label': `${actionLabel}: ${title}`,
      }
    : {};

  return (
    <div
      data-project-theme={resolvedTheme !== 'default' ? resolvedTheme : undefined}
      {...interactiveProps}
      className={`group/frame relative overflow-hidden rounded-2xl border border-border/90 bg-gradient-to-br ${currentTheme.stageTint} flex flex-col justify-between transition-all duration-300 ${currentTheme.hoverBorder} group-hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
        onActionClick ? 'cursor-pointer' : ''
      } ${
        isFlagship ? 'min-h-[280px] md:min-h-[340px]' : 'min-h-[240px] md:min-h-[280px]'
      } ${className}`}
    >
      {/* Top Browser Window Chrome */}
      <div className="relative z-10 flex items-center justify-between gap-3 px-4 py-3 border-b border-border/70 bg-card/85 backdrop-blur-xs">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/75" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/75" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/75" />
        </div>

        {/* Simulated Address / Module Pill */}
        <div className="hidden sm:flex items-center justify-center px-3 py-0.5 rounded-md bg-muted/80 border border-border/60 text-[11px] font-mono text-muted-foreground truncate max-w-[220px]">
          {domainLabel || title.toLowerCase().replace(/\s+/g, '-')}
        </div>

        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${currentTheme.badgeBg} ${currentTheme.badgeText} ${currentTheme.badgeBorder}`}
        >
          <Layers className="w-3 h-3" aria-hidden="true" />
          <span>{showImage ? 'UI Preview' : 'System View'}</span>
        </span>
      </div>

      {/* Main Viewport Stage */}
      <div className="relative z-10 flex-1 p-3 sm:p-4 flex flex-col items-center justify-center w-full">
        {children ? (
          children
        ) : showImage ? (
          <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-border/80 bg-card shadow-xs transition-colors">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={displayImage}
              alt={imageAlt || `${title} interface preview`}
              onError={() => setImageError(true)}
              loading="lazy"
              className="w-full h-full object-cover object-top group-hover:scale-[1.03] group-hover/frame:scale-[1.03] transition-transform duration-500 ease-out"
            />
          </div>
        ) : (
          <div className="py-6 px-4 flex flex-col items-center justify-center text-center">
            <div
              className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-105 ${currentTheme.badgeBg} ${currentTheme.badgeBorder} ${currentTheme.badgeText}`}
            >
              {imageError ? (
                <ImageOff className="w-6 h-6 text-amber-500" aria-hidden="true" />
              ) : (
                <Monitor className="w-6 h-6" aria-hidden="true" />
              )}
            </div>
            <h4 className="text-base font-bold text-foreground tracking-tight max-w-xs">
              {title}
            </h4>
            {category && (
              <p className="text-xs text-muted-foreground mt-1 font-medium max-w-xs">
                {category}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Footer Status Bar */}
      <div className="relative z-10 px-4 py-2.5 border-t border-border/60 bg-card/70 flex items-center justify-between text-xs text-muted-foreground">
        <span className="font-mono text-[11px] text-muted-foreground/80 truncate pr-2">
          {category || 'UI / System Interface'}
        </span>
        <span
          className={`inline-flex items-center gap-1 font-semibold shrink-0 ${currentTheme.accentText}`}
        >
          <span>{actionLabel}</span>
          <ArrowUpRight
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover/frame:translate-x-0.5 group-hover/frame:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </div>
  );
}

