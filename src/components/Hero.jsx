import React from 'react';
import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon, InstagramIcon, MailIcon, ArrowUpRight, ArrowDown } from './Icons';

// Import all SVG icons provided in src/assets
import reactSvg from '../assets/react-svgrepo-com.svg';
import javascriptSvg from '../assets/javascript-svgrepo-com.svg';
import goSvg from '../assets/go-svgrepo-com.svg';
import nodeSvg from '../assets/node-js-svgrepo-com.svg';
import expressSvg from '../assets/express-svgrepo-com.svg';
import tailwindSvg from '../assets/tailwind-svgrepo-com.svg';
import postgresSvg from '../assets/postgresql-svgrepo-com.svg';
import mysqlSvg from '../assets/mysql-logo-svgrepo-com.svg';
import redisSvg from '../assets/redis-logo-svgrepo-com.svg';
import rabbitmqSvg from '../assets/rabbitmq-icon-svgrepo-com.svg';
import awsSvg from '../assets/aws-svgrepo-com.svg';
import dockerSvg from '../assets/docker-svgrepo-com.svg';
import gitSvg from '../assets/git-svgrepo-com.svg';
import githubSvg from '../assets/github-svgrepo-com.svg';
import htmlSvg from '../assets/html-svgrepo-com.svg';
import cssSvg from '../assets/css-svgrepo-com.svg';

