import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, InstagramIcon, MailIcon } from './Icons';

export default function ContactModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setSubmitted(false);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    // Construct mailto link as instant fallback and show success state
    const mailto = `mailto:${personalInfo.email}?subject=Pesan%20dari%20${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}%0A%0AEmail%20Pengirim:%20${encodeURIComponent(formData.email)}`;
    window.open(mailto, '_blank');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#111111]/80">
        <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-xl bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[8px_8px_0px_#111111] z-10 max-h-[92vh] flex flex-col overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b-[3px] border-[#111111] bg-[#FFE600]">
            <div>
              <span className="font-mono text-xs font-black uppercase tracking-wider bg-[#111111] text-[#FFE600] px-2 py-0.5">
                GET IN TOUCH
              </span>
              <h2 className="font-black text-xl sm:text-2xl uppercase text-[#111111] mt-1">
                HUBUNGI SAYA
              </h2>
            </div>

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

          {/* Content Body */}
          <div className="p-6 sm:p-8 overflow-y-auto neo-scrollbar space-y-6 bg-[#FFFFFF]">
            {/* Quick Copy Email Box */}
            <div className="bg-[#F4F3EE] border-[2.5px] border-[#111111] p-4 shadow-[3px_3px_0px_#111111] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] font-black uppercase text-[#111111] tracking-wider block">
                  EMAIL LANGSUNG:
                </span>
                <span className="font-mono text-xs sm:text-sm font-bold text-[#111111] break-all">
                  {personalInfo.email}
                </span>
              </div>
              <motion.button
                type="button"
                onClick={handleCopyEmail}
                whileHover={{ x: 1, y: 1 }}
                whileTap={{ x: 2, y: 2 }}
                className={`font-mono font-black text-xs uppercase px-3.5 py-2 border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111] shrink-0 transition-colors ${
                  copied ? 'bg-[#A3E635] text-[#111111]' : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#FFE600]'
                }`}
              >
                {copied ? 'TERSALIN! ✓' : 'SALIN EMAIL'}
              </motion.button>
            </div>

            {/* Direct Message Form */}
            {submitted ? (
              <div className="bg-[#F0FDF4] border-[2.5px] border-[#111111] p-6 text-center shadow-[3px_3px_0px_#111111]">
                <div className="text-3xl mb-2">🎉</div>
                <h3 className="font-black text-xl uppercase text-[#111111]">
                  PESAN TELAH DISIAPKAN!
                </h3>
                <p className="font-mono text-xs text-[#111111] mt-2">
                  Klien email Anda telah terbuka. Jika tidak terbuka otomatis, silakan kirim langsung ke <b>{personalInfo.email}</b>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 font-mono font-black text-xs uppercase px-4 py-2 bg-[#FFE600] border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111]"
                >
                  KIRIM PESAN LAIN
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-mono text-xs font-black uppercase text-[#111111] mb-1">
                    NAMA LENGKAP *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="cth. Hendra Wijaya"
                    className="w-full bg-[#FFFFFF] border-[2.5px] border-[#111111] shadow-[2px_2px_0px_#111111] p-2.5 font-mono text-xs text-[#111111] focus:outline-none focus:bg-[#FFFDF7]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs font-black uppercase text-[#111111] mb-1">
                    EMAIL ANDA *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="nama@perusahaan.com"
                    className="w-full bg-[#FFFFFF] border-[2.5px] border-[#111111] shadow-[2px_2px_0px_#111111] p-2.5 font-mono text-xs text-[#111111] focus:outline-none focus:bg-[#FFFDF7]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs font-black uppercase text-[#111111] mb-1">
                    PESAN / KEPERLUAN *
                  </label>
                  <textarea
                    required
                    rows="3"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Halo Robit, kami tertarik berdiskusi mengenai peluang magang / project..."
                    className="w-full bg-[#FFFFFF] border-[2.5px] border-[#111111] shadow-[2px_2px_0px_#111111] p-2.5 font-mono text-xs text-[#111111] focus:outline-none focus:bg-[#FFFDF7]"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ x: 2, y: 2 }}
                  whileTap={{ x: 4, y: 4 }}
                  className="w-full font-mono font-black text-xs sm:text-sm uppercase tracking-wider bg-[#A3E635] text-[#111111] py-3 border-[2.5px] border-[#111111] shadow-[3.5px_3.5px_0px_#111111] hover:shadow-[1.5px_1.5px_0px_#111111] transition-shadow"
                >
                  KIRIM PESAN SEKARANG →
                </motion.button>
              </form>
            )}

            {/* Social Channels Strip */}
            <div className="pt-4 border-t-[2px] border-[#111111]/20">
              <span className="font-mono text-[10px] font-black uppercase text-[#111111] block mb-2.5">
                ATAU TEMUKAN SAYA DI PLATFORM LAIN:
              </span>
              <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 p-2 bg-[#FFFFFF] border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-[#FFE600] transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span className="font-bold">GitHub</span>
                </a>
                <a
                  href={personalInfo.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 p-2 bg-[#FFFFFF] border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-[#FFE600] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span className="font-bold">Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
