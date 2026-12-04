'use client';

import * as React from 'react';
import { SCHOOL_ATTENDANCE_DATA } from '@/data/schoolAttendanceData';
import { CaseStudyLightboxGallery } from '@/components/case-study/CaseStudyLightboxGallery';

export function SchoolAttendanceGallery() {
  const { gallerySlots } = SCHOOL_ATTENDANCE_DATA;

  return (
    <CaseStudyLightboxGallery
      index="09"
      eyebrow="Screenshots & Interface Gallery"
      title="Application Interface Gallery"
      description="Real screenshots from the School Attendance Management System covering JWT authentication, the administrative dashboard, student enrollment, academic classroom hierarchy, and teacher attendance workflows. Click any frame to inspect in the fullscreen lightbox."
      projectTitle="School Attendance Management System"
      slots={gallerySlots}
      projectTheme="school-attendance"
    />
  );
}
