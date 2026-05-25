"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Download,
  ExternalLink,
  Globe,
  Heart,
  Images,
  Mail,
  MapPin,
  Newspaper,
  Phone,
  Users,
} from "lucide-react";

const quickLinks = [
  { name: "Beranda", href: "#home" },
  { name: "Profil", href: "#tentang" },
  { name: "Kegiatan", href: "#kegiatan" },
  { name: "Berita", href: "#berita" },
  { name: "Galeri", href: "#galeri" },
  { name: "Kontak", href: "#kontak" },
];

const footerCards = [
  {
    icon: Users,
    title: "Profil Kwarran",
    desc: "Kenali Gerakan Pramuka Kwarran Ampelgading.",
    href: "#tentang",
  },
  {
    icon: CalendarDays,
    title: "Agenda Kegiatan",
    desc: "Lihat jadwal kegiatan dan informasi terbaru.",
    href: "#agenda",
  },
  {
    icon: Download,
    title: "Pusat Unduhan",
    desc: "Akses peraturan, jukran, juknis, dan dokumen penting.",
    href: "https://pusdatin.kwarcabmalang.or.id/peraturan_kepramukaan",
    external: true,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="kontak"
      className="relative overflow-hidden bg-[#0b0804] px-4 pt-16 text-[#f6ead4] sm:px-6 lg:px-8"
    >
      {/* BACKGROUND ORNAMENT */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.09] [background-image:radial-gradient(circle_at_1px_1px,#f7d08a_1px,transparent_0)] [background-size:20px_20px]" />
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#8a642f]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#d49a47]/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1220px]">
        {/* TOP CTA CARDS */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="grid gap-4 md:grid-cols-3"
        >
          {footerCards.map((item, index) => {
            const Icon = item.icon;

            const content = (
              <div className="group h-full rounded-[22px] border border-[#8a642f]/35 bg-[#302312]/85 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:border-[#d49a47]/65 hover:bg-[#3a2915]">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#d49a47]/35 bg-[#1c1309] text-[#d49a47] transition group-hover:bg-[#8a642f] group-hover:text-white">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base font-black text-[#f3dfbe] transition group-hover:text-[#d49a47]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#d8c5a7]/75">
                      {item.desc}
                    </p>

                    <div className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#d49a47]">
                      Buka
                      {item.external ? (
                        <ExternalLink size={14} />
                      ) : (
                        <ArrowRight
                          size={14}
                          className="transition group-hover:translate-x-1"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.55 }}
              >
                {item.external ? (
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {content}
                  </Link>
                ) : (
                  <Link href={item.href}>{content}</Link>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* MAIN FOOTER */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          className="mt-8 rounded-[26px] border border-[#8a642f]/35 bg-[#1c1309]/90 p-6 shadow-[0_24px_75px_rgba(0,0,0,0.34)] backdrop-blur-xl sm:p-8"
        >
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.9fr]">
            {/* BRAND */}
            <div>
              <Link href="#home" className="inline-flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#8a642f]/35 bg-[#302312] p-2">
                  <Image
                    src="/gambar/logo.png"
                    alt="Logo Kwarran Ampelgading"
                    width={64}
                    height={64}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="leading-tight">
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-[#d49a47]">
                    Gerakan Pramuka
                  </p>
                  <h2 className="mt-1 text-2xl font-black text-[#f3dfbe]">
                    Kwarran Ampelgading
                  </h2>
                </div>
              </Link>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#d8c5a7]/78">
                Website resmi informasi Gerakan Pramuka Kwarran Ampelgading
                sebagai pusat publikasi kegiatan, berita, dokumentasi, dan akses
                dokumen kepramukaan.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="#berita"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#8a642f]/35 bg-[#302312] px-4 py-3 text-xs font-bold text-[#f3dfbe] transition hover:bg-[#8a642f] hover:text-white"
                >
                  <Newspaper size={16} />
                  Berita
                </Link>

                <Link
                  href="#galeri"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#8a642f]/35 bg-[#302312] px-4 py-3 text-xs font-bold text-[#f3dfbe] transition hover:bg-[#8a642f] hover:text-white"
                >
                  <Images size={16} />
                  Galeri
                </Link>

                <Link
                  href="https://pusdatin.kwarcabmalang.or.id/peraturan_kepramukaan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#8a642f]/35 bg-[#302312] px-4 py-3 text-xs font-bold text-[#f3dfbe] transition hover:bg-[#8a642f] hover:text-white"
                >
                  <Download size={16} />
                  Unduhan
                </Link>
              </div>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h3 className="text-lg font-black text-[#f3dfbe]">
                Navigasi Cepat
              </h3>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {quickLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="group flex items-center justify-between rounded-xl border border-[#8a642f]/25 bg-[#302312]/75 px-4 py-3 text-sm font-semibold text-[#d8c5a7]/82 transition hover:border-[#d49a47]/55 hover:bg-[#3a2915] hover:text-[#d49a47]"
                  >
                    {item.name}
                    <ArrowRight
                      size={14}
                      className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </Link>
                ))}
              </div>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="text-lg font-black text-[#f3dfbe]">Kontak Kami</h3>

              <div className="mt-5 space-y-3">
                <div className="flex gap-3 rounded-xl border border-[#8a642f]/25 bg-[#302312]/75 p-4">
                  <MapPin
                    size={19}
                    className="mt-0.5 shrink-0 text-[#d49a47]"
                  />
                  <p className="text-sm leading-relaxed text-[#d8c5a7]/80">
                    Kwarran Ampelgading, Kabupaten Malang, Jawa Timur.
                  </p>
                </div>

                <Link
                  href="mailto:kwarranampelgading@gmail.com"
                  className="flex gap-3 rounded-xl border border-[#8a642f]/25 bg-[#302312]/75 p-4 text-sm text-[#d8c5a7]/80 transition hover:border-[#d49a47]/55 hover:text-[#d49a47]"
                >
                  <Mail size={19} className="shrink-0 text-[#d49a47]" />
                  kwarranampelgading@gmail.com
                </Link>

                <Link
                  href="https://whatsapp.com/channel/0029VbC6jiLLY6d94hlEyT35"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 rounded-xl border border-[#8a642f]/25 bg-[#302312]/75 p-4 text-sm text-[#d8c5a7]/80 transition hover:border-[#d49a47]/55 hover:text-[#d49a47]"
                >
                  <Phone size={19} className="shrink-0 text-[#d49a47]" />
                  0812-3393-3575
                </Link>

                <Link
                  href="https://pusdatin.kwarcabmalang.or.id/peraturan_kepramukaan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 rounded-xl border border-[#8a642f]/25 bg-[#302312]/75 p-4 text-sm text-[#d8c5a7]/80 transition hover:border-[#d49a47]/55 hover:text-[#d49a47]"
                >
                  <Globe size={19} className="shrink-0 text-[#d49a47]" />
                  E-Library PUSDATIN Kwarcab Malang
                </Link>
              </div>
            </div>
          </div>

          {/* BOTTOM */}
          <div className="mt-8 flex flex-col gap-4 border-t border-[#8a642f]/25 pt-6 text-sm text-[#d8c5a7]/70 md:flex-row md:items-center md:justify-between">
            <p>
              © {year}{" "}
              <span className="font-bold text-[#d49a47]">
                Kwarran Ampelgading.
              </span>{" "}
              All Rights Reserved.
            </p>

            <p className="flex items-center gap-2">
              Dibuat dengan
              <Heart size={16} className="fill-[#d49a47] text-[#d49a47]" />
              Oleh Kak Arif Widodo Buyung Pamuji, S.Pd.
            </p>
          </div>
        </motion.div>
      </div>

      <div className="relative mt-10 h-3 bg-[#302312]" />
    </footer>
  );
}