export default function Hero({ onOpenResume, onOpenContact }) {
  const skillList = [
    { name: 'REACT', icon: reactSvg },
    { name: 'JAVASCRIPT', icon: javascriptSvg },
    { name: 'GOLANG', icon: goSvg },
    { name: 'NODE.JS', icon: nodeSvg },
    { name: 'EXPRESS', icon: expressSvg },
    { name: 'TAILWIND', icon: tailwindSvg },
    { name: 'POSTGRESQL', icon: postgresSvg },
    { name: 'MYSQL', icon: mysqlSvg },
    { name: 'REDIS', icon: redisSvg },
    { name: 'RABBITMQ', icon: rabbitmqSvg },
    { name: 'AWS EC2', icon: awsSvg },
    { name: 'DOCKER', icon: dockerSvg },
    { name: 'GIT', icon: gitSvg },
    { name: 'GITHUB', icon: githubSvg },
    { name: 'HTML5', icon: htmlSvg },
    { name: 'CSS3', icon: cssSvg },
  ];

  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/ywennn', icon: <GithubIcon /> },
    { name: 'LinkedIn', href: '#', onClick: onOpenContact, icon: <LinkedinIcon /> },
    { name: 'Instagram', href: 'https://instagram.com/cheonmaaa_', icon: <InstagramIcon /> },
    { name: 'Email', href: 'mailto:muhammadrobitzainulhaq@gmail.com', onClick: onOpenContact, icon: <MailIcon /> },
  ];

  return (
    <section id="tentang" className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-2 pb-8 scroll-mt-20">
      {/* Main Split Hero Frame */}
      <div className="bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[6px_6px_0px_#111111] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          
          {/* LEFT COLUMN: Bio & CTAs with Neobrutalist Grid Background */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-grid-pattern border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-[#111111]"
          >
            <div>
              {/* Salutation Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.2 }}
                className="inline-flex items-center gap-2 bg-[#FFE600] border-[2.5px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] px-3.5 py-1 text-xs font-mono font-black uppercase tracking-wider text-[#111111]"
              >
                <span>🎓 MAHASISWA INFORMATIKA · SMT 7 UNUGHA</span>
              </motion.div>

              {/* Main Bold Headline */}
              <h1 className="mt-4 mb-4 text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight uppercase leading-[0.92] text-[#111111]">
                SOFTWARE <br />
                DEVELOPER
              </h1>

              {/* Real Impact Description */}
              <p className="font-mono text-sm sm:text-base text-[#111111] font-medium leading-relaxed max-w-xl mb-8">
                Mahasiswa aktif Teknik Informatika semester 7 di UNUGHA Cilacap dengan fokus pada pengembangan web fullstack dan sistem backend. Berpengalaman membangun aplikasi modern berbasis React, Node.js, dan Laravel melalui proyek riset kampus, program beasiswa industri (CodingCamp DBS Foundation), serta proyek klien.
              </p>

              {/* Action CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <motion.a
                  href="#proyek"
                  whileHover={{ x: 2, y: 2 }}
                  whileTap={{ x: 4, y: 4 }}
                  transition={{ duration: 0.12 }}
                  className="inline-flex items-center gap-2 bg-[#A3E635] text-[#111111] font-mono font-black text-xs sm:text-sm uppercase tracking-wider px-5 py-3.5 border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] hover:shadow-[2px_2px_0px_#111111] active:shadow-none transition-shadow"
                >
                  <span>LIHAT PROYEK</span>
                  <ArrowUpRight className="w-4 h-4" />
                </motion.a>

                <motion.button
                  type="button"
                  onClick={onOpenResume}
                  whileHover={{ x: 2, y: 2 }}
                  whileTap={{ x: 4, y: 4 }}
                  transition={{ duration: 0.12 }}
                  className="inline-flex items-center gap-2 bg-[#FFFFFF] text-[#111111] font-mono font-black text-xs sm:text-sm uppercase tracking-wider px-5 py-3.5 border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] hover:bg-[#FFE600] hover:shadow-[2px_2px_0px_#111111] active:shadow-none transition-all"
                >
                  <span>UNDUH RESUME (CV)</span>
                  <ArrowDown className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            {/* Social Connect Row */}
            <div className="pt-4 border-t-[2px] border-[#111111]/30">
              <span className="block font-mono text-[11px] font-black uppercase tracking-widest text-[#111111] mb-2.5">
                CONNECT WITH ME
              </span>
              <div className="flex items-center gap-3">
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
                    whileHover={{ x: 2, y: 2 }}
                    whileTap={{ x: 3, y: 3 }}
                    transition={{ duration: 0.12 }}
                    className="w-10 h-10 bg-[#FFFFFF] border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] flex items-center justify-center text-[#111111] hover:bg-[#FFE600] hover:shadow-[1px_1px_0px_#111111] active:shadow-none transition-colors"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Layered Portrait + Floating Code Terminal Card */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut', delay: 0.1 }}
            className="lg:col-span-5 bg-[#FFE600] p-6 sm:p-8 pt-8 pb-16 sm:pb-20 flex flex-col justify-center items-center relative overflow-hidden min-h-[480px] lg:min-h-[540px]"
          >
            {/* Background Decorative Pattern / Watermark */}
            <div className="absolute -top-10 -right-10 text-[140px] font-black text-[#111111]/10 select-none pointer-events-none leading-none">
              DEV
            </div>

            {/* Layered Photo Frame Setup */}
            <div className="relative w-full max-w-[280px] sm:max-w-[320px]">
              {/* Offset Accent Backing Card */}
              <div className="absolute inset-0 bg-[#A3E635] border-[3px] border-[#111111] translate-x-3 bottom-[10px] translate-y-3"></div>

              {/* Main Photo Card */}
              <div className="relative bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[5px_5px_0px_#111111] overflow-hidden">
                <img
                  src="/image.png"
                  alt="Muhammad Robit Zainul Haq"
                  className="w-full h-[320px] sm:h-[360px] object-cover filter contrast-105"
                  onError={(e) => {
                    e.currentTarget.src = "/cv.png";
                  }}
                />
                
                {/* Photo Caption Badge */}
                <div className="absolute top-3 left-3 bg-[#111111] text-[#FFFFFF] px-2.5 py-1 border border-[#FFFFFF] font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-[2px_2px_0px_#111111]">
                  <span className="w-2 h-2 rounded-full bg-[#A3E635] animate-pulse"></span>
                  <span>CILACAP, ID · OPEN FOR INTERNSHIP / JUNIOR</span>
                </div>
              </div>

              {/* Overlapping Floating Code Card (Shifted further down & no redundant CV CTA) */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.25 }}
                className="absolute -bottom-20 -right-6 sm:-bottom-14 sm:-right-6 w-[285px] sm:w-[325px] bg-[#111111] text-[#F4F3EE] p-3.5 sm:p-4 border-[3px] border-[#111111] shadow-[6px_6px_0px_#111111] font-mono text-xs z-10"
              >
                {/* Window Header with Traffic Light Buttons */}
                <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-[#2A2A2A]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444] border border-[#111111]"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24] border border-[#111111]"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] border border-[#111111]"></span>
                    <span className="text-[10px] sm:text-[11px] font-mono text-[#888888] ml-1.5">robit.profile.ts</span>
                  </div>
                  <span className="inline-flex items-center gap-1 bg-[#22C55E]/15 border border-[#22C55E]/40 text-[#22C55E] text-[9px] font-mono font-bold px-1.5 py-0.5 uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse"></span>
                    READY TO WORK
                  </span>
                </div>

                {/* Clean Code Content Rows (No Awkward Line Wrapping) */}
                <div className="space-y-1.5 font-mono text-[11px] sm:text-[11.5px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#A3E635] font-semibold">status:</span>
                    <span className="text-[#F4F3EE] bg-[#222222] px-1.5 py-0.5 border border-[#333333] text-[10.5px]">
                      Smt 7 · UNUGHA Cilacap
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#FFE600] font-semibold">role:</span>
                    <span className="text-[#38BDF8] font-bold">Software Developer</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#C084FC] font-semibold">web_stack:</span>
                    <span className="text-[#F4F3EE] font-medium">React · Node.js · Laravel</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#F472B6] font-semibold">database:</span>
                    <span className="text-[#F4F3EE] font-medium">PostgreSQL · MySQL · Redis</span>
                  </div>
                </div>

                {/* Bottom Terminal Status Footer (Developer themed, no redundant CV CTA) */}
                <div className="mt-2.5 pt-2 border-t border-[#2A2A2A] flex items-center justify-between text-[10px] text-[#777777]">
                  <span>&gt; git commit -m &quot;ready to ship&quot;</span>
                  <span className="text-[#A3E635] font-semibold">✓ synced</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* BOTTOM MARQUEE STRIP (Connected directly under Hero using official SVG assets) */}
        <div id="skill" className="border-t-[3px] border-[#111111] bg-[#F4F3EE] flex flex-col sm:flex-row items-stretch overflow-hidden scroll-mt-20">
          {/* Left Static Badge */}
          <div className="bg-[#FFE600] border-b-[3px] sm:border-b-0 sm:border-r-[3px] border-[#111111] px-6 py-3.5 flex items-center justify-between sm:justify-center gap-3 shrink-0 z-10 shadow-[2px_0px_0px_#111111]">
            <span className="font-mono font-black text-xs sm:text-sm uppercase tracking-wider text-[#111111]">
              SKILLS
            </span>
            <span className="font-black text-sm">→</span>
          </div>

          {/* Right Scrolling Infinite Marquee with SVG Logos from Assets */}
          <div className="flex-1 overflow-hidden py-3 bg-[#FFFFFF] flex items-center">
            <div className="animate-marquee items-center gap-3.5 sm:gap-4 text-[#111111]">
              {/* Track A */}
              {skillList.map((skill, index) => (
                <div
                  key={`a-${index}`}
                  className="inline-flex items-center gap-2.5 px-3.5 py-1.5 sm:py-2 bg-[#F4F3EE] hover:bg-[#FFE600] border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:shadow-[1.5px_1.5px_0px_#111111] hover:translate-x-[1px] hover:translate-y-[1px] transition-all cursor-default shrink-0 group"
                >
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="w-5 h-5 sm:w-6 sm:h-6 object-contain shrink-0 group-hover:scale-110 transition-transform duration-150"
                  />
                  <span className="font-mono font-black text-xs sm:text-xs tracking-wider text-[#111111] uppercase whitespace-nowrap select-none">
                    {skill.name}
                  </span>
                </div>
              ))}

              {/* Track B (Duplicate for seamless continuous loop) */}
              {skillList.map((skill, index) => (
                <div
                  key={`b-${index}`}
                  className="inline-flex items-center gap-2.5 px-3.5 py-1.5 sm:py-2 bg-[#F4F3EE] hover:bg-[#FFE600] border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:shadow-[1.5px_1.5px_0px_#111111] hover:translate-x-[1px] hover:translate-y-[1px] transition-all cursor-default shrink-0 group"
                >
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="w-5 h-5 sm:w-6 sm:h-6 object-contain shrink-0 group-hover:scale-110 transition-transform duration-150"
                  />
                  <span className="font-mono font-black text-xs sm:text-xs tracking-wider text-[#111111] uppercase whitespace-nowrap select-none">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
