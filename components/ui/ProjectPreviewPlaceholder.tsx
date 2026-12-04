'use client';

import * as React from 'react';
import { BrowserFrame, ProjectThemeKey } from '@/components/ui/BrowserFrame';

export interface ProjectPreviewPlaceholderProps {
  title: string;
  category: string;
  imagePath?: string;
  image?: string;
  src?: string;
  isFlagship?: boolean;
  projectTheme?: ProjectThemeKey;
  onActionClick?: () => void;
  className?: string;
}

export function ProjectPreviewPlaceholder({
  title,
  category,
  imagePath,
  image,
  src,
  isFlagship = false,
  projectTheme,
  onActionClick,
  className = '',
}: ProjectPreviewPlaceholderProps) {
  const displayImage = imagePath || image || src;

  return (
    <BrowserFrame
      title={title}
      category={category}
      imagePath={displayImage}
      isFlagship={isFlagship}
      projectTheme={projectTheme}
      onActionClick={onActionClick}
      className={className}
    />
  );
}
