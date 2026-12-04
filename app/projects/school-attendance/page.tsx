import type { Metadata } from 'next';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SchoolAttendanceHero } from '@/components/case-study/school-attendance/SchoolAttendanceHero';
import { SchoolAttendanceOverview } from '@/components/case-study/school-attendance/SchoolAttendanceOverview';
import { SchoolAttendanceRole } from '@/components/case-study/school-attendance/SchoolAttendanceRole';
import { SchoolAttendanceComplexity } from '@/components/case-study/school-attendance/SchoolAttendanceComplexity';
import { SchoolAttendanceRoles } from '@/components/case-study/school-attendance/SchoolAttendanceRoles';
import { SchoolAttendanceFeatures } from '@/components/case-study/school-attendance/SchoolAttendanceFeatures';
import { SchoolAttendanceWorkflow } from '@/components/case-study/school-attendance/SchoolAttendanceWorkflow';
import { SchoolAttendanceTechStack } from '@/components/case-study/school-attendance/SchoolAttendanceTechStack';
import { SchoolAttendanceApiIntegration } from '@/components/case-study/school-attendance/SchoolAttendanceApiIntegration';
import { SchoolAttendanceGallery } from '@/components/case-study/school-attendance/SchoolAttendanceGallery';
import { SchoolAttendanceConclusion } from '@/components/case-study/school-attendance/SchoolAttendanceConclusion';

export const metadata: Metadata = {
  title: 'School Attendance Management System — React & TypeScript Case Study | Or Mengley',
  description:
    'Frontend engineering case study of a multi-role School Attendance Management System built with React, TypeScript, Vite, and Golang REST API integration.',
  openGraph: {
    title: 'School Attendance Management System — React & TypeScript Case Study | Or Mengley',
    description:
      'Role-based school and attendance management frontend built with React, TypeScript, and Vite, integrating with a Golang REST API and JWT authentication.',
    type: 'article',
    images: [
      {
        url: '/attendance/dashboard.png',
        width: 1280,
        height: 800,
        alt: 'School Attendance Management System — Administrative Dashboard',
      },
    ],
  },
};

export default function SchoolAttendancePage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <SchoolAttendanceHero />
        <SchoolAttendanceOverview />
        <SchoolAttendanceRole />
        <SchoolAttendanceComplexity />
        <SchoolAttendanceRoles />
        <SchoolAttendanceFeatures />
        <SchoolAttendanceWorkflow />
        <SchoolAttendanceTechStack />
        <SchoolAttendanceApiIntegration />
        <SchoolAttendanceGallery />
        <SchoolAttendanceConclusion />
      </main>
      <Footer />
    </div>
  );
}
