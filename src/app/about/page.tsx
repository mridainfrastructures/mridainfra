import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutPageContent from "@/components/AboutPageContent";
import VillaSketchBackground from "@/components/VillaSketchBackground";

export const metadata = {
  description:
    "Founded by Vinay Margani, son of Suresh Margani, Mrida Infra unites sketching, architectural design, structural engineering, construction, interiors, custom furniture, and curtains under one roof.",
};

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-[#FAF9F6] text-[#111114]">
      <VillaSketchBackground />
      <Navbar />

      <div className="relative z-10 overflow-x-clip">
        <AboutPageContent />
        <Footer />
      </div>

    </main>
  );
}
