"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  MapPin,
  Share2,
  UserRound,
} from "lucide-react";

export default function Berita() {
  return (
    <section className="min-h-screen overflow-hidden bg-[#302312] px-4 pb-16 pt-32 text-[#f6ead4] sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1050px]">
        {/* BACK BUTTON */}
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-6"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-xl border border-[#8a642f]/35 bg-[#1c1309]/80 px-5 py-3 text-sm font-bold text-[#d49a47] transition duration-300 hover:bg-[#8a642f] hover:text-white"
          >
            <ArrowLeft size={17} />
            Kembali ke Beranda
          </Link>
        </motion.div>

        {/* ARTICLE WRAPPER */}
        <motion.article
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="overflow-hidden rounded-[28px] border border-[#8a642f]/35 bg-[#1c1309]/92 shadow-[0_24px_75px_rgba(0,0,0,0.35)]"
        >
          {/* HERO IMAGE */}
          <div className="relative h-[340px] overflow-hidden sm:h-[440px] lg:h-[520px]">
            <Image
              src="/gambar/berita-utama.jpeg"
              alt="Kemah Bakti Gugus Depan Desa Lebakharjo Tahun 2026"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-[#130c05]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1c1309] via-[#1c1309]/35 to-transparent" />

            <div className="pointer-events-none absolute inset-y-0 left-0 w-[70%] opacity-[0.1] [background-image:radial-gradient(circle_at_1px_1px,#f7d08a_1px,transparent_0)] [background-size:18px_18px] [mask-image:linear-gradient(to_right,black_0%,black_45%,transparent_100%)]" />

            <div className="absolute bottom-0 left-0 z-10 w-full p-6 sm:p-8 lg:p-10">
              <div className="mb-4 inline-flex rounded-full border border-[#d49a47]/35 bg-[#302312]/80 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#d49a47] backdrop-blur-md sm:text-xs">
                KWARRAN AMPELGADING
              </div>

              <h1 className="max-w-4xl text-3xl font-black leading-tight text-[#f3dfbe] sm:text-5xl lg:text-[56px]">
                Kemah Bakti Gugus Depan Desa Lebakharjo Tahun 2026 Resmi Dibuka
              </h1>
            </div>
          </div>

          {/* META */}
          <div className="border-b border-[#8a642f]/25 px-6 py-5 sm:px-8 lg:px-10">
            <div className="flex flex-wrap gap-3 text-xs font-semibold text-[#d8c5a7]/80 sm:text-sm">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#302312] px-4 py-2">
                <CalendarDays size={15} className="text-[#d49a47]" />
                16-18 Januari 2026
              </span>

              <span className="inline-flex items-center gap-2 rounded-full bg-[#302312] px-4 py-2">
                <MapPin size={15} className="text-[#d49a47]" />
                Desa Lebakharjo
              </span>

              <span className="inline-flex items-center gap-2 rounded-full bg-[#302312] px-4 py-2">
                <UserRound size={15} className="text-[#d49a47]" />
                Kwarran Ampelgading
              </span>

              <span className="inline-flex items-center gap-2 rounded-full bg-[#302312] px-4 py-2">
                <Clock size={15} className="text-[#d49a47]" />
                Berita Kegiatan
              </span>
            </div>
          </div>

          {/* CONTENT */}
          <div className="px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
            <div className="prose prose-invert max-w-none prose-p:text-[#e8d6b8]/85 prose-p:leading-[1.9] prose-strong:text-[#f3dfbe]">
              <p className="text-base leading-[1.9] text-[#e8d6b8]/88 sm:text-lg">
                <strong className="font-black text-[#d49a47]">
                  KwarranAmpelgading
                </strong>{" "}
                - Kemah Bakti Gugus Depan Desa Lebakharjo Tahun 2026 resmi
                dibuka pada 16-18 Januari 2026 dalam sebuah upacara khidmat yang
                sarat makna, semangat kebersamaan, dan nilai-nilai kepramukaan.
                Kegiatan ini menjadi momentum penting bagi Gerakan Pramuka dan
                masyarakat Desa Lebakharjo dalam memperkuat persatuan,
                menumbuhkan kepedulian sosial, serta menghidupkan kembali
                semangat pengabdian kepada bangsa dan negara.
              </p>

              <p>
                Bertindak sebagai Pembina Upacara, Kak Amarta Faza selaku Ketua
                Kwartir Cabang Gerakan Pramuka Kabupaten Malang menyampaikan
                pesan inspiratif kepada seluruh peserta dan tamu undangan. Ia
                menekankan bahwa spirit PW Aspac 1978 dan Comdeca 1993 tidak
                seharusnya berhenti sebagai catatan sejarah semata, melainkan
                harus terus dihidupkan dan diwujudkan dalam bentuk aksi nyata
                yang mampu menyatukan perbedaan di tengah keberagaman
                masyarakat.
              </p>

              <blockquote className="my-7 rounded-2xl border-l-4 border-[#d49a47] bg-[#302312] px-6 py-5 text-[#f3dfbe]">
                “Spirit PW Aspac 1978 dan Comdeca 1993 hendaknya menjadi energi
                kolektif yang menumbuhkan semangat persatuan, toleransi, dan
                gotong royong dalam setiap kegiatan kepramukaan, termasuk
                melalui Kemah Bakti Gugus Depan Desa Lebakharjo Tahun 2026 ini,”
                ujar Kak Amarta Faza dalam amanatnya.
              </blockquote>

              <p>
                Mengusung semboyan “Ikhlas Bakti Bina Bangsa Berbudi Bawa
                Laksana”, Kemah Bakti ini menjadi wujud nyata komitmen Gerakan
                Pramuka dalam membina karakter generasi muda sekaligus
                memperkuat hubungan harmonis dengan masyarakat. Kegiatan ini
                diikuti oleh 754 peserta yang berasal dari berbagai elemen
                komunitas masyarakat Desa Lebakharjo, mulai dari anggota
                Pramuka, pemuda karang taruna, tokoh masyarakat, hingga
                perwakilan lembaga desa.
              </p>

              <p>
                Rangkaian upacara pembukaan berlangsung dengan tertib dan penuh
                khidmat. Puncak prosesi ditandai dengan penyerahan sebuah pacul
                oleh Kak Amarta Faza kepada Kak Suyadi selaku Ketua Panitia
                Kemah Bakti. Penyerahan pacul tersebut menjadi simbol resmi
                dimulainya seluruh rangkaian kegiatan Kemah Bakti Gugus Depan
                Desa Lebakharjo Tahun 2026.
              </p>

              <p>
                Makna di balik simbol pacul tersebut dijelaskan oleh Kak Duri
                selaku pengatur upacara. Menurutnya, pacul melambangkan Kemah
                Bakti sebagai alat untuk menggali potensi desa, baik potensi
                sumber daya manusia, sosial, budaya, maupun lingkungan. Selain
                itu, pacul juga dimaknai sebagai sarana untuk menanamkan
                nilai-nilai Kode Kehormatan Pramuka dalam pribadi setiap warga
                dan peserta yang terlibat.
              </p>

              <blockquote className="my-7 rounded-2xl border-l-4 border-[#d49a47] bg-[#302312] px-6 py-5 text-[#f3dfbe]">
                “Pacul ini bukan sekadar alat pertanian, tetapi simbol kerja
                keras, keikhlasan, dan pengabdian. Melalui Kemah Bakti, kita
                menggali potensi desa sekaligus menanamkan nilai-nilai luhur
                Pramuka agar tumbuh menjadi karakter warga yang membawa
                kedamaian, kemakmuran, dan kesejahteraan,” ungkap Kak Duri.
              </blockquote>

              <p>
                Selama pelaksanaan Kemah Bakti, para peserta dijadwalkan
                mengikuti berbagai kegiatan sosial, edukatif, dan lingkungan,
                seperti kerja bakti fasilitas umum, penghijauan, bakti
                kesehatan, pelatihan keterampilan, serta penyuluhan nilai-nilai
                kebangsaan dan kepramukaan. Seluruh rangkaian kegiatan ini
                dirancang untuk memberikan manfaat langsung bagi masyarakat
                sekaligus memperkuat jiwa kepemimpinan, kepedulian sosial, dan
                semangat gotong royong para peserta.
              </p>

              <p>
                Dengan terselenggaranya Kemah Bakti Gugus Depan Desa Lebakharjo
                Tahun 2026, diharapkan terbangun sinergi yang semakin kuat
                antara Gerakan Pramuka, pemerintah desa, dan seluruh elemen
                masyarakat. Kegiatan ini tidak hanya menjadi ajang perkemahan
                semata, tetapi juga menjadi ruang pembelajaran bersama untuk
                menumbuhkan nilai persatuan, toleransi, serta pengabdian demi
                terwujudnya masyarakat yang damai, makmur, dan sejahtera.
              </p>
            </div>

            {/* ACTION */}
            <div className="mt-10 flex flex-col gap-3 border-t border-[#8a642f]/25 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#8a642f] px-5 py-3 text-sm font-bold text-[#fff2df] transition hover:bg-[#a8793b]"
              >
                <ArrowLeft size={17} />
                Kembali
              </Link>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-[#8a642f]/40 bg-[#302312] px-5 py-3 text-sm font-bold text-[#d49a47] transition hover:bg-[#8a642f] hover:text-white"
              >
                <Share2 size={17} />
                Bagikan Berita
              </button>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
