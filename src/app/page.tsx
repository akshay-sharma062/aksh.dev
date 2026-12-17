'use client';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { Loader } from '@/components/Loader';
import { MatrixRainBg } from '@/components/MatrixRainBg';
import { Cursor } from '@/components/Cursor';
import { Navbar } from '@/components/Navbar';
import { ScrollProgress } from '@/components/ScrollProgress';
import { FloatingActions } from '@/components/FloatingActions';
import { Hero } from '@/components/Hero';
import { ProjectShowcase } from '@/components/ProjectShowcase';
import { Services } from '@/components/Services';
import { AutomationSection } from '@/components/AutomationSection';
import { AboutSection } from '@/components/AboutSection';
import { ContactForm } from '@/components/ContactForm';
import { Footer } from '@/components/Footer';

const KineticCoreStage = dynamic(
  () => import('@/components/KineticCoreStage').then((m) => m.KineticCoreStage),
  { ssr: false }
);

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      <MatrixRainBg />
      <KineticCoreStage />
      <Cursor />
      <Navbar />
      <ScrollProgress />
      <FloatingActions />
      <main style={{ position: 'relative', zIndex: 2 }}>
        <Hero />
        <ProjectShowcase />
        <Services />
        <AutomationSection />
        <AboutSection />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
