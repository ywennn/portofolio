import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsAndCerts from './components/ProjectsAndCerts';
import ExperienceAndFooter from './components/ExperienceAndFooter';
import ProjectDetailModal from './components/ProjectDetailModal';
import ResumeModal from './components/ResumeModal';
import ContactModal from './components/ContactModal';
import AllProjectsModal from './components/AllProjectsModal';
import AllCertsModal from './components/AllCertsModal';

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 350);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          whileHover={{ x: -2, y: -2 }}
          whileTap={{ x: 1, y: 1 }}
          transition={{ duration: 0.15 }}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 bg-[#FFE600] text-[#111111] p-3 border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] font-mono font-black text-xs uppercase flex items-center gap-1.5 hover:bg-[#A3E635] transition-colors"
        >
          <span>↑</span>
          <span className="hidden sm:inline">TOP</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isAllProjectsOpen, setIsAllProjectsOpen] = useState(false);
  const [isAllCertsOpen, setIsAllCertsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F3EE] text-[#111111] flex flex-col font-sans selection:bg-[#FFE600] selection:text-[#111111] relative">
      {/* Sticky Animated Navbar */}
      <Navbar
        onOpenContact={() => setIsContactOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Main Single Page Sections */}
      <main className="flex-1 w-full space-y-2">
        {/* Split Hero Section with Connected Marquee */}
        <Hero
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenContact={() => setIsContactOpen(true)}
        />

        {/* Featured Projects Carousel + Certifications Stack */}
        <ProjectsAndCerts
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenAllProjects={() => setIsAllProjectsOpen(true)}
          onOpenAllCerts={() => setIsAllCertsOpen(true)}
        />

        {/* Experience Timeline + Collaboration Callout + Connected Footer */}
        <ExperienceAndFooter
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenContact={() => setIsContactOpen(true)}
        />
      </main>

      {/* Floating Back to Top Button */}
      <BackToTop />

      {/* ================= MODALS & DETAIL VIEWS ================= */}

      {/* 1. Project Detail Study Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* 2. Full Resume / CV Modal (Printable) */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* 3. Get In Touch / Contact Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      {/* 4. All Projects Archive Modal */}
      <AllProjectsModal
        isOpen={isAllProjectsOpen}
        onClose={() => setIsAllProjectsOpen(false)}
        onSelectProject={(project) => setSelectedProject(project)}
      />

      {/* 5. All Certifications Modal */}
      <AllCertsModal
        isOpen={isAllCertsOpen}
        onClose={() => setIsAllCertsOpen(false)}
      />
    </div>
  );
}
