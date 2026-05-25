import Navbar from "@/components/Navbar";
import Berita from "@/components/Berita";
import Footer from "@/components/Footer";

export default function BeritaPage() {
  return (
    <>
      <Navbar />

      <main className="w-full overflow-x-hidden bg-[#302312]">
        <Berita />
      </main>

      <Footer />
    </>
  );
}
