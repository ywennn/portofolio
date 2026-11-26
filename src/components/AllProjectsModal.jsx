import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '../data/portfolioData';
import { ArrowUpRight } from './Icons';

export default function AllProjectsModal({ isOpen, onClose, onSelectProject }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#111111]/80">
        <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-4xl bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[8px_8px_0px_#111111] z-10 max-h-[92vh] flex flex-col overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b-[3px] border-[#111111] bg-[#FFD6E0]">
            <div>
              <span className="font-mono text-xs font-black uppercase tracking-wider bg-[#111111] text-[#FFE600] px-2 py-0.5">
                PORTFOLIO ARCHIVE
              </span>
              <h2 className="font-black text-xl sm:text-2xl uppercase text-[#111111] mt-1">
                SEMUA PROYEK REKAYASA PERANGKAT LUNAK ({projectsData.length})
              </h2>
            </div>

            <motion.button
              type="button"
              onClick={onClose}
              whileHover={{ x: 1, y: 1 }}
              whileTap={{ x: 3, y: 3 }}
              aria-label="Close modal"
              className="w-9 h-9 bg-[#FFFFFF] border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111] flex items-center justify-center font-mono font-black text-sm text-[#111111] hover:bg-[#FFE600] transition-colors"
            >
              ✕
            </motion.button>
          </div>

          {/* Grid Content */}
          <div className="p-6 sm:p-8 overflow-y-auto neo-scrollbar bg-[#F4F3EE]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {projectsData.map((project) => (
                <div
                  key={project.id}
                  className="bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[10px] font-black bg-[#FFE600] border border-[#111111] px-2 py-0.5 uppercase">
                        {project.category}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#111111]">
                        {project.timeline}
                      </span>
                    </div>

                    {/* Project Image Preview */}
                    <div className="w-full h-36 mb-3 border-[2px] border-[#111111] overflow-hidden bg-[#111111]/5 relative">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>

                    <h3 className="font-black text-xl uppercase text-[#111111] tracking-tight">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-[#111111] font-bold mt-1 text-[#111111]/80">
                      {project.subtitle}
                    </p>

                    <p className="font-mono text-xs text-[#111111] mt-3 leading-relaxed">
                      {project.problem}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] font-bold uppercase bg-[#F4F3EE] border border-[#111111] px-2 py-0.5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t-[2px] border-[#111111]/20 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#111111]">
                      Peran: {project.role}
                    </span>
                    <div className="flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono font-black text-xs uppercase px-2.5 py-1.5 bg-[#FFFFFF] border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-[#FFE600] transition-colors"
                        >
                          <span>WEB 🌐</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      <motion.button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProject(project);
                        }}
                        whileHover={{ x: 1, y: 1 }}
                        whileTap={{ x: 2, y: 2 }}
                        className="inline-flex items-center gap-1.5 font-mono font-black text-xs uppercase px-3 py-1.5 bg-[#A3E635] border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-[#FFE600] transition-colors"
                      >
                        <span>DETAIL</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Bar */}
          <div className="px-6 py-3.5 border-t-[3px] border-[#111111] bg-[#FFFFFF] flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="font-mono font-black text-xs uppercase px-5 py-2.5 bg-[#111111] text-[#FFFFFF] border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:bg-[#FFE600] hover:text-[#111111] transition-colors"
            >
              KEMBALI KE BERANDA
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
