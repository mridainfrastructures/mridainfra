import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HowItWorksContent from "@/components/HowItWorksContent";
import VillaSketchBackground from "@/components/VillaSketchBackground";

export const metadata = {
  description:
    "Explore the eight stages of a Mrida Infra project, from the first consultation to handover.",
};

export default function HowItWorksPage() {
  return (
    <main className="relative min-h-screen bg-[#FAF9F6] text-[#111114]">
      <VillaSketchBackground />
      <Navbar />

      <div className="relative z-10 overflow-x-clip">
        <HowItWorksContent />
        <Footer />
      </div>

    </main>
  );
}
