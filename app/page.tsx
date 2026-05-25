import Navbar from "@/components/Navbar";
import Home from "@/components/Home";
import PostAgenda from "@/components/PostAgenda";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />

      <main className="w-full overflow-x-hidden bg-[#302312]">
        <Home />
        <PostAgenda />
      </main>

      <Footer />
    </>
  );
}
