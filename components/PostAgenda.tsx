"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  MapPin,
  Sparkles,
  Download,
  ExternalLink,
  BookOpen,
} from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

type BeritaItem = {
  image: string;
  category: string;
  title: string;
  date?: string;
  desc: string;
  href: string;
};

type AgendaItem = {
  image: string;
  day: string;
  month: string;
  year: string;
  title: string;
  location: string;
  time: string;
};

const beritaUtama: BeritaItem = {
  image: "/gambar/berita-utama.jpeg",
  category: "KWARRAN AMPELGADING",
  title: "Kemah Bakti Gugus Depan Desa Lebakharjo Tahun 2026 Resmi Dibuka",
  desc: "Kemah Bakti Gugus Depan Desa Lebakharjo Tahun 2026 resmi dibuka pada 16-18 Januari 2026 dalam sebuah upacara khidmat yang sarat makna.",
  href: "/berita",
};

const beritaList: BeritaItem[] = [
  {
    image: "/gambar/berita-1.jpeg",
    category: "Kegiatan",
    title: "Latihan Rutin Pramuka Tingkat Penggalang",
    date: "18 Mei 2026",
    desc: "Kegiatan latihan rutin sebagai sarana pembinaan karakter dan kedisiplinan peserta didik.",
    href: "/berita",
  },
  {
    image: "/gambar/berita-2.jpeg",
    category: "Prestasi",
    title: "Anggota Pramuka Ampelgading Raih Prestasi",
    date: "12 Mei 2026",
    desc: "Kabar membanggakan datang dari anggota Pramuka yang berhasil meraih prestasi.",
    href: "/berita",
  },
  {
    image: "/gambar/berita-3.jpg",
    category: "Pengabdian",
    title: "Aksi Bakti Sosial Bersama Masyarakat",
    date: "04 Mei 2026",
    desc: "Pramuka hadir sebagai bagian dari gerakan kepedulian sosial di lingkungan sekitar.",
    href: "/berita",
  },
];

const agendaList: AgendaItem[] = [
  {
    image: "/gambar/agenda-1.jpeg",
    day: "24",
    month: "MEI",
    year: "2026",
    title: "Perkemahan Sabtu Minggu",
    location: "Buper Ampelgading",
    time: "08.00 WIB",
  },
  {
    image: "/gambar/agenda-2.jpeg",
    day: "08",
    month: "JUN",
    year: "2026",
    title: "Pesta Siaga",
    location: "Bumi Perkemahan Lebakharjo",
    time: "07.00 WIB",
  },
  {
    image: "/gambar/agenda-3.jpeg",
    day: "14",
    month: "AGST",
    year: "2026",
    title: "Upacara Hari Pramuka",
    location: "Pangkalan gugus masing-masing",
    time: "07.30 WIB",
  },
];

const semuaBerita: BeritaItem[] = [beritaUtama, ...beritaList];

