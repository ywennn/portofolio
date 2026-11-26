import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from './Icons';
import { projectsData, certificationsData } from '../data/portfolioData';

export default function ProjectsAndCerts({ onSelectProject, onOpenAllProjects, onOpenAllCerts }) {
  const [currentProject, setCurrentProject] = useState(0);
  const [direction, setDirection] = useState(1);

  // Visual representations for the carousel
  const projectVisuals = {
    cardiocare: (
      <div className="w-full h-full bg-[#FFF0F3] border-[3px] border-[#111111] p-6 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between z-10">
          <span className="font-mono text-xs font-black bg-[#111111] text-[#A3E635] px-2.5 py-1">
            SYSTEM: OPERATIONAL
          </span>
          <span className="font-mono text-xs font-bold bg-[#FFFFFF] border-[2px] border-[#111111] px-2 py-0.5 shadow-[2px_2px_0px_#111111]">
            AWS EC2 DEPLOYED
          </span>
        </div>

        <div className="flex flex-col items-center justify-center my-4 z-10">
          <div className="w-20 h-20 bg-[#FFE600] border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] flex items-center justify-center text-4xl mb-3">
            ❤️
          </div>
          <div className="font-black text-2xl sm:text-3xl text-[#111111] tracking-tight uppercase">
            HEART PULSE MONITOR
          </div>
          <div className="font-mono text-xs text-[#111111] font-bold mt-1 bg-[#FFFFFF] px-3 py-1 border-[2px] border-[#111111]">
            BPM: 74 · RISK LEVEL: LOW (98.2% AI CONFIDENCE)
          </div>
        </div>

        <div className="flex justify-between items-center z-10 font-mono text-[11px] font-bold border-t-[2px] border-[#111111] pt-3">
          <span>RABBITMQ + REDIS CACHED</span>
          <span>REST API v2</span>
        </div>
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none"></div>
      </div>
    ),
    'portal-fmikom': (
      <div className="w-full h-full bg-[#F0FDF4] border-[3px] border-[#111111] p-6 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between z-10">
          <span className="font-mono text-xs font-black bg-[#111111] text-[#FFE600] px-2.5 py-1">
            CAMPUS VPS HOSTED
          </span>
          <span className="font-mono text-xs font-bold bg-[#FFFFFF] border-[2px] border-[#111111] px-2 py-0.5 shadow-[2px_2px_0px_#111111]">
            MODULAR MONOLITH
          </span>
        </div>

        <div className="flex flex-col items-center justify-center my-4 z-10">
          <div className="w-20 h-20 bg-[#A3E635] border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] flex items-center justify-center text-4xl mb-3">
            🎓
          </div>
          <div className="font-black text-2xl sm:text-3xl text-[#111111] tracking-tight uppercase">
            ALUMNI TRACER ENGINE
          </div>
          <div className="font-mono text-xs text-[#111111] font-bold mt-1 bg-[#FFFFFF] px-3 py-1 border-[2px] border-[#111111]">
            5 FITUR INTEGRASI: ABSENSI, PKL &amp; TRACER
          </div>
        </div>

        <div className="flex justify-between items-center z-10 font-mono text-[11px] font-bold border-t-[2px] border-[#111111] pt-3">
          <span>LIVE DATA DISPATCH</span>
          <span>UNUGHA CILACAP</span>
        </div>
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none"></div>
      </div>
    ),
    'scarlet-phantom': (
      <div className="w-full h-full bg-[#FFFBEB] border-[3px] border-[#111111] p-6 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between z-10">
          <span className="font-mono text-xs font-black bg-[#111111] text-[#FFFFFF] px-2.5 py-1">
            OFFLINE-FIRST
          </span>
          <span className="font-mono text-xs font-bold bg-[#FFFFFF] border-[2px] border-[#111111] px-2 py-0.5 shadow-[2px_2px_0px_#111111]">
            SQLITE + POSTGRES
          </span>
        </div>

        <div className="flex flex-col items-center justify-center my-4 z-10">
          <div className="w-20 h-20 bg-[#FFE600] border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] flex items-center justify-center text-4xl mb-3">
            📰
          </div>
          <div className="font-black text-2xl sm:text-3xl text-[#111111] tracking-tight uppercase">
            READER &amp; PUBLISHER
          </div>
          <div className="font-mono text-xs text-[#111111] font-bold mt-1 bg-[#FFFFFF] px-3 py-1 border-[2px] border-[#111111]">
            DISTRACTION-FREE TYPOGRAPHY
          </div>
        </div>

        <div className="flex justify-between items-center z-10 font-mono text-[11px] font-bold border-t-[2px] border-[#111111] pt-3">
          <span>SYNC PROTOCOL</span>
          <span>FAST LOCAL CACHE</span>
        </div>
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none"></div>
      </div>
    ),
    photobooth: (
      <div className="w-full h-full bg-[#ECFDF5] border-[3px] border-[#111111] p-6 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between z-10">
          <span className="font-mono text-xs font-black bg-[#111111] text-[#A3E635] px-2.5 py-1">
            USB HARDWARE I/O
          </span>
          <span className="font-mono text-xs font-bold bg-[#FFFFFF] border-[2px] border-[#111111] px-2 py-0.5 shadow-[2px_2px_0px_#111111]">
            NATIVE MODULE
          </span>
        </div>

        <div className="flex flex-col items-center justify-center my-4 z-10">
          <div className="w-20 h-20 bg-[#A3E635] border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] flex items-center justify-center text-4xl mb-3">
            📸
          </div>
          <div className="font-black text-2xl sm:text-3xl text-[#111111] tracking-tight uppercase">
            PHOTOBOOTH KIOSK
          </div>
          <div className="font-mono text-xs text-[#111111] font-bold mt-1 bg-[#FFFFFF] px-3 py-1 border-[2px] border-[#111111]">
            INSTANT TRIGGER &amp; STRIP PRINT
          </div>
        </div>

        <div className="flex justify-between items-center z-10 font-mono text-[11px] font-bold border-t-[2px] border-[#111111] pt-3">
          <span>EVENT AUTOMATION</span>
          <span>CUSTOM USB DRIVER</span>
        </div>
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none"></div>
      </div>
    ),
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentProject((prev) => (prev + 1) % projectsData.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentProject((prev) => (prev - 1 + projectsData.length) % projectsData.length);
  };

  // Keyboard navigation support for carousel
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      // Only fire if not typing inside an input or textarea
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const project = projectsData[currentProject];

  return (
    <section id="proyek" className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 scroll-mt-20">
      {/* Outer Combined Split Container */}
      <div className="bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[6px_6px_0px_#111111] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          
          {/* ================= LEFT COLUMN: FEATURED PROJECTS (CAROUSEL) ================= */}
          <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-[#111111]">
            
            {/* Header row: Title + Buttons */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight uppercase text-[#111111]">
                    FEATURED PROJECTS
                  </h2>
                </div>

                {/* Controls: Prev/Next Buttons */}
                <div className="flex items-center gap-3">
                  <motion.button
                    type="button"
                    onClick={onOpenAllProjects}
                    whileHover={{ x: 1, y: 1 }}
                    whileTap={{ x: 2, y: 2 }}
                    className="hidden sm:inline-flex items-center gap-1.5 font-mono font-bold text-xs uppercase px-3 py-1.5 bg-[#FFFFFF] border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-[#FFE600] transition-colors"
                  >
                    <span>SEMUA PROYEK</span>
                    <span>→</span>
                  </motion.button>

                  <div className="flex items-center gap-2">
                    <motion.button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous Project"
                      whileHover={{ x: -1, y: -1 }}
                      whileTap={{ x: 2, y: 2 }}
                      className="w-10 h-10 bg-[#FFD6E0] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:shadow-[1px_1px_0px_#111111] flex items-center justify-center font-black text-sm text-[#111111] transition-all"
                    >
                      &lt;
                    </motion.button>
                    <motion.button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next Project"
                      whileHover={{ x: 1, y: 1 }}
                      whileTap={{ x: 2, y: 2 }}
                      className="w-10 h-10 bg-[#FFD6E0] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:shadow-[1px_1px_0px_#111111] flex items-center justify-center font-black text-sm text-[#111111] transition-all"
                    >
                      &gt;
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Animated Carousel Card */}
              <div className="relative min-h-[460px] sm:min-h-[480px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, x: direction > 0 ? 30 : -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction > 0 ? -30 : 30 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[5px_5px_0px_#111111] overflow-hidden"
                  >
                    {/* Visual Matting Frame with Real Screenshot Support */}
                    <div className="p-3 sm:p-4 bg-[#FFD6E0] border-b-[3px] border-[#111111]">
                      <div className="w-full h-56 sm:h-64 overflow-hidden relative border-[3px] border-[#111111] bg-[#111111]/5">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover object-top"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const fb = e.currentTarget.nextElementSibling;
                            if (fb) fb.style.display = 'block';
                          }}
                        />
                        <div style={{ display: 'none' }} className="w-full h-full">
                          {projectVisuals[project.id]}
                        </div>
                        <div className="absolute top-2 left-2 bg-[#111111] text-[#FFFFFF] font-mono text-[10px] font-bold px-2 py-0.5 border border-[#FFFFFF] shadow-[1.5px_1.5px_0px_#111111]">
                          DOKUMENTASI
                        </div>
                      </div>
                    </div>

                    {/* Card Content Details */}
                    <div className="p-5 sm:p-6 bg-[#FFFFFF]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs font-black bg-[#FFE600] border-[2px] border-[#111111] px-2.5 py-0.5 shadow-[1.5px_1.5px_0px_#111111] uppercase">
                          {project.category}
                        </span>
                        <span className="font-mono text-xs font-bold text-[#111111]">
                          Peran: {project.role}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#111111] tracking-tight">
                        {project.title}
                      </h3>
                      
                      <p className="font-mono text-xs sm:text-sm text-[#111111] font-medium mt-2 mb-4 leading-relaxed">
                        {project.problem}
                      </p>

                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-2 mb-5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] font-bold uppercase bg-[#F4F3EE] text-[#111111] border-[2px] border-[#111111] px-2.5 py-1 shadow-[2px_2px_0px_#111111]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons: Opens Detail Modal + Live Link */}
                      <div className="flex flex-wrap items-center gap-3">
                        <motion.button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          whileHover={{ x: 2, y: 2 }}
                          whileTap={{ x: 4, y: 4 }}
                          transition={{ duration: 0.12 }}
                          className="inline-flex items-center gap-2 font-mono font-black text-xs sm:text-sm uppercase tracking-wider bg-[#111111] text-[#FFFFFF] px-4 py-2.5 border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#FFE600] hover:bg-[#FFE600] hover:text-[#111111] active:shadow-none transition-all"
                        >
                          <span>DETAIL PROYEK</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </motion.button>

                        {project.liveUrl && (
                          <motion.a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            whileHover={{ x: 2, y: 2 }}
                            whileTap={{ x: 4, y: 4 }}
                            transition={{ duration: 0.12 }}
                            className="inline-flex items-center gap-2 font-mono font-black text-xs sm:text-sm uppercase tracking-wider bg-[#A3E635] text-[#111111] px-4 py-2.5 border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:bg-[#FFE600] active:shadow-none transition-all"
                          >
                            <span>LIVE DEMO 🌐</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </motion.a>
                        )}

                        {project.apkUrl && (
                          <motion.a
                            href={project.apkUrl}
                            target="_blank"
                            rel="noreferrer"
                            whileHover={{ x: 2, y: 2 }}
                            whileTap={{ x: 4, y: 4 }}
                            transition={{ duration: 0.12 }}
                            className="inline-flex items-center gap-2 font-mono font-black text-xs sm:text-sm uppercase tracking-wider bg-[#A3E635] text-[#111111] px-4 py-2.5 border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:bg-[#FFE600] active:shadow-none transition-all"
                          >
                            <span>UNDUH APK 📱</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </motion.a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center justify-center gap-2.5 pt-6">
              {projectsData.map((p, index) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setDirection(index > currentProject ? 1 : -1);
                    setCurrentProject(index);
                  }}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-3 transition-all duration-150 border-[2px] border-[#111111] ${
                    index === currentProject
                      ? 'w-8 bg-[#111111] shadow-[1px_1px_0px_#111111]'
                      : 'w-3 bg-[#FFFFFF] hover:bg-[#FFE600]'
                  }`}
                />
              ))}
            </div>
          </div>


          {/* ================= RIGHT COLUMN: CERTIFICATIONS (SCROLLABLE) ================= */}
          <div className="lg:col-span-4 bg-[#A3E635] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b-[3px] border-[#111111]">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black uppercase text-[#111111] tracking-tight">
                    CERTIFICATIONS
                  </h2>
                 
                </div>
                <span className="font-mono text-xs font-bold bg-[#111111] text-[#A3E635] px-2 py-0.5">
                  VERIFIED
                </span>
              </div>

              {/* Scrollable Stack of Certification Cards */}
              <div className="max-h-[440px] sm:max-h-[470px] overflow-y-auto neo-scrollbar pr-2 space-y-3.5">
                {certificationsData.map((cert) => (
                  <motion.div
                    key={cert.id}
                    whileHover={{ x: 2, y: 2 }}
                    transition={{ duration: 0.12 }}
                    className="bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] p-4 sm:p-4.5 flex flex-col justify-between hover:shadow-[2px_2px_0px_#111111] transition-shadow"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111]/70">
                          {cert.issuer} · {cert.certId}
                        </span>
                        <h4 className="font-black text-sm sm:text-base uppercase text-[#111111] leading-tight mt-0.5">
                          {cert.title}
                        </h4>
                      </div>
                      <span className="font-mono text-[11px] font-black bg-[#FFE600] border-[2px] border-[#111111] px-2 py-0.5 shadow-[1.5px_1.5px_0px_#111111]">
                        {cert.year}
                      </span>
                    </div>

                    <div className="mt-2.5 pt-2 border-t-[2px] border-[#111111]/20 flex items-center justify-between font-mono text-[11px] font-bold">
                      <span className="text-[#111111]/90">{cert.subtitle}</span>
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => {
                          // Allow native open, or show friendly alert if pdf not yet dropped in folder
                          fetch(cert.pdfUrl, { method: 'HEAD' })
                            .then((res) => {
                              if (!res.ok) {
                                alert(`File PDF "${cert.title}" belum diletakkan di folder public/certificates/. Letakkan file PDF Anda untuk membukanya secara langsung.`);
                              }
                            })
                            .catch(() => {});
                        }}
                        className="inline-flex items-center gap-1 bg-[#111111] text-[#FFFFFF] px-2 py-0.5 text-[10px] hover:bg-[#FFE600] hover:text-[#111111] transition-colors"
                      >
                        <span>PDF 📄</span>
                        <span>↗</span>
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Bottom Button: View All Certifications Modal */}
            <div className="pt-4 mt-2">
              <motion.button
                type="button"
                onClick={onOpenAllCerts}
                whileHover={{ x: 2, y: 2 }}
                whileTap={{ x: 4, y: 4 }}
                transition={{ duration: 0.12 }}
                className="w-full inline-flex items-center justify-between font-mono font-black text-xs sm:text-sm uppercase tracking-wider bg-[#FFFFFF] text-[#111111] px-5 py-3 border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] hover:bg-[#FFE600] hover:shadow-[2px_2px_0px_#111111] active:shadow-none transition-all"
              >
                <span>VIEW ALL CERTIFICATIONS</span>
                <span className="text-base font-black">→</span>
              </motion.button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
