"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import {
  Users,
  CalendarDays,
  Newspaper,
  Image as ImageIcon,
  Download,
  ArrowRight,
} from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const slides = [
  {
    image: "/gambar/hero-1.jpg",
    eyebrow: "GERAKAN PRAMUKA",
    title: "KWARRAN\nAMPELGADING",
    desc: "Membentuk Pribadi Berkarakter, Berbakti Tanpa Henti",
    href: "#tentang",
  },
  {
    image: "/gambar/hero-2.jpg",
    eyebrow: "KWARTIR RANTING",
    title: "PRAMUKA\nBERKARAKTER",
    desc: "Menanamkan jiwa disiplin, mandiri, tangguh, dan bertanggung jawab",
    href: "#kegiatan",
  },
  {
    image: "/gambar/hero-3.jpg",
    eyebrow: "SATU GERAKAN",
    title: "AMPELGADING\nTANGGUH",
    desc: "Bersama membangun generasi muda yang aktif, kreatif, dan berbakti",
    href: "#berita",
  },
  {
    image: "/gambar/hero-4.jpg",
    eyebrow: "DOKUMENTASI KEGIATAN",
    title: "AKTIF\nBERKARYA",
    desc: "Mengabadikan setiap langkah pengabdian Gerakan Pramuka",
    href: "#galeri",
  },
];

const menuCards = [
  {
    icon: Users,
    title: "Tentang Kami",
    desc: "Kenali Kwarran Ampelgading lebih dekat",
    href: "#tentang",
  },
  {
    icon: CalendarDays,
    title: "Kegiatan",
    desc: "Informasi kegiatan terbaru dan mendatang",
    href: "#kegiatan",
  },
  {
    icon: Newspaper,
    title: "Berita",
    desc: "Update berita seputar Pramuka",
    href: "#berita",
  },
  {
    icon: ImageIcon,
    title: "Galeri",
    desc: "Lihat dokumentasi kegiatan kami",
    href: "#galeri",
  },
  {
    icon: Download,
    title: "Unduhan",
    desc: "Akses dokumen dan berkas penting",
    href: "#unduhan",
  },
];

export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen overflow-hidden bg-[#302312] px-4 pb-8 pt-28 text-[#f4e7cf] md:px-6 lg:px-8 lg:pt-32"
    >
      <div className="mx-auto w-full max-w-[1220px]">
        {/* HERO SWIPER */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[22px] border border-[#6f512b]/35 bg-[#120d07] shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
        >
          <Swiper
            effect="fade"
            loop
            navigation
            pagination={{ clickable: true }}
            autoplay={{
              delay: 5500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={900}
            modules={[Autoplay, Pagination, Navigation, EffectFade]}
            className="kwarran-home-swiper h-[430px] sm:h-[500px] lg:h-[520px]"
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={index}>
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src={slide.image}
                    alt={slide.title.replace("\n", " ")}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className="object-cover"
                  />

                  {/* OVERLAY GELAP COKLAT */}
                  <div className="absolute inset-0 bg-[#140c05]/30" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#120b05]/95 via-[#2a1709]/58 to-[#120b05]/8" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0804]/70 via-transparent to-[#0b0804]/15" />

                  {/* BINTIK-BINTIK HANYA DI AREA KIRI */}
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-[76%] opacity-[0.13] [background-image:radial-gradient(circle_at_1px_1px,#f7d08a_1px,transparent_0)] [background-size:18px_18px] [mask-image:linear-gradient(to_right,black_0%,black_42%,transparent_100%)] sm:w-[64%] lg:w-[52%]" />

                  {/* CONTENT */}
                  <div className="absolute left-6 top-1/2 z-10 max-w-[310px] -translate-y-1/2 sm:left-10 sm:max-w-[460px] md:left-14 md:max-w-[520px] lg:left-[115px] lg:max-w-[570px]">
                    <motion.p
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55 }}
                      className="mb-3 text-[11px] font-bold tracking-[0.18em] text-[#d19a48] sm:mb-4 sm:text-sm md:text-base"
                    >
                      {slide.eyebrow}
                    </motion.p>

                    <motion.h1
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.08 }}
                      className="whitespace-pre-line text-[32px] font-black uppercase leading-[1.03] tracking-[0.035em] text-[#efe5d3] drop-shadow-[0_8px_20px_rgba(0,0,0,0.55)] sm:text-[42px] md:text-[54px] lg:text-[72px]"
                    >
                      {slide.title}
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.16 }}
                      className="mt-4 max-w-xl text-xs font-medium leading-relaxed text-[#eadac0]/90 sm:mt-5 sm:text-sm md:text-base"
                    >
                      “{slide.desc}”
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.24 }}
                    >
                      <Link
                        href={slide.href}
                        className="mt-6 inline-flex items-center gap-3 rounded-md bg-[#8a642f] px-5 py-3 text-xs font-bold text-[#fff2df] shadow-[0_14px_30px_rgba(0,0,0,0.32)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#a8793b] sm:mt-7 sm:gap-4 sm:px-6 sm:text-sm"
                      >
                        Selengkapnya
                        <ArrowRight size={17} />
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* MENU CARD BAWAH */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="mt-4 grid gap-3 rounded-[18px] border border-[#6f512b]/35 bg-[#120d07]/95 p-5 shadow-[0_20px_65px_rgba(0,0,0,0.38)] backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-5"
        >
          {menuCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group flex items-center gap-4 rounded-[14px] px-2 py-3 transition duration-300 hover:bg-[#21160b]"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.08 * index, duration: 0.45 }}
                  className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-xl border border-[#8b662f]/40 bg-[#1a1209] text-[#d19a48] transition duration-300 group-hover:border-[#d19a48]/70 group-hover:bg-[#8a642f] group-hover:text-[#fff2df]"
                >
                  <Icon size={31} strokeWidth={1.8} />
                </motion.div>

                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#e8d6b8] transition group-hover:text-[#d19a48]">
                    {item.title}
                  </h3>
                  <p className="mt-1 max-w-[155px] text-xs leading-relaxed text-[#c6b59b]/80">
                    {item.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
