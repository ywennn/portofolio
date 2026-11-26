import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, GithubIcon } from './Icons';

export default function ProjectDetailModal({ project, onClose }) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#111111]/80">
        {/* Backdrop click to close */}
        <div
          className="fixed inset-0"
          onClick={onClose}
          aria-hidden="true"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-3xl bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[8px_8px_0px_#111111] z-10 max-h-[90vh] flex flex-col overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-5 py-4 border-b-[3px] border-[#111111] bg-[#FFE600]">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-black bg-[#111111] text-[#FFE600] px-2.5 py-1 uppercase shadow-[1.5px_1.5px_0px_#111111]">
                {project.category}
              </span>
              <span className="font-mono text-xs font-bold text-[#111111]">
                {project.timeline}
              </span>
            </div>

            {/* Close Button */}
            <motion.button
              type="button"
              onClick={onClose}
              whileHover={{ x: 1, y: 1 }}
              whileTap={{ x: 3, y: 3 }}
              aria-label="Close modal"
              className="w-9 h-9 bg-[#FFFFFF] border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111] flex items-center justify-center font-mono font-black text-sm text-[#111111] hover:bg-[#FFD6E0] transition-colors"
            >
              ✕
            </motion.button>
          </div>

          {/* Scrollable Content Body */}
          <div className="p-6 sm:p-8 overflow-y-auto neo-scrollbar space-y-6 bg-[#FFFFFF]">
            {/* Title & Subtitle */}
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111]/70">
                CASE STUDY / DETAIL PROYEK
              </span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#111111] tracking-tight mt-1">
                {project.title}
              </h2>
              <p className="font-mono text-sm sm:text-base font-bold text-[#111111] mt-1 text-[#111111]/90">
                {project.subtitle}
              </p>
              <div className="mt-2 inline-block bg-[#F4F3EE] border-[2px] border-[#111111] px-3 py-1 font-mono text-xs font-bold text-[#111111]">
                Peran Utama: <span className="font-black text-[#111111]">{project.role}</span>
              </div>
            </div>

            {/* Documentation Screenshot Window Frame */}
            <div className="bg-[#FFFFFF] border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] overflow-hidden">
              <div className="bg-[#F4F3EE] border-b-[2px] border-[#111111] px-3 py-1.5 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#111111]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFE600] border border-[#111111]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#A3E635] border border-[#111111]"></span>
                </div>
                <span className="font-mono text-[10px] font-bold text-[#111111]">
                  DOKUMENTASI — {project.title}.PNG
                </span>
              </div>
              <div className="bg-[#111111]/5 flex items-center justify-center min-h-[200px] max-h-[340px] overflow-hidden relative">
                <img
                  src={project.image}
                  alt={`Dokumentasi ${project.title}`}
                  className="w-full h-full object-cover max-h-[340px]"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const fallback = e.currentTarget.nextElementSibling;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div style={{ display: 'none' }} className="w-full py-12 flex flex-col items-center justify-center p-6 text-center font-mono">
                  <span className="text-3xl mb-2">📸</span>
                  <span className="text-xs font-black uppercase text-[#111111]">
                    FOTO DOKUMENTASI {project.title}
                  </span>
                  <span className="text-[11px] text-[#111111]/70 mt-1 max-w-sm">
                    Simpan file gambar di folder <code className="bg-[#FFE600] px-1 font-bold text-[#111111]">public{project.image}</code>
                  </span>
                </div>
              </div>
            </div>

            {/* Problem & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#FFF0F3] border-[2.5px] border-[#111111] p-4 shadow-[3px_3px_0px_#111111]">
                <span className="font-mono text-xs font-black text-[#111111] bg-[#FFD6E0] px-2 py-0.5 border border-[#111111] inline-block mb-2">
                  TANTANGAN / MASALAH
                </span>
                <p className="font-mono text-xs sm:text-sm text-[#111111] leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="bg-[#F0FDF4] border-[2.5px] border-[#111111] p-4 shadow-[3px_3px_0px_#111111]">
                <span className="font-mono text-xs font-black text-[#111111] bg-[#A3E635] px-2 py-0.5 border border-[#111111] inline-block mb-2">
                  SOLUSI & IMPLEMENTASI
                </span>
                <p className="font-mono text-xs sm:text-sm text-[#111111] leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Architecture Pipeline Flow Box */}
            <div className="bg-[#111111] text-[#F4F3EE] p-4 sm:p-5 border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111]">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#333333]">
                <span className="font-mono text-xs font-bold text-[#A3E635] uppercase tracking-wider">
                  &gt; ARSITEKTUR &amp; ALIRAN DATA
                </span>
                <span className="font-mono text-[10px] text-[#FFE600] font-bold">
                  HIGH AVAILABILITY
                </span>
              </div>
              <p className="font-mono text-xs sm:text-sm text-[#F4F3EE] leading-relaxed font-semibold">
                {project.architecture}
              </p>
            </div>

            {/* Key Features Checklist */}
            <div>
              <h3 className="font-black text-lg uppercase text-[#111111] mb-3 flex items-center gap-2">
                <span>FITUR UTAMA &amp; KAPABILITAS</span>
                <span className="text-xs font-mono font-bold bg-[#FFE600] border border-[#111111] px-2 py-0.5">
                  {project.keyFeatures.length} POINTS
                </span>
              </h3>
              <div className="space-y-2">
                {project.keyFeatures.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 bg-[#F4F3EE] border-[2px] border-[#111111] p-3 shadow-[2px_2px_0px_#111111]"
                  >
                    <span className="font-black text-sm text-[#111111] bg-[#A3E635] w-6 h-6 flex items-center justify-center border border-[#111111] shrink-0">
                      ✓
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-[#111111] font-medium leading-relaxed">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div>
              <h3 className="font-black text-lg uppercase text-[#111111] mb-2.5">
                TECH STACK DIGUNAKAN
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs font-bold uppercase bg-[#FFE600] text-[#111111] border-[2px] border-[#111111] px-3 py-1 shadow-[2px_2px_0px_#111111]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Impact Statement Box */}
            <div className="bg-[#FFFDF7] border-[2.5px] border-[#111111] p-4 shadow-[3px_3px_0px_#111111]">
              <span className="font-mono text-[10px] font-black uppercase text-[#111111] tracking-widest block mb-1">
                DAMPAK NYATA (REAL WORLD IMPACT)
              </span>
              <p className="font-mono text-sm font-bold text-[#111111]">
                {project.impact}
              </p>
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="px-6 py-4 border-t-[3px] border-[#111111] bg-[#F4F3EE] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono font-black text-xs uppercase px-4 py-2.5 bg-[#A3E635] text-[#111111] border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:bg-[#FFE600] transition-colors"
                >
                  <span>KUNJUNGI WEBSITE 🌐</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}

              {project.apkUrl && (
                <a
                  href={project.apkUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono font-black text-xs uppercase px-4 py-2.5 bg-[#A3E635] text-[#111111] border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:bg-[#FFE600] transition-colors"
                >
                  <span>UNDUH APK ANDROID 📱</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono font-black text-xs uppercase px-4 py-2.5 bg-[#FFFFFF] text-[#111111] border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:bg-[#FFE600] transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GITHUB REPO</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="font-mono font-black text-xs uppercase px-5 py-2.5 bg-[#111111] text-[#FFFFFF] border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:bg-[#FFE600] hover:text-[#111111] transition-colors"
            >
              TUTUP DETAIL
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
