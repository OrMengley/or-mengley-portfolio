import type { Metadata } from 'next';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CarAccessoriesHero } from '@/components/case-study/car-accessories/CarAccessoriesHero';
import { CarAccessoriesOverview } from '@/components/case-study/car-accessories/CarAccessoriesOverview';
import { CarAccessoriesRole } from '@/components/case-study/car-accessories/CarAccessoriesRole';
import { CarAccessoriesComplexity } from '@/components/case-study/car-accessories/CarAccessoriesComplexity';
import { CarAccessoriesFeatures } from '@/components/case-study/car-accessories/CarAccessoriesFeatures';
import { CarAccessoriesWorkflow } from '@/components/case-study/car-accessories/CarAccessoriesWorkflow';
import { CarAccessoriesArchitecture } from '@/components/case-study/car-accessories/CarAccessoriesArchitecture';
import { CarAccessoriesTechStack } from '@/components/case-study/car-accessories/CarAccessoriesTechStack';
import { CarAccessoriesCloudIntegration } from '@/components/case-study/car-accessories/CarAccessoriesCloudIntegration';
import { CarAccessoriesGallery } from '@/components/case-study/car-accessories/CarAccessoriesGallery';
import { CarAccessoriesConclusion } from '@/components/case-study/car-accessories/CarAccessoriesConclusion';

export const metadata: Metadata = {
  title: 'Car Accessories POS — Next.js, Firebase & Cloudinary Case Study | Or Mengley',
  description:
    'Frontend engineering case study of Car Accessories POS, a point-of-sale and stock management web application built with Next.js, Firebase Firestore, Firebase Authentication, and Cloudinary.',
  openGraph: {
    title: 'Car Accessories POS — Next.js, Firebase & Cloudinary Case Study | Or Mengley',
    description:
      'Serverless retail POS and stock management web application built with Next.js, Firebase Firestore, Firebase Authentication, and Cloudinary image hosting.',
    type: 'article',
    images: [
      {
        url: '/car_accessories/sale_ui.png',
        width: 1280,
        height: 800,
        alt: 'Car Accessories POS — Point of Sale Checkout Interface',
      },
    ],
  },
};

export default function CarAccessoriesPosPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <CarAccessoriesHero />
        <CarAccessoriesOverview />
        <CarAccessoriesRole />
        <CarAccessoriesComplexity />
        <CarAccessoriesFeatures />
        <CarAccessoriesWorkflow />
        <CarAccessoriesArchitecture />
        <CarAccessoriesTechStack />
        <CarAccessoriesCloudIntegration />
        <CarAccessoriesGallery />
        <CarAccessoriesConclusion />
      </main>
      <Footer />
    </div>
  );
}
