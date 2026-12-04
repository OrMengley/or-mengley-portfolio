import type { Metadata } from 'next';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProjectHero } from '@/components/case-study/ProjectHero';
import { ProjectOverview } from '@/components/case-study/ProjectOverview';
import { ProjectRole } from '@/components/case-study/ProjectRole';
import { ProjectComplexity } from '@/components/case-study/ProjectComplexity';
import { CapabilityGrid } from '@/components/case-study/CapabilityGrid';
import { FeatureGroupSection } from '@/components/case-study/FeatureGroupSection';
import { Workflow } from '@/components/case-study/Workflow';
import { ScreenshotGallery } from '@/components/case-study/ScreenshotGallery';
import { ProjectConclusion } from '@/components/case-study/ProjectConclusion';

export const metadata: Metadata = {
  title: 'TK Custom Admin — Computer Shop Management & POS Case Study | Or Mengley',
  description:
    'Frontend engineering case study of TK Custom Admin, a computer shop management, POS, multi-warehouse inventory, and accounting web application built with Vue 3 and Golang REST API integration.',
  openGraph: {
    title: 'TK Custom Admin — Computer Shop Management & POS Case Study | Or Mengley',
    description:
      'Vue 3 frontend case study covering multi-warehouse inventory, serialized sales lookup, stock transfers, and role-based retail administration.',
    type: 'article',
    images: [
      {
        url: '/tkcustom/saleui.png',
        width: 1280,
        height: 800,
        alt: 'TK Custom Admin — Sales Management & POS Interface',
      },
    ],
  },
};

export default function TKCustomAdminPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <ProjectHero />
        <ProjectOverview />
        <ProjectRole />
        <ProjectComplexity />
        <CapabilityGrid />
        <FeatureGroupSection />
        <Workflow />
        <ScreenshotGallery />
        <ProjectConclusion />
      </main>
      <Footer />
    </div>
  );
}
