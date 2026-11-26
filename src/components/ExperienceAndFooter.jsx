import React from 'react';
import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon, InstagramIcon, MailIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function ExperienceAndFooter({ onOpenResume, onOpenContact }) {
  const experiences = [
    {
      role: 'KETUA (GUBERNUR)',
      organization: 'BEM FAKULTAS FMIKOM',
      period: '2026 - SEKARANG',
      description:
        'Memimpin struktur eksekutif fakultas. Bertanggung jawab atas arah strategis 4 departemen kerja, advokasi kebijakan kemahasiswaan dengan pimpinan dekanat, serta inisiasi kolaborasi proyek teknologi antar-organisasi kampus.',
    },
    {
      role: 'FULLSTACK DEVELOPER',
      organization: 'CODINGCAMP 2026 (DICODING x DBS)',
      period: '2026',
      description:
        'Mengembangkan platform CardioCare dalam tim multidisiplin (AI, Data Science, Fullstack). Mengintegrasikan antarmuka React dengan backend Express.js, task queue RabbitMQ, in-memory cache Redis, dan model AI di cloud AWS EC2.',
    },
    {
      role: 'WAKIL KETUA',
      organization: 'HIMA INFORMATIKA UNUGHA',
      period: '2025',
      description:
        'Mengelola tata kelola internal himpunan, menginisiasi workshop coding dan web development intensif bagi mahasiswa, serta memimpin koordinasi operasional divisi kepengurusan.',
    },
    {
      role: 'FULLSTACK RESEARCH DEVELOPER',
      organization: 'PENELITIAN DOSEN FMIKOM',
      period: '2025 - 2026',
      description:
        'Meriset dan membangun sistem pelacakan lulusan pada Portal FMIKOM berbasis pola Modular Monolith (Laravel, Inertia.js, Vue, MySQL) untuk mendukung pemetaan karir alumni dan akreditasi fakultas.',
    },
    {
      role: 'MOBILE & HARDWARE DEVELOPER',
      organization: 'PROYEK KLIEN PHOTOBOOTH',
      period: '2025',
      description:
        'Mengembangkan sistem kiosk photobooth event interaktif dengan integrasi kontrol hardware kamera dan printer thermal via protokol USB Host menggunakan Android Native Module.',
    },
  ];

  const socialLinks = [
    { name: 'GitHub', href: personalInfo.github, icon: <GithubIcon className="w-4 h-4" /> },
    { name: 'LinkedIn', href: '#', onClick: onOpenContact, icon: <LinkedinIcon className="w-4 h-4" /> },
    { name: 'Instagram', href: personalInfo.instagram, icon: <InstagramIcon className="w-4 h-4" /> },
    { name: 'Email', href: `mailto:${personalInfo.email}`, onClick: onOpenContact, icon: <MailIcon className="w-4 h-4" /> },
  ];

  return (
    <section id="pengalaman" className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-4 pb-12 scroll-mt-20">
      {/* Outer Connected Box */}
      <div className="bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[6px_6px_0px_#111111] overflow-hidden">
        
        {/* ================= MAIN CONTENT ROW (3-COLUMN SPLIT) ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b-[3px] border-[#111111]">
          
          {/* 1. LEFT ACCENT SIDEBAR (EXPERIENCE BADGE) */}
          <div className="lg:col-span-3 xl:col-span-2 bg-[#FFD6E0] p-5 sm:p-6 lg:p-5 xl:p-6 flex flex-row lg:flex-col items-center lg:items-start justify-between border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-[#111111]">
            <div className="w-full">
              <span className="font-mono text-[11px] font-black uppercase tracking-widest text-[#111111] block mb-1">
                SECTION
              </span>
              <h3 className="font-black text-xl sm:text-2xl lg:text-xl xl:text-2xl tracking-normal uppercase text-[#111111] leading-tight break-normal">
                EXPERIENCE
              </h3>
            </div>
            <span className="font-black text-2xl lg:text-3xl text-[#111111] lg:mt-6 shrink-0">
              →
            </span>
          </div>

          {/* 2. CENTER COLUMN: EXPERIENCE TIMELINE (SCROLLABLE) */}
          <div className="lg:col-span-5 xl:col-span-6 p-6 sm:p-8 lg:p-8 xl:p-10 bg-[#FFFFFF] border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-[#111111] flex flex-col justify-between">
            <div>
              {/* Scroll Indicator Subheader */}
              <div className="flex items-center justify-between pb-3 mb-5 border-b-[2px] border-[#111111]/20">
                <span className="font-mono text-xs font-black uppercase tracking-wider text-[#111111]">
                  TIMELINE &amp; ORGANISASI
                </span>
               
              </div>

              {/* Scrollable Timeline Box with Neobrutalist Scrollbar */}
              <div className="max-h-[380px] sm:max-h-[420px] overflow-y-auto neo-scrollbar pr-3">
                <div className="relative pl-6 sm:pl-8 space-y-7 pb-2">
                  {/* Vertical connecting line */}
                  <div className="absolute top-2 bottom-4 left-2 sm:left-2.5 w-[3px] bg-[#111111]"></div>

                  {experiences.map((exp, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08, duration: 0.18 }}
                      className="relative group"
                    >
                      {/* Timeline Solid Bullet Node */}
                      <div className="absolute -left-6 sm:-left-8 top-1.5 w-4 h-4 bg-[#111111] border-[2px] border-[#FFFFFF] rounded-full group-hover:scale-125 transition-transform duration-150"></div>

                      {/* Header: Role & Organization */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                        <h4 className="font-black text-sm sm:text-base uppercase text-[#111111] tracking-tight">
                          {exp.role} <span className="text-[#111111]/40">•</span>{' '}
                          <span className="text-[#111111]">{exp.organization}</span>
                        </h4>
                        <span className="font-mono text-[11px] font-bold text-[#111111] bg-[#FFE600] px-2 py-0.5 border border-[#111111] w-fit shadow-[1px_1px_0px_#111111] shrink-0">
                          {exp.period}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="font-mono text-xs text-[#111111] font-medium leading-relaxed mt-1">
                        {exp.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Button: View Full Resume Modal */}
            <div className="pt-5 mt-4 border-t-[2px] border-[#111111]/20">
              <motion.button
                type="button"
                onClick={onOpenResume}
                whileHover={{ x: 2, y: 2 }}
                whileTap={{ x: 4, y: 4 }}
                transition={{ duration: 0.12 }}
                className="inline-flex items-center gap-2 font-mono font-black text-xs sm:text-sm uppercase tracking-wider bg-[#FFFFFF] text-[#111111] px-5 py-2.5 border-[2.5px] border-[#111111] shadow-[3.5px_3.5px_0px_#111111] hover:bg-[#FFE600] hover:shadow-[1.5px_1.5px_0px_#111111] active:shadow-none transition-colors"
              >
                <span>VIEW FULL RESUME</span>
                <span className="font-black">→</span>
              </motion.button>
            </div>
          </div>

          {/* 3. RIGHT COLUMN: CTA CALLOUT BOX */}
          <div className="lg:col-span-4 bg-[#6366F1] p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden text-white bg-grid-pattern">
            {/* Top Text Content */}
            <div className="relative z-10">
              <span className="inline-block font-mono text-[10px] font-black uppercase tracking-widest bg-[#111111] text-[#FFE600] px-2.5 py-1 border border-white mb-4 shadow-[2px_2px_0px_#111111]">
                OPEN FOR COLLABORATION
              </span>
              <h3 className="font-black text-3xl sm:text-4xl lg:text-[40px] uppercase tracking-tight leading-[0.95] text-white">
                LET'S BUILD <br />
                SOMETHING <br />
                AMAZING <br />
                TOGETHER.
              </h3>
            </div>

            {/* Bottom CTA Button + Brutalist Star Badge */}
            <div className="relative z-10 pt-8 flex items-center justify-between">
              <motion.button
                type="button"
                onClick={onOpenContact}
                whileHover={{ x: 2, y: 2 }}
                whileTap={{ x: 4, y: 4 }}
                transition={{ duration: 0.12 }}
                className="inline-flex items-center gap-2 font-mono font-black text-xs sm:text-sm uppercase tracking-wider bg-[#FFFFFF] text-[#111111] px-5 py-3.5 border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] hover:bg-[#FFE600] hover:shadow-[1px_1px_0px_#111111] active:shadow-none transition-all"
              >
                <span>GET IN TOUCH</span>
                <span className="font-black">→</span>
              </motion.button>

              {/* Neobrutalist Star Sticker */}
              <div className="relative">
                <div className="w-12 h-12 bg-[#FFD6E0] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] rotate-12 flex items-center justify-center text-xl text-[#111111]">
                  ✦
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* ================= CONNECTED BOTTOM FOOTER BAR ================= */}
        <footer id="kontak" className="bg-[#FFFFFF] flex flex-col md:flex-row items-stretch justify-between scroll-mt-20">
          {/* Left Block: Brand Stamp */}
          <div className="bg-[#A3E635] border-b-[3px] md:border-b-0 md:border-r-[3px] border-[#111111] px-5 py-3 flex items-center shrink-0">
            <span className="font-mono font-black text-xs sm:text-sm uppercase tracking-tight text-[#111111]">
              &lt;/&gt; ROBIT DEV
            </span>
          </div>

          {/* Center Block: Copyright Notice */}
          <div className="px-6 py-3 flex items-center justify-center text-center">
            <p className="font-mono text-xs sm:text-[13px] font-bold text-[#111111]">
              © 2026 Muhammad Robit Zainul Haq. All rights reserved.
            </p>
          </div>

          {/* Right Block: Square Social Buttons Row */}
          <div className="border-t-[3px] md:border-t-0 md:border-l-[3px] border-[#111111] flex items-center justify-center p-2 gap-2 bg-[#FFFFFF]">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                onClick={(e) => {
                  if (social.onClick && social.href === '#') {
                    e.preventDefault();
                    social.onClick();
                  }
                }}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={social.name}
                whileHover={{ x: 1, y: 1 }}
                whileTap={{ x: 2, y: 2 }}
                transition={{ duration: 0.1 }}
                className="w-9 h-9 bg-[#FFFFFF] border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111] flex items-center justify-center text-[#111111] hover:bg-[#FFE600] hover:shadow-[1px_1px_0px_#111111] active:shadow-none transition-colors"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </footer>

      </div>
    </section>
  );
}
