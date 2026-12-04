'use client';

import * as React from 'react';
import { CAR_ACCESSORIES_DATA } from '@/data/carAccessoriesData';
import { CaseStudyLightboxGallery } from '@/components/case-study/CaseStudyLightboxGallery';

export function CarAccessoriesGallery() {
  const { gallerySlots } = CAR_ACCESSORIES_DATA;

  return (
    <CaseStudyLightboxGallery
      index="09"
      eyebrow="Screenshots & Interface Gallery"
      title="7 Core Interface Categories & Screenshot Gallery"
      description="Real application screenshots across all 7 operational categories: Login, Product Management, Product Create / Edit, Stock Management, POS / Sale Interface, Sales Records, and Product Image Upload. Click any frame to inspect and navigate all 15 screenshots in the fullscreen lightbox."
      projectTitle="Car Accessories POS"
      slots={gallerySlots}
      projectTheme="car-accessories-pos"
    />
  );
}
