"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Home,
  Info,
  Users,
  CalendarDays,
  Images,
  Phone,
} from "lucide-react";

const menus = [
  { name: "Beranda", href: "#home", icon: Home },
  { name: "Tentang", href: "#tentang", icon: Info },
  { name: "Profil", href: "#profil", icon: Users },
  { name: "Kegiatan", href: "#kegiatan", icon: CalendarDays },
  { name: "Galeri", href: "#galeri", icon: Images },
  { name: "Kontak", href: "#kontak", icon: Phone },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed left-0 top-0 z-50 w-full border-b border-amber-900/20 bg-[#433119]/90 shadow-lg shadow-black/10 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="#home" className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: -8, scale: 1.05 }}
            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-300/30 bg-[#F4E3C1] p-1.5 shadow-md"
          >
            <img
              src="/gambar/logo.png"
              alt="Logo Kwarran Ampelgading"
              className="h-full w-full object-contain"
            />
          </motion.div>

          <div className="leading-tight">
            <h1 className="text-base font-black tracking-wide text-[#F8E7C9] md:text-lg">
              GERAKAN PRAMUKA
            </h1>
            <p className="text-xs font-semibold tracking-[0.4em] text-[#D6A75C]">
              KWARRAN AMPELGADING
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {menus.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className="group flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#F4E3C1]/80 transition duration-300 hover:bg-[#F4E3C1] hover:text-[#3B2416]"
              >
                <Icon size={16} />
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:block">
          <Link
            href="#kontak"
            className="rounded-full bg-[#D6A75C] px-5 py-2.5 text-sm font-black text-[#3B2416] shadow-lg shadow-black/20 transition hover:bg-[#F4E3C1]"
          >
            Login Admin
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4E3C1] text-[#3B2416] shadow-md lg:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden border-t border-amber-300/10 bg-[#3B2416] lg:hidden"
          >
            <div className="space-y-2 px-5 py-5">
              {menus.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.name}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 rounded-2xl border border-amber-300/10 bg-[#4A2D1B] px-4 py-3 text-sm font-semibold text-[#F4E3C1] transition hover:bg-[#F4E3C1] hover:text-[#3B2416]"
                    >
                      <Icon size={18} />
                      {item.name}
                    </Link>
                  </motion.div>
                );
              })}

              <Link
                href="#kontak"
                onClick={() => setOpen(false)}
                className="mt-4 flex justify-center rounded-2xl bg-[#D6A75C] px-5 py-3 text-sm font-black text-[#3B2416] transition hover:bg-[#F4E3C1]"
              >
                Login Admin
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