export default function PostAgenda() {
  return (
    <section
      id="berita"
      className="overflow-hidden bg-[#302312] px-4 py-14 text-[#f6ead4] sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1220px]">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="mb-7 flex flex-col justify-between gap-5 md:mb-8 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#9d7437]/35 bg-[#1c1309]/65 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#d49a47] sm:text-xs">
              <Sparkles size={15} />
              Informasi Kwarran
            </div>

            <h2 className="text-3xl font-black leading-tight text-[#f3dfbe] sm:text-4xl lg:text-5xl">
              Berita & Agenda
              <span className="block text-[#d49a47]">Kwarran Ampelgading</span>
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#d8c5a7]/80 sm:text-base">
              Kumpulan informasi terbaru, dokumentasi kegiatan, serta agenda
              mendatang Gerakan Pramuka Kwarran Ampelgading.
            </p>
          </div>

          <Link
            href="#agenda"
            className="hidden w-fit items-center gap-3 rounded-xl border border-[#9d7437]/35 bg-[#1c1309]/70 px-5 py-3 text-sm font-bold text-[#e6c17c] transition duration-300 hover:-translate-y-0.5 hover:bg-[#8a642f] hover:text-white md:inline-flex"
          >
            Lihat Semua
            <ArrowRight size={17} />
          </Link>
        </motion.div>

        {/* MOBILE: BERITA CAROUSEL */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-5 md:hidden"
        >
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-lg font-black text-[#f3dfbe]">
              Berita Terbaru
            </h3>

            <span className="text-xs font-bold text-[#d49a47]">Geser</span>
          </div>

          <Swiper
            modules={[Autoplay, Pagination]}
            loop
            pagination={{ clickable: true }}
            autoplay={{
              delay: 5200,
              disableOnInteraction: false,
            }}
            spaceBetween={14}
            slidesPerView={1}
            className="post-mobile-swiper"
          >
            {semuaBerita.map((item, index) => (
              <SwiperSlide key={`${item.title}-${index}`}>
                <Link
                  href={item.href}
                  className="group block overflow-hidden rounded-[22px] border border-[#8a642f]/35 bg-[#1c1309] shadow-[0_20px_55px_rgba(0,0,0,0.3)]"
                >
                  <div className="relative h-[390px] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-[#130c05]/35" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#160e06]/96 via-[#2a1a0b]/70 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#160e06]/85 via-transparent to-transparent" />

                    <div className="pointer-events-none absolute inset-y-0 left-0 w-[76%] opacity-[0.1] [background-image:radial-gradient(circle_at_1px_1px,#f7d08a_1px,transparent_0)] [background-size:18px_18px] [mask-image:linear-gradient(to_right,black_0%,black_42%,transparent_100%)]" />

                    <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                      <p className="mb-3 text-[10px] font-black uppercase tracking-[0.18em] text-[#d49a47]">
                        {item.category}
                      </p>

                      <h3 className="line-clamp-3 text-2xl font-black leading-tight text-[#f3dfbe]">
                        {item.title}
                      </h3>

                      {item.date && (
                        <p className="mt-2 text-xs font-bold text-[#d49a47]">
                          {item.date}
                        </p>
                      )}

                      <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#e8d6b8]/82">
                        {item.desc}
                      </p>

                      <div className="mt-5 inline-flex items-center gap-3 rounded-lg bg-[#8a642f] px-4 py-3 text-xs font-bold text-[#fff2df]">
                        Selengkapnya
                        <ArrowRight size={15} />
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* MOBILE: AGENDA CAROUSEL */}
        <motion.div
          id="agenda-mobile"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="mb-5 md:hidden"
        >
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8a642f]/45 bg-[#1c1309] text-[#d49a47]">
                <CalendarDays size={20} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#d49a47]">
                  Kegiatan
                </p>
                <h3 className="text-lg font-black text-[#f3dfbe]">
                  Agenda Terdekat
                </h3>
              </div>
            </div>

            <span className="text-xs font-bold text-[#d49a47]">Geser</span>
          </div>

          <Swiper
            modules={[Autoplay, Pagination]}
            loop
            pagination={{ clickable: true }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            spaceBetween={14}
            slidesPerView={1}
            className="agenda-mobile-swiper"
          >
            {agendaList.map((item) => (
              <SwiperSlide key={item.title}>
                <Link
                  href="#"
                  className="group block overflow-hidden rounded-[22px] border border-[#8a642f]/35 bg-[#1c1309] shadow-[0_20px_55px_rgba(0,0,0,0.28)]"
                >
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120b05]/85 via-[#120b05]/15 to-transparent" />
                  </div>

                  <div className="grid grid-cols-[86px_1fr]">
                    <div className="flex min-h-[150px] flex-col items-center justify-center border-r border-[#8a642f]/30 bg-[#24190d] px-2 text-center">
                      <span className="text-4xl font-black leading-none text-[#f3dfbe]">
                        {item.day}
                      </span>
                      <span className="mt-2 text-xs font-black uppercase tracking-[0.14em] text-[#d49a47]">
                        {item.month}
                      </span>
                      <span className="mt-1 text-[11px] font-bold text-[#bca989]/75">
                        {item.year}
                      </span>
                    </div>

                    <div className="flex min-h-[150px] flex-col justify-center p-5">
                      <h4 className="line-clamp-2 text-lg font-black leading-snug text-[#f3dfbe]">
                        {item.title}
                      </h4>

                      <div className="mt-4 space-y-2 text-xs font-medium text-[#d8c5a7]/78">
                        <span className="flex items-center gap-2">
                          <MapPin size={14} className="text-[#d49a47]" />
                          {item.location}
                        </span>

                        <span className="flex items-center gap-2">
                          <Clock size={14} className="text-[#d49a47]" />
                          {item.time}
                        </span>
                      </div>

                      <div className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-[#8a642f] px-4 py-2.5 text-xs font-bold text-[#fff2df]">
                        Detail Agenda
                        <ArrowRight size={15} />
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* DESKTOP/TABLET CONTENT */}
        <div className="hidden gap-5 md:grid lg:grid-cols-[1.2fr_0.8fr]">
          {/* BERITA DESKTOP */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <Link
                href={beritaUtama.href}
                className="group relative block overflow-hidden rounded-[22px] border border-[#8a642f]/35 bg-[#1c1309] shadow-[0_22px_65px_rgba(0,0,0,0.32)]"
              >
                <div className="relative h-[420px] overflow-hidden lg:h-[460px]">
                  <Image
                    src={beritaUtama.image}
                    alt={beritaUtama.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-[#130c05]/35" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#160e06]/96 via-[#2a1a0b]/70 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#160e06]/75 via-transparent to-transparent" />

                  <div className="pointer-events-none absolute inset-y-0 left-0 w-[72%] opacity-[0.11] [background-image:radial-gradient(circle_at_1px_1px,#f7d08a_1px,transparent_0)] [background-size:18px_18px] [mask-image:linear-gradient(to_right,black_0%,black_44%,transparent_100%)]" />

                  <div className="absolute left-8 top-1/2 z-10 max-w-[470px] -translate-y-1/2 lg:left-10">
                    <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-[#d49a47]">
                      {beritaUtama.category}
                    </p>

                    <h3 className="text-4xl font-black leading-tight text-[#f3dfbe] lg:text-[42px]">
                      {beritaUtama.title}
                    </h3>

                    <p className="mt-4 max-w-md text-base leading-relaxed text-[#e8d6b8]/82">
                      {beritaUtama.desc}
                    </p>

                    <div className="mt-7 inline-flex items-center gap-4 rounded-lg bg-[#8a642f] px-5 py-3 text-sm font-bold text-[#fff2df] transition duration-300 group-hover:bg-[#a8793b]">
                      Selengkapnya
                      <ArrowRight size={17} />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            <div className="grid gap-4 lg:grid-cols-3">
              {beritaList.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.55 }}
                >
                  <Link
                    href={item.href}
                    className="group block h-full overflow-hidden rounded-[18px] border border-[#8a642f]/30 bg-[#1c1309] shadow-[0_18px_45px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-[#d49a47]/55"
                  >
                    <div className="relative h-44 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 1024px) 33vw, 240px"
                        className="object-cover transition duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#120b05]/90 via-[#120b05]/20 to-transparent" />

                      <span className="absolute left-4 top-4 rounded-full bg-[#8a642f]/90 px-3 py-1 text-[10px] font-bold text-[#fff2df]">
                        {item.category}
                      </span>
                    </div>

                    <div className="p-4">
                      {item.date && (
                        <p className="mb-2 text-[11px] font-semibold text-[#d49a47]">
                          {item.date}
                        </p>
                      )}

                      <h4 className="line-clamp-2 text-base font-black leading-snug text-[#f3dfbe] transition group-hover:text-[#d49a47]">
                        {item.title}
                      </h4>

                      <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#d8c5a7]/75">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* AGENDA DESKTOP */}
          <motion.aside
            id="agenda"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="space-y-4 lg:sticky lg:top-32 lg:h-fit"
          >
            <div className="rounded-[22px] border border-[#8a642f]/35 bg-[#1c1309]/92 p-4 shadow-[0_22px_65px_rgba(0,0,0,0.3)]">
              <div className="mb-4 flex items-center justify-between px-1">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8a642f]/45 bg-[#302312] text-[#d49a47]">
                    <CalendarDays size={20} />
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#d49a47]">
                      Kegiatan
                    </p>
                    <h3 className="text-lg font-black text-[#f3dfbe]">
                      Agenda Terdekat
                    </h3>
                  </div>
                </div>

                <Link
                  href="#"
                  className="hidden items-center gap-2 text-xs font-bold text-[#d49a47] transition hover:text-[#f3dfbe] lg:flex"
                >
                  Lihat Semua
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="space-y-3">
                {agendaList.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08, duration: 0.5 }}
                    className="group overflow-hidden rounded-[17px] border border-[#8a642f]/28 bg-[#302312] transition duration-300 hover:border-[#d49a47]/60 hover:bg-[#3a2915]"
                  >
                    <Link
                      href="#"
                      className="grid grid-cols-1 lg:grid-cols-[122px_78px_1fr]"
                    >
                      <div className="relative h-36 overflow-hidden lg:h-auto lg:min-h-[112px]">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="122px"
                          className="object-cover transition duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-[#120b05]/20" />
                      </div>

                      <div className="flex min-h-[92px] flex-row items-center justify-center gap-3 border-y border-[#8a642f]/25 bg-[#24190d] px-2 text-center lg:min-h-[112px] lg:flex-col lg:gap-0 lg:border-x lg:border-y-0">
                        <span className="text-3xl font-black leading-none text-[#f3dfbe]">
                          {item.day}
                        </span>

                        <div>
                          <span className="block text-xs font-black uppercase tracking-[0.12em] text-[#d49a47]">
                            {item.month}
                          </span>
                          <span className="mt-1 block text-[11px] font-bold text-[#bca989]/75">
                            {item.year}
                          </span>
                        </div>
                      </div>

                      <div className="flex min-w-0 items-center justify-between gap-2 p-4">
                        <div className="min-w-0">
                          <h4 className="line-clamp-2 text-sm font-black leading-snug text-[#f3dfbe] transition group-hover:text-[#d49a47] lg:text-base">
                            {item.title}
                          </h4>

                          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[11px] font-medium text-[#d8c5a7]/75">
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin size={13} className="text-[#d49a47]" />
                              {item.location}
                            </span>

                            <span className="inline-flex items-center gap-1.5">
                              <Clock size={13} className="text-[#d49a47]" />
                              {item.time}
                            </span>
                          </div>
                        </div>

                        <ArrowRight
                          size={19}
                          className="hidden shrink-0 text-[#d49a47] transition duration-300 group-hover:translate-x-1 lg:block"
                        />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            <DownloadCard />
          </motion.aside>
        </div>

        {/* MOBILE: PUSAT UNDUHAN */}
        <div className="md:hidden">
          <DownloadCard />
        </div>
      </div>
    </section>
  );
}

function DownloadCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: 0.18 }}
      className="overflow-hidden rounded-[22px] border border-[#8a642f]/35 bg-[#1c1309]/92 p-5 shadow-[0_22px_65px_rgba(0,0,0,0.3)]"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#d49a47]/35 bg-[#302312] text-[#d49a47]">
          <Download size={27} strokeWidth={1.8} />
        </div>

        <div className="min-w-0">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#302312]/90 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#d49a47]">
            <BookOpen size={12} />
            E-Library
          </div>

          <h3 className="text-xl font-black leading-tight text-[#f3dfbe]">
            Pusat Unduhan
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#d8c5a7]/78">
            Akses peraturan, jukran, juknis, dan aturan lain dalam Gerakan
            Pramuka melalui E-Library PUSDATIN Kwarcab Malang.
          </p>
        </div>
      </div>

      <Link
        href="https://pusdatin.kwarcabmalang.or.id/peraturan_kepramukaan"
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-5 flex items-center justify-between rounded-2xl border border-[#8a642f]/40 bg-[#302312] px-5 py-4 text-sm font-bold text-[#f3dfbe] transition duration-300 hover:border-[#d49a47]/70 hover:bg-[#8a642f] hover:text-white"
      >
        <span className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1c1309] text-[#d49a47] transition group-hover:bg-[#6f512b] group-hover:text-white">
            <Download size={18} />
          </span>
          Buka Pusat Unduhan
        </span>

        <ExternalLink
          size={17}
          className="shrink-0 text-[#d49a47] transition duration-300 group-hover:translate-x-1 group-hover:text-white"
        />
      </Link>
    </motion.div>
  );
}
