'use client';

import * as React from 'react';
import { TK_CUSTOM_ADMIN_DATA } from '@/data/tkCustomAdminData';
import { CaseStudyLightboxGallery } from '@/components/case-study/CaseStudyLightboxGallery';

export function ScreenshotGallery() {
  const { galleryPlaceholders } = TK_CUSTOM_ADMIN_DATA;

  return (
    <CaseStudyLightboxGallery
      index="07"
      eyebrow="Screenshots & Interface Gallery"
      title="Sanitized Production Interface Gallery"
      description="Real application screenshots from TK Custom Admin demonstrating the executive dashboard, inventory catalog, multi-warehouse stock transfers, and serialized sales lookup. Click any frame to inspect in the fullscreen lightbox."
      projectTitle="TK Custom Admin"
      slots={galleryPlaceholders}
      projectTheme="tk-custom-admin"
    />
  );
}
