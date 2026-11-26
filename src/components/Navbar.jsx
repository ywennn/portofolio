import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onOpenContact, onOpenResume }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Tentang', href: '#tentang' },
    { label: 'Proyek', href: '#proyek' },
    { label: 'Skill', href: '#skill' },
    { label: 'Pengalaman', href: '#pengalaman' },
    { label: 'Kontak', href: '#kontak' },
  ];

  const handleLinkClick = (e, href) => {
    if (href === '#kontak') {
      e.preventDefault();
      onOpenContact();
      setIsOpen(false);
      return;
    }
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="sticky top-0 z-40 w-full pt-3 pb-3 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto"
    >
      <nav className="bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] px-4 py-3 sm:px-6 flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <motion.a
            href="#tentang"
            whileHover={{ x: 2, y: 2 }}
            whileTap={{ x: 4, y: 4 }}
            transition={{ duration: 0.12 }}
            className="block text-[#111111] no-underline focus:outline-none"
          >
            <div className="bg-[#FFE600] text-[#111111] font-black text-lg sm:text-xl tracking-tighter px-3 py-1 border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111]">
              ROBIT
            </div>
          </motion.a>

          {/* Status Badge */}
          <motion.button
            type="button"
            onClick={onOpenContact}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.2 }}
            whileHover={{ x: 1, y: 1 }}
            className="hidden sm:inline-flex items-center gap-2 bg-[#F4F3EE] border-[2px] border-[#111111] px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-tight text-[#111111] shadow-[2px_2px_0px_#111111] cursor-pointer hover:bg-[#FFE600] transition-colors"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A3E635] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#A3E635] border border-[#111111]"></span>
            </span>
            <span>Open for work</span>
          </motion.button>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link, idx) => (
            <motion.a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.04 * (idx + 1), duration: 0.18 }}
              whileHover={{
                x: -1,
                y: -1,
                backgroundColor: '#FFE600',
              }}
              whileTap={{ x: 2, y: 2 }}
              className="font-mono text-xs lg:text-sm font-bold uppercase tracking-wide px-3 py-1.5 text-[#111111] border-[2px] border-transparent hover:border-[#111111] hover:shadow-[2px_2px_0px_#111111] transition-colors duration-100"
            >
              {link.label}
            </motion.a>
          ))}
        </div>

        {/* Right CTA Buttons & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <motion.button
            type="button"
            onClick={onOpenResume}
            whileHover={{ x: 1, y: 1 }}
            whileTap={{ x: 3, y: 3 }}
            className="hidden lg:inline-flex items-center justify-center font-mono font-extrabold text-xs uppercase tracking-wider bg-[#FFFFFF] text-[#111111] px-3.5 py-2 border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:bg-[#A3E635] transition-colors"
          >
            LIHAT CV
          </motion.button>

          <motion.button
            type="button"
            onClick={onOpenContact}
            whileHover={{ x: 2, y: 2 }}
            whileTap={{ x: 4, y: 4 }}
            transition={{ duration: 0.12 }}
            className="hidden sm:inline-flex items-center justify-center font-mono font-extrabold text-xs sm:text-sm uppercase tracking-wider bg-[#FFE600] text-[#111111] px-4 py-2 border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:shadow-[1px_1px_0px_#111111] transition-shadow duration-100"
          >
            Hubungi Saya
          </motion.button>

          {/* Mobile Hamburger Button */}
          <motion.button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ x: 1, y: 1 }}
            whileTap={{ x: 3, y: 3 }}
            aria-label="Toggle menu"
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 bg-[#FFFFFF] border-[2.5px] border-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-[#FFE600] focus:outline-none"
          >
            <motion.span
              animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.18 }}
              className="w-5 h-0.5 bg-[#111111] block mb-1 origin-center"
            />
            <motion.span
              animate={isOpen ? { opacity: 0, x: -6 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.14 }}
              className="w-5 h-0.5 bg-[#111111] block mb-1"
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.18 }}
              className="w-5 h-0.5 bg-[#111111] block origin-center"
            />
          </motion.button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="md:hidden mt-2 bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] p-4 flex flex-col gap-2 origin-top"
          >
            <div className="flex items-center justify-between pb-2 mb-1 border-b-[2px] border-[#111111]">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111]">
                Status Ketersediaan
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#A3E635] border-[2px] border-[#111111] px-2 py-0.5 text-[10px] font-mono font-bold uppercase shadow-[1px_1px_0px_#111111]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#111111] animate-pulse"></span>
                Open for work
              </span>
            </div>

            {navLinks.map((link, idx) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.03 * idx, duration: 0.15 }}
                whileHover={{ x: 2, y: 1 }}
                whileTap={{ x: 3, y: 2 }}
                className="font-mono text-sm font-bold uppercase tracking-wider px-3 py-2 border-[2px] border-[#111111] bg-[#F4F3EE] hover:bg-[#FFE600] shadow-[2px_2px_0px_#111111] active:shadow-none"
              >
                {link.label}
              </motion.a>
            ))}

            <div className="grid grid-cols-2 gap-2 mt-2">
              <motion.button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenResume();
                }}
                className="text-center font-mono font-black text-xs uppercase tracking-wider bg-[#FFFFFF] text-[#111111] py-2.5 border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:bg-[#A3E635]"
              >
                LIHAT CV
              </motion.button>
              <motion.button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenContact();
                }}
                className="text-center font-mono font-black text-xs uppercase tracking-wider bg-[#FFE600] text-[#111111] py-2.5 border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111]"
              >
                HUBUNGI SAYA
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
