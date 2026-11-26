import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { certificationsData } from '../data/portfolioData';

export default function AllCertsModal({ isOpen, onClose }) {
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
          className="relative w-full max-w-3xl bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[8px_8px_0px_#111111] z-10 max-h-[92vh] flex flex-col overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b-[3px] border-[#111111] bg-[#A3E635]">
            <div>
              <span className="font-mono text-xs font-black uppercase tracking-wider bg-[#111111] text-[#A3E635] px-2 py-0.5">
                CREDENTIALS
              </span>
              <h2 className="font-black text-xl sm:text-2xl uppercase text-[#111111] mt-1">
                DAFTAR SERTIFIKASI &amp; PELATIHAN ({certificationsData.length})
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

          {/* List Content */}
          <div className="p-6 sm:p-8 overflow-y-auto neo-scrollbar bg-[#F4F3EE] space-y-4">
            {certificationsData.map((cert) => (
              <div
                key={cert.id}
                className="bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[3.5px_3.5px_0px_#111111] p-5 flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111]/70">
                      {cert.issuer} · ID: {cert.certId}
                    </span>
                    <h3 className="font-black text-lg uppercase text-[#111111]">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-xs font-bold text-[#111111]/90">
                      {cert.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-black bg-[#FFE600] border-[2px] border-[#111111] px-2.5 py-1 shadow-[1.5px_1.5px_0px_#111111] shrink-0">
                    {cert.year}
                  </span>
                </div>

                <p className="font-mono text-xs text-[#111111] mt-1 leading-relaxed bg-[#F4F3EE] p-3 border border-[#111111]/40">
                  {cert.description}
                </p>

                <div className="mt-3 pt-2 border-t border-[#111111]/20 flex items-center justify-between font-mono text-[11px] font-bold">
                  <span className="text-[#111111] flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#A3E635] border border-[#111111]"></span>
                    Status: Verified Document (PDF)
                  </span>
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => {
                      fetch(cert.pdfUrl, { method: 'HEAD' })
                        .then((res) => {
                          if (!res.ok) {
                            alert(`File PDF "${cert.title}" belum diletakkan di folder public/certificates/. Letakkan file PDF Anda untuk membukanya secara langsung.`);
                          }
                        })
                        .catch(() => {});
                    }}
                    className="inline-flex items-center gap-1.5 bg-[#111111] text-[#FFFFFF] px-3 py-1 font-mono font-black text-xs uppercase hover:bg-[#FFE600] hover:text-[#111111] transition-colors shadow-[2px_2px_0px_#111111]"
                  >
                    <span>BUKA PDF 📄</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Bar */}
          <div className="px-6 py-3.5 border-t-[3px] border-[#111111] bg-[#FFFFFF] flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="font-mono font-black text-xs uppercase px-5 py-2.5 bg-[#111111] text-[#FFFFFF] border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:bg-[#FFE600] hover:text-[#111111] transition-colors"
            >
              TUTUP
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
