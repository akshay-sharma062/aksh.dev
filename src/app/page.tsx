'use client';
import { useState } from 'react';
import { Loader } from '@/components/Loader';
import { Cursor } from '@/components/Cursor';
import { Navbar } from '@/components/Navbar';
import { ScrollProgress } from '@/components/ScrollProgress';
import { FloatingActions } from '@/components/FloatingActions';
import { Hero } from '@/components/Hero';
import { AboutSection } from '@/components/AboutSection';
import { ProjectShowcase } from '@/components/ProjectShowcase';
import { AutomationSection } from '@/components/AutomationSection';
import { Services } from '@/components/Services';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { ProcessTimeline } from '@/components/ProcessTimeline';
import { ContactForm } from '@/components/ContactForm';
import { Footer } from '@/components/Footer';

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      <Cursor />
      <Navbar />
      <ScrollProgress />
      <FloatingActions />
      <main>
        <Hero />
        <AboutSection />
        <ProjectShowcase />
        <AutomationSection />
        <Services />
        <ExperienceTimeline />
        <ProcessTimeline />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
