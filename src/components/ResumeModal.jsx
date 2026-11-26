import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo, projectsData, certificationsData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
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

  const handlePrint = () => {
    window.print();
  };

  const engineeringExperiences = [
    {
      title: 'Fullstack Software Engineer (Capstone)',
      company: 'CodingCamp 2026 · Dicoding Indonesia x DBS Foundation',
      period: 'Jan 2026 – Feb 2026',
      location: 'Remote / Program Beasiswa Industri',
      bullets: [
        'Merekayasa platform skrining kesehatan CardioCare dengan arsitektur multi-tier terdistribusi yang memproses metrik Medical Check-Up (MCU) dan inferensi model AI secara real-time.',
        'Mengimplementasikan asynchronous task queue dengan RabbitMQ dan in-memory caching Redis untuk mengurai beban lonjakan kalkulasi prediksi model machine learning, memangkas latensi dari hitungan menit menjadi hitungan detik.',
        'Mengonfigurasi deployment backend berbasis Express.js dan PostgreSQL di cloud AWS EC2 dengan manajemen environment aman dan isolasi jaringan data.',
        'Berkolaborasi aktif dalam tim lintas disiplin (Machine Learning Engineer, Front-End Developer) dengan standar Git feature branching dan code review berkala.',
      ],
    },
    {
      title: 'Lead Software Engineer · Riset Sistem Terpadu',
      company: 'Fakultas FMIKOM · Universitas Nahdlatul Ulama Al Ghazali',
      period: 'Sep 2025 – Sekarang',
      location: 'Cilacap, Indonesia',
      bullets: [
        'Merancang dan membangun arsitektur Modular Monolith untuk sistem Portal Terpadu FMIKOM menggunakan Laravel, Inertia.js, Vue.js, dan MySQL yang di-deploy pada server Linux VPS kampus.',
        'Mengembangkan modul Tracer Alumni terpusat dengan fitur pemetaan karir geografis dan analisis data lulusan untuk validasi instrumen akreditasi program studi.',
        'Mendigitalisasi 4 alur birokrasi akademik (pengajuan surat daring, presensi perkuliahan, dan administrasi PKL) yang aktif memproses transaksi harian ratusan mahasiswa dan dosen.',
        'Mengoptimasi struktur skema basis data dan query relational MySQL untuk menjaga response time stabil di bawah beban akses bersamaan.',
      ],
    },
    {
      title: 'Mobile & Hardware Systems Developer',
      company: 'Klien Komersial Event / Freelance',
      period: 'Jul 2025 – Sep 2025',
      location: 'Cilacap, Indonesia',
      bullets: [
        'Mengembangkan sistem kios photobooth acara komersial interaktif menggunakan React Expo yang dipadukan dengan Native Android Module khusus (Java/Kotlin) via protokol USB Host API.',
        'Mengotomatisasi siklus triggering shutter kamera eksternal dan transmisi output gambar langsung ke printer thermal kecepatan tinggi tanpa operator manual, memangkas waktu tunggu cetak pengguna hingga 50%.',
        'Mengintegrasikan penyimpanan basis data lokal SQLite berkonsep offline-first untuk menjamin keutuhan riwayat transaksi dan arsip foto meskipun koneksi internet venue terputus.',
      ],
    },
  ];

  const leadershipExperiences = [
    {
      role: 'Gubernur (Ketua Eksekutif) Mahasiswa',
      organization: 'BEM Fakultas Matematika & Ilmu Komputer (FMIKOM) UNUGHA',
      period: 'Jan 2026 – Sekarang',
      bullets: [
        'Memimpin badan eksekutif mahasiswa tertinggi di tingkat fakultas yang menaungi seluruh mahasiswa rumpun teknologi informasi dan komputer.',
        'Mengorkestrasi strategi kerja 4 departemen dan menjembatani advokasi kebijakan akademik serta fasilitas kemahasiswaan langsung ke pimpinan Dekanat.',
        'Menginisiasi proyek kolaboratif riset rekayasa perangkat lunak antara mahasiswa dan dosen yang berhasil melahirkan portal sistem terpadu fakultas.',
      ],
    },
    {
      role: 'Wakil Ketua Umum',
      organization: 'Himpunan Mahasiswa Informatika (HIMA) UNUGHA',
      period: 'Jan 2025 – Des 2025',
      bullets: [
        'Mengelola tata kelola operasional dan pengawasan kinerja 5 divisi kerja internal organisasi himpunan mahasiswa.',
        'Menginisiasi serta memfasilitasi program pelatihan teknologi intensif (Workshop Web Development & Algoritma Dasar) bagi 100+ mahasiswa baru untuk mempercepat adaptasi kurikulum akademik.',
      ],
    },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-[#111111]/85 print:p-0 print:bg-white print:static">
        {/* Backdrop */}
        <div className="fixed inset-0 print:hidden" onClick={onClose} aria-hidden="true" />

        {/* Modal Window Wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-4xl bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[8px_8px_0px_#111111] z-10 max-h-[92vh] flex flex-col overflow-hidden print:max-h-none print:border-none print:shadow-none print:w-full print:static"
        >
          {/* Header Bar (Hidden in Print) */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b-[3px] border-[#111111] bg-[#FFE600] print:hidden">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#111111] border border-[#111111]"></span>
              <span className="font-mono font-black text-xs sm:text-sm uppercase tracking-wider text-[#111111]">
                CURRICULUM VITAE (ATS COMPLIANT)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                onClick={handlePrint}
                whileHover={{ x: 1, y: 1 }}
                whileTap={{ x: 3, y: 3 }}
                className="font-mono font-black text-xs uppercase px-3.5 py-1.5 bg-[#FFFFFF] text-[#111111] border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-[#A3E635] transition-colors flex items-center gap-1.5"
              >
                <span>🖨️</span>
                <span>CETAK / SIMPAN PDF</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{ x: 1, y: 1 }}
                whileTap={{ x: 3, y: 3 }}
                aria-label="Close resume"
                className="w-8 h-8 bg-[#FFFFFF] border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111] flex items-center justify-center font-mono font-black text-sm text-[#111111] hover:bg-[#FFD6E0] transition-colors"
              >
                ✕
              </motion.button>
            </div>
          </div>

          {/* ATS Resume Document Canvas */}
          <div
            id="ats-cv-print"
            className="p-6 sm:p-10 md:p-12 overflow-y-auto neo-scrollbar bg-[#FFFFFF] text-[#111111] print:p-0 print:overflow-visible print:bg-white print:text-black font-sans leading-normal"
          >
            {/* ================= 1. HEADER & PAS FOTO ================= */}
            <div className="flex flex-col-reverse sm:flex-row justify-between items-start gap-6 pb-6 border-b-2 border-[#111111]">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-[#111111]">
                  {personalInfo.name}
                </h1>
                <p className="text-base sm:text-lg font-bold text-[#111111] mt-0.5">
                  Software Developer · Mahasiswa Teknik Informatika (Semester 7)
                </p>

                {/* ATS Contact Info Metadata */}
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-y-1 font-mono text-xs text-[#222222]">
                  <p>📍 {personalInfo.location}</p>
                  <p>📧 Email: <a href={`mailto:${personalInfo.email}`} className="font-bold underline text-[#111111]">{personalInfo.email}</a></p>
                  <p>🐙 GitHub: <a href={personalInfo.github} target="_blank" rel="noreferrer" className="underline font-bold text-[#111111]">github.com/{personalInfo.githubUser}</a></p>
                  <p>💼 Portfolio: <span className="font-bold text-[#111111]">robit-dev.site</span></p>
                </div>
              </div>

              {/* Foto Profil CV (/cv.png) */}
              <div className="shrink-0 self-center sm:self-start">
                <div className="w-28 h-36 sm:w-32 sm:h-40 border-2 border-[#111111] p-1 bg-[#FFFFFF] shadow-[3px_3px_0px_#111111] print:shadow-none">
                  <img
                    src="/cv.png"
                    alt={`Pas Foto ${personalInfo.name}`}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.currentTarget.src = "/cv/photo.png";
                    }}
                  />
                </div>
                <span className="block text-center font-mono text-[9px] uppercase tracking-wider text-[#555555] mt-1 print:hidden">
                  PAS FOTO RESMI
                </span>
              </div>
            </div>

            {/* ================= 2. PROFESSIONAL SUMMARY ================= */}
            <div className="py-5 border-b border-[#222222]">
              <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#111111] font-mono mb-2.5 border-b-2 border-[#111111] pb-1 w-full">
                RINGKASAN PROFESIONAL / PROFESSIONAL SUMMARY
              </h2>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#222222] text-justify">
                Mahasiswa aktif Teknik Informatika semester 7 di Universitas Nahdlatul Ulama Al Ghazali (UNUGHA) Cilacap dengan fokus pengembangan web fullstack dan arsitektur backend. Berpengalaman membangun aplikasi modern berbasis React, Node.js, dan Laravel; merancang RESTful API tangguh; mengintegrasikan caching in-memory Redis dan antrean asynchronous RabbitMQ; serta mengelola deployment di cloud AWS EC2 dan Linux VPS melalui proyek beasiswa CodingCamp DBS Foundation, riset kampus, dan proyek komersial klien. Memiliki jiwa kepemimpinan teruji sebagai Gubernur BEM Fakultas.
              </p>
            </div>

            {/* ================= 3. KEAHLIAN TEKNIS (TECHNICAL SKILLS) ================= */}
            <div className="py-5 border-b border-[#222222]">
              <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#111111] font-mono mb-3 border-b-2 border-[#111111] pb-1 w-full">
                KEAHLIAN TEKNIS / TECHNICAL SKILLS
              </h2>
              <div className="space-y-1.5 text-xs sm:text-[13px] text-[#222222]">
                <p>
                  <span className="font-bold font-mono text-[#111111]">Bahasa Pemrograman:</span>{' '}
                  JavaScript (ES6+), TypeScript, Golang, PHP, C++, SQL, HTML5, CSS3.
                </p>
                <p>
                  <span className="font-bold font-mono text-[#111111]">Backend &amp; Arsitektur:</span>{' '}
                  Node.js, Express.js, Laravel, RESTful API Design, Modular Monolith, Microservices Pattern, Asynchronous Worker, Clean Code Architecture.
                </p>
                <p>
                  <span className="font-bold font-mono text-[#111111]">Frontend &amp; Mobile:</span>{' '}
                  React.js, Tailwind CSS, Vue.js, Inertia.js, Flutter, React Expo / React Native, Single Page Application (SPA), Responsive UI.
                </p>
                <p>
                  <span className="font-bold font-mono text-[#111111]">Basis Data &amp; Caching:</span>{' '}
                  PostgreSQL, MySQL, Redis (In-Memory Cache &amp; Session Store), SQLite (Offline-First).
                </p>
                <p>
                  <span className="font-bold font-mono text-[#111111]">Cloud, Message Broker &amp; DevOps:</span>{' '}
                  AWS EC2, RabbitMQ (Message Broker / Task Queue), Linux VPS Administration (Ubuntu/Debian), Docker, Nginx, Git, GitHub, Postman.
                </p>
              </div>
            </div>

            {/* ================= 4. PENGALAMAN REKAYASA SISTEM & KERJA ================= */}
            <div className="py-5 border-b border-[#222222]">
              <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#111111] font-mono mb-3 border-b-2 border-[#111111] pb-1 w-full">
                PENGALAMAN REKAYASA PERANGKAT LUNAK / ENGINEERING EXPERIENCE
              </h2>
              <div className="space-y-4">
                {engineeringExperiences.map((exp, idx) => (
                  <div key={idx}>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                      <h3 className="font-extrabold text-sm sm:text-base text-[#111111]">
                        {exp.title}
                      </h3>
                      <span className="font-mono text-xs font-bold text-[#333333]">{exp.period}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline text-xs text-[#444444] font-mono mb-1.5">
                      <span className="font-bold text-[#111111]">{exp.company}</span>
                      <span className="text-[#666666]">{exp.location}</span>
                    </div>
                    <ul className="list-disc list-inside text-xs sm:text-[12.5px] text-[#222222] space-y-1">
                      {exp.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* ================= 5. PROYEK REKAYASA UNGGULAN (NOTABLE PROJECTS) ================= */}
            <div className="py-5 border-b border-[#222222]">
              <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#111111] font-mono mb-3 border-b-2 border-[#111111] pb-1 w-full">
                PROYEK REKAYASA SISTEM TERPILIH / NOTABLE PROJECTS
              </h2>
              <div className="space-y-4">
                {projectsData.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                      <h3 className="font-extrabold text-sm sm:text-base text-[#111111]">
                        {project.title} <span className="font-normal text-xs text-[#555555]">| {project.role}</span>
                      </h3>
                      <span className="font-mono text-xs font-bold text-[#333333]">{project.timeline}</span>
                    </div>
                    <p className="text-xs font-mono text-[#555555] mb-1">
                      <span className="font-bold text-[#111111]">Teknologi:</span> {project.tags.join(' · ')}
                    </p>
                    <ul className="list-disc list-inside text-xs sm:text-[12.5px] text-[#222222] space-y-0.5 leading-relaxed">
                      <li>{project.solution}</li>
                      <li><span className="font-bold text-[#111111]">Dampak Terukur:</span> {project.impact}</li>
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* ================= 6. PENGALAMAN KEPEMIMPINAN & ORGANISASI ================= */}
            <div className="py-5 border-b border-[#222222]">
              <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#111111] font-mono mb-3 border-b-2 border-[#111111] pb-1 w-full">
                PENGALAMAN KEPEMIMPINAN &amp; ORGANISASI / LEADERSHIP
              </h2>
              <div className="space-y-4">
                {leadershipExperiences.map((lead, idx) => (
                  <div key={idx}>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                      <h3 className="font-extrabold text-sm sm:text-base text-[#111111]">
                        {lead.role}
                      </h3>
                      <span className="font-mono text-xs font-bold text-[#333333]">{lead.period}</span>
                    </div>
                    <p className="text-xs text-[#555555] font-mono mb-1.5">{lead.organization}</p>
                    <ul className="list-disc list-inside text-xs sm:text-[12.5px] text-[#222222] space-y-1">
                      {lead.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* ================= 7. PENDIDIKAN (EDUCATION) ================= */}
            <div className="py-5 border-b border-[#222222]">
              <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#111111] font-mono mb-3 border-b-2 border-[#111111] pb-1 w-full">
                PENDIDIKAN / EDUCATION
              </h2>
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                  <h3 className="font-extrabold text-sm sm:text-base text-[#111111]">
                    {personalInfo.campus}
                  </h3>
                  <span className="font-mono text-xs font-bold text-[#333333]">
                    2022 – Sekarang (Semester 7)
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline text-xs sm:text-[13px] text-[#222222] mt-0.5">
                  <p className="font-bold">Sarjana Komputer (S.Kom) · Program Studi Teknik Informatika</p>
                  <span className="font-mono text-[11px] text-[#555555]">Cilacap, Jawa Tengah</span>
                </div>
                <ul className="list-disc list-inside text-xs sm:text-[12px] text-[#333333] mt-2 space-y-1">
                  <li><span className="font-bold text-[#111111]">Fokus Studi:</span> Rekayasa Perangkat Lunak (Software Engineering), Arsitektur Backend, dan Sistem Basis Data Terdistribusi.</li>
                  <li><span className="font-bold text-[#111111]">Mata Kuliah Relevan:</span> Struktur Data &amp; Algoritma, Rekayasa Web, Pemrograman Berorientasi Objek, Arsitektur Sistem Terdistribusi, Jaringan Komputer, Basis Data Relasional, Sistem Operasi.</li>
                </ul>
              </div>
            </div>

            {/* ================= 8. SERTIFIKASI & PELATIHAN ================= */}
            <div className="pt-5">
              <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#111111] font-mono mb-3 border-b-2 border-[#111111] pb-1 w-full">
                LISENSI &amp; SERTIFIKASI RESMI / CERTIFICATIONS ({certificationsData.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-[#222222]">
                {certificationsData.map((c) => (
                  <div key={c.id} className="pb-1">
                    <p className="font-bold text-[#111111] leading-tight">{c.title}</p>
                    <p className="text-[11px] text-[#555555] font-mono">
                      {c.issuer} · ID: {c.certId} ({c.year})
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Modal Bottom Action Strip (Hidden in Print) */}
          <div className="px-6 py-4 border-t-[3px] border-[#111111] bg-[#F4F3EE] flex items-center justify-between print:hidden">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 font-mono font-black text-xs uppercase px-4 py-2.5 bg-[#A3E635] text-[#111111] border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:bg-[#FFE600] transition-colors"
            >
              <span>🖨️ CETAK RESUME ATS (PDF)</span>
            </button>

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