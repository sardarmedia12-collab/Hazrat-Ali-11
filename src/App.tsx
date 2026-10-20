import React, { useState } from 'react';
import { FloatingCubes } from './components/FloatingCubes';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutCard } from './components/AboutCard';
import { FeaturedProjectsCard } from './components/FeaturedProjectsCard';
import { TechnicalSkillsBadges } from './components/TechnicalSkillsBadges';
import { ServicesMiniCards } from './components/ServicesMiniCards';
import { TechStackRightCard } from './components/TechStackRightCard';
import { ServicesRightCard } from './components/ServicesRightCard';
import { WorkProcessCard } from './components/WorkProcessCard';
import { TestimonialsCard } from './components/TestimonialsCard';
import { CtaCard } from './components/CtaCard';
import { Footer } from './components/Footer';
import { VoiceAgentModal } from './components/VoiceAgentModal';
import { RoiCalculatorModal } from './components/RoiCalculatorModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { Project } from './types/portfolio';
import { PERSONAL_INFO } from './data/portfolioData';

export default function App() {
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [roiModalOpen, setRoiModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleStartConsultation = () => {
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=AI%20Automation%20%26%20Web%20Consultation%20Inquiry`;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 relative selection:bg-blue-600/15 selection:text-blue-900 font-sans">
      {/* 3D Floating Glass Cubes and Ambient Glowing Cyber Backdrop */}
      <FloatingCubes />

      {/* Main Top Navigation */}
      <Navbar
        onOpenVoiceModal={() => setVoiceModalOpen(true)}
        onOpenRoiModal={() => setRoiModalOpen(true)}
      />

      <main className="relative z-10">
        {/* Hero Section matching luxury agency aesthetic */}
        <HeroSection
          onOpenVoiceModal={() => setVoiceModalOpen(true)}
          onOpenRoiModal={() => setRoiModalOpen(true)}
        />

        {/* Dual-Column Glassmorphism Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-6 space-y-6">
              {/* About Me Card */}
              <AboutCard onOpenRoiModal={() => setRoiModalOpen(true)} />

              {/* Featured Projects Card with Carousel & 3D Prism visual */}
              <FeaturedProjectsCard
                onSelectProject={(project) => setSelectedProject(project)}
                onOpenVoiceModal={() => setVoiceModalOpen(true)}
              />

              {/* Technical Skills Badges (Hexagonal & Faceted Glass Badges) */}
              <TechnicalSkillsBadges />

              {/* Services Mini Cards (3 square cards side-by-side) */}
              <ServicesMiniCards />
            </div>

            {/* RIGHT COLUMN */}
            <div className="lg:col-span-6 space-y-6">
              {/* Technical Skills (Category & tool blocks matching top-right) */}
              <TechStackRightCard />

              {/* Services Detailed Cards (3 cards matching middle-right) */}
              <ServicesRightCard onOpenVoiceModal={() => setVoiceModalOpen(true)} />

              {/* Work Process (01 to 05 connected timeline) */}
              <WorkProcessCard />

              {/* Testimonials Card (3 client reviews) */}
              <TestimonialsCard />

              {/* Bottom CTA Card: "MORE TO COLLABORATE" connecting naturally */}
              <CtaCard onOpenRoiModal={() => setRoiModalOpen(true)} />
            </div>
          </div>
        </div>
      </main>

      {/* Footer in Luxury White Theme */}
      <Footer />

      {/* Interactive Modals */}
      <VoiceAgentModal
        isOpen={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
      />

      <RoiCalculatorModal
        isOpen={roiModalOpen}
        onClose={() => setRoiModalOpen(false)}
        onNavigateContact={handleStartConsultation}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenVoiceModal={() => setVoiceModalOpen(true)}
      />
    </div>
  );
}
